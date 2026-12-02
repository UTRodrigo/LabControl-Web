import { useEffect, useState } from 'react';

import { AuthContext } from './AuthContext';
import { setUnauthorizedHandler } from '../services/api';

import {
  login,
  register,
  getCurrentUser,
} from '../services/auth';

import {
  saveToken,
  getToken,
  removeToken,
} from '../utils/tokenStorage';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  setUnauthorizedHandler((failedToken) => {
    if (getToken() !== failedToken) return;

    removeToken();
    setToken(null);
    setUser(null);
  });

  return () => {
    setUnauthorizedHandler(null);
  };
}, []);

  // Restaurar sesión al cargar la página
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const savedToken = getToken();

        if (!savedToken) {
          return;
        }

        const response = await getCurrentUser(savedToken);

        setToken(savedToken);
        setUser(response.user);

      } catch (error) {
        console.error('Error al restaurar sesión:', error);

        removeToken();

      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Iniciar sesión
  const signIn = async (email, password) => {
    const response = await login(email, password);

    saveToken(response.token);

    setToken(response.token);
    setUser(response.user);
  };

  // Registrar usuario
  const signUp = async (userData) => {
    await register(userData);
  };

  // Cerrar sesión
  const signOut = () => {
    removeToken();

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}