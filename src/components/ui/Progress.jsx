import { cn } from '../../lib/utils';

export function Progress({ value, className, tone = 'primary' }) {
  const colors = {
    primary: 'from-primary-light to-primary',
    amber: 'from-amber-400 to-amber-500',
    blue: 'from-blue-400 to-blue-500',
  };
  return (
    <div className={cn('h-2 w-full rounded-full bg-white/[0.06] overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-700', colors[tone])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
