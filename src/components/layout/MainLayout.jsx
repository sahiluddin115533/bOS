import { useState, useCallback } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Frame, TopBar, Navigation, ActionList, Icon, Badge } from '@shopify/polaris';
import { 
  SearchIcon, MenuIcon, NotificationIcon, ExitIcon, MoonIcon, SunIcon,
  HomeIcon, ChartLineIcon, OrderIcon, PackageIcon, ArchiveIcon, DeliveryIcon,
  CartIcon, StoreIcon, PersonIcon, CalendarIcon, MoneyIcon, ChatIcon,
  MagicIcon, ShieldCheckMarkIcon, MobileIcon, NoteIcon, SettingsIcon
} from '@shopify/polaris-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { PERMISSIONS, getRoleInfo, ROLE_LABELS } from '../../config/roles';
import { APP_NAME } from '../../config/constants';
import appLogo from '../../assets/logo.svg';
import CommandPalette from '../ui/CommandPalette';

const POLARIS_NAV_ITEMS = [
  {
    section: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: HomeIcon, path: '/dashboard', permission: PERMISSIONS.DASHBOARD_VIEW },
      { id: 'analytics', label: 'Analytics', icon: ChartLineIcon, path: '/analytics', permission: PERMISSIONS.DASHBOARD_KPI },
    ],
  },
  {
    section: 'Operations',
    items: [
      { id: 'orders', label: 'Orders', icon: OrderIcon, path: '/orders', permission: PERMISSIONS.ORDERS_VIEW },
      { id: 'inventory', label: 'Inventory', icon: PackageIcon, path: '/inventory', permission: PERMISSIONS.STOCK_VIEW },
      { id: 'packing', label: 'Packing', icon: ArchiveIcon, path: '/packing', permission: PERMISSIONS.PACKING_VIEW },
      { id: 'delivery', label: 'Delivery', icon: DeliveryIcon, path: '/delivery', permission: PERMISSIONS.DELIVERY_VIEW },
      { id: 'purchase', label: 'Purchase', icon: CartIcon, path: '/purchase', permission: PERMISSIONS.PURCHASE_VIEW },
      { id: 'checklist', label: 'Daily Checklist', icon: NoteIcon, path: '/checklist', permission: PERMISSIONS.ORDERS_VIEW },
    ],
  },
  {
    section: 'Management',
    items: [
      { id: 'suppliers', label: 'Suppliers', icon: StoreIcon, path: '/suppliers', permission: PERMISSIONS.SUPPLIER_VIEW_ALL },
      { id: 'fleet', label: 'Fleet & Vehicles', icon: DeliveryIcon, path: '/fleet', permission: PERMISSIONS.VEHICLES_VIEW },
      { id: 'hr', label: 'HR & Employees', icon: PersonIcon, path: '/hr', permission: PERMISSIONS.HR_VIEW },
      { id: 'attendance', label: 'Attendance', icon: CalendarIcon, path: '/attendance', permission: PERMISSIONS.DASHBOARD_VIEW },
      { id: 'finance', label: 'Finance', icon: MoneyIcon, path: '/finance', permission: PERMISSIONS.FINANCE_VIEW },
      { id: 'profit-loss', label: 'Profit & Loss', icon: ChartLineIcon, path: '/profit-loss', permission: PERMISSIONS.FINANCE_VIEW },
      { id: 'wallet', label: 'Wallet', icon: MoneyIcon, path: '/wallet', permission: PERMISSIONS.FINANCE_VIEW },
    ],
  },
  {
    section: 'Intelligence',
    items: [
      { id: 'ai-chat', label: 'AI Assistant', icon: ChatIcon, path: '/ai-chat', permission: PERMISSIONS.AI_CHAT },
      { id: 'predictions', label: 'Predictions', icon: MagicIcon, path: '/predictions', permission: PERMISSIONS.AI_PREDICTIONS },
    ],
  },
  {
    section: 'System',
    items: [
      { id: 'users', label: 'Users & Roles', icon: ShieldCheckMarkIcon, path: '/users', permission: PERMISSIONS.USERS_VIEW },
      { id: 'devices', label: 'Devices', icon: MobileIcon, path: '/devices', permission: PERMISSIONS.DEVICES_VIEW_OWN },
      { id: 'audit', label: 'Audit Log', icon: NoteIcon, path: '/audit', permission: PERMISSIONS.AUDIT_VIEW },
      { id: 'settings', label: 'Settings', icon: SettingsIcon, path: '/settings', permission: PERMISSIONS.SETTINGS_VIEW },
    ],
  },
];

export default function MainLayout() {
  const { user, checkPermission, logout, switchRole } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileNavigationActive, setMobileNavigationActive] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleMobileNavigationActive = useCallback(
    () => setMobileNavigationActive((active) => !active),
    [],
  );

  const toggleIsUserMenuOpen = useCallback(
    () => setIsUserMenuOpen((open) => !open),
    [],
  );

  const roleInfo = user ? getRoleInfo(user.role) : null;

  const userMenuMarkup = (
    <TopBar.UserMenu
      actions={[
        {
          items: [
            { content: isDark ? 'Light Mode' : 'Dark Mode', icon: isDark ? SunIcon : MoonIcon, onAction: toggleTheme },
            { content: 'Logout', icon: ExitIcon, onAction: logout },
          ],
        },
        {
          items: Object.entries(ROLE_LABELS).map(([role, info]) => ({
            content: `Demo: Switch to ${info.label}`,
            onAction: () => switchRole(role),
          })),
        }
      ]}
      name={user?.name || 'User'}
      detail={roleInfo?.label || ''}
      initials={user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'US'}
      open={isUserMenuOpen}
      onToggle={toggleIsUserMenuOpen}
    />
  );

  const topBarMarkup = (
    <TopBar
      showNavigationToggle
      userMenu={userMenuMarkup}
      onNavigationToggle={toggleMobileNavigationActive}
    />
  );

  const navigationMarkup = (
    <Navigation location={location.pathname}>
      {POLARIS_NAV_ITEMS.map((section) => {
        const visibleItems = section.items.filter(item => checkPermission(item.permission));
        if (visibleItems.length === 0) return null;

        return (
          <Navigation.Section
            key={section.section}
            title={section.section}
            items={visibleItems.map(item => ({
              label: item.label,
              icon: item.icon,
              badge: item.badge,
              onClick: () => navigate(item.path),
              selected: location.pathname.startsWith(item.path),
            }))}
          />
        );
      })}
    </Navigation>
  );

  return (
    <Frame
      logo={{
        width: 180,
        contextualSaveBarSource: appLogo,
        topBarSource: appLogo,
        url: '/',
        accessibilityLabel: APP_NAME,
      }}
      topBar={topBarMarkup}
      navigation={navigationMarkup}
      showMobileNavigation={mobileNavigationActive}
      onNavigationDismiss={toggleMobileNavigationActive}
    >
      <div style={{ padding: 'var(--p-space-400)' }}>
        <Outlet />
      </div>
      <CommandPalette />
    </Frame>
  );
}
