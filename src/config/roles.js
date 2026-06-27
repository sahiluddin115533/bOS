// ZIRODEA BOS — Role Definitions & Permission Matrix
// This is the authorization engine's core configuration

import { 
  Crown, Building2, BarChart3, Briefcase, ShoppingCart, 
  Factory, Package, ClipboardList, Truck, BadgeDollarSign, 
  Users, Handshake, Car, ShoppingBag, Eye, Hourglass, 
  Plug, Code, Search, User, LayoutDashboard, LineChart, 
  ShieldCheck, Smartphone, FileText, Settings, Bot, Sparkles, CalendarClock
} from 'lucide-react';
export const ROLES = {
  OWNER: 'owner',
  CEO: 'ceo',
  DIRECTOR: 'director',
  MANAGER: 'manager',
  PURCHASE_MANAGER: 'purchase_manager',
  WAREHOUSE_MANAGER: 'warehouse_manager',
  INVENTORY_MANAGER: 'inventory_manager',
  PACKING_MANAGER: 'packing_manager',
  DELIVERY_MANAGER: 'delivery_manager',
  FINANCE_MANAGER: 'finance_manager',
  HR: 'hr',
  SUPPLIER: 'supplier',
  DRIVER: 'driver',
  MARKET_BUYER: 'market_buyer',
  PACKING_EMPLOYEE: 'packing_employee',
  VIEWER: 'viewer',
  TEMPORARY_VIEWER: 'temporary_viewer',
  API_USER: 'api_user',
  DEVELOPER: 'developer',
  AUDITOR: 'auditor',
};

export const ROLE_LABELS = {
  [ROLES.OWNER]: { label: 'Owner', icon: Crown, color: '#f59e0b', level: 0 },
  [ROLES.CEO]: { label: 'CEO', icon: Building2, color: '#8b5cf6', level: 1 },
  [ROLES.DIRECTOR]: { label: 'Director', icon: BarChart3, color: '#6366f1', level: 2 },
  [ROLES.MANAGER]: { label: 'Manager', icon: Briefcase, color: '#3b82f6', level: 3 },
  [ROLES.PURCHASE_MANAGER]: { label: 'Purchase Manager', icon: ShoppingCart, color: '#06b6d4', level: 3 },
  [ROLES.WAREHOUSE_MANAGER]: { label: 'Warehouse Manager', icon: Factory, color: '#14b8a6', level: 3 },
  [ROLES.INVENTORY_MANAGER]: { label: 'Inventory Manager', icon: Package, color: '#10b981', level: 3 },
  [ROLES.PACKING_MANAGER]: { label: 'Packing Manager', icon: ClipboardList, color: '#22c55e', level: 3 },
  [ROLES.DELIVERY_MANAGER]: { label: 'Delivery Manager', icon: Truck, color: '#84cc16', level: 3 },
  [ROLES.FINANCE_MANAGER]: { label: 'Finance Manager', icon: BadgeDollarSign, color: '#eab308', level: 3 },
  [ROLES.HR]: { label: 'HR Manager', icon: Users, color: '#f97316', level: 3 },
  [ROLES.SUPPLIER]: { label: 'Supplier', icon: Handshake, color: '#ef4444', level: 5 },
  [ROLES.DRIVER]: { label: 'Driver', icon: Car, color: '#ec4899', level: 5 },
  [ROLES.MARKET_BUYER]: { label: 'Market Buyer', icon: ShoppingBag, color: '#d946ef', level: 4 },
  [ROLES.PACKING_EMPLOYEE]: { label: 'Packing Employee', icon: Package, color: '#a855f7', level: 5 },
  [ROLES.VIEWER]: { label: 'Viewer', icon: Eye, color: '#64748b', level: 6 },
  [ROLES.TEMPORARY_VIEWER]: { label: 'Temporary Viewer', icon: Hourglass, color: '#94a3b8', level: 7 },
  [ROLES.API_USER]: { label: 'API User', icon: Plug, color: '#475569', level: 5 },
  [ROLES.DEVELOPER]: { label: 'Developer', icon: Code, color: '#0ea5e9', level: 4 },
  [ROLES.AUDITOR]: { label: 'Auditor', icon: Search, color: '#6366f1', level: 4 },
};

