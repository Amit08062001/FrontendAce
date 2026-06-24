import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ListChecks,
  Code2,
  Brain,
  NotebookPen,
  FileSearch,
  Trophy,
  LogOut,
  X,
} from 'lucide-react';
import { Logo } from '../Logo';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';

const nav = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/practice', label: 'MCQ Practice', icon: ListChecks },
  { to: '/app/challenges', label: 'Coding Challenges', icon: Code2 },
  { to: '/app/interview', label: 'AI Interview', icon: Brain },
  { to: '/app/notes', label: 'Notes', icon: NotebookPen },
  { to: '/app/resume', label: 'Resume Analysis', icon: FileSearch },
  { to: '/app/progress', label: 'Progress', icon: Trophy },
];

export function AppSidebar({ open, onClose }) {
  const { user, signOut } = useAuth();

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-border bg-card transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-border">
          <NavLink to="/app"><Logo /></NavLink>
          <button className="lg:hidden text-muted hover:text-white" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-muted hover:text-white hover:bg-white/5'
                )
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-border p-3">
          <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary uppercase">
              {user?.name?.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{user?.name}</p>
              <p className="truncate text-2xs text-muted-dark">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut size={18} /> Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
