import { Navigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '@/context/AuthContext';
import { Loader } from '@/components/ui';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuthContext();
  const location = useLocation();

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f4fa] dark:bg-[#0d0d16]">
        <Loader size="lg" />
      </div>
    );
  }

  if (!user) {
    // Redirect to register, but save the intended destination so we can redirect back later if needed
    return <Navigate to="/register" state={{ from: location }} replace />;
  }

  return children;
}
