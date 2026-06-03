export function Deployments() {
  const projects = [
    { 
      name: "Everest Taekwondo", 
      metric: "Global Registration Synced in <1.2s",
      tags: ["Global User Sync", "Role-Based Access", "Node.js"], 
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
    },
    { 
      name: "Arunodaya Distillery", 
      metric: "Reduced Manual Processing Workload by 40%",
      tags: ["Supply Chain Telemetry", "Prisma", "Automation"], 
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <h2 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-4">// DEPLOYMENTS</h2>
      <h3 className="text-5xl md:text-6xl font-bold tracking-tighter text-industrial-silver mb-16">Systems in <br/>Production.</h3>
      
      <div className="flex flex-col gap-20">
        {projects.map((project, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-machined-gray border border-white/5 mb-8 relative">
              <img 
                src={project.img} 
                alt={project.name}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transform"
              />
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h4 className="text-3xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors mb-2">{project.name}</h4>
                <p className="text-electric-cobalt font-mono text-sm">{project.metric}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-white/10 text-xs font-mono text-metric-gray bg-void-charcoal">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-start">
        <button className="text-plasma-cyan font-bold hover:text-white transition-colors uppercase tracking-widest text-sm underline underline-offset-8">
          Explore Full Architecture &rarr;
        </button>
      </div>
    </section>
  );
}