"use client";

import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-[var(--font-display)] font-medium tracking-wide transition-all duration-300 cursor-pointer border select-none";

    const sizes = {
      sm: "px-5 py-2.5 text-xs",
      md: "px-7 py-3.5 text-sm",
      lg: "px-9 py-4.5 text-sm",
    };

    const variants = {
      primary:
        "bg-[var(--accent)] text-[var(--bg-primary)] border-[var(--accent)] hover:bg-transparent hover:text-[var(--accent)] hover:shadow-[0_0_24px_var(--accent-glow)]",
      secondary:
        "bg-transparent text-[var(--text-primary)] border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
      ghost:
        "bg-transparent text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)]",
    };

    return (
      <button
        ref={ref}
        className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
