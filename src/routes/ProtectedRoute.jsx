import { Navigate } from 'react-router-dom';

import useAuth from '../features/auth/hooks/useAuth.js';
import Loading from '../shared/components/Loading.jsx';

function ProtectedRoute({ children }) {

  const { user, loading } = useAuth();

  if (loading) {
    return <Loading msg="Checking your session"/>;
  }
  
  if (!user) {
    return (
      <Navigate
        to="/login/student"
        replace
      />
    );
  }

  return children;

}

export default ProtectedRoute;