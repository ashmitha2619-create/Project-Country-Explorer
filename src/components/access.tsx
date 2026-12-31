import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { Permission } from '../types';
import { permissions, useAuth } from '../context/contexts';
export function Can({ do: action, children }: { do: Permission; children: ReactNode }) {
  return permissions[useAuth().role].includes(action) ? children : null;
}
export function ProtectedRoute({ permission, children }: { permission: Permission; children: ReactNode }) {
  return permissions[useAuth().role].includes(permission) ? children : <Navigate to="/login" replace />;
}
