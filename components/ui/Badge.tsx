interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "glow";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variants = {
    default: "bg-indigo-500/10 text-indigo-300 border border-indigo-500/20",
    outline: "bg-transparent text-slate-400 border border-slate-700",
    glow: "bg-indigo-600/20 text-indigo-200 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-mono font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
