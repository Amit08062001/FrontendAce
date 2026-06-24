import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Github, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/Button';
import { Logo } from './Logo';

export function AuthModal() {
  const { modal, closeModal, signUp, signIn, oauthSignIn, openSignIn, openSignUp } = useAuth();
  const isOpen = modal !== null;
  const mode = modal || 'signup';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setEmail('');
      setPassword('');
      setError('');
      setLoading(false);
    }
  }, [isOpen, mode]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeModal();
    if (isOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeModal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    // Simulate network latency, then run real (persisted) auth
    setTimeout(() => {
      try {
        if (mode === 'signup') {
          signUp({ name: name.trim(), email: email.trim(), password });
        } else {
          signIn({ email: email.trim(), password });
        }
      } catch (err) {
        setError(err.message || 'Something went wrong.');
        setLoading(false);
      }
    }, 600);
  };

  const handleOAuth = (provider) => {
    setLoading(true);
    setTimeout(() => oauthSignIn(provider), 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-2xl border border-border bg-card shadow-2xl shadow-black/60"
          >
            <div className="absolute -top-px left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <button
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:text-white hover:bg-white/5 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="p-7">
              <div className="flex flex-col items-center text-center">
                <Logo />
                <h2 className="mt-5 text-xl font-bold">
                  {mode === 'signup' ? 'Create your free account' : 'Welcome back'}
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  {mode === 'signup'
                    ? 'Start mastering frontend interviews in seconds.'
                    : 'Sign in to continue your progress.'}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button variant="secondary" type="button" disabled={loading} onClick={() => handleOAuth('GitHub')}>
                  <Github size={16} /> GitHub
                </Button>
                <Button variant="secondary" type="button" disabled={loading} onClick={() => handleOAuth('Google')}>
                  <svg width="15" height="15" viewBox="0 0 24 24"><path fill="#fff" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.8z"/><path fill="#fff" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23z" opacity=".7"/><path fill="#fff" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.6-2.8z" opacity=".5"/><path fill="#fff" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.4 9.1 5.4 12 5.4z" opacity=".8"/></svg>
                  Google
                </Button>
              </div>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-border" />
                <span className="text-2xs text-muted-dark uppercase tracking-wider">or</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === 'signup' && (
                  <Field icon={User} type="text" placeholder="Full name" value={name} onChange={setName} />
                )}
                <Field icon={Mail} type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
                <Field icon={Lock} type="password" placeholder="Password (min 6 chars)" value={password} onChange={setPassword} />

                {error && (
                  <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    {error}
                  </p>
                )}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                      Please wait...
                    </span>
                  ) : (
                    <>
                      {mode === 'signup' ? 'Create account' : 'Sign in'}
                      <ArrowRight size={16} />
                    </>
                  )}
                </Button>
              </form>

              {mode === 'signup' && (
                <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-2xs text-muted-dark">
                  {['No credit card', 'Free forever plan', 'Cancel anytime'].map((t) => (
                    <span key={t} className="flex items-center gap-1">
                      <Check size={12} className="text-primary" /> {t}
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-6 text-center text-sm text-muted">
                {mode === 'signup' ? (
                  <>
                    Already have an account?{' '}
                    <button onClick={() => openSignIn()} className="text-primary font-medium hover:underline">
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    New to FrontendAce?{' '}
                    <button onClick={() => openSignUp()} className="text-primary font-medium hover:underline">
                      Create an account
                    </button>
                  </>
                )}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ icon: Icon, type, placeholder, value, onChange }) {
  return (
    <div className="relative">
      <Icon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-dark" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-border bg-[#0D0D0D] pl-10 pr-3.5 text-sm text-white placeholder:text-muted-dark outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
