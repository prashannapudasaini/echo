import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "cyan" | "cobalt" | "none";
}

export function BentoCard({ children, className, glowColor = "none" }: BentoCardProps) {
  return (
    <div className={cn(
      "relative bg-machined-gray border border-white/5 p-8 rounded-sm overflow-hidden group transition-colors hover:border-white/10",
      className
    )}>
      {glowColor !== "none" && (
        <div className={cn(
          "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none",
          glowColor === "cyan" ? "bg-plasma-cyan" : "bg-electric-cobalt"
        )} />
      )}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
}