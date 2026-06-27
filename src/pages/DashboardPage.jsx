import { useState, useEffect } from 'react';
import { Page, Layout, Card, Text, BlockStack, InlineStack, Badge, Button, Grid, Icon } from '@shopify/polaris';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import PermissionGuard from '../components/rbac/PermissionGuard';
import { PERMISSIONS } from '../config/roles';
import { DEMO_KPI, DEMO_ACTIVITIES } from '../config/constants';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

// ── Format Currency ──
function formatCurrency(value) {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
  return `₹${value}`;
}

export default function DashboardPage() {
  const { user, checkPermission } = useAuth();
  const { isDark } = useTheme();

  const kpiData = [
    { label: "Today's Sales", ...DEMO_KPI.todaySales, color: '#10b981' },
    { label: "Today's Purchase", ...DEMO_KPI.todayPurchase, color: '#3b82f6' },
    { label: "Today's Profit", ...DEMO_KPI.todayProfit, color: '#8b5cf6' },
    { label: 'Pending Orders', ...DEMO_KPI.pendingOrders, color: '#f59e0b' },
    { label: 'Total Stock', ...DEMO_KPI.totalStock, color: '#06b6d4' },
    { label: 'Active Employees', ...DEMO_KPI.activeEmployees, color: '#6366f1' },
    { label: 'Active Drivers', ...DEMO_KPI.activeDrivers, color: '#ec4899' },
    { label: 'Suppliers', ...DEMO_KPI.activeSuppliers, color: '#14b8a6' },
  ];

  // Filter KPIs based on role
  const visibleKpis = kpiData.filter((_, i) => {
    // Financial KPIs only for roles with finance permission
    if ([0, 1, 2].includes(i)) {
      return checkPermission(PERMISSIONS.DASHBOARD_FINANCIAL) || checkPermission(PERMISSIONS.DASHBOARD_KPI);
    }
    return true;
  });

  // Chart theme
  const chartColors = {
    primary: '#6366f1',
    secondary: '#06b6d4',
    accent: '#f59e0b',
    success: '#10b981',
    danger: '#ef4444',
    text: isDark ? '#94a3b8' : '#64748b',
    grid: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    bg1: isDark ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.1)',
    bg2: isDark ? 'rgba(6,182,212,0.15)' : 'rgba(6,182,212,0.1)',
  };

  // Revenue chart data
  const revenueData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Sales',
        data: [245000, 312000, 289000, 356000, 298000, 420000, 284500],
        borderColor: chartColors.primary,
        backgroundColor: chartColors.bg1,
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Purchase',
        data: [180000, 220000, 195000, 260000, 210000, 310000, 198300],
        borderColor: chartColors.secondary,
        backgroundColor: chartColors.bg2,
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const revenueOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: chartColors.text, usePointStyle: true } },
    },
    scales: {
      x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text } },
      y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text, callback: (v) => `₹${(v / 1000).toFixed(0)}K` } },
    },
  };

  return (
    <Page
      title={`Good ${new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, ${user?.name?.split(' ')[0]}`}
      subtitle="Here's what's happening with your business today."
      primaryAction={{ content: 'Create order', url: '/orders/new' }}
      secondaryActions={[{ content: 'Export', accessibilityLabel: 'Export data' }]}
    >
      <BlockStack gap="500">
        <Layout>
          <Layout.Section>
            <Grid>
              {visibleKpis.map((kpi) => (
                <Grid.Cell key={kpi.label} columnSpan={{xs: 6, sm: 3, md: 3, lg: 3, xl: 3}}>
                  <Card roundedAbove="sm">
                    <BlockStack gap="200">
                      <Text as="h3" variant="headingSm" color="subdued">{kpi.label}</Text>
                      <InlineStack align="space-between" blockAlign="center">
                        <Text as="p" variant="headingLg">
                          {kpi.unit === '₹' ? formatCurrency(kpi.value) : kpi.value}{kpi.unit === 'kg' ? ' kg' : ''}
                        </Text>
                        {kpi.trend !== 0 && (
                          <Badge tone={kpi.trend > 0 ? 'success' : 'critical'}>
                            {kpi.trend > 0 ? '↑' : '↓'} {Math.abs(kpi.trend)}%
                          </Badge>
                        )}
                      </InlineStack>
                    </BlockStack>
                  </Card>
                </Grid.Cell>
              ))}
            </Grid>
          </Layout.Section>

          <Layout.Section>
            <Card roundedAbove="sm">
              <BlockStack gap="400">
                <InlineStack align="space-between" blockAlign="center">
                  <Text as="h2" variant="headingMd">Revenue Overview</Text>
                  <Badge tone="success">+12.5% ↑</Badge>
                </InlineStack>
                <div style={{ height: '300px' }}>
                  <Line data={revenueData} options={revenueOptions} />
                </div>
              </BlockStack>
            </Card>
          </Layout.Section>

          <Layout.Section variant="oneThird">
            <Card roundedAbove="sm">
              <BlockStack gap="400">
                <Text as="h2" variant="headingMd">Recent Activity</Text>
                <BlockStack gap="300">
                  {DEMO_ACTIVITIES.slice(0, 5).map(activity => (
                    <div key={activity.id}>
                      <Text as="p" variant="bodyMd">
                        <Text as="span" fontWeight="bold">{activity.user}</Text> {activity.action} <Text as="span" fontStyle="italic">{activity.target}</Text>
                      </Text>
                      <Text as="p" variant="bodySm" color="subdued">{activity.time}</Text>
                    </div>
                  ))}
                </BlockStack>
              </BlockStack>
            </Card>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
