export function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative">
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="32" height="32" rx="8" fill="#111111" />
          <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" stroke="#262626" />
          <path d="M11 10L7 16L11 22" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 10L25 16L21 22" stroke="#4ADE80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 8L14 24" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <span className="text-[17px] font-bold tracking-tight">
        Frontend<span className="text-primary">Ace</span>
      </span>
    </div>
  );
}
