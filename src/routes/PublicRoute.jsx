import { Navigate } from "react-router-dom";

import useAuth from "../features/auth/hooks/useAuth.js";
import Loading from '../shared/components/Loading.jsx';

function PublicRoute({ children }) {
  
  const { user, loading } = useAuth();
  
  if (loading) {
    return <Loading/>;
  }
  
  if (user) {
    return(
      <Navigate to="/dashboard" replace/>
    );
  }
  
  return children;
  
}

export default PublicRoute;