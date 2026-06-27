import { Globe, Mail, Smartphone, QrCode, KeyRound, Hash, Fingerprint, ScanFace } from 'lucide-react';

// ZIRODEA BOS — Application Constants
export const APP_NAME = 'Zirodea bOS';
export const APP_TAGLINE = 'Enterprise Management Platform';
export const APP_VERSION = '1.0.0';

// Organization types
export const ORG_TYPES = {
  VEGETABLE_SUPPLIER: 'vegetable_supplier',
  FRUIT_SUPPLIER: 'fruit_supplier',
  GROCERY: 'grocery',
  DAIRY: 'dairy',
  EXPORT: 'export',
  WAREHOUSE: 'warehouse',
  LOGISTICS: 'logistics',
};

// Auth constants
export const AUTH_CONFIG = {
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION_MINUTES: 30,
  SESSION_EXPIRY_HOURS: 24,
  REMEMBER_DEVICE_DAYS: 30,
  PIN_LENGTH: 6,
  OTP_LENGTH: 6,
  OTP_EXPIRY_SECONDS: 300,
  MFA_REQUIRED_ROLES: ['owner', 'ceo', 'director', 'finance_manager'],
};

// Login methods
export const LOGIN_METHODS = {
  GOOGLE: { id: 'google', label: 'Google Sign In', icon: Globe, color: '#4285f4' },
  EMAIL: { id: 'email', label: 'Email & Password', icon: Mail, color: '#6366f1' },
  PHONE: { id: 'phone', label: 'Phone OTP', icon: Smartphone, color: '#10b981' },
  QR: { id: 'qr', label: 'QR Code Login', icon: QrCode, color: '#8b5cf6' },
  PASSKEY: { id: 'passkey', label: 'Passkey', icon: KeyRound, color: '#f59e0b' },
  PIN: { id: 'pin', label: 'PIN Login', icon: Hash, color: '#ec4899' },
  FINGERPRINT: { id: 'fingerprint', label: 'Fingerprint', icon: Fingerprint, color: '#06b6d4' },
  FACE: { id: 'face', label: 'Face Unlock', icon: ScanFace, color: '#14b8a6' },
};

// Demo data
export const DEMO_USERS = [
  {
    id: 'usr_001',
    name: 'Imran Khan',
    email: 'imran@zirodea.com',
    phone: '+91 98765 43210',
    role: 'owner',
    orgId: 'org_001',
    branchId: 'br_001',
    avatar: null,
    status: 'active',
    mfaEnabled: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'usr_002',
    name: 'Arjun Sharma',
    email: 'arjun@zirodea.com',
    phone: '+91 98765 43211',
    role: 'ceo',
    orgId: 'org_001',
    branchId: 'br_001',
    avatar: null,
    status: 'active',
    mfaEnabled: true,
    createdAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'usr_003',
    name: 'Ramesh Gupta',
    email: 'ramesh@zirodea.com',
    phone: '+91 98765 43212',
    role: 'warehouse_manager',
    orgId: 'org_001',
    branchId: 'br_001',
    avatar: null,
    status: 'active',
    mfaEnabled: false,
    createdAt: '2024-03-10T00:00:00Z',
  },
  {
    id: 'usr_004',
    name: 'Suresh Kumar',
    email: 'suresh@zirodea.com',
    phone: '+91 98765 43213',
    role: 'driver',
    orgId: 'org_001',
    branchId: 'br_001',
    avatar: null,
    status: 'active',
    mfaEnabled: false,
    createdAt: '2024-04-20T00:00:00Z',
  },
  {
    id: 'usr_005',
    name: 'Farhan Ali',
    email: 'farhan@zirodea.com',
    phone: '+91 98765 43214',
    role: 'packing_employee',
    orgId: 'org_001',
    branchId: 'br_001',
    avatar: null,
    status: 'active',
    mfaEnabled: false,
    createdAt: '2024-05-01T00:00:00Z',
  },
  {
    id: 'usr_006',
    name: 'Green Valley Farms',
    email: 'greenvalley@supplier.com',
    phone: '+91 98765 43215',
    role: 'supplier',
    orgId: 'org_001',
    branchId: 'br_001',
    avatar: null,
    status: 'active',
    mfaEnabled: false,
    createdAt: '2024-03-15T00:00:00Z',
  },
];

