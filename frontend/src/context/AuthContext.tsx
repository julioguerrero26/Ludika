/**
 * @file Contexto de autenticación de Ludika.
 *
 * Expone el usuario autenticado, su estado de sesión y las acciones de
 * inicio de sesión, registro y cierre de sesión. La sesión se recupera al
 * montar la aplicación a partir del token guardado en `localStorage` y se
 * valida contra el backend mediante `api.getProfile()`.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { api } from '../services/api';

/**
 * Contrato del valor que publica {@link AuthContext}.
 *
 * Agrupa el estado de la sesión (`user`, `isAuthenticated`, `isLoading`) y las
 * funciones que permiten modificarla.
 */
interface AuthContextType {
  /** Usuario autenticado actualmente, o `null` si no hay sesión. */
  user: User | null;
  /** Atajo derivado de `user`: indica si existe un usuario con sesión activa. */
  isAuthenticated: boolean;
  /** `true` mientras se intenta recuperar la sesión inicial desde el token. */
  isLoading: boolean;
  /** Inicia sesión con las credenciales indicadas y guarda el usuario resultante. */
  login: (credentials: { email: string; password: string }) => Promise<void>;
  /** Registra un nuevo usuario y guarda el usuario resultante. */
  register: (userData: any) => Promise<void>;
  /** Cierra la sesión en el backend y limpia el usuario del contexto. */
  logout: () => void;
}

/**
 * Contexto interno de autenticación.
 *
 * Se inicializa en `undefined` para poder detectar, en {@link useAuth}, si el
 * hook se está usando fuera de un {@link AuthProvider}.
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Proveedor del contexto de autenticación.
 *
 * Mantiene el usuario y el estado de carga, restaura la sesión existente al
 * montarse y ofrece las operaciones de login, registro y logout al árbol de
 * componentes. Debe envolver a cualquier componente que use {@link useAuth}.
 *
 * @param props.children Componentes que podrán consumir el contexto.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  /** Usuario autenticado; `null` cuando no hay sesión. */
  const [user, setUser] = useState<User | null>(null);
  /** Indica que la comprobación inicial del token aún no ha terminado. */
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Restaura la sesión al montar el proveedor: si existe un token guardado,
   * pide el perfil al backend. Si la petición falla, elimina el token y deja
   * al usuario sin sesión. En ambos casos marca el fin de la carga.
   */
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('trivia_token');
      if (token) {
        try {
          const profile = await api.getProfile();
          setUser(profile as any);
        } catch {
          localStorage.removeItem('trivia_token');
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Autentica al usuario con email y contraseña delegando en la API y
   * almacena el usuario devuelto en el estado del contexto.
   */
  const login = async (credentials: { email: string; password: string }) => {
    const res = await api.login(credentials);
    setUser(res.user);
  };

  /**
   * Registra una nueva cuenta delegando en la API y guarda el usuario
   * devuelto como sesión activa.
   */
  const register = async (userData: any) => {
    const res = await api.register(userData);
    setUser(res.user);
  };

  /**
   * Cierra la sesión en el backend y limpia el usuario del contexto para que
   * `isAuthenticated` pase a `false`.
   */
  const logout = () => {
    api.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook para consumir el contexto de autenticación.
 *
 * Devuelve el usuario, el estado de la sesión y las acciones de login,
 * registro y logout publicadas por {@link AuthProvider}.
 *
 * @throws Error si se usa fuera de un {@link AuthProvider}.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

