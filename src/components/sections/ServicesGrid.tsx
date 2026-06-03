export function ServicesGrid() {
  const services = [
    { title: "UI/UX Design", desc: "Crafting intuitive, high-fidelity interfaces that prioritize user retention and aesthetic excellence." },
    { title: "Web Engineering", desc: "Building lightning-fast, highly scalable web applications using modern React and Node.js architectures." },
    { title: "E-commerce Systems", desc: "Custom headless commerce solutions designed for high-throughput and global payment routing." },
    { title: "Brand Identity", desc: "Developing cohesive digital brands that stand out in crowded corporate landscapes." },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Our<br/>Expertise.</h2>
        <p className="text-metric-gray max-w-sm text-lg leading-relaxed mb-2">
          Comprehensive digital solutions engineered for growth and massive scale.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, i) => (
          <div key={i} className="group bg-machined-gray p-10 rounded-3xl border border-white/5 hover:border-plasma-cyan/40 hover:bg-white/[0.02] transition-all duration-300">
            <div className="text-plasma-cyan text-xl mb-8 font-bold opacity-50 group-hover:opacity-100 transition-opacity">0{i + 1}</div>
            <h3 className="text-3xl font-bold mb-4 text-industrial-silver">{service.title}</h3>
            <p className="text-metric-gray leading-relaxed text-lg">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}