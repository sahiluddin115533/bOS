import { Package, Hourglass, User, CheckCircle2, CircleAlert, ShoppingBag } from 'lucide-react';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PERMISSIONS } from '../config/roles';

const PACKING_ORDERS = [
  { id: 'PKG-301', orderId: 'ORD-2847', customer: 'Swiggy Instamart', items: [
    { name: 'Potato', qty: 200, unit: 'kg', packed: 120, bags: 4 },
    { name: 'Onion', qty: 150, unit: 'kg', packed: 150, bags: 3 },
  ], assignedTo: 'Farhan Ali', priority: 'high', status: 'in_progress', startTime: '10:45 AM', deadline: '12:00 PM' },
  { id: 'PKG-300', orderId: 'ORD-2846', customer: 'Zepto Warehouse', items: [
    { name: 'Tomato', qty: 100, unit: 'kg', packed: 100, bags: 2 },
    { name: 'Cabbage', qty: 80, unit: 'kg', packed: 80, bags: 2 },
  ], assignedTo: 'Farhan Ali', priority: 'medium', status: 'completed', startTime: '09:50 AM', deadline: '11:00 AM' },
  { id: 'PKG-299', orderId: 'ORD-2845', customer: 'Blinkit Hub', items: [
    { name: 'Cauliflower', qty: 120, unit: 'kg', packed: 0, bags: 0 },
    { name: 'Beans', qty: 60, unit: 'kg', packed: 0, bags: 0 },
  ], assignedTo: 'Unassigned', priority: 'medium', status: 'pending', startTime: '-', deadline: '01:00 PM' },
  { id: 'PKG-298', orderId: 'ORD-2843', customer: 'Daily Basket', items: [
    { name: 'Mixed Veggies', qty: 150, unit: 'kg', packed: 150, bags: 5 },
  ], assignedTo: 'Raju Singh', priority: 'low', status: 'completed', startTime: '08:15 AM', deadline: '10:00 AM' },
];

const statusColors = {
  pending: { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', label: <><Hourglass size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> Pending</> },
  in_progress: { bg: 'rgba(99,102,241,0.15)', color: '#6366f1', label: <><Package size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> In Progress</> },
  completed: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: <><CheckCircle2 size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> Completed</> },
};

export default function PackingPage() {
  const { checkPermission } = useAuth();
  const [filter, setFilter] = useState('all');

  const filtered = PACKING_ORDERS.filter(o => filter === 'all' || o.status === filter);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>🏷️ Packing</h1>
          <p className="text-muted text-sm" style={{ marginTop: 'var(--space-1)' }}>Packing operations and progress tracking</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {['all', 'pending', 'in_progress', 'completed'].map(f => (
            <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setFilter(f)}>
              {f === 'all' ? '📊 All' : statusColors[f]?.label || f}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Row */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: 'var(--space-5)' }}>
        {[
          { label: 'Pending', value: PACKING_ORDERS.filter(o => o.status === 'pending').length, icon: <Hourglass size={24} />, color: '#f59e0b' },
          { label: 'In Progress', value: PACKING_ORDERS.filter(o => o.status === 'in_progress').length, icon: <Package size={24} />, color: '#6366f1' },
          { label: 'Completed', value: PACKING_ORDERS.filter(o => o.status === 'completed').length, icon: <CheckCircle2 size={24} />, color: '#10b981' },
          { label: 'Total Bags', value: PACKING_ORDERS.reduce((s, o) => s + o.items.reduce((ss, i) => ss + i.bags, 0), 0), icon: <ShoppingBag size={24} />, color: '#06b6d4' },
        ].map((kpi, i) => (
          <div key={kpi.label} className={`kpi-card animate-slide-up delay-${i + 1}`} style={{ '--kpi-color': kpi.color, padding: 'var(--space-4)' }}>
            <div style={{ fontSize: 'var(--text-xl)' }}>{kpi.icon}</div>
            <div className="kpi-card-value" style={{ fontSize: 'var(--text-2xl)' }}>{kpi.value}</div>
            <div className="kpi-card-label">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Packing Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {filtered.map((pkg, idx) => {
          const st = statusColors[pkg.status];
          const totalQty = pkg.items.reduce((s, i) => s + i.qty, 0);
          const packedQty = pkg.items.reduce((s, i) => s + i.packed, 0);
          const progress = totalQty > 0 ? (packedQty / totalQty) * 100 : 0;

          return (
            <div key={pkg.id} className={`card animate-slide-up delay-${Math.min(idx + 1, 8)}`} style={{ padding: 'var(--space-5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--space-4)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                    <h3 style={{ fontWeight: 700 }}>{pkg.id}</h3>
                    <span className="badge" style={{ background: st.bg, color: st.color }}>{st.label}</span>
                    {pkg.priority === 'high' && <span className="badge badge-danger"><CircleAlert size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Urgent</span>}
                  </div>
                  <p className="text-sm text-muted">Order {pkg.orderId} — {pkg.customer}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="text-xs text-muted">Assigned: <strong>{pkg.assignedTo}</strong></p>
                  <p className="text-xs text-muted">Deadline: <strong>{pkg.deadline}</strong></p>
                </div>
              </div>

              {/* Items */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                {pkg.items.map((item, i) => (
                  <div key={i} style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}>
                      <strong className="text-sm">{item.name}</strong>
                      <span className="text-xs text-muted">{item.bags} bags</span>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                      {item.packed}/{item.qty} {item.unit} packed
                    </div>
                    <div style={{ background: 'var(--bg-primary)', borderRadius: 'var(--radius-full)', height: 4, marginTop: 6, overflow: 'hidden' }}>
                      <div style={{ width: `${(item.packed / item.qty) * 100}%`, height: '100%', background: item.packed >= item.qty ? '#10b981' : '#6366f1', borderRadius: 'var(--radius-full)' }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Overall Progress */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ flex: 1, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', height: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${progress}%`, height: '100%', background: progress >= 100 ? '#10b981' : 'linear-gradient(90deg, #6366f1, #06b6d4)', borderRadius: 'var(--radius-full)', transition: 'width 0.5s ease' }} />
                </div>
                <span className="text-sm font-bold" style={{ minWidth: 45 }}>{Math.round(progress)}%</span>
                {pkg.status !== 'completed' && checkPermission(PERMISSIONS.PACKING_MARK_COMPLETE) && (
                  <button className="btn btn-primary btn-sm"><CheckCircle2 size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Mark Complete</button>
                )}
                {pkg.status === 'pending' && checkPermission(PERMISSIONS.PACKING_ASSIGN) && (
                  <button className="btn btn-secondary btn-sm"><User size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Assign</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
