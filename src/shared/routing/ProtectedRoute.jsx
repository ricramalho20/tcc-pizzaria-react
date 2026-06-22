import { Navigate } from 'react-router-dom';
import { useAuth } from '../../sprints/sprint01-login/auth/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}
