import { Code, Smartphone, Trash2, Pencil } from 'lucide-react';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function DevicesPage() {
  const { devices, session, trustDevice, blockDevice, removeDevice, renameDevice, logoutAllDevices } = useAuth();
  const [renaming, setRenaming] = useState(null);
  const [newName, setNewName] = useState('');

  const activeDevices = devices.filter(d => d.status === 'active');
  const otherDevices = devices.filter(d => d.status !== 'active');

  const handleRename = (deviceId) => {
    if (newName.trim()) {
      renameDevice(deviceId, newName.trim());
      setRenaming(null);
      setNewName('');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}><Smartphone size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Device Management</h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-1)' }}>
            Manage your login sessions and trusted devices
          </p>
        </div>
        <button className="btn btn-danger btn-sm" onClick={logoutAllDevices}>
          🚪 Logout All Devices
        </button>
      </div>

      {/* Current Device */}
      <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 'var(--space-3)' }}>
        Current Session
      </h3>

      {activeDevices.length > 0 && (
        <div className="device-card current animate-slide-up" style={{ marginBottom: 'var(--space-6)' }}>
          <div className="device-icon"><Code size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </div>
          <div className="device-info">
            <div className="device-name">
              {activeDevices[0].name}
              <span className="badge badge-success" style={{ marginLeft: 'var(--space-2)' }}>Active</span>
              {activeDevices[0].trusted && <span className="badge badge-primary" style={{ marginLeft: 'var(--space-1)' }}>Trusted</span>}
            </div>
            <div className="device-meta">
              {activeDevices[0].browser} • {activeDevices[0].os} • IP: {activeDevices[0].ip || '192.168.1.1'}
            </div>
            <div className="device-meta">
              Login: {new Date(activeDevices[0].timestamp).toLocaleString()} via {activeDevices[0].loginMethod}
            </div>
            <div className="device-meta">
              Session: <code style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>
                {activeDevices[0].sessionId?.slice(0, 16)}...
              </code>
            </div>
          </div>
          <div className="device-actions">
            {!activeDevices[0].trusted && (
              <button className="btn btn-primary btn-sm" onClick={() => trustDevice(activeDevices[0].id)}>
                🛡️ Trust
              </button>
            )}
          </div>
        </div>
      )}

      {/* Other Devices */}
      {activeDevices.length > 1 && (
        <>
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 'var(--space-3)' }}>
            Other Active Sessions ({activeDevices.length - 1})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            {activeDevices.slice(1).map((device, i) => (
              <div key={device.id} className={`device-card ${device.trusted ? 'trusted' : ''} animate-slide-up delay-${i + 1}`}>
                <div className="device-icon"><Smartphone size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </div>
                <div className="device-info">
                  {renaming === device.id ? (
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <input
                        className="form-input"
                        style={{ padding: 'var(--space-1) var(--space-2)', fontSize: 'var(--text-sm)' }}
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        placeholder="Device name"
                        autoFocus
                        onKeyDown={e => e.key === 'Enter' && handleRename(device.id)}
                      />
                      <button className="btn btn-primary btn-sm" onClick={() => handleRename(device.id)}>Save</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => setRenaming(null)}>Cancel</button>
                    </div>
                  ) : (
                    <>
                      <div className="device-name">
                        {device.name}
                        {device.trusted && <span className="badge badge-primary" style={{ marginLeft: 'var(--space-2)' }}>Trusted</span>}
                      </div>
                      <div className="device-meta">
                        {device.browser} • {device.os} • {new Date(device.timestamp).toLocaleString()}
                      </div>
                    </>
                  )}
                </div>
                <div className="device-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => { setRenaming(device.id); setNewName(device.name); }} title="Rename"><Pencil size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </button>
                  {!device.trusted && <button className="btn btn-ghost btn-sm" onClick={() => trustDevice(device.id)} title="Trust">🛡️</button>}
                  <button className="btn btn-ghost btn-sm" onClick={() => blockDevice(device.id)} title="Block">🚫</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => removeDevice(device.id)} title="Remove"><Trash2 size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Historical / Blocked */}
      {otherDevices.length > 0 && (
        <>
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 'var(--space-3)' }}>
            History ({otherDevices.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {otherDevices.map(device => (
              <div key={device.id} className={`device-card ${device.status === 'blocked' ? 'blocked' : ''}`}>
                <div className="device-icon" style={{ opacity: 0.5 }}>
                  {device.status === 'blocked' ? '🚫' : '📵'}
                </div>
                <div className="device-info">
                  <div className="device-name">
                    {device.name}
                    <span className={`badge ${device.status === 'blocked' ? 'badge-danger' : 'badge-warning'}`} style={{ marginLeft: 'var(--space-2)' }}>
                      {device.status}
                    </span>
                  </div>
                  <div className="device-meta">
                    {device.browser} • {device.os} • {new Date(device.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {devices.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
          <p style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}><Smartphone size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </p>
          <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-2)' }}>No devices recorded yet</h3>
          <p style={{ color: 'var(--text-tertiary)' }}>Your login devices will appear here</p>
        </div>
      )}
    </div>
  );
}
