import { createContext, useEffect, useState} from 'react';

import {
  login as LoginRequest,
  logout as LogoutRequest,
  signup as SignupRequest,
  getCurrentUser
} from '../../../api/authApi.js';

export const AuthContext = createContext(null);

function AuthProvider({ children }) {
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const checkAuth = async () => {
    
    try {
      const response = await getCurrentUser();
      setUser(response.data.user);
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
    
  }
  
  useEffect(() => {
    checkAuth();
  }, [])
  
  const login = async (formData) => {
    await LoginRequest(formData);
    
    await checkAuth();
  }
  
  const logout = async () => {
    await LogoutRequest();
    setUser(null);
  }
  
  const signup = async (formData) => {
    return await SignupRequest(formData);
  }
  
  return (
    
    <AuthContext.Provider value={{
      user, loading, login, logout, signup
    }}>
      {children}
    </AuthContext.Provider>
    
  )
  
}

export default AuthProvider;