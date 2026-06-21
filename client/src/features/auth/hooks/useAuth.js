import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuthContext } from '@/context/AuthContext';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const context = useAuthContext();

  const submit = async (type, data) => {
    setLoading(true);
    try {
      if (type === 'login') {
        await context.login(data);
      } else {
        await context.register(data);
      }
      toast.success(type === 'login' ? 'Welcome back' : 'Your account is ready');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return { 
    login: (data) => submit('login', data), 
    register: (data) => submit('register', data), 
    loading 
  };
}
