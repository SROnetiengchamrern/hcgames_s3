import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setReady(true);
      return;
    }
    api.me()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const value = useMemo(() => ({
    user,
    ready,
    setUser,
    authOpen,
    authTab,
    toast,
    openAuth(tab = 'login') {
      setAuthTab(tab);
      setAuthOpen(true);
    },
    closeAuth() {
      setAuthOpen(false);
    },
    notify(message, tone = 'ok') {
      setToast({ message, tone, id: Date.now() });
    },
    logout() {
      localStorage.removeItem('token');
      setUser(null);
      setToast({ message: 'Signed out', tone: 'ok', id: Date.now() });
    },
  }), [user, ready, authOpen, authTab, toast]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
