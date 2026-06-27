import { Sparkles, TrendingUp } from 'lucide-react';

import { Line, Bar } from 'react-chartjs-2';

export default function PredictionsPage() {
  const chartColors = { primary: '#6366f1', secondary: '#06b6d4', accent: '#f59e0b' };

  const demandData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Predicted Potato Demand (kg)',
        data: [1200, 1350, 1250, 1400, 1600, 2100, 1900],
        borderColor: chartColors.primary,
        backgroundColor: 'rgba(99,102,241,0.1)',
        fill: true, tension: 0.4
      }
    ]
  };

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}><Sparkles size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> AI Predictions</h1>
        <p className="text-muted text-sm">Demand forecasting and price predictions</p>
      </div>

      <div className="kpi-grid" style={{ marginBottom: 'var(--space-6)' }}>
        <div className="card animate-slide-up delay-1" style={{ padding: 'var(--space-4)', background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="text-xl mb-2"><TrendingUp size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> High Demand Alert</div>
          <p className="text-sm">Potato demand is expected to spike by <strong>25%</strong> this weekend. Current stock: 3200kg. Recommended order: 1500kg.</p>
        </div>
        <div className="card animate-slide-up delay-2" style={{ padding: 'var(--space-4)', background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.2)' }}>
          <div className="text-xl mb-2">🏷️ Price Fluctuation Alert</div>
          <p className="text-sm">Onion prices are predicted to rise by <strong>₹5/kg</strong> next week due to supply shortages. Consider stocking up now.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header"><h3 className="card-title">7-Day Demand Forecast (Potato)</h3></div>
          <div style={{ height: 300 }}><Line data={demandData} options={{ maintainAspectRatio: false }} /></div>
        </div>

        <div className="card">
          <div className="card-header"><h3 className="card-title">Restock Recommendations</h3></div>
          <table className="table text-sm">
            <thead>
              <tr><th>Item</th><th>Predicted Shortage</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr><td className="font-semibold">Potato</td><td className="text-brand">In 4 days</td><td><button className="btn btn-primary btn-sm">Order 1500kg</button></td></tr>
              <tr><td className="font-semibold">Onion</td><td className="text-brand">In 6 days</td><td><button className="btn btn-secondary btn-sm">Order 800kg</button></td></tr>
              <tr><td className="font-semibold">Pumpkin</td><td className="text-danger font-bold">Tomorrow</td><td><button className="btn btn-primary btn-sm">Urgent Order</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
