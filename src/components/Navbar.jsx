import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'AI Interview', href: '#interview' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { user, openSignIn, openSignUp, signOut } = useAuth();
  const navigate = useNavigate();

  const goToApp = () => navigate('/app');
  const handleGetStarted = () => openSignUp(() => navigate('/app'));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div className="mx-auto max-w-7xl px-5">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 transition-all duration-300',
            scrolled
              ? 'glass-strong h-14 shadow-xl shadow-black/40'
              : 'h-14 bg-transparent'
          )}
        >
          <a href="#top"><Logo /></a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 text-sm text-muted hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Button variant="ghost" size="sm" onClick={goToApp}>
                  <LayoutDashboard size={15} /> Dashboard
                </Button>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary uppercase">
                    {user.name.slice(0, 1)}
                  </span>
                  <span className="text-sm text-white">{user.name.split(' ')[0]}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={signOut}>
                  <LogOut size={15} /> Sign out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => openSignIn(() => navigate('/app'))}>Sign in</Button>
                <Button size="sm" onClick={handleGetStarted}>Get started</Button>
              </>
            )}
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-4 flex flex-col gap-1 shadow-xl">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm text-muted hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 mt-2 pt-3 border-t border-border">
              {user ? (
                <>
                  <div className="flex items-center gap-2 px-1 py-1.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary uppercase">
                      {user.name.slice(0, 1)}
                    </span>
                    <span className="text-sm text-white">{user.name}</span>
                  </div>
                  <Button size="sm" onClick={() => { goToApp(); setOpen(false); }}>
                    <LayoutDashboard size={15} /> Go to dashboard
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => { signOut(); setOpen(false); }}>
                    <LogOut size={15} /> Sign out
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="secondary" size="sm" onClick={() => { openSignIn(() => navigate('/app')); setOpen(false); }}>Sign in</Button>
                  <Button size="sm" onClick={() => { handleGetStarted(); setOpen(false); }}>Get started</Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
