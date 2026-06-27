import { Camera, Hash, AlertTriangle, ShieldCheck, CheckCircle, Lock, Mail, Smartphone, QrCode, Shield, Fingerprint, ScanFace } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { APP_NAME, LOGIN_METHODS, AUTH_CONFIG } from '../config/constants';

const LOGIN_VIEWS = {
  MAIN: 'main',
  EMAIL: 'email',
  PHONE: 'phone',
  PIN: 'pin',
  QR: 'qr',
};

export default function LoginPage() {
  const [view, setView] = useState(LOGIN_VIEWS.MAIN);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const { loginWithEmail, loginWithGoogle, loginWithPIN, loginWithPhone, isLocked, loginAttempts } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (loginFn) => {
    setError('');
    setLoading(true);
    try {
      await loginFn();
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 800);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container animate-scale-in">
        <div className="auth-card">
          {/* Brand */}
          <div className="auth-brand">
            <div className="auth-brand-logo">Z</div>
            <h1>{APP_NAME}</h1>
            <p>Enterprise Management Platform</p>
          </div>

          {/* Error / Success messages */}
          {error && (
            <div style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-danger-light)',
              color: 'var(--color-danger)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              marginBottom: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              animation: 'slideDown var(--transition-fast)',
            }}>
              <AlertTriangle size={16} /> {error}
            </div>
          )}

          {success && (
            <div style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-success-light)',
              color: 'var(--color-success)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              marginBottom: 'var(--space-4)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              animation: 'slideDown var(--transition-fast)',
            }}>
              <CheckCircle size={16} /> {success}
            </div>
          )}

          {isLocked && (
            <div style={{
              padding: 'var(--space-3) var(--space-4)',
              background: 'var(--color-danger-light)',
              color: 'var(--color-danger)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              marginBottom: 'var(--space-4)',
              textAlign: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 8 }}>
                <Lock size={16} /> Account locked due to too many failed attempts.
              </div>
              Please try again after 30 minutes.
            </div>
          )}

          {/* Main Login View - All Methods */}
          {view === LOGIN_VIEWS.MAIN && (
            <MainLoginView
              setView={setView}
              onGoogleLogin={() => handleLogin(loginWithGoogle)}
              loading={loading}
            />
          )}

          {/* Email Login */}
          {view === LOGIN_VIEWS.EMAIL && (
            <EmailLoginView
              onBack={() => { setView(LOGIN_VIEWS.MAIN); setError(''); }}
              onLogin={(email, password) => handleLogin(() => loginWithEmail(email, password))}
              loading={loading}
              attempts={loginAttempts}
            />
          )}

          {/* Phone OTP */}
          {view === LOGIN_VIEWS.PHONE && (
            <PhoneLoginView
              onBack={() => { setView(LOGIN_VIEWS.MAIN); setError(''); }}
              onLogin={(phone, otp) => handleLogin(() => loginWithPhone(phone, otp))}
              loading={loading}
            />
          )}

          {/* PIN */}
          {view === LOGIN_VIEWS.PIN && (
            <PINLoginView
              onBack={() => { setView(LOGIN_VIEWS.MAIN); setError(''); }}
              onLogin={(pin) => handleLogin(() => loginWithPIN(pin))}
              loading={loading}
            />
          )}

          {/* QR Login */}
          {view === LOGIN_VIEWS.QR && (
            <QRLoginView
              onBack={() => { setView(LOGIN_VIEWS.MAIN); setError(''); }}
              onLogin={() => handleLogin(loginWithGoogle)}
              loading={loading}
            />
          )}

          {/* Footer */}
          <div className="auth-footer">
            <p>Secured with 256-bit encryption</p>
            <p style={{ marginTop: 4, fontSize: 'var(--text-xs)' }}>
              © 2024 {APP_NAME}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Login Methods Grid ──