// Demo organizations
export const DEMO_ORGS = [
  {
    id: 'org_001',
    name: 'STI Vegetable Supplier',
    type: 'vegetable_supplier',
    status: 'active',
    branches: [
      { id: 'br_001', name: 'Kolkata HQ', city: 'Kolkata', status: 'active' },
      { id: 'br_002', name: 'Howrah Branch', city: 'Howrah', status: 'active' },
    ],
    warehouses: [
      { id: 'wh_001', name: 'Tegharia Warehouse', type: 'main', status: 'active' },
      { id: 'wh_002', name: 'Golabari Warehouse', type: 'secondary', status: 'active' },
      { id: 'wh_003', name: 'Cold Storage Unit', type: 'cold_storage', status: 'planned' },
    ],
  },
];

// Demo KPI data
export const DEMO_KPI = {
  todaySales: { value: 284500, trend: 12.5, unit: '₹' },
  todayPurchase: { value: 198300, trend: -3.2, unit: '₹' },
  todayProfit: { value: 86200, trend: 8.7, unit: '₹' },
  pendingOrders: { value: 47, trend: -5, unit: '' },
  totalStock: { value: 12840, trend: 2.1, unit: 'kg' },
  activeEmployees: { value: 34, trend: 0, unit: '' },
  activeDrivers: { value: 8, trend: 0, unit: '' },
  activeSuppliers: { value: 23, trend: 4.3, unit: '' },
  pendingPayments: { value: 156800, trend: -12, unit: '₹' },
  cashFlow: { value: 432000, trend: 6.8, unit: '₹' },
  activeVehicles: { value: 12, trend: 0, unit: '' },
  returns: { value: 3, trend: -50, unit: '' },
};

// Demo notifications
export const DEMO_NOTIFICATIONS = [
  { id: 'n1', type: 'warning', title: 'Low Stock Alert', message: 'Potato stock below 500kg threshold', time: '2 min ago', read: false },
  { id: 'n2', type: 'danger', title: 'Payment Overdue', message: 'Green Valley Farms — ₹45,000 overdue by 7 days', time: '15 min ago', read: false },
  { id: 'n3', type: 'info', title: 'New Order', message: 'Order #2847 received from Swiggy Instamart', time: '32 min ago', read: false },
  { id: 'n4', type: 'success', title: 'Delivery Complete', message: 'Trip #TR-892 completed by Suresh Kumar', time: '1 hr ago', read: true },
  { id: 'n5', type: 'warning', title: 'Vehicle Service Due', message: 'WB-26-1234 service due in 3 days', time: '2 hr ago', read: true },
  { id: 'n6', type: 'info', title: 'AI Insight', message: 'Tomato demand expected to rise 40% this week', time: '3 hr ago', read: true },
];

// Demo recent activities
export const DEMO_ACTIVITIES = [
  { id: 'a1', user: 'Suresh Kumar', action: 'completed delivery', target: 'Trip #TR-892', time: '1 hr ago', color: '#10b981' },
  { id: 'a2', user: 'Farhan Ali', action: 'marked packing complete', target: 'Order #2845', time: '1.5 hr ago', color: '#6366f1' },
  { id: 'a3', user: 'Ramesh Gupta', action: 'updated stock', target: 'Onion +800kg', time: '2 hr ago', color: '#f59e0b' },
  { id: 'a4', user: 'Arjun Sharma', action: 'approved purchase', target: 'PO-1024 from Green Valley', time: '3 hr ago', color: '#3b82f6' },
  { id: 'a5', user: 'System', action: 'auto-generated', target: 'Daily stock report', time: '5 hr ago', color: '#94a3b8' },
  { id: 'a6', user: 'Imran Khan', action: 'logged in from', target: 'new device (Windows 11)', time: '6 hr ago', color: '#ef4444' },
];
