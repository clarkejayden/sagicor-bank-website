import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('sagicor_auth') === 'true'
  );
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('sagicor_user');
    return stored ? JSON.parse(stored) : { name: 'John Anderson', avatar: 12 };
  });

  const login = useCallback((username) => {
    setIsAuthenticated(true);
    setUser({ name: username || 'John Anderson', avatar: 12 });
    sessionStorage.setItem('sagicor_auth', 'true');
    sessionStorage.setItem(
      'sagicor_user',
      JSON.stringify({ name: username || 'John Anderson', avatar: 12 })
    );
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('sagicor_auth');
    sessionStorage.removeItem('sagicor_user');
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
