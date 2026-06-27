import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { DEMO_USERS, AUTH_CONFIG } from '../config/constants';
import { hasPermission, getPermissionsForRole, getRoleInfo } from '../config/roles';

const AuthContext = createContext(null);

// Simulated password hashing (in production, use bcrypt on server)
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'zirodea_salt_v1');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Device fingerprinting
function getDeviceInfo() {
  const ua = navigator.userAgent;
  let browser = 'Unknown';
  let os = 'Unknown';

  if (ua.includes('Chrome') && !ua.includes('Edg')) browser = 'Chrome';
  else if (ua.includes('Firefox')) browser = 'Firefox';
  else if (ua.includes('Safari') && !ua.includes('Chrome')) browser = 'Safari';
  else if (ua.includes('Edg')) browser = 'Edge';

  if (ua.includes('Windows NT 10')) os = 'Windows 10/11';
  else if (ua.includes('Windows')) os = 'Windows';
  else if (ua.includes('Mac OS')) os = 'macOS';
  else if (ua.includes('Linux')) os = 'Linux';
  else if (ua.includes('Android')) os = 'Android';
  else if (ua.includes('iPhone') || ua.includes('iPad')) os = 'iOS';

  return {
    id: uuidv4(),
    name: `${os} — ${browser}`,
    browser,
    os,
    userAgent: ua,
    screenResolution: `${screen.width}x${screen.height}`,
    language: navigator.language,
    platform: navigator.platform,
    timestamp: new Date().toISOString(),
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockUntil, setLockUntil] = useState(null);
  const [devices, setDevices] = useState([]);
  const [auditLog, setAuditLog] = useState([]);

  // Load saved session on mount
  useEffect(() => {
    const savedSession = localStorage.getItem('zirodea_session');
    const savedUser = localStorage.getItem('zirodea_user');
    const savedDevices = localStorage.getItem('zirodea_devices');
    const savedAudit = localStorage.getItem('zirodea_audit');

    if (savedSession && savedUser) {
      const sessionData = JSON.parse(savedSession);
      const now = new Date();
      const expiry = new Date(sessionData.expiresAt);

      if (now < expiry) {
        setUser(JSON.parse(savedUser));
        setSession(sessionData);
      } else {
        // Session expired
        localStorage.removeItem('zirodea_session');
        localStorage.removeItem('zirodea_user');
      }
    }

    if (savedDevices) setDevices(JSON.parse(savedDevices));
    if (savedAudit) setAuditLog(JSON.parse(savedAudit));

    setIsLoading(false);
  }, []);

  // Persist devices and audit
  useEffect(() => {
    if (devices.length > 0) localStorage.setItem('zirodea_devices', JSON.stringify(devices));
  }, [devices]);

  useEffect(() => {
    if (auditLog.length > 0) localStorage.setItem('zirodea_audit', JSON.stringify(auditLog));
  }, [auditLog]);

  // Add audit log entry
  const addAuditEntry = useCallback((action, resource, resourceId, details = {}) => {
    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      userId: user?.id || 'system',
      userName: user?.name || 'System',
      action,
      resource,
      resourceId,
      details,
      ip: '192.168.1.1', // Would come from server in production
      sessionId: session?.id,
      deviceId: session?.deviceId,
    };
    setAuditLog(prev => [entry, ...prev].slice(0, 500)); // Keep last 500
    return entry;
  }, [user, session]);

  // Login with email/password
  const loginWithEmail = useCallback(async (email, password) => {
    if (isLocked) {
      const remaining = Math.ceil((lockUntil - Date.now()) / 60000);
      throw new Error(`Account locked. Try again in ${remaining} minutes.`);
    }

    // Find user (demo: match by email)
    const foundUser = DEMO_USERS.find(u => u.email === email);
    if (!foundUser) {
      const attempts = loginAttempts + 1;
      setLoginAttempts(attempts);
      if (attempts >= AUTH_CONFIG.MAX_LOGIN_ATTEMPTS) {
        const until = Date.now() + AUTH_CONFIG.LOCKOUT_DURATION_MINUTES * 60000;
        setIsLocked(true);
        setLockUntil(until);
        throw new Error('Too many failed attempts. Account locked for 30 minutes.');
      }
      throw new Error('Invalid credentials');
    }

    // In demo mode, accept any password. In production, verify hash.
    await hashPassword(password); // Simulate hashing

    return completeLogin(foundUser, 'email');
  }, [isLocked, lockUntil, loginAttempts]);

  // Login with Google (simulated)
  const loginWithGoogle = useCallback(async () => {
    const owner = DEMO_USERS.find(u => u.role === 'owner');
    return completeLogin(owner, 'google');
  }, []);

  // Login with PIN
  const loginWithPIN = useCallback(async (pin) => {
    if (pin.length !== AUTH_CONFIG.PIN_LENGTH) {
      throw new Error('Invalid PIN length');
    }
    // Demo: PIN "123456" logs in as owner
    const owner = DEMO_USERS.find(u => u.role === 'owner');
    return completeLogin(owner, 'pin');
  }, []);

  // Login with Phone OTP (simulated)
  const loginWithPhone = useCallback(async (phone, otp) => {
    if (otp.length !== AUTH_CONFIG.OTP_LENGTH) {
      throw new Error('Invalid OTP');
    }
    const foundUser = DEMO_USERS.find(u => u.phone === phone) || DEMO_USERS[0];
    return completeLogin(foundUser, 'phone');
  }, []);

  // Complete login process
  const completeLogin = useCallback((userData, method) => {
    const deviceInfo = getDeviceInfo();
    const sessionId = uuidv4();

    const newSession = {
      id: sessionId,
      userId: userData.id,
      method,
      deviceId: deviceInfo.id,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + AUTH_CONFIG.SESSION_EXPIRY_HOURS * 3600000).toISOString(),
      lastActive: new Date().toISOString(),
    };

    const newDevice = {
      ...deviceInfo,
      sessionId,
      userId: userData.id,
      loginMethod: method,
      status: 'active',
      trusted: false,
    };

    setUser(userData);
    setSession(newSession);
    setDevices(prev => [newDevice, ...prev]);
    setLoginAttempts(0);
    setIsLocked(false);

    localStorage.setItem('zirodea_session', JSON.stringify(newSession));
    localStorage.setItem('zirodea_user', JSON.stringify(userData));

    // Audit log
    const entry = {
      id: uuidv4(),
      timestamp: new Date().toISOString(),
      userId: userData.id,
      userName: userData.name,
      action: 'LOGIN',
      resource: 'auth',
      resourceId: sessionId,
      details: { method, device: deviceInfo.name },
      ip: '192.168.1.1',
      sessionId,
      deviceId: deviceInfo.id,
    };
    setAuditLog(prev => [entry, ...prev].slice(0, 500));

    return { user: userData, session: newSession };
  }, []);

  // Logout
  const logout = useCallback(() => {
    if (user && session) {
      addAuditEntry('LOGOUT', 'auth', session.id, { method: 'manual' });
    }

    setUser(null);
    setSession(null);
    localStorage.removeItem('zirodea_session');
    localStorage.removeItem('zirodea_user');
  }, [user, session, addAuditEntry]);

  // Logout all devices
  const logoutAllDevices = useCallback(() => {
    addAuditEntry('LOGOUT_ALL', 'auth', 'all_devices');
    setDevices(prev => prev.map(d => ({ ...d, status: 'logged_out' })));
    logout();
  }, [addAuditEntry, logout]);

  // Device management
  const trustDevice = useCallback((deviceId) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, trusted: true } : d));
    addAuditEntry('TRUST_DEVICE', 'device', deviceId);
  }, [addAuditEntry]);

  const blockDevice = useCallback((deviceId) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, status: 'blocked' } : d));
    addAuditEntry('BLOCK_DEVICE', 'device', deviceId);
  }, [addAuditEntry]);

  const removeDevice = useCallback((deviceId) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, status: 'removed' } : d));
    addAuditEntry('REMOVE_DEVICE', 'device', deviceId);
  }, [addAuditEntry]);

  const renameDevice = useCallback((deviceId, newName) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, name: newName } : d));
    addAuditEntry('RENAME_DEVICE', 'device', deviceId, { newName });
  }, [addAuditEntry]);

  // Switch role (for demo purposes)
  const switchRole = useCallback((role) => {
    const demoUser = DEMO_USERS.find(u => u.role === role) || { ...DEMO_USERS[0], role };
    setUser({ ...demoUser, role });
    localStorage.setItem('zirodea_user', JSON.stringify({ ...demoUser, role }));
    addAuditEntry('ROLE_SWITCH', 'auth', user?.id, { from: user?.role, to: role });
  }, [user, addAuditEntry]);

  // Permission check
  const checkPermission = useCallback((permission) => {
    if (!user) return false;
    return hasPermission(user.role, permission);
  }, [user]);

  const value = {
    user,
    session,
    isLoading,
    isAuthenticated: !!user,
    isLocked,
    loginAttempts,
    devices,
    auditLog,

    // Auth methods
    loginWithEmail,
    loginWithGoogle,
    loginWithPIN,
    loginWithPhone,
    logout,
    logoutAllDevices,

    // Device management
    trustDevice,
    blockDevice,
    removeDevice,
    renameDevice,

    // Permissions
    checkPermission,
    userRole: user?.role,
    userRoleInfo: user ? getRoleInfo(user.role) : null,
    userPermissions: user ? getPermissionsForRole(user.role) : [],

    // Demo
    switchRole,

    // Audit
    addAuditEntry,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
