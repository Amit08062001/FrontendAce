import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Menu, Flame, ArrowLeft } from 'lucide-react';
import { AppSidebar } from './AppSidebar';
import { useAuth } from '../../context/AuthContext';

export function AppLayout() {
  const [open, setOpen] = useState(false);
  const { progress } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <AppSidebar open={open} onClose={() => setOpen(false)} />
        <div className="flex-1 min-w-0">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-background/80 px-4 sm:px-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <button className="lg:hidden text-white" onClick={() => setOpen(true)} aria-label="Open menu">
                <Menu size={22} />
              </button>
              <Link to="/" className="flex items-center gap-1.5 text-sm text-muted hover:text-white transition-colors">
                <ArrowLeft size={15} /> <span className="hidden sm:inline">Back to site</span>
              </Link>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-400">
              <Flame size={14} /> {progress?.streak || 1} day streak
            </div>
          </header>
          <main className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
