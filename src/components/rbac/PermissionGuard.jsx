import { useAuth } from '../../contexts/AuthContext';
import { PERMISSIONS } from '../../config/roles';

/**
 * PermissionGuard — Wraps content and only renders if user has permission.
 * 
 * Usage:
 *   <PermissionGuard permission={PERMISSIONS.FINANCE_VIEW}>
 *     <FinanceDashboard />
 *   </PermissionGuard>
 * 
 *   <PermissionGuard permissions={[PERMISSIONS.ORDERS_VIEW, PERMISSIONS.STOCK_VIEW]} requireAll={false}>
 *     <OrdersPage />
 *   </PermissionGuard>
 */
export default function PermissionGuard({ 
  children, 
  permission, 
  permissions, 
  requireAll = true, 
  fallback = null,
  showDenied = true 
}) {
  const { checkPermission, user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  // Single permission check
  if (permission) {
    if (!checkPermission(permission)) {
      return showDenied ? <PermissionDeniedMessage /> : fallback;
    }
    return children;
  }

  // Multiple permissions
  if (permissions && permissions.length > 0) {
    const hasAccess = requireAll
      ? permissions.every(p => checkPermission(p))
      : permissions.some(p => checkPermission(p));

    if (!hasAccess) {
      return showDenied ? <PermissionDeniedMessage /> : fallback;
    }
    return children;
  }

  return children;
}

function PermissionDeniedMessage() {
  return (
    <div className="permission-denied animate-fade-in">
      <div className="permission-denied-icon">🔒</div>
      <h2>Access Restricted</h2>
      <p>You don't have permission to view this content. Contact your administrator to request access.</p>
    </div>
  );
}
