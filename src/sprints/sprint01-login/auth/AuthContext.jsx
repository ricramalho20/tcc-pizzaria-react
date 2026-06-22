import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const storageKey = 'pizzaria-user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const value = useMemo(() => ({
    user,
    login: (nextUser) => {
      setUser(nextUser);
      localStorage.setItem(storageKey, JSON.stringify(nextUser));
      localStorage.setItem('pizzaria-token', nextUser.token || 'local-token');
    },
    logout: () => {
      setUser(null);
      localStorage.removeItem(storageKey);
      localStorage.removeItem('pizzaria-token');
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
}
