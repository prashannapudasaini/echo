"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ParallaxSection({ 
  children, 
  speed = 1,
  className 
}: { 
  children: React.ReactNode; 
  speed?: number;
  className?: string;
}) {
  const targetRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const yOffset = speed * 100;
      
      gsap.fromTo(targetRef.current, 
        { y: -yOffset }, 
        {
          y: yOffset,
          ease: "none",
          scrollTrigger: {
            trigger: targetRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          }
        }
      );
    }, targetRef);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div className="overflow-hidden w-full h-full">
      <div ref={targetRef} className={cn("w-full h-full", className)}>
        {children}
      </div>
    </div>
  );
}