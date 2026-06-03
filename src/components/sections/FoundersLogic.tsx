"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type HoverState = "none" | "engineer" | "experience";

export function FoundersLogic() {
  const [hovered, setHovered] = useState<HoverState>("none");

  return (
    <section className="w-full relative py-32 border-t border-white/5 bg-void-charcoal overflow-hidden">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full mb-16 relative z-20 pointer-events-none">
        <h2 className="text-sm font-mono text-metric-gray tracking-widest uppercase mb-4">
          // 04. Leadership
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-industrial-silver">
          The Founders&apos; Logic
        </h3>
      </div>

      {/* The Split Pane Interactive Container */}
      <div 
        className="max-w-7xl mx-auto w-full flex flex-col md:flex-row border border-white/10 relative z-10 min-h-[600px] bg-machined-gray group"
        onMouseLeave={() => setHovered("none")}
      >
        
        {/* ==========================================
            PANE 1: PRASHANNA | THE ENGINEERING LEAD
           ========================================== */}
        <div 
          className="w-full md:w-1/2 relative p-12 flex flex-col justify-end border-b md:border-b-0 md:border-r border-white/10 transition-colors duration-500 overflow-hidden"
          onMouseEnter={() => setHovered("engineer")}
        >
          {/* Engineering Background Effect: Strict Terminal Grid */}
          <AnimatePresence>
            {hovered === "engineer" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 z-0"
              >
                {/* Dense Monospace Grid Pattern */}
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: 'radial-gradient(#8B949E 1px, transparent 1px)',
                    backgroundSize: '12px 12px'
                  }}
                />
                <div className="absolute top-8 right-8 text-xs font-mono text-metric-gray opacity-50 flex flex-col items-end">
                  <span>INIT SYNC... OK</span>
                  <span>LOAD LATENCY: 12ms</span>
                  <span>CPU THREADS: 16 MAX</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative z-10 transition-transform duration-500 transform group-hover:translate-y-0 translate-y-4">
            <span className="inline-block px-3 py-1 bg-void-charcoal border border-white/10 text-xs font-mono mb-6 text-electric-cobalt">
              Full-Stack Architect
            </span>
            <h4 className="text-3xl font-bold text-industrial-silver mb-2">
              Prashanna
            </h4>
            <p className="text-metric-gray leading-relaxed max-w-sm">
              Architecting the underlying nervous system. Focused on raw compute, scalable database routing, and zero-downtime infrastructure that refuses to break under pressure.
            </p>
          </div>
        </div>

        {/* ==========================================
            PANE 2: PRASAMSHA | THE EXPERIENCE LEAD
           ========================================== */}
        <div 
          className="w-full md:w-1/2 relative p-12 flex flex-col justify-end overflow-hidden"
          onMouseEnter={() => setHovered("experience")}
        >
          {/* Experience Background Effect: Fluid Glassmorphism */}
          <AnimatePresence>
            {hovered === "experience" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0 z-0"
              >
                {/* Glowing Plasma Orbs */}
                <motion.div 
                  animate={{ 
                    x: [0, 20, -20, 0], 
                    y: [0, -20, 20, 0],
                    scale: [1, 1.1, 0.9, 1] 
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-32 -right-32 w-96 h-96 bg-plasma-cyan rounded-full mix-blend-screen filter blur-[120px] opacity-20"
                />
                <motion.div 
                  animate={{ 
                    x: [0, -30, 30, 0], 
                    y: [0, 30, -30, 0] 
                  }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-32 -left-32 w-96 h-96 bg-electric-cobalt rounded-full mix-blend-screen filter blur-[100px] opacity-20"
                />
                {/* Glass overlay */}
                <div className="absolute inset-0 bg-machined-gray/40 backdrop-blur-[2px]" />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative z-10 transition-transform duration-500 transform group-hover:translate-y-0 translate-y-4">
            <span className="inline-block px-3 py-1 bg-void-charcoal border border-white/10 text-xs font-mono mb-6 text-plasma-cyan">
              UI/UX Specialist
            </span>
            <h4 className="text-3xl font-bold text-industrial-silver mb-2">
              Prasamsha
            </h4>
            <p className="text-metric-gray leading-relaxed max-w-sm">
              Engineering human-computer interaction. Focused on micro-animations, kinetic weight, and visual hierarchies that transform complex data into intuitive, high-fidelity environments.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}