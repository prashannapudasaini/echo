"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => {
    const baseStyles = "font-mono px-8 py-4 rounded-sm transition-all flex items-center justify-center text-sm uppercase tracking-widest";
    
    const variants = {
      primary: "bg-electric-cobalt hover:bg-blue-700 text-white shadow-[0_0_20px_rgba(0,90,226,0.3)] hover:shadow-[0_0_30px_rgba(0,90,226,0.5)]",
      outline: "border border-white/20 hover:border-plasma-cyan hover:text-plasma-cyan text-industrial-silver bg-void-charcoal/50 backdrop-blur-sm",
      ghost: "text-metric-gray hover:text-plasma-cyan hover:bg-white/5",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";