// ── Permission Categories ──
export const PERMISSIONS = {
  // Dashboard
  DASHBOARD_VIEW: 'dashboard.view',
  DASHBOARD_KPI: 'dashboard.kpi',
  DASHBOARD_FINANCIAL: 'dashboard.financial',

  // Orders
  ORDERS_VIEW: 'orders.view',
  ORDERS_VIEW_TODAY: 'orders.view_today',
  ORDERS_CREATE: 'orders.create',
  ORDERS_EDIT: 'orders.edit',
  ORDERS_DELETE: 'orders.delete',
  ORDERS_EXPORT: 'orders.export',

  // Stock / Inventory
  STOCK_VIEW: 'stock.view',
  STOCK_UPDATE: 'stock.update',
  STOCK_ADJUST: 'stock.adjust',
  STOCK_DELETE: 'stock.delete',
  STOCK_ALERTS: 'stock.alerts',

  // Packing
  PACKING_VIEW: 'packing.view',
  PACKING_MARK_COMPLETE: 'packing.mark_complete',
  PACKING_ASSIGN: 'packing.assign',

  // Delivery
  DELIVERY_VIEW: 'delivery.view',
  DELIVERY_ASSIGN: 'delivery.assign',
  DELIVERY_STATUS: 'delivery.status',
  DELIVERY_GPS: 'delivery.gps',
  DELIVERY_TRIP_HISTORY: 'delivery.trip_history',
  DELIVERY_FUEL_ENTRY: 'delivery.fuel_entry',

  // Purchase
  PURCHASE_VIEW: 'purchase.view',
  PURCHASE_CREATE: 'purchase.create',
  PURCHASE_APPROVE: 'purchase.approve',
  PURCHASE_DELETE: 'purchase.delete',

  // Finance
  FINANCE_VIEW: 'finance.view',
  FINANCE_PROFIT: 'finance.profit',
  FINANCE_REPORTS: 'finance.reports',
  FINANCE_PAYMENTS: 'finance.payments',
  FINANCE_PAYROLL: 'finance.payroll',
  FINANCE_SUPPLIER_PAYMENT: 'finance.supplier_payment',

  // Supplier
  SUPPLIER_VIEW_OWN: 'supplier.view_own',
  SUPPLIER_VIEW_ALL: 'supplier.view_all',
  SUPPLIER_CREATE: 'supplier.create',
  SUPPLIER_EDIT: 'supplier.edit',
  SUPPLIER_BILLS: 'supplier.bills',
  SUPPLIER_PENDING_PAYMENT: 'supplier.pending_payment',
  SUPPLIER_PURCHASE_HISTORY: 'supplier.purchase_history',
  SUPPLIER_PERFORMANCE: 'supplier.performance',

  // HR / Employees
  HR_VIEW: 'hr.view',
  HR_ATTENDANCE: 'hr.attendance',
  HR_PAYROLL: 'hr.payroll',
  HR_MANAGE: 'hr.manage',

  // Vehicles
  VEHICLES_VIEW: 'vehicles.view',
  VEHICLES_MANAGE: 'vehicles.manage',
  VEHICLES_GPS: 'vehicles.gps',

  // Users & Roles
  USERS_VIEW: 'users.view',
  USERS_CREATE: 'users.create',
  USERS_EDIT: 'users.edit',
  USERS_DELETE: 'users.delete',
  USERS_ASSIGN_ROLES: 'users.assign_roles',

  // Settings
  SETTINGS_VIEW: 'settings.view',
  SETTINGS_EDIT: 'settings.edit',
  SETTINGS_ORG: 'settings.org',
  SETTINGS_BRANCH: 'settings.branch',
  SETTINGS_WAREHOUSE: 'settings.warehouse',

  // Audit
  AUDIT_VIEW: 'audit.view',
  AUDIT_EXPORT: 'audit.export',

  // Devices
  DEVICES_VIEW_OWN: 'devices.view_own',
  DEVICES_VIEW_ALL: 'devices.view_all',
  DEVICES_MANAGE: 'devices.manage',

  // AI
  AI_CHAT: 'ai.chat',
  AI_PREDICTIONS: 'ai.predictions',
  AI_REPORTS: 'ai.reports',

  // Data
  DATA_EXPORT: 'data.export',
  DATA_IMPORT: 'data.import',
  DATA_DELETE: 'data.delete',
  DATA_BACKUP: 'data.backup',

  // Notifications
  NOTIFICATIONS_VIEW: 'notifications.view',
  NOTIFICATIONS_MANAGE: 'notifications.manage',

  // API
  API_ACCESS: 'api.access',
  API_MANAGE: 'api.manage',
};

// ── Role → Permissions Mapping ──
// Owner gets ALL permissions automatically
const ALL_PERMISSIONS = Object.values(PERMISSIONS);

