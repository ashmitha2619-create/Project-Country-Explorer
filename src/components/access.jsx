import { Navigate } from 'react-router-dom';
import { permissions, useAuth } from '../context/contexts';
export function Can({ do: action, children }) {
  return permissions[useAuth().role].includes(action) ? children : null;
}
export function ProtectedRoute({ permission, children }) {
  return permissions[useAuth().role].includes(permission) ? children : <Navigate to="/login" replace />;
}
