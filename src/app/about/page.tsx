"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  const principles = [
    { num: "01", title: "Systems Over Syntax", text: "We do not just write code; we design resilient data pipelines and scalable infrastructure that absorb operational complexity." },
    { num: "02", title: "Zero-Downtime Tolerance", text: "In modern business, software failure is not an option. We engineer systems with high availability and redundancy as default parameters." },
    { num: "03", title: "Frictionless Interfaces", text: "A powerful backend is useless if the human operator cannot navigate it. We bridge deep compute with high-fidelity, intuitive user experiences." }
  ];

  return (
    <main className="flex flex-col min-h-screen bg-void-charcoal pt-40 pb-20 overflow-hidden">
      
      {/* 1. About Hero */}
      <section className="py-20 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-8 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-plasma-cyan animate-pulse" />
            ECHOFORGE IDENTITY
          </h1>
          <h2 className="text-6xl md:text-8xl font-bold text-industrial-silver leading-[0.9] tracking-tighter mb-16">
            We engineer the <br/> systems that <br/> businesses rely on.
          </h2>
          <div className="grid md:grid-cols-2 gap-16 border-t border-white/10 pt-16">
            <p className="text-2xl text-industrial-silver leading-relaxed font-medium tracking-tight">
              EchoForge Labs was founded on a singular premise: software should never be the bottleneck. In an era where businesses are defined by their digital speed, poorly structured code is a massive operational liability.
            </p>
            <p className="text-lg text-metric-gray leading-relaxed">
              We are a specialized team of systems architects and product engineers dedicated to building robust, high-availability software. We don’t measure our success by lines of code, but by uptime, operational leverage, and transaction velocity. <strong className="text-white">We build assets, not just applications.</strong>
            </p>
          </div>
        </motion.div>
      </section>

      {/* 2. The Engineering Standard Grid */}
      <section className="py-32 px-6 lg:px-8 w-full border-y border-white/5 bg-machined-gray/30 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {principles.map((principle, i) => (
              <motion.div 
                key={principle.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col p-8 border border-white/5 bg-void-charcoal rounded-2xl hover:border-plasma-cyan/30 transition-colors"
              >
                <span className="text-plasma-cyan font-mono mb-8 text-2xl">{principle.num} //</span>
                <h4 className="text-2xl font-bold text-industrial-silver mb-4">{principle.title}</h4>
                <p className="text-metric-gray leading-relaxed">{principle.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Leadership (Founder Nodes) */}
      <section className="py-32 px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h3 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-4">// COMMAND NODES</h3>
        <h4 className="text-5xl md:text-6xl font-bold text-industrial-silver tracking-tighter mb-20">The Architects.</h4>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Prashanna */}
          <div className="group bg-machined-gray p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-colors flex flex-col md:flex-row gap-8 items-center">
            <div className="w-40 h-40 shrink-0 bg-void-charcoal border border-white/10 rounded-full relative overflow-hidden">
              <img src="/placeholder-prashanna.jpg" alt="Prashanna" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" />
            </div>
            <div>
              <h5 className="text-3xl font-bold text-industrial-silver mb-1">Prashanna</h5>
              <p className="text-plasma-cyan font-mono text-xs mb-4 uppercase tracking-widest bg-plasma-cyan/10 inline-block px-3 py-1 rounded-full">Principal Systems Architect</p>
              <p className="text-metric-gray text-sm leading-relaxed">
                Architecting the underlying nervous system. Focused on raw compute, scalable database routing, and zero-downtime infrastructure that refuses to break.
              </p>
            </div>
          </div>

          {/* Prasamsha */}
          <div className="group bg-machined-gray p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-colors flex flex-col md:flex-row gap-8 items-center">
            <div className="w-40 h-40 shrink-0 bg-void-charcoal border border-white/10 rounded-full relative overflow-hidden">
              <img src="/placeholder-prasamsha.jpg" alt="Prasamsha" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0" />
            </div>
            <div>
              <h5 className="text-3xl font-bold text-industrial-silver mb-1">Prasamsha</h5>
              <p className="text-electric-cobalt font-mono text-xs mb-4 uppercase tracking-widest bg-electric-cobalt/10 inline-block px-3 py-1 rounded-full">Head of Product Experience</p>
              <p className="text-metric-gray text-sm leading-relaxed">
                Engineering human-computer interaction. Translating deep compute and raw data into frictionless, high-fidelity environments for the end-user.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}