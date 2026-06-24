import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  createUser,
  verifyUser,
  upsertOAuthUser,
  setSession,
  getSession,
  clearSession,
  getProgress,
  saveProgress,
} from '../lib/storage';

const AuthContext = createContext(null);

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function AuthProvider({ children }) {
  // modal: null | 'signin' | 'signup'
  const [modal, setModal] = useState(null);
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);
  const [toast, setToast] = useState(null);
  // optional callback to run after successful auth (e.g. navigate to /app)
  const [pendingRedirect, setPendingRedirect] = useState(null);

  // Restore session on load
  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser(session);
      setProgress(refreshStreak(getProgress(session.id), session.id));
    }
  }, []);

  function refreshStreak(p, userId) {
    const today = todayStr();
    if (p.lastActive !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const next = {
        ...p,
        streak: p.lastActive === yesterday ? (p.streak || 0) + 1 : 1,
        lastActive: today,
      };
      saveProgress(userId, next);
      return next;
    }
    return p;
  }

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast((t) => (t === message ? null : t)), 3500);
  }, []);

  const openSignIn = useCallback((redirect = null) => {
    setPendingRedirect(() => redirect);
    setModal('signin');
  }, []);

  const openSignUp = useCallback((redirect = null) => {
    setPendingRedirect(() => redirect);
    setModal('signup');
  }, []);

  const closeModal = useCallback(() => setModal(null), []);

  const finishAuth = useCallback(
    (account, greeting) => {
      const session = setSession(account);
      setUser(session);
      setProgress(refreshStreak(getProgress(session.id), session.id));
      setModal(null);
      showToast(greeting);
      const redirect = pendingRedirect;
      setPendingRedirect(null);
      if (typeof redirect === 'function') {
        setTimeout(redirect, 120);
      }
    },
    [pendingRedirect, showToast]
  );

  const signUp = useCallback(
    ({ name, email, password }) => {
      const account = createUser({ name, email, password });
      finishAuth(account, `Welcome to FrontendAce, ${account.name}! Your account is ready.`);
    },
    [finishAuth]
  );

  const signIn = useCallback(
    ({ email, password }) => {
      const account = verifyUser(email, password);
      finishAuth(account, `Welcome back, ${account.name}!`);
    },
    [finishAuth]
  );

  const oauthSignIn = useCallback(
    (provider) => {
      const account = upsertOAuthUser({
        name: provider + ' User',
        email: `${provider.toLowerCase()}.user@frontendace.dev`,
        provider,
      });
      finishAuth(account, `Signed in with ${provider}.`);
    },
    [finishAuth]
  );

  const signOut = useCallback(() => {
    clearSession();
    setUser(null);
    setProgress(null);
    showToast('You have been signed out.');
  }, [showToast]);

  // Update + persist progress for the logged-in user
  const updateProgress = useCallback(
    (updater) => {
      setProgress((prev) => {
        if (!user) return prev;
        const next = typeof updater === 'function' ? updater(prev) : updater;
        saveProgress(user.id, next);
        return next;
      });
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        modal,
        user,
        progress,
        toast,
        openSignIn,
        openSignUp,
        closeModal,
        signUp,
        signIn,
        oauthSignIn,
        signOut,
        showToast,
        updateProgress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
