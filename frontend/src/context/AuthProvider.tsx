import { ReactNode, useEffect } from 'react';
import { useAuthStore } from './authStore';
import { apiService } from '@/services/api';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { token, setUser, setLoading } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        setLoading(true);
        try {
          const user = await apiService.getCurrentUser();
          if (user) {
            setUser(user);
          }
        } catch (error) {
          console.error('Failed to load user:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    initAuth();
  }, [token, setUser, setLoading]);

  return <>{children}</>;
};
