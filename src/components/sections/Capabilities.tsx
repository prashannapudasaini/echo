export function Capabilities() {
  const capabilities = [
    { title: "Scalable Platform Engineering", desc: "Lightning-fast, highly scalable web applications built on modern React and Next.js foundations. Engineered for instantaneous user interactions." },
    { title: "Mission-Critical Core Systems", desc: "Robust Node.js and SQL/NoSQL architectures. We build secure REST and GraphQL APIs that act as the unbreakable nervous system of your business." },
    { title: "High-Volume Commerce Engines", desc: "Custom headless commerce solutions. We bypass template limitations to engineer high-throughput transaction pipelines and global payment routing." },
    { title: "Operational Intelligence Platforms", desc: "Complex, multi-role administrative dashboards. We transform raw database telemetry into intuitive, high-fidelity interfaces for real-time decision-making." },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-4">// CAPABILITIES</h2>
          <h3 className="text-5xl md:text-6xl font-bold tracking-tighter text-industrial-silver">Infrastructure as <br/>an Advantage.</h3>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {capabilities.map((cap, i) => (
          <div key={i} className="group bg-machined-gray p-10 rounded-2xl border border-white/5 hover:border-plasma-cyan/40 hover:bg-white/[0.02] transition-all duration-300">
            <div className="text-plasma-cyan text-xl mb-8 font-mono opacity-50 group-hover:opacity-100 transition-opacity">0{i + 1}</div>
            <h4 className="text-2xl font-bold mb-4 text-industrial-silver">{cap.title}</h4>
            <p className="text-metric-gray leading-relaxed text-lg">{cap.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}