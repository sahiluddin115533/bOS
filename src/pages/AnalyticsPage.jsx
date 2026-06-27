import { TrendingUp, Trash2, BadgeDollarSign, Users, AlertTriangle, Lightbulb, Activity, ArrowRight } from 'lucide-react';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('month');
  const { isDark } = useAuth(); // Assuming we might need this for chart colors

  const chartColors = {
    primary: 'rgba(37, 99, 235, 1)', // var(--color-accent)
    primaryLight: 'rgba(37, 99, 235, 0.1)',
    secondary: '#000000',
    forecast: '#f59e0b',
    forecastLight: 'rgba(245, 158, 11, 0.1)',
    success: '#10b981',
    danger: '#ef4444',
    grid: 'rgba(0,0,0,0.05)'
  };

  const revenueForecast = {
    labels: ['W1 (Past)', 'W2 (Past)', 'W3 (Past)', 'W4 (Past)', 'W5 (Proj)', 'W6 (Proj)'],
    datasets: [
      {
        label: 'Actual Revenue',
        data: [1200000, 1500000, 1400000, 1800000, null, null],
        borderColor: chartColors.primary,
        backgroundColor: chartColors.primaryLight,
        fill: true, tension: 0.4,
        pointBackgroundColor: chartColors.primary,
      },
      {
        label: 'AI Projected Revenue',
        data: [null, null, null, 1800000, 2100000, 2350000],
        borderColor: chartColors.forecast,
        backgroundColor: chartColors.forecastLight,
        borderDash: [5, 5],
        fill: true, tension: 0.4,
        pointBackgroundColor: chartColors.forecast,
      }
    ]
  };

  const depletionForecast = {
    labels: ['Tomato (Grade A)', 'Onion (Red)', 'Potato (Jyoti)', 'Cabbage', 'Cauliflower'],
    datasets: [{
      label: 'Days until Stockout (AI Forecast)',
      data: [2, 5, 14, 21, 3],
      backgroundColor: [
        chartColors.danger, // 2 days (urgent)
        chartColors.forecast, // 5 days (warning)
        chartColors.success, // 14 days (safe)
        chartColors.success, // 21 days (safe)
        chartColors.danger  // 3 days (urgent)
      ],
      borderRadius: 4,
    }]
  };

  const chartOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          usePointStyle: true,
          color: '#6b7280',
          font: { family: 'Inter', size: 12 }
        }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#6b7280' } },
      y: { grid: { color: chartColors.grid }, ticks: { color: '#6b7280' } }
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}><Activity size={18} style={{ display: 'inline-block', verticalAlign: 'text-bottom', marginRight: '6px' }} /> Predictive Analytics</h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-1)' }}>AI-driven insights and future forecasting.</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {['week', 'month', 'quarter', 'year'].map(r => (
            <button key={r} className={`btn ${timeRange === r ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setTimeRange(r)}>
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="card" style={{ marginBottom: 'var(--space-6)', background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)', boxShadow: 'none' }}>
        <div className="card-header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
          <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Lightbulb size={18} color={chartColors.forecast} /> AI Insights & Anomalies
          </h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-4)', padding: 'var(--space-5)' }}>
          <div style={{ background: 'var(--bg-primary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', borderLeft: `3px solid ${chartColors.danger}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 'var(--space-1)' }}>
              <AlertTriangle size={16} color={chartColors.danger} /> High Stockout Risk
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Tomato (Grade A) and Cauliflower will deplete within 3 days. Recommend generating urgent PO.</p>
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 'var(--space-2)', color: 'var(--color-accent)', padding: 0 }}>Create PO <ArrowRight size={14} style={{ display: 'inline-block', verticalAlign: 'middle' }} /></button>
          </div>
          
          <div style={{ background: 'var(--bg-primary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', borderLeft: `3px solid ${chartColors.forecast}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 'var(--space-1)' }}>
              <TrendingUp size={16} color={chartColors.forecast} /> Revenue Surge Predicted
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Historical data suggests a 15% surge in orders this coming weekend due to a local festival.</p>
          </div>

          <div style={{ background: 'var(--bg-primary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', borderLeft: `3px solid ${chartColors.primary}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 'var(--space-1)' }}>
              <Users size={16} color={chartColors.primary} /> Supplier Anomaly
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>'Green Valley Farms' delivery times have degraded by 24% over the last 14 days.</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header"><h3 className="card-title">Revenue Forecast</h3></div>
          <div style={{ height: 350 }}><Line data={revenueForecast} options={chartOptions} /></div>
        </div>
        <div className="card">
          <div className="card-header"><h3 className="card-title">Stock Depletion Timeline</h3></div>
          <div style={{ height: 350 }}><Bar data={depletionForecast} options={{ ...chartOptions, indexAxis: 'y' }} /></div>
        </div>
      </div>
    </div>
  );
}
