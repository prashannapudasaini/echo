"use client";

import { useRef } from "react";
import { techStackData } from "@/data/stack";
import { useMousePosition } from "@/hooks/useMousePosition";
import { cn } from "@/lib/utils";

// Sub-component for individual cards to encapsulate mouse state
function SpotlightCard({ 
  children, 
  className 
}: { 
  children: React.ReactNode; 
  className?: string 
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition(cardRef);

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative overflow-hidden rounded-sm bg-machined-gray border border-white/5 group",
        className
      )}
    >
      {/* The Flashlight Gradient */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 240, 255, 0.1), transparent 40%)`,
        }}
      />
      
      {/* Hard border highlight that follows the mouse */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(300px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 240, 255, 0.4), transparent 40%)`,
          WebkitMaskImage: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px", // Border thickness
        }}
      />

      <div className="relative z-20 h-full p-8 flex flex-col justify-end">
        {children}
      </div>
    </div>
  );
}

export function TechBentoBox() {
  return (
    <section className="w-full relative py-20">
      
      {/* Section Header */}
      <div className="mb-16">
        <h2 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-4">
          // 03. Infrastructure
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-industrial-silver">
          The Engineering Stack
        </h3>
      </div>

      {/* The Dense Bento Grid (16px strict gap) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
        {techStackData.map((tech) => (
          <SpotlightCard key={tech.id} className={tech.colSpan}>
            <p className="font-mono text-metric-gray text-xs mb-2">
              {tech.type}
            </p>
            <h4 className="text-2xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors duration-300">
              {tech.name}
            </h4>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}