"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface XRayToggleProps {
  projectName: string;
  metric: string;
  frontEndImage: string; // URL to the dashboard mockup
  backEndCode: string;   // The schema snippet
}

export function XRayToggle({ projectName, metric, frontEndImage, backEndCode }: XRayToggleProps) {
  const [isXRay, setIsXRay] = useState(false);

  return (
    <div className="flex flex-col md:flex-row gap-8 w-full items-stretch">
      
      {/* 40% Width: The Metric & Control */}
      <div className="w-full md:w-2/5 flex flex-col justify-between bg-machined-gray p-8 border border-white/5 relative overflow-hidden group">
        <div>
          <p className="font-mono text-plasma-cyan text-sm mb-4 tracking-widest uppercase">System Metric</p>
          <h3 className="text-3xl font-bold mb-2">{projectName}</h3>
          <p className="text-5xl font-mono font-light text-industrial-silver mb-8">
            {metric}
          </p>
        </div>

        {/* The Toggle Switch */}
        <div className="flex items-center gap-4 bg-void-charcoal p-2 w-fit border border-white/10 rounded-sm">
          <button 
            onClick={() => setIsXRay(false)}
            className={cn(
              "px-4 py-2 font-mono text-sm transition-colors",
              !isXRay ? "bg-electric-cobalt text-white" : "text-metric-gray hover:text-white"
            )}
          >
            Interface
          </button>
          <button 
            onClick={() => setIsXRay(true)}
            className={cn(
              "px-4 py-2 font-mono text-sm transition-colors",
              isXRay ? "bg-plasma-cyan text-void-charcoal font-bold" : "text-metric-gray hover:text-white"
            )}
          >
            Infrastructure
          </button>
        </div>
      </div>

      {/* 60% Width: The Visualizer */}
      <div className="w-full md:w-3/5 min-h-[400px] relative bg-void-charcoal border border-white/5 overflow-hidden">
        <AnimatePresence mode="wait">
          {!isXRay ? (
            <motion.div
              key="frontend"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 w-full h-full p-4"
            >
              {/* Replace with next/image in production */}
              <div 
                className="w-full h-full bg-cover bg-center rounded-sm"
                style={{ backgroundImage: `url(${frontEndImage})` }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="backend"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 w-full h-full p-8 bg-[#0d1117] overflow-auto"
            >
              <pre className="font-mono text-sm text-[#c9d1d9]">
                <code>{backEndCode}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}