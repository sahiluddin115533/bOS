import { Truck, Car, Hourglass, User, CheckCircle2, XCircle, Fuel, MapPin, X, BarChart3 } from 'lucide-react';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PERMISSIONS } from '../config/roles';

const DELIVERIES = [
  { id: 'TRP-895', orderId: 'ORD-2847', driver: 'Suresh Kumar', vehicle: 'WB-26-1234', from: 'Tegharia WH', to: 'Swiggy Instamart, Salt Lake', distance: '12 km', status: 'in_transit', eta: '11:45 AM', items: 'Potato 200kg, Onion 150kg', fuel: 8.5, startTime: '10:55 AM', gps: { lat: 22.58, lng: 88.42 } },
  { id: 'TRP-894', orderId: 'ORD-2845', driver: 'Ravi Das', vehicle: 'WB-26-5678', from: 'Golabari WH', to: 'Blinkit Hub, Rajarhat', distance: '18 km', status: 'in_transit', eta: '12:30 PM', items: 'Cauliflower 120kg, Beans 60kg', fuel: 12, startTime: '10:30 AM', gps: { lat: 22.61, lng: 88.45 } },
  { id: 'TRP-893', orderId: 'ORD-2844', driver: 'Suresh Kumar', vehicle: 'WB-26-1234', from: 'Tegharia WH', to: 'Fresh Mart, Howrah', distance: '8 km', status: 'delivered', eta: '-', items: 'Onion 300kg, Potato 250kg', fuel: 5, startTime: '08:00 AM', gps: { lat: 22.59, lng: 88.31 } },
  { id: 'TRP-892', orderId: 'ORD-2843', driver: 'Amit Mondal', vehicle: 'WB-26-9012', from: 'Tegharia WH', to: 'Daily Basket, Park Street', distance: '15 km', status: 'delivered', eta: '-', items: 'Mixed Veggies 150kg', fuel: 10, startTime: '07:30 AM', gps: { lat: 22.55, lng: 88.35 } },
  { id: 'TRP-891', orderId: 'ORD-2840', driver: 'Ravi Das', vehicle: 'WB-26-5678', from: 'Golabari WH', to: 'Hotel Grand Palace, EM Bypass', distance: '22 km', status: 'delivered', eta: '-', items: 'Mixed Veggies 200kg', fuel: 15, startTime: '07:00 AM', gps: { lat: 22.52, lng: 88.40 } },
  { id: 'TRP-890', orderId: 'ORD-2839', driver: 'Suresh Kumar', vehicle: 'WB-26-1234', from: 'Tegharia WH', to: 'BigBasket WH, Ultadanga', distance: '6 km', status: 'failed', eta: '-', items: 'Potato 100kg', fuel: 4, startTime: 'Yesterday', gps: null },
];

const statusConfig = {
  pending: { bg: 'rgba(245,158,11,0.15)', color: '#f59e0b', label: <><Hourglass size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> Pending</>, icon: <Hourglass size={24} /> },
  in_transit: { bg: 'rgba(59,130,246,0.15)', color: '#3b82f6', label: <><Truck size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> In Transit</>, icon: <Truck size={24} /> },
  delivered: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: <><CheckCircle2 size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> Delivered</>, icon: <CheckCircle2 size={24} /> },
  failed: { bg: 'rgba(239,68,68,0.15)', color: '#ef4444', label: <><XCircle size={14} style={{display:'inline', verticalAlign:'text-bottom', marginRight:4}}/> Failed</>, icon: <XCircle size={24} /> },
};

