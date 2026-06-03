"use client";

import { motion } from "framer-motion";

export function MetricHero() {
  const stats = [
    { label: "Projects Delivered", value: "250+" },
    { label: "Client Satisfaction", value: "98%" },
    { label: "Team Experts", value: "50+" },
  ];

  return (
    <section className="pt-40 pb-24 px-6 lg:px-8 max-w-7xl mx-auto w-full relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
        
        {/* Left: Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[0.95] tracking-tighter mb-8 text-industrial-silver">
            We Build <br />
            Digital <br />
            Experiences
          </h1>
          <p className="text-metric-gray text-lg md:text-xl max-w-lg leading-relaxed mb-10">
            From stunning websites to powerful apps, strategic marketing to creative designs — we transform your vision into reality with cutting-edge technology.
          </p>
          <button className="bg-electric-cobalt text-white px-8 py-4 rounded-full font-bold hover:bg-blue-600 transition-colors shadow-lg hover:shadow-electric-cobalt/25">
            Explore Our Work
          </button>
        </motion.div>

        {/* Right: Media & Badges */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 relative group bg-machined-gray">
            {/* Replace with your desk setup image */}
            <img 
              src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop" 
              alt="Workspace" 
              className="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
            />
            {/* Floating Badges */}
            <div className="absolute top-6 right-6 bg-void-charcoal/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-bold flex items-center gap-2 shadow-xl">
              <span className="text-plasma-cyan">📈</span> 98/100
            </div>
            <div className="absolute bottom-6 right-6 bg-void-charcoal/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-bold flex items-center gap-2 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Active
            </div>
            <div className="absolute bottom-6 left-6 bg-void-charcoal/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-bold text-metric-gray shadow-xl">
              React • Node • Cloud
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Metrics */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-12"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-2">
            <h2 className="text-4xl md:text-5xl font-bold text-industrial-silver">{stat.value}</h2>
            <p className="text-metric-gray text-sm font-medium tracking-wide">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}