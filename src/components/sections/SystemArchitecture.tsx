"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { architectureData } from "@/data/services";
import { cn } from "@/lib/utils";

// Register GSAP Plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function SystemArchitecture() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Draw the Blueprint Borders
      gsap.fromTo(
        ".blueprint-path",
        { strokeDasharray: 2000, strokeDashoffset: 2000 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );

      // 2. Snap the Content into place with Kinetic Weight
      gsap.fromTo(
        ".blueprint-content",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)", // Heavy spring tension
          delay: 0.5, // Wait for borders to partially draw
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <section ref={sectionRef} className="w-full relative">
      
      {/* Section Header */}
      <div className="mb-16">
        <h2 className="text-sm font-mono text-electric-cobalt tracking-widest uppercase mb-4">
          // 01. Capabilities
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-industrial-silver">
          System Architecture
        </h3>
      </div>

      {/* The 8pt Engineered Grid */}
      <div 
        ref={gridRef}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {architectureData.map((sys, index) => (
          <div 
            key={sys.id} 
            className="group relative bg-machined-gray min-h-[400px] p-8 flex flex-col justify-between overflow-hidden"
          >
            {/* The SVG Blueprint Border */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect 
                x="2" y="2" 
                width="calc(100% - 4px)" height="calc(100% - 4px)" 
                fill="none" 
                stroke={sys.highlight === 'plasma-cyan' ? '#00F0FF' : sys.highlight === 'electric-cobalt' ? '#005AE2' : '#ffffff'} 
                strokeWidth="1" 
                strokeOpacity="0.3"
                className="blueprint-path"
              />
              {/* Corner crosshairs for industrial vibe */}
              <path d="M 0 10 L 20 10 M 10 0 L 10 20" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            </svg>

            {/* The Content Payload */}
            <div className="blueprint-content relative z-10">
              <span className="inline-block px-3 py-1 bg-void-charcoal border border-white/10 text-xs font-mono mb-6">
                {sys.category}
              </span>
              
              <h4 className="text-2xl font-bold text-industrial-silver mb-2">
                {sys.impact}
              </h4>
              
              <p className="text-metric-gray text-sm leading-relaxed mb-8">
                {sys.description}
              </p>
            </div>

            {/* Metrics & Tech Stack */}
            <div className="blueprint-content relative z-10 border-t border-white/10 pt-6 mt-auto">
              <p className="font-mono text-plasma-cyan text-sm mb-4">
                &gt; {sys.metric}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {sys.tech.map((tech) => (
                  <span 
                    key={tech} 
                    className="text-xs font-mono text-metric-gray bg-void-charcoal px-2 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Hover Glow Effect */}
            <div 
              className={cn(
                "absolute top-0 right-0 w-32 h-32 blur-[100px] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none",
                sys.highlight === 'plasma-cyan' ? "bg-plasma-cyan" : "bg-electric-cobalt"
              )} 
            />
          </div>
        ))}
      </div>
    </section>
  );
}