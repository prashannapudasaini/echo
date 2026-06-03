"use client";

import { motion } from "framer-motion";

export default function ServicesPage() {
  const phases = [
    {
      id: "PHASE_01",
      name: "Discovery & Architecture Blueprinting",
      desc: "We do not write code without a blueprint. We audit your current infrastructure, identify bottlenecks, and design a scalable database schema and system architecture document.",
      tech: ["System Audits", "Database Schema Design", "API Routing Maps"]
    },
    {
      id: "PHASE_02",
      name: "Core System Engineering",
      desc: "Building the engine. We deploy secure, scalable backends and blazing-fast frontends using enterprise-grade frameworks. Built for high-throughput and minimal latency.",
      tech: ["React / Next.js", "Node.js Microservices", "PostgreSQL / MongoDB"]
    },
    {
      id: "PHASE_03",
      name: "Deployment & Telemetry",
      desc: "Seamless transition to production. We configure global CDNs, setup CI/CD pipelines, and implement real-time telemetry to monitor system health post-launch.",
      tech: ["Vercel / AWS", "Zero-Downtime CI/CD", "Performance Monitoring"]
    }
  ];

  return (
    <main className="flex flex-col min-h-screen bg-void-charcoal pt-40 pb-20">
      
      {/* Services Hero */}
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-8">
            // OPERATIONAL CAPABILITIES
          </h1>
          <h2 className="text-6xl md:text-8xl font-bold text-industrial-silver leading-[0.9] tracking-tighter mb-10">
            End-to-End <br /> Platform Engineering.
          </h2>
          <p className="text-xl text-metric-gray leading-relaxed max-w-3xl">
            We operate as your dedicated engineering arm. From conceptual architecture to production deployment, we handle the complex technical execution so you can focus on scaling your business.
          </p>
        </motion.div>
      </section>

      {/* The Deployment Pipeline */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h3 className="text-3xl font-bold text-industrial-silver mb-16 border-b border-white/10 pb-8">The Deployment Pipeline</h3>
        
        <div className="flex flex-col gap-12">
          {phases.map((phase, i) => (
            <motion.div 
              key={phase.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col md:flex-row gap-8 md:gap-16 items-start group"
            >
              {/* Left Timeline Node */}
              <div className="w-full md:w-1/4 pt-2">
                <p className="font-mono text-plasma-cyan mb-2">{phase.id}</p>
                <div className="w-full h-[1px] bg-white/10 group-hover:bg-plasma-cyan/50 transition-colors" />
              </div>
              
              {/* Right Content */}
              <div className="w-full md:w-3/4 bg-machined-gray p-10 rounded-2xl border border-white/5 group-hover:border-white/20 transition-colors">
                <h4 className="text-3xl font-bold text-industrial-silver mb-4">{phase.name}</h4>
                <p className="text-metric-gray text-lg leading-relaxed mb-8 max-w-2xl">{phase.desc}</p>
                
                <div className="flex flex-wrap gap-3">
                  {phase.tech.map((t) => (
                    <span key={t} className="px-4 py-2 bg-void-charcoal border border-white/10 rounded-full text-xs font-mono text-industrial-silver">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SLA / Engagement Banner */}
      <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-gradient-to-br from-electric-cobalt/20 to-void-charcoal border border-electric-cobalt/30 p-12 md:p-16 rounded-3xl text-center">
          <h3 className="text-4xl font-bold text-industrial-silver mb-6 tracking-tighter">Looking for an Ongoing Engineering Partner?</h3>
          <p className="text-lg text-metric-gray max-w-2xl mx-auto mb-10">
            Beyond initial deployment, we offer high-tier SLAs (Service Level Agreements) for enterprise clients requiring continuous integration, security patching, and real-time scaling.
          </p>
          <a href="/contact" className="inline-flex items-center justify-center bg-white text-void-charcoal font-bold px-10 py-4 rounded-full transition-all hover:bg-plasma-cyan hover:scale-105">
            Request SLA Documentation
          </a>
        </div>
      </section>

    </main>
  );
}