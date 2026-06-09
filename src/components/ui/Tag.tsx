interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-[var(--font-display)] font-medium tracking-widest uppercase text-[var(--accent)] border border-[var(--border-accent)] bg-[var(--accent-glow)] ${className}`}
    >
      {children}
    </span>
  );
}