function MainLoginView({ setView, onGoogleLogin, loading }) {
  const methods = [
    { ...LOGIN_METHODS.GOOGLE, onClick: onGoogleLogin },
    { ...LOGIN_METHODS.EMAIL, onClick: () => setView(LOGIN_VIEWS.EMAIL) },
    { ...LOGIN_METHODS.PHONE, onClick: () => setView(LOGIN_VIEWS.PHONE) },
    { ...LOGIN_METHODS.PIN, onClick: () => setView(LOGIN_VIEWS.PIN) },
    { ...LOGIN_METHODS.QR, onClick: () => setView(LOGIN_VIEWS.QR) },
    { ...LOGIN_METHODS.PASSKEY, onClick: () => alert('Passkey login requires WebAuthn-compatible device.') },
    { ...LOGIN_METHODS.FINGERPRINT, onClick: () => alert('Fingerprint login requires a compatible device with WebAuthn support.') },
    { ...LOGIN_METHODS.FACE, onClick: () => alert('Face unlock requires a compatible device with camera and WebAuthn support.') },
  ];

  return (
    <div>
      <p style={{
        textAlign: 'center',
        fontSize: 'var(--text-sm)',
        color: 'var(--text-secondary)',
        marginBottom: 'var(--space-5)',
        fontWeight: 500,
      }}>
        Choose your sign-in method
      </p>

      <div className="auth-methods">
        {methods.map((method, i) => (
          <button
            key={method.id}
            className={`auth-method-btn animate-slide-up delay-${i + 1}`}
            onClick={method.onClick}
            disabled={loading}
          >
            <span className="method-icon" style={{ background: method.color + '20', color: method.color }}>
              <method.icon size={20} />
            </span>
            <span>{method.label}</span>
            <span style={{ marginLeft: 'auto', color: 'var(--text-tertiary)', fontSize: 'var(--text-lg)' }}>›</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Email + Password Login ──
function EmailLoginView({ onBack, onLogin, loading, attempts }) {
  const [email, setEmail] = useState('imran@zirodea.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <form onSubmit={handleSubmit}>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 'var(--space-4)' }}>
        ← Back
      </button>

      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Mail size={24} /> Sign in with Email
      </h2>

      <div className="form-group">
        <label className="form-label">Email Address</label>
        <div className="form-input-icon">
          <span className="input-icon"><Mail size={16} /></span>
          <input
            type="email"
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            autoFocus
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <div className="form-input-icon" style={{ position: 'relative' }}>
          <span className="input-icon"><Lock size={16} /></span>
          <input
            type={showPassword ? 'text' : 'password'}
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            style={{ paddingRight: 44 }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-lg)',
              color: 'var(--text-tertiary)',
            }}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-1)' }}><ShieldCheck size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Password is hashed with SHA-256. Never stored in plain text.
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
          <input type="checkbox" /> Remember this device
        </label>
        <a href="#" style={{ fontSize: 'var(--text-sm)' }}>Forgot password?</a>
      </div>

      {attempts > 0 && (
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-warning)', marginBottom: 'var(--space-3)', textAlign: 'center' }}><AlertTriangle size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {AUTH_CONFIG.MAX_LOGIN_ATTEMPTS - attempts} attempts remaining before account lockout
        </p>
      )}

      <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
        {loading ? (
          <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Signing in...</>
        ) : (
          'Sign In'
        )}
      </button>

      <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-4)' }}>
        Demo: Use any password with email <strong>imran@zirodea.com</strong>
      </p>
    </form>
  );
}

// ── Phone OTP Login ──
function PhoneLoginView({ onBack, onLogin, loading }) {
  const [phone, setPhone] = useState('+91 98765 43210');
  const [step, setStep] = useState('phone'); // phone → otp
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(0);
  const otpRefs = useRef([]);

  const sendOTP = (e) => {
    e.preventDefault();
    setStep('otp');
    setTimer(30);
  };

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value[value.length - 1];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(d => d) && newOtp.join('').length === 6) {
      onLogin(phone, newOtp.join(''));
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 'var(--space-4)' }}>
        ← Back
      </button>

      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-5)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Smartphone size={24} /> Sign in with Phone
      </h2>

      {step === 'phone' ? (
        <form onSubmit={sendOTP}>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="form-input-icon">
              <span className="input-icon"><Smartphone size={16} /></span>
              <input
                type="tel"
                className="form-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                required
                autoFocus
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-block btn-lg">
            Send OTP
          </button>
        </form>
      ) : (
        <div>
          <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
            Enter the 6-digit code sent to
          </p>
          <p style={{ textAlign: 'center', fontWeight: 700, marginBottom: 'var(--space-4)' }}>{phone}</p>

          <div className="otp-input-group">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={el => otpRefs.current[i] = el}
                type="text"
                inputMode="numeric"
                className="otp-digit"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                autoFocus={i === 0}
              />
            ))}
          </div>

          <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
            {timer > 0 ? (
              <>Resend in {timer}s</>
            ) : (
              <button className="btn btn-ghost btn-sm" onClick={() => setTimer(30)}>Resend OTP</button>
            )}
          </p>

          <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-4)' }}>
            Demo: Enter any 6 digits
          </p>
        </div>
      )}
    </div>
  );
}

