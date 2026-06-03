"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface BlueprintRevealProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  delay?: number;
}

export function BlueprintReveal({ 
  children, 
  className, 
  borderColor = "#00F0FF",
  delay = 0
}: BlueprintRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Draw border
      gsap.fromTo(
        ".blueprint-svg-path",
        { strokeDasharray: 2000, strokeDashoffset: 2000 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          delay: delay,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        }
      );

      // Reveal content
      gsap.fromTo(
        ".blueprint-inner-content",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: delay + 0.4,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={containerRef} className={cn("relative group", className)}>
      <svg 
        className="absolute inset-0 w-full h-full pointer-events-none z-0" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect 
          x="1" y="1" 
          width="calc(100% - 2px)" height="calc(100% - 2px)" 
          fill="none" 
          stroke={borderColor} 
          strokeWidth="1" 
          strokeOpacity="0.4"
          className="blueprint-svg-path"
        />
      </svg>
      <div className="blueprint-inner-content relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}