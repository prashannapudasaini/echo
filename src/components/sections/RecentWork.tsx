export function RecentWork() {
  const projects = [
    { name: "Everest Taekwondo", tags: ["Web App", "Node.js", "Global Sync"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" },
    { name: "Arunodaya Distillery", tags: ["Dashboard", "Prisma", "Supply Chain"], img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" }
  ];

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-16">Selected<br/>Works.</h2>
      
      <div className="flex flex-col gap-20">
        {projects.map((project, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden bg-machined-gray border border-white/5 mb-8 relative">
              <img 
                src={project.img} 
                alt={project.name}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-void-charcoal/20 group-hover:bg-transparent transition-colors duration-700" />
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="text-3xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors">{project.name}</h3>
              <div className="flex gap-3">
                {project.tags.map(tag => (
                  <span key={tag} className="px-4 py-2 rounded-full border border-white/10 text-sm text-metric-gray bg-machined-gray">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}