// ── PIN Login ──
function PINLoginView({ onBack, onLogin, loading }) {
  const [pin, setPin] = useState(['', '', '', '', '', '']);
  const pinRefs = useRef([]);

  const handlePinChange = (index, value) => {
    if (value.length > 1) value = value[value.length - 1];
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    if (value && index < 5) {
      pinRefs.current[index + 1]?.focus();
    }

    if (newPin.every(d => d) && newPin.join('').length === 6) {
      onLogin(newPin.join(''));
    }
  };

  const handlePinKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      pinRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 'var(--space-4)' }}>
        ← Back
      </button>

      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-2)', textAlign: 'center' }}><Hash size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Enter your PIN
      </h2>
      <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>
        Enter your 6-digit security PIN
      </p>

      <div className="pin-input-group">
        {pin.map((digit, i) => (
          <input
            key={i}
            ref={el => pinRefs.current[i] = el}
            type="password"
            inputMode="numeric"
            className="pin-digit"
            maxLength={1}
            value={digit}
            onChange={(e) => handlePinChange(i, e.target.value)}
            onKeyDown={(e) => handlePinKeyDown(i, e)}
            autoFocus={i === 0}
          />
        ))}
      </div>

      <p style={{ textAlign: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
        Demo: Enter any 6 digits (e.g., 123456)
      </p>

      <button
        className="btn btn-ghost btn-sm btn-block"
        style={{ marginTop: 'var(--space-4)' }}
        onClick={() => {
          setPin(['', '', '', '', '', '']);
          pinRefs.current[0]?.focus();
        }}
      >
        Clear PIN
      </button>
    </div>
  );
}

// ── QR Login ──
function QRLoginView({ onBack, onLogin, loading }) {
  const [scanning, setScanning] = useState(false);

  // Generate a simple QR-like pattern (in production, use a QR library)
  const qrSize = 10;
  const qrData = Array.from({ length: qrSize }, () =>
    Array.from({ length: qrSize }, () => Math.random() > 0.5)
  );

  return (
    <div>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onBack} style={{ marginBottom: 'var(--space-4)' }}>
        ← Back
      </button>

      <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-2)', textAlign: 'center' }}><Camera size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> QR Code Login
      </h2>
      <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-4)' }}>
        Scan this code with the ZIRODEA BOS mobile app
      </p>

      <div className="qr-container">
        <div className="qr-code animate-float">
          <svg viewBox={`0 0 ${qrSize * 10} ${qrSize * 10}`} style={{ width: '100%', height: '100%' }}>
            {qrData.map((row, y) =>
              row.map((cell, x) =>
                cell ? (
                  <rect
                    key={`${x}-${y}`}
                    x={x * 10}
                    y={y * 10}
                    width={10}
                    height={10}
                    fill="#0f172a"
                    rx={1}
                  />
                ) : null
              )
            )}
            {/* Center logo */}
            <rect x={qrSize * 10 / 2 - 12} y={qrSize * 10 / 2 - 12} width={24} height={24} fill="white" rx={4} />
            <text x={qrSize * 10 / 2} y={qrSize * 10 / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#6366f1">Z</text>
          </svg>
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-3)' }}>
            QR code refreshes every 30 seconds
          </p>
          <button className="btn btn-primary btn-sm" onClick={onLogin} disabled={loading}>
            {loading ? 'Verifying...' : 'Demo: Simulate Scan'}
          </button>
        </div>
      </div>
    </div>
  );
}