export default function DeliveryPage() {
  const { checkPermission } = useAuth();
  const [filter, setFilter] = useState('all');
  const [selectedTrip, setSelectedTrip] = useState(null);

  const filtered = DELIVERIES.filter(d => filter === 'all' || d.status === filter);
  const inTransit = DELIVERIES.filter(d => d.status === 'in_transit').length;
  const delivered = DELIVERIES.filter(d => d.status === 'delivered').length;
  const totalFuel = DELIVERIES.reduce((s, d) => s + d.fuel, 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}><Truck size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Delivery</h1>
          <p className="text-muted text-sm" style={{ marginTop: 'var(--space-1)' }}>Track deliveries, GPS, and trip history</p>
        </div>
        {checkPermission(PERMISSIONS.DELIVERY_ASSIGN) && (
          <button className="btn btn-primary">+ New Trip</button>
        )}
      </div>

      {/* Summary */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: 'var(--space-5)' }}>
        {[
          { label: 'In Transit', value: inTransit, icon: <Truck size={24} />, color: '#3b82f6' },
          { label: 'Delivered Today', value: delivered, icon: <CheckCircle2 size={24} />, color: '#10b981' },
          { label: 'Total Trips', value: DELIVERIES.length, icon: <BarChart3 size={24} />, color: '#6366f1' },
          { label: 'Fuel Used', value: `${totalFuel}L`, icon: <Fuel size={24} />, color: '#f59e0b' },
        ].map((kpi, i) => (
          <div key={kpi.label} className={`kpi-card animate-slide-up delay-${i + 1}`} style={{ '--kpi-color': kpi.color, padding: 'var(--space-4)' }}>
            <div style={{ fontSize: 'var(--text-xl)' }}>{kpi.icon}</div>
            <div className="kpi-card-value" style={{ fontSize: 'var(--text-2xl)' }}>{kpi.value}</div>
            <div className="kpi-card-label">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Live GPS Map Placeholder */}
      {checkPermission(PERMISSIONS.DELIVERY_GPS) && (
        <div className="card animate-slide-up delay-3" style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-4)' }}>
          <div className="card-header" style={{ marginBottom: 'var(--space-3)' }}>
            <h3 className="card-title"><MapPin size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Live GPS Tracking</h3>
            <span className="badge badge-success"><CheckCircle2 size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {inTransit} vehicles active</span>
          </div>
          <div style={{
            height: 200, background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden',
          }}>
            {/* Simulated map grid */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'linear-gradient(var(--text-tertiary) 1px, transparent 1px), linear-gradient(90deg, var(--text-tertiary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            {DELIVERIES.filter(d => d.status === 'in_transit' && d.gps).map((d, i) => (
              <div key={d.id} className="animate-float" style={{
                position: 'absolute', left: `${30 + i * 25}%`, top: `${30 + i * 15}%`,
                background: '#3b82f6', color: 'white', padding: '4px 10px', borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-xs)', fontWeight: 700, boxShadow: '0 0 15px rgba(59,130,246,0.4)',
                display: 'flex', alignItems: 'center', gap: 4,
              }}><Truck size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {d.driver.split(' ')[0]}
              </div>
            ))}
            <span className="text-muted text-sm" style={{ zIndex: 1 }}>🗺️ Google Maps integration ready for production</span>
          </div>
        </div>
      )}

      {/* Filter */}
      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        {['all', 'in_transit', 'delivered', 'failed'].map(f => (
          <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setFilter(f)}>
            {f === 'all' ? '📊 All' : statusConfig[f]?.label}
          </button>
        ))}
      </div>

      {/* Trips */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {filtered.map((trip, i) => {
          const st = statusConfig[trip.status];
          return (
            <div key={trip.id} className={`card animate-slide-up delay-${Math.min(i + 1, 8)}`}
              style={{ padding: 'var(--space-4)', cursor: 'pointer' }}
              onClick={() => setSelectedTrip(trip)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                    <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>{trip.id}</strong>
                    <span className="badge" style={{ background: st.bg, color: st.color }}>{st.label}</span>
                  </div>
                  <div className="text-sm" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                    <span><MapPin size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {trip.from}</span>
                    <span>→</span>
                    <span>🏁 {trip.to}</span>
                  </div>
                  <div className="text-xs text-muted" style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <span><User size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {trip.driver}</span>
                    <span><Car size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {trip.vehicle}</span>
                    <span>📏 {trip.distance}</span>
                    <span><Fuel size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> {trip.fuel}L</span>
                    {trip.eta !== '-' && <span>⏰ ETA: {trip.eta}</span>}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="text-xs text-muted">{trip.startTime}</p>
                  {trip.status === 'in_transit' && checkPermission(PERMISSIONS.DELIVERY_STATUS) && (
                    <button className="btn btn-primary btn-sm" style={{ marginTop: 'var(--space-2)' }}
                      onClick={e => e.stopPropagation()}><CheckCircle2 size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Mark Delivered</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trip Detail Modal */}
      {selectedTrip && (
        <>
          <div className="modal-backdrop" onClick={() => setSelectedTrip(null)} />
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">Trip {selectedTrip.id}</h3>
              <button className="btn btn-ghost btn-sm" onClick={() => setSelectedTrip(null)}><X size={18} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div><p className="text-xs text-muted">Driver</p><p className="font-bold">{selectedTrip.driver}</p></div>
              <div><p className="text-xs text-muted">Vehicle</p><p className="font-bold">{selectedTrip.vehicle}</p></div>
              <div><p className="text-xs text-muted">From</p><p className="font-bold text-sm">{selectedTrip.from}</p></div>
              <div><p className="text-xs text-muted">To</p><p className="font-bold text-sm">{selectedTrip.to}</p></div>
              <div><p className="text-xs text-muted">Distance</p><p className="font-bold">{selectedTrip.distance}</p></div>
              <div><p className="text-xs text-muted">Fuel</p><p className="font-bold">{selectedTrip.fuel} Litres</p></div>
              <div style={{ gridColumn: '1/-1' }}><p className="text-xs text-muted">Items</p><p>{selectedTrip.items}</p></div>
              {selectedTrip.gps && (
                <div style={{ gridColumn: '1/-1' }}><p className="text-xs text-muted">GPS</p><p className="font-mono text-sm">{selectedTrip.gps.lat}°N, {selectedTrip.gps.lng}°E</p></div>
              )}
            </div>
            <button className="btn btn-ghost" style={{ marginTop: 'var(--space-4)' }} onClick={() => setSelectedTrip(null)}>Close</button>
          </div>
        </>
      )}
    </div>
  );
}
