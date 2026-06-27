import { Sun, Moon, LogOut } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { NAV_ITEMS, hasPermission, getRoleInfo, ROLES, ROLE_LABELS } from '../../config/roles';
import { APP_NAME } from '../../config/constants';

export default function Sidebar({ isOpen, onClose }) {
  const { user, checkPermission, switchRole, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const roleInfo = user ? getRoleInfo(user.role) : null;

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div className="modal-backdrop" onClick={onClose} style={{ zIndex: 'var(--z-sidebar)' }} />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-brand-logo">Z</div>
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">{APP_NAME}</span>
            <span className="sidebar-brand-subtitle">Enterprise Platform</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((section) => {
            const visibleItems = section.items.filter(item =>
              checkPermission(item.permission)
            );

            if (visibleItems.length === 0) return null;

            return (
              <div key={section.section} className="sidebar-section">
                <div className="sidebar-section-title">{section.section}</div>
                {visibleItems.map(item => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'active' : ''}`
                    }
                    onClick={onClose}
                  >
                    <span className="sidebar-icon"><item.icon size={20} /></span>
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="sidebar-badge">{item.badge}</span>
                    )}
                  </NavLink>
                ))}
              </div>
            );
          })}
        </nav>

        {/* Role Switcher (Demo Only) */}
        <div className="sidebar-footer">
          <div style={{ marginBottom: 'var(--space-3)' }}>
            <label style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              fontWeight: 600,
              display: 'block',
              marginBottom: 'var(--space-2)',
            }}>
              Demo: Switch Role
            </label>
            <select
              value={user?.role || ''}
              onChange={(e) => switchRole(e.target.value)}
              style={{
                width: '100%',
                padding: 'var(--space-2) var(--space-3)',
                background: 'var(--bg-sidebar-hover)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 'var(--radius-md)',
                color: '#fff',
                fontSize: 'var(--text-xs)',
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {Object.entries(ROLE_LABELS).map(([role, info]) => (
                <option key={role} value={role}>
                  {info.label}
                </option>
              ))}
            </select>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="sidebar-link"
            style={{ marginBottom: 'var(--space-2)' }}
          >
            <span className="sidebar-icon">{isDark ? <Sun size={20} /> : <Moon size={20} />}</span>
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* User Info + Logout */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            padding: 'var(--space-3)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-sidebar-hover)',
          }}>
            <div className="avatar avatar-initials" style={{ width: 32, height: 32, fontSize: '0.75rem' }}>
              {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.name}
              </div>
              <div style={{ fontSize: '0.65rem', color: roleInfo?.color, display: 'flex', alignItems: 'center', gap: 4 }}>
                {roleInfo && <roleInfo.icon size={10} />} {roleInfo?.label}
              </div>
            </div>
            <button
              onClick={logout}
              title="Logout"
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-tertiary)',
                cursor: 'pointer',
                fontSize: 'var(--text-lg)',
                padding: 4,
              }}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