export const ROLE_PERMISSIONS = {
  [ROLES.OWNER]: ALL_PERMISSIONS,

  [ROLES.CEO]: ALL_PERMISSIONS.filter(p => p !== PERMISSIONS.SETTINGS_ORG),

  [ROLES.DIRECTOR]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI, PERMISSIONS.DASHBOARD_FINANCIAL,
    PERMISSIONS.ORDERS_VIEW, PERMISSIONS.ORDERS_VIEW_TODAY, PERMISSIONS.ORDERS_CREATE, PERMISSIONS.ORDERS_EDIT, PERMISSIONS.ORDERS_EXPORT,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_UPDATE, PERMISSIONS.STOCK_ADJUST, PERMISSIONS.STOCK_ALERTS,
    PERMISSIONS.PACKING_VIEW, PERMISSIONS.PACKING_ASSIGN,
    PERMISSIONS.DELIVERY_VIEW, PERMISSIONS.DELIVERY_ASSIGN, PERMISSIONS.DELIVERY_STATUS, PERMISSIONS.DELIVERY_GPS,
    PERMISSIONS.PURCHASE_VIEW, PERMISSIONS.PURCHASE_CREATE, PERMISSIONS.PURCHASE_APPROVE,
    PERMISSIONS.FINANCE_VIEW, PERMISSIONS.FINANCE_PROFIT, PERMISSIONS.FINANCE_REPORTS, PERMISSIONS.FINANCE_PAYMENTS,
    PERMISSIONS.SUPPLIER_VIEW_ALL, PERMISSIONS.SUPPLIER_BILLS,
    PERMISSIONS.HR_VIEW, PERMISSIONS.HR_ATTENDANCE,
    PERMISSIONS.VEHICLES_VIEW, PERMISSIONS.VEHICLES_GPS,
    PERMISSIONS.USERS_VIEW,
    PERMISSIONS.AUDIT_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.AI_CHAT, PERMISSIONS.AI_PREDICTIONS, PERMISSIONS.AI_REPORTS,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DATA_EXPORT,
  ],

  [ROLES.PURCHASE_MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.PURCHASE_VIEW, PERMISSIONS.PURCHASE_CREATE, PERMISSIONS.PURCHASE_APPROVE,
    PERMISSIONS.SUPPLIER_VIEW_ALL, PERMISSIONS.SUPPLIER_CREATE, PERMISSIONS.SUPPLIER_EDIT,
    PERMISSIONS.SUPPLIER_BILLS, PERMISSIONS.SUPPLIER_PENDING_PAYMENT, PERMISSIONS.SUPPLIER_PURCHASE_HISTORY, PERMISSIONS.SUPPLIER_PERFORMANCE,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_ALERTS,
    PERMISSIONS.ORDERS_VIEW, PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.FINANCE_PAYMENTS, PERMISSIONS.FINANCE_SUPPLIER_PAYMENT,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.AI_CHAT,
  ],

  [ROLES.WAREHOUSE_MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_UPDATE, PERMISSIONS.STOCK_ADJUST, PERMISSIONS.STOCK_ALERTS,
    PERMISSIONS.ORDERS_VIEW, PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.PACKING_VIEW, PERMISSIONS.PACKING_ASSIGN,
    PERMISSIONS.DELIVERY_VIEW,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.AI_CHAT,
  ],

  [ROLES.INVENTORY_MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_UPDATE, PERMISSIONS.STOCK_ADJUST, PERMISSIONS.STOCK_ALERTS,
    PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.PURCHASE_VIEW,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.AI_CHAT,
  ],

  [ROLES.PACKING_MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.PACKING_VIEW, PERMISSIONS.PACKING_MARK_COMPLETE, PERMISSIONS.PACKING_ASSIGN,
    PERMISSIONS.ORDERS_VIEW, PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_UPDATE,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
  ],

  [ROLES.DELIVERY_MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.DELIVERY_VIEW, PERMISSIONS.DELIVERY_ASSIGN, PERMISSIONS.DELIVERY_STATUS,
    PERMISSIONS.DELIVERY_GPS, PERMISSIONS.DELIVERY_TRIP_HISTORY, PERMISSIONS.DELIVERY_FUEL_ENTRY,
    PERMISSIONS.ORDERS_VIEW, PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.VEHICLES_VIEW, PERMISSIONS.VEHICLES_MANAGE, PERMISSIONS.VEHICLES_GPS,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
  ],

  [ROLES.FINANCE_MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI, PERMISSIONS.DASHBOARD_FINANCIAL,
    PERMISSIONS.FINANCE_VIEW, PERMISSIONS.FINANCE_PROFIT, PERMISSIONS.FINANCE_REPORTS,
    PERMISSIONS.FINANCE_PAYMENTS, PERMISSIONS.FINANCE_PAYROLL, PERMISSIONS.FINANCE_SUPPLIER_PAYMENT,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.PURCHASE_VIEW,
    PERMISSIONS.SUPPLIER_VIEW_ALL, PERMISSIONS.SUPPLIER_BILLS, PERMISSIONS.SUPPLIER_PENDING_PAYMENT,
    PERMISSIONS.HR_PAYROLL,
    PERMISSIONS.AUDIT_VIEW,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.AI_CHAT, PERMISSIONS.AI_REPORTS,
    PERMISSIONS.DATA_EXPORT,
  ],

  [ROLES.HR]: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.HR_VIEW, PERMISSIONS.HR_ATTENDANCE, PERMISSIONS.HR_PAYROLL, PERMISSIONS.HR_MANAGE,
    PERMISSIONS.USERS_VIEW, PERMISSIONS.USERS_CREATE, PERMISSIONS.USERS_EDIT,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
  ],

  [ROLES.PACKING_EMPLOYEE]: [
    PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.PACKING_VIEW, PERMISSIONS.PACKING_MARK_COMPLETE,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_UPDATE,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.NOTIFICATIONS_VIEW,
  ],

  [ROLES.DRIVER]: [
    PERMISSIONS.DELIVERY_VIEW, PERMISSIONS.DELIVERY_STATUS,
    PERMISSIONS.DELIVERY_GPS, PERMISSIONS.DELIVERY_TRIP_HISTORY, PERMISSIONS.DELIVERY_FUEL_ENTRY,
    PERMISSIONS.ORDERS_VIEW_TODAY,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.NOTIFICATIONS_VIEW,
  ],

  [ROLES.SUPPLIER]: [
    PERMISSIONS.SUPPLIER_VIEW_OWN,
    PERMISSIONS.SUPPLIER_BILLS,
    PERMISSIONS.SUPPLIER_PENDING_PAYMENT,
    PERMISSIONS.SUPPLIER_PURCHASE_HISTORY,
    PERMISSIONS.SUPPLIER_PERFORMANCE,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.NOTIFICATIONS_VIEW,
  ],

  [ROLES.MARKET_BUYER]: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.PURCHASE_VIEW, PERMISSIONS.PURCHASE_CREATE,
    PERMISSIONS.STOCK_VIEW,
    PERMISSIONS.SUPPLIER_VIEW_ALL,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.AI_CHAT,
  ],

  [ROLES.VIEWER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.STOCK_VIEW,
    PERMISSIONS.DELIVERY_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.NOTIFICATIONS_VIEW,
  ],

  [ROLES.TEMPORARY_VIEWER]: [
    PERMISSIONS.DASHBOARD_VIEW,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.STOCK_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
  ],

  [ROLES.API_USER]: [
    PERMISSIONS.API_ACCESS,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.STOCK_VIEW,
    PERMISSIONS.DATA_EXPORT,
    PERMISSIONS.DEVICES_VIEW_OWN,
  ],

  [ROLES.DEVELOPER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.API_ACCESS, PERMISSIONS.API_MANAGE,
    PERMISSIONS.AUDIT_VIEW,
    PERMISSIONS.SETTINGS_VIEW,
    PERMISSIONS.USERS_VIEW,
    PERMISSIONS.DEVICES_VIEW_ALL,
    PERMISSIONS.DATA_EXPORT,
    PERMISSIONS.AI_CHAT,
  ],

  [ROLES.AUDITOR]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI, PERMISSIONS.DASHBOARD_FINANCIAL,
    PERMISSIONS.AUDIT_VIEW, PERMISSIONS.AUDIT_EXPORT,
    PERMISSIONS.ORDERS_VIEW,
    PERMISSIONS.STOCK_VIEW,
    PERMISSIONS.PURCHASE_VIEW,
    PERMISSIONS.FINANCE_VIEW, PERMISSIONS.FINANCE_REPORTS,
    PERMISSIONS.SUPPLIER_VIEW_ALL,
    PERMISSIONS.HR_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.DATA_EXPORT,
  ],

  [ROLES.MANAGER]: [
    PERMISSIONS.DASHBOARD_VIEW, PERMISSIONS.DASHBOARD_KPI,
    PERMISSIONS.ORDERS_VIEW, PERMISSIONS.ORDERS_VIEW_TODAY, PERMISSIONS.ORDERS_CREATE, PERMISSIONS.ORDERS_EDIT,
    PERMISSIONS.STOCK_VIEW, PERMISSIONS.STOCK_UPDATE, PERMISSIONS.STOCK_ALERTS,
    PERMISSIONS.PACKING_VIEW,
    PERMISSIONS.DELIVERY_VIEW, PERMISSIONS.DELIVERY_STATUS,
    PERMISSIONS.PURCHASE_VIEW,
    PERMISSIONS.SUPPLIER_VIEW_ALL,
    PERMISSIONS.NOTIFICATIONS_VIEW,
    PERMISSIONS.DEVICES_VIEW_OWN,
    PERMISSIONS.AI_CHAT,
  ],
};

