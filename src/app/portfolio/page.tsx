"use client";

import { motion } from "framer-motion";
import { MetricHero } from "@/components/sections/MetricHero";
import { Capabilities } from "@/components/sections/Capabilities";
import { Deployments } from "@/components/sections/Deployments";
import { SystemLogs } from "@/components/sections/SystemLogs";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-void-charcoal relative overflow-hidden">
      
      {/* 1. The 3D Hero */}
      <MetricHero />

      {/* 2. Telemetry Banner (Clean, no grid behind it) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full border-y border-white/5 bg-machined-gray/80 backdrop-blur-md py-10 relative z-10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="flex flex-col gap-2 group cursor-default">
            <span className="text-4xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors duration-500">&lt; 50ms</span>
            <span className="text-xs font-mono text-metric-gray uppercase tracking-widest">Avg API Latency</span>
          </div>
          <div className="flex flex-col gap-2 group cursor-default">
            <span className="text-4xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors duration-500">99.99%</span>
            <span className="text-xs font-mono text-metric-gray uppercase tracking-widest">Target Uptime</span>
          </div>
          <div className="flex flex-col gap-2 group cursor-default">
            <span className="text-4xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors duration-500">Zero</span>
            <span className="text-xs font-mono text-metric-gray uppercase tracking-widest">Downtime Deployment</span>
          </div>
        </div>
      </motion.div>

      {/* 3. The Philosophy (Clean, minimal glow) */}
      <section className="py-40 px-6 lg:px-8 max-w-5xl mx-auto text-center relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-cobalt/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-8 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-plasma-cyan/50" />
            OUR LOGIC
            <span className="w-8 h-[1px] bg-plasma-cyan/50" />
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold text-industrial-silver leading-[1.1] tracking-tighter mb-10">
            Code is a commodity. <br /> Architecture is an asset.
          </h3>
          <p className="text-xl text-metric-gray leading-relaxed max-w-3xl mx-auto font-medium">
            While others build fragile prototypes, we forge resilient, highly scalable digital infrastructure designed for the rigors of real-world operations. We bridge the gap between complex business logic and flawless technical execution.
          </p>
        </motion.div>
      </section>

      {/* 4. Core Grid Sections */}
      <Capabilities />
      <Deployments />
      <SystemLogs />

      {/* 5. Terminal Pre-Footer CTA */}
      <section className="py-40 px-6 lg:px-8 max-w-7xl mx-auto w-full text-center border-t border-white/5 relative z-10">
        <h2 className="text-5xl md:text-7xl font-bold text-industrial-silver mb-8 tracking-tighter">
          Your software should accelerate your business, not constrain it.
        </h2>
        <p className="text-xl text-metric-gray mb-12 max-w-2xl mx-auto">
          Partner with EchoForge Labs to architect your next phase of scale.
        </p>
        <a href="/contact" className="inline-flex items-center justify-center bg-industrial-silver text-void-charcoal font-bold px-12 py-5 rounded-full transition-all hover:bg-plasma-cyan hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-105">
          Initialize Contact
        </a>
      </section>
    </main>
  );
}