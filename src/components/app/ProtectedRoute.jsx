import { useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getSession } from '../../lib/storage';

export function ProtectedRoute({ children }) {
  const { user, openSignUp } = useAuth();
  const location = useLocation();
  const prompted = useRef(false);

  // Fall back to a fresh session read in case context hasn't hydrated yet.
  const session = user || getSession();

  useEffect(() => {
    if (!session && !prompted.current) {
      prompted.current = true;
      openSignUp();
    }
  }, [session, openSignUp]);

  if (!session) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  return children;
}