// ── Helper: Check if a role has a specific permission ──
export function hasPermission(role, permission) {
  const perms = ROLE_PERMISSIONS[role];
  if (!perms) return false;
  return perms.includes(permission);
}

// ── Helper: Check multiple permissions (AND) ──
export function hasAllPermissions(role, permissions) {
  return permissions.every(p => hasPermission(role, p));
}

// ── Helper: Check multiple permissions (OR) ──
export function hasAnyPermission(role, permissions) {
  return permissions.some(p => hasPermission(role, p));
}

// ── Helper: Get all permissions for a role ──
export function getPermissionsForRole(role) {
  return ROLE_PERMISSIONS[role] || [];
}

// ── Helper: Get role display info ──
export function getRoleInfo(role) {
  return ROLE_LABELS[role] || { label: role, icon: User, color: '#64748b', level: 99 };
}

// ── Sidebar navigation items with permission guards ──
export const NAV_ITEMS = [
  {
    section: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', permission: PERMISSIONS.DASHBOARD_VIEW },
      { id: 'analytics', label: 'Analytics', icon: LineChart, path: '/analytics', permission: PERMISSIONS.DASHBOARD_KPI },
    ],
  },
  {
    section: 'Operations',
    items: [
      { id: 'orders', label: 'Orders', icon: ClipboardList, path: '/orders', permission: PERMISSIONS.ORDERS_VIEW, badge: null },
      { id: 'inventory', label: 'Inventory', icon: Package, path: '/inventory', permission: PERMISSIONS.STOCK_VIEW },
      { id: 'packing', label: 'Packing', icon: ShoppingBag, path: '/packing', permission: PERMISSIONS.PACKING_VIEW },
      { id: 'delivery', label: 'Delivery', icon: Truck, path: '/delivery', permission: PERMISSIONS.DELIVERY_VIEW },
      { id: 'purchase', label: 'Purchase', icon: ShoppingCart, path: '/purchase', permission: PERMISSIONS.PURCHASE_VIEW },
    ],
  },
  {
    section: 'Management',
    items: [
      { id: 'suppliers', label: 'Suppliers', icon: Handshake, path: '/suppliers', permission: PERMISSIONS.SUPPLIER_VIEW_ALL },
      { id: 'fleet', label: 'Fleet & Vehicles', icon: Car, path: '/fleet', permission: PERMISSIONS.VEHICLES_VIEW },
      { id: 'hr', label: 'HR & Employees', icon: Users, path: '/hr', permission: PERMISSIONS.HR_VIEW },
      { id: 'attendance', label: 'Attendance', icon: CalendarClock, path: '/attendance', permission: PERMISSIONS.DASHBOARD_VIEW },
      { id: 'finance', label: 'Finance', icon: BadgeDollarSign, path: '/finance', permission: PERMISSIONS.FINANCE_VIEW },
    ],
  },
  {
    section: 'Intelligence',
    items: [
      { id: 'ai-chat', label: 'AI Assistant', icon: Bot, path: '/ai-chat', permission: PERMISSIONS.AI_CHAT },
      { id: 'predictions', label: 'Predictions', icon: Sparkles, path: '/predictions', permission: PERMISSIONS.AI_PREDICTIONS },
    ],
  },
  {
    section: 'System',
    items: [
      { id: 'users', label: 'Users & Roles', icon: ShieldCheck, path: '/users', permission: PERMISSIONS.USERS_VIEW },
      { id: 'devices', label: 'Devices', icon: Smartphone, path: '/devices', permission: PERMISSIONS.DEVICES_VIEW_OWN },
      { id: 'audit', label: 'Audit Log', icon: FileText, path: '/audit', permission: PERMISSIONS.AUDIT_VIEW },
      { id: 'settings', label: 'Settings', icon: Settings, path: '/settings', permission: PERMISSIONS.SETTINGS_VIEW },
    ],
  },
];
