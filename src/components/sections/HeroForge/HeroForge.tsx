"use client";

import dynamic from "next/dynamic";

// IMPORTANT: client-only canvas (fixes hydration mismatch)
const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
});

export function HeroForge() {
  return (
    <section className="relative w-full h-screen min-h-[800px] flex items-center overflow-hidden">
      
      {/* 3D Background (client-only) */}
      <div className="absolute inset-0 z-0">
        <SceneCanvas />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col items-start pointer-events-none">
        <div className="max-w-3xl pointer-events-auto">
          
          <p className="font-mono text-plasma-cyan text-sm mb-6 tracking-widest uppercase">
            EchoForge Labs
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-industrial-silver leading-tight mb-6 tracking-tight">
            Engineering Scalable <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cobalt to-plasma-cyan">
              Digital Systems
            </span>{" "}
            <br />
            for the Real World.
          </h1>

          <p className="text-lg md:text-xl text-metric-gray mb-10 max-w-2xl leading-relaxed">
            Moving beyond simple websites to build high-performance e-commerce, management systems, and custom software architecture.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-electric-cobalt hover:bg-blue-700 text-white font-mono px-8 py-4 rounded-sm transition-all">
              Explore Infrastructure
            </button>

            <button className="border border-white/20 hover:border-plasma-cyan text-industrial-silver font-mono px-8 py-4 rounded-sm transition-all">
              Initialize Contact
            </button>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-void-charcoal to-transparent z-10 pointer-events-none" />
    </section>
  );
}