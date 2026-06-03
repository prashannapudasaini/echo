export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-void-charcoal pt-16 pb-8 relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
        
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 bg-plasma-cyan" />
            <span className="font-bold text-lg tracking-tight text-industrial-silver">
              EchoForge<span className="text-electric-cobalt">.</span>
            </span>
          </div>
          <p className="text-metric-gray text-sm font-mono mb-2">
            SYSTEM STATUS: <span className="text-green-500">ONLINE</span>
          </p>
          <p className="text-metric-gray text-xs font-mono">
            &copy; {currentYear} EchoForge Labs. All rights reserved.
          </p>
        </div>

        <div className="flex gap-12 font-mono text-sm">
          <div className="flex flex-col gap-2">
            <span className="text-industrial-silver font-bold mb-2 uppercase text-xs tracking-widest border-b border-white/10 pb-2">Index</span>
            <a href="#" className="text-metric-gray hover:text-plasma-cyan transition-colors">Architecture</a>
            <a href="#" className="text-metric-gray hover:text-plasma-cyan transition-colors">Portfolio</a>
            <a href="#" className="text-metric-gray hover:text-plasma-cyan transition-colors">Infrastructure</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-industrial-silver font-bold mb-2 uppercase text-xs tracking-widest border-b border-white/10 pb-2">Network</span>
            <a href="#" className="text-metric-gray hover:text-plasma-cyan transition-colors">GitHub</a>
            <a href="#" className="text-metric-gray hover:text-plasma-cyan transition-colors">LinkedIn</a>
            <a href="#" className="text-metric-gray hover:text-plasma-cyan transition-colors">Initialize Contact</a>
          </div>
        </div>

      </div>
    </footer>
  );
}