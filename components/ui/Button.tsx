"use client";

import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-sans font-medium tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 hover:scale-[1.02] active:scale-[0.98]",
        {
          primary:
            "bg-gold text-slate hover:bg-gold/90 focus-visible:ring-gold",
          outline:
            "border border-current bg-transparent hover:bg-white/10 focus-visible:ring-cream",
          ghost: "bg-transparent hover:bg-sand focus-visible:ring-gold",
        }[variant],
        {
          sm: "px-4 py-2 text-sm rounded-md",
          md: "px-6 py-3 text-base rounded-md",
          lg: "px-8 py-4 text-lg rounded-md",
        }[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
