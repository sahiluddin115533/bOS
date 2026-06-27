import { Search, Key, ShieldCheck, Pencil, X } from 'lucide-react';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ROLE_LABELS, ROLES, ROLE_PERMISSIONS, PERMISSIONS } from '../config/roles';
import { DEMO_USERS } from '../config/constants';

export default function UsersPage() {
  const { user, checkPermission } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = DEMO_USERS.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}><ShieldCheck size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Users & Roles</h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-1)' }}>
            Manage users, roles, and permissions
          </p>
        </div>
        {checkPermission(PERMISSIONS.USERS_CREATE) && (
          <button className="btn btn-primary">+ Add User</button>
        )}
      </div>

      {/* Role Overview Grid */}
      <div className="card" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card-header">
          <h3 className="card-title">Role Hierarchy</h3>
          <span className="badge badge-info">{Object.keys(ROLES).length} roles defined</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {Object.entries(ROLE_LABELS).map(([role, info]) => {
            const Icon = info.icon;
            return (
              <button
                key={role}
                className={`btn ${selectedRole === role ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setSelectedRole(selectedRole === role ? null : role)}
                style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}
              >
                <span><Icon size={16} style={{ verticalAlign: 'text-bottom' }} /></span>
                <span>{info.label}</span>
                <span className="badge" style={{
                  background: info.color + '20',
                  color: info.color,
                  marginLeft: 'var(--space-1)',
                  fontSize: '0.6rem',
                }}>
                  L{info.level}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Role Permissions */}
      {selectedRole && (() => {
        const SelectedIcon = ROLE_LABELS[selectedRole]?.icon;
        return (
          <div className="card animate-slide-up" style={{ marginBottom: 'var(--space-6)' }}>
            <div className="card-header">
              <div>
                <h3 className="card-title">
                  {SelectedIcon && <SelectedIcon size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} />} {ROLE_LABELS[selectedRole]?.label} — Permissions
                </h3>
              <p className="card-subtitle">
                {(ROLE_PERMISSIONS[selectedRole] || []).length} of {Object.keys(PERMISSIONS).length} permissions granted
              </p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setSelectedRole(null)}>✕ Close</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-2)' }}>
            {Object.entries(PERMISSIONS).map(([key, perm]) => {
              const hasIt = (ROLE_PERMISSIONS[selectedRole] || []).includes(perm);
              return (
                <div key={perm} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  padding: 'var(--space-2) var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  background: hasIt ? 'var(--color-success-light)' : 'var(--color-danger-light)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 500,
                }}>
                  <span>{hasIt ? '✅' : '❌'}</span>
                  <span style={{ color: hasIt ? 'var(--color-success)' : 'var(--color-danger)' }}>
                    {perm}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        );
      })()}

      {/* Users Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">All Users</h3>
          <div className="header-search" style={{ minWidth: 200 }}>
            <span style={{ color: 'var(--text-tertiary)' }}><Search size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </span>
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', outline: 'none', background: 'transparent', color: 'var(--text-primary)', fontSize: 'var(--text-sm)', width: '100%' }}
            />
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>MFA</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => {
                const roleInfo = ROLE_LABELS[u.role];
                return (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                        <div className="avatar avatar-initials" style={{ width: 32, height: 32, fontSize: '0.7rem' }}>
                          {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{u.name}</div>
                          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ background: roleInfo?.color + '20', color: roleInfo?.color, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        {roleInfo?.icon && (() => { const RoleIcon = roleInfo.icon; return <RoleIcon size={14} />; })()}
                        {roleInfo?.label}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${u.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                        {u.status}
                      </span>
                    </td>
                    <td>
                      {u.mfaEnabled ? (
                        <span className="badge badge-success">🛡️ On</span>
                      ) : (
                        <span className="badge badge-warning">Off</span>
                      )}
                    </td>
                    <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                        <button className="btn btn-ghost btn-sm" title="Edit"><Pencil size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </button>
                        <button className="btn btn-ghost btn-sm" title="Permissions"><Key size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
