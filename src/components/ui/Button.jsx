import { cn } from '../../lib/utils';

const variants = {
  primary:
    'bg-primary text-black font-semibold hover:bg-primary-light shadow-[0_0_24px_-6px_rgba(34,197,94,0.6)] hover:shadow-[0_0_36px_-4px_rgba(34,197,94,0.75)]',
  secondary:
    'bg-[#1A1A1A] text-white border border-border hover:bg-card-hover hover:border-border-light',
  ghost: 'bg-transparent text-muted hover:text-white hover:bg-white/5',
  outline:
    'bg-transparent text-white border border-border hover:border-primary/60 hover:bg-primary/5',
};

const sizes = {
  sm: 'h-9 px-3.5 text-sm rounded-lg gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-13 px-7 text-base rounded-xl gap-2.5 py-3.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
