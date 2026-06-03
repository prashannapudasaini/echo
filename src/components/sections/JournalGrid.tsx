export function JournalGrid() {
  const posts = [
    { title: "The Psychology of Dark Mode in Enterprise Software", cat: "Design", date: "Apr 22" },
    { title: "Why We Chose Next.js for Global E-commerce", cat: "Engineering", date: "Apr 15" },
    { title: "Reducing Latency: A Deep Dive into Edge Computing", cat: "Architecture", date: "Mar 30" },
  ];

  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-8">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Journal.</h2>
        <button className="hidden md:block text-plasma-cyan font-bold hover:text-white transition-colors uppercase tracking-widest text-sm">
          View All &rarr;
        </button>
      </div>

      <div className="flex flex-col">
        {posts.map((post, i) => (
          <a key={i} href="#" className="group flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-white/5 hover:border-plasma-cyan transition-colors">
            <h3 className="text-3xl md:text-5xl font-bold text-industrial-silver group-hover:text-plasma-cyan transition-colors mb-4 md:mb-0 max-w-4xl tracking-tight leading-tight">
              {post.title}
            </h3>
            <div className="flex items-center gap-6 text-metric-gray font-medium shrink-0">
              <span className="uppercase tracking-widest text-sm">{post.cat}</span>
              <span className="w-1 h-1 bg-white/20 rounded-full" />
              <span className="text-sm">{post.date}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}