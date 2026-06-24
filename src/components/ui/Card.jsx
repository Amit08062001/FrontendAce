import { cn } from '../../lib/utils';

export function Card({ children, className, hover = false }) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card',
        hover &&
          'transition-all duration-300 hover:border-border-light hover:bg-card-hover',
        className
      )}
    >
      {children}
    </div>
  );
}
