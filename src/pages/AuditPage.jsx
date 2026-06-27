import { Search, FileText, Download } from 'lucide-react';

import { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AuditPage() {
  const { auditLog } = useAuth();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const actionColors = {
    LOGIN: '#10b981',
    LOGOUT: '#f59e0b',
    LOGOUT_ALL: '#ef4444',
    TRUST_DEVICE: '#6366f1',
    BLOCK_DEVICE: '#ef4444',
    REMOVE_DEVICE: '#f97316',
    RENAME_DEVICE: '#3b82f6',
    ROLE_SWITCH: '#8b5cf6',
    CREATE: '#10b981',
    UPDATE: '#3b82f6',
    DELETE: '#ef4444',
  };

  const filtered = useMemo(() => {
    return auditLog.filter(entry => {
      if (filter !== 'all' && entry.action !== filter) return false;
      if (search && !JSON.stringify(entry).toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [auditLog, filter, search]);

  const uniqueActions = [...new Set(auditLog.map(e => e.action))];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}><FileText size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Audit Log</h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-1)' }}>
            Complete, immutable record of every action. Nothing is ever deleted.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <span className="badge badge-info">{auditLog.length} entries</span>
          <button className="btn btn-secondary btn-sm"><Download size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Export</button>
        </div>
      </div>

      {/* Filters */}
      <div className="card" style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-4)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="header-search" style={{ minWidth: 250 }}>
            <span style={{ color: 'var(--text-tertiary)' }}><Search size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </span>
            <input
              type="text"
              placeholder="Search audit log..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ border: 'none', outline: 'none', background: 'transparent', color: 'var(--text-primary)', fontSize: 'var(--text-sm)', width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-1)', flexWrap: 'wrap' }}>
            <button
              className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            {uniqueActions.map(action => (
              <button
                key={action}
                className={`btn ${filter === action ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setFilter(action)}
              >
                {action}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Log entries */}
      <div className="card" style={{ padding: 0 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 'var(--space-12)' }}>
            <p style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}><FileText size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> </p>
            <h3 style={{ fontWeight: 700, marginBottom: 'var(--space-2)' }}>No audit entries yet</h3>
            <p style={{ color: 'var(--text-tertiary)' }}>
              {auditLog.length === 0 ? 'Actions will be recorded here as you use the platform.' : 'No entries match your filter.'}
            </p>
          </div>
        ) : (
          <div className="table-container" style={{ border: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>User</th>
                  <th>Action</th>
                  <th>Resource</th>
                  <th>Details</th>
                  <th>Session</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(entry => (
                  <tr key={entry.id}>
                    <td style={{ whiteSpace: 'nowrap', fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)' }}>
                      {new Date(entry.timestamp).toLocaleString()}
                    </td>
                    <td>
                      <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{entry.userName}</span>
                    </td>
                    <td>
                      <span className="badge" style={{
                        background: (actionColors[entry.action] || '#64748b') + '20',
                        color: actionColors[entry.action] || '#64748b',
                      }}>
                        {entry.action}
                      </span>
                    </td>
                    <td style={{ fontSize: 'var(--text-sm)' }}>{entry.resource}</td>
                    <td style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', maxWidth: 200 }}>
                      {Object.entries(entry.details || {}).map(([k, v]) => (
                        <span key={k}>{k}: {v} </span>
                      ))}
                    </td>
                    <td style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>
                      {entry.sessionId?.slice(0, 8)}...
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
