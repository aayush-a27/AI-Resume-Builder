import { createContext, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { authApi } from '@/features/auth/services/authApi';
import api from '@/lib/axios';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on mount
  useEffect(() => {
    const fetchUser = async () => {
      const token = Cookies.get('resumind_token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await api.get('/auth/me');
        setUser(response.data);
      } catch (error) {
        if (error?.status === 401 || error?.response?.status === 401) {
          Cookies.remove('resumind_token');
        }
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const login = async (data) => {
    const response = await authApi.login(data);
    Cookies.set('resumind_token', response.data.token, { expires: 7 }); // 7 days
    setUser(response.data.user);
    return response;
  };

  const register = async (data) => {
    const response = await authApi.register(data);
    Cookies.set('resumind_token', response.data.token, { expires: 7 });
    setUser(response.data.user);
    return response;
  };

  const logout = () => {
    Cookies.remove('resumind_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
