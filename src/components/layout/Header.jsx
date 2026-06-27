import { Menu, Search, Sun, Moon, Bell, CircleAlert, Info, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { getRoleInfo } from '../../config/roles';
import { DEMO_NOTIFICATIONS } from '../../config/constants';

export default function Header({ title, subtitle, onMenuToggle }) {
  const { user } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const roleInfo = user ? getRoleInfo(user.role) : null;
  const unreadCount = DEMO_NOTIFICATIONS.filter(n => !n.read).length;

  return (
    <header className="header">
      <div className="header-left">
        {/* Mobile menu toggle */}
        <button className="icon-btn" onClick={onMenuToggle} style={{ display: 'none' }}
          id="menu-toggle"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="header-title">{title || 'Dashboard'}</h1>
          {subtitle && <p className="header-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="header-right">
        {/* Search */}
        <div className="header-search">
          <span style={{ color: 'var(--text-tertiary)', display: 'flex' }}><Search size={16} /></span>
          <input type="text" placeholder="Search anything... (⌘K)" />
        </div>

        {/* Theme toggle */}
        <button className="icon-btn" onClick={toggleTheme} title={isDark ? 'Light mode' : 'Dark mode'}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <button
          className="icon-btn"
          onClick={() => setShowNotifications(!showNotifications)}
          title="Notifications"
        >
          <Bell size={20} />
          {unreadCount > 0 && <span className="badge-dot" />}
        </button>

        {/* User avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <div className="avatar avatar-initials" style={{ width: 36, height: 36, fontSize: '0.8rem' }}>
            {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{user?.name}</span>
            <span style={{ fontSize: 'var(--text-xs)', color: roleInfo?.color, display: 'flex', alignItems: 'center', gap: 4 }}>
              {roleInfo && <roleInfo.icon size={12} />} {roleInfo?.label}
            </span>
          </div>
        </div>
      </div>

      {/* Notification Panel */}
      {showNotifications && (
        <>
          <div className="modal-backdrop" onClick={() => setShowNotifications(false)} style={{ background: 'transparent' }} />
          <div style={{
            position: 'absolute',
            top: 'var(--header-height)',
            right: 'var(--space-6)',
            width: '380px',
            maxHeight: '500px',
            overflowY: 'auto',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-xl)',
            zIndex: 'var(--z-dropdown)',
            animation: 'slideDown var(--transition-base)',
          }}>
            <div style={{
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: '1px solid var(--border-primary)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <span style={{ fontWeight: 700 }}>Notifications</span>
              <span className="badge badge-danger">{unreadCount} new</span>
            </div>
            {DEMO_NOTIFICATIONS.map(notif => (
              <div key={notif.id} style={{
                padding: 'var(--space-3) var(--space-5)',
                borderBottom: '1px solid var(--border-secondary)',
                background: notif.read ? 'transparent' : 'var(--brand-primary-glow)',
                cursor: 'pointer',
                transition: 'background var(--transition-fast)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <span style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    color: notif.type === 'danger' ? 'var(--color-danger)' :
                           notif.type === 'warning' ? 'var(--color-warning)' :
                           notif.type === 'success' ? 'var(--color-success)' : 'var(--color-info)',
                  }}>
                    {notif.type === 'danger' ? <CircleAlert size={16} /> : notif.type === 'warning' ? <CircleAlert size={16} /> : notif.type === 'success' ? <CheckCircle size={16} /> : <Info size={16} />} {notif.title}
                  </span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', whiteSpace: 'nowrap', marginLeft: 'var(--space-2)' }}>
                    {notif.time}
                  </span>
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: 2 }}>
                  {notif.message}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      <style>{`
        @media (max-width: 768px) {
          #menu-toggle { display: flex !important; }
          .header-search { display: none !important; }
        }
      `}</style>
    </header>
  );
}
