export function SystemLogs() {
  const logs = [
    { title: "Reducing Database Latency: A Deep Dive into Edge Computing", cat: "ARCHITECTURE", date: "APR 2026" },
    { title: "The Psychology of Frictionless UI in Enterprise Dashboards", cat: "PRODUCT DESIGN", date: "MAR 2026" },
    { title: "Why We Architect Global E-commerce on Next.js", cat: "FRAMEWORKS", date: "FEB 2026" },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-4">// SYSTEM LOGS</h2>
          <h3 className="text-5xl md:text-6xl font-bold tracking-tighter text-industrial-silver">Engineering <br/>Insights.</h3>
        </div>
        <button className="hidden md:block text-plasma-cyan font-bold hover:text-white transition-colors uppercase tracking-widest text-sm">
          View All Logs &rarr;
        </button>
      </div>

      <div className="flex flex-col">
        {logs.map((log, i) => (
          <a key={i} href="#" className="group flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-white/5 hover:border-plasma-cyan transition-colors">
            <h4 className="text-3xl md:text-5xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors mb-4 md:mb-0 max-w-4xl tracking-tight leading-tight">
              {log.title}
            </h4>
            <div className="flex items-center gap-6 text-metric-gray font-mono text-sm shrink-0">
              <span className="tracking-widest">{log.cat}</span>
              <span className="w-1 h-1 bg-white/20 rounded-full" />
              <span>{log.date}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}