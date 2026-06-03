"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState("IDLE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("SUBMITTING");
    // Simulate network request
    setTimeout(() => setFormStatus("SUCCESS"), 1500);
  };

  return (
    <main className="flex flex-col min-h-screen bg-void-charcoal pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-20">
        
        {/* Left Side: Lead Filtering Copy */}
        <div>
          <h1 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-8">
            // INITIALIZE CONTACT
          </h1>
          <h2 className="text-5xl md:text-7xl font-bold text-industrial-silver leading-[0.95] tracking-tighter mb-8">
            Start the <br /> Conversation.
          </h2>
          <p className="text-xl text-metric-gray leading-relaxed mb-12">
            EchoForge Labs partners with organizations ready to scale their digital infrastructure. Tell us about your operational constraints, your timeline, and your technical requirements. Our lead architects will review your brief.
          </p>
          
          <div className="space-y-6 border-t border-white/10 pt-12">
            <div>
              <p className="text-sm font-mono text-metric-gray uppercase tracking-widest mb-1">Direct Line</p>
              <a href="mailto:architecture@echoforge.com" className="text-2xl font-bold text-industrial-silver hover:text-plasma-cyan transition-colors">
                architecture@echoforge.com
              </a>
            </div>
            <div>
              <p className="text-sm font-mono text-metric-gray uppercase tracking-widest mb-1">Global Headquarters</p>
              <p className="text-xl font-bold text-industrial-silver">
                Fully Distributed <span className="text-metric-gray font-normal text-sm ml-2">(Async Operations)</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: The Premium Form */}
        <div className="bg-machined-gray p-8 md:p-12 rounded-3xl border border-white/5">
          {formStatus === "SUCCESS" ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
              <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center text-green-500 mb-4">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-industrial-silver">System Brief Received.</h3>
              <p className="text-metric-gray">Our lead engineers will review your telemetry and contact you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-metric-gray uppercase tracking-widest">Name</label>
                  <input required type="text" className="bg-void-charcoal border border-white/10 rounded-lg px-4 py-3 text-industrial-silver focus:outline-none focus:border-plasma-cyan transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-metric-gray uppercase tracking-widest">Company</label>
                  <input required type="text" className="bg-void-charcoal border border-white/10 rounded-lg px-4 py-3 text-industrial-silver focus:outline-none focus:border-plasma-cyan transition-colors" placeholder="Acme Corp" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-metric-gray uppercase tracking-widest">Email Address</label>
                <input required type="email" className="bg-void-charcoal border border-white/10 rounded-lg px-4 py-3 text-industrial-silver focus:outline-none focus:border-plasma-cyan transition-colors" placeholder="john@acmecorp.com" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-metric-gray uppercase tracking-widest">Project Budget Range</label>
                <select required className="bg-void-charcoal border border-white/10 rounded-lg px-4 py-3 text-industrial-silver focus:outline-none focus:border-plasma-cyan transition-colors appearance-none cursor-pointer">
                  <option value="" disabled selected>Select a range...</option>
                  <option value="15k-25k">$15,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k+">$100,000+</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-metric-gray uppercase tracking-widest">System Requirements / Brief</label>
                <textarea required rows={5} className="bg-void-charcoal border border-white/10 rounded-lg px-4 py-3 text-industrial-silver focus:outline-none focus:border-plasma-cyan transition-colors resize-none" placeholder="Describe your operational constraints and infrastructure goals..." />
              </div>

              <button 
                type="submit" 
                disabled={formStatus === "SUBMITTING"}
                className="mt-4 bg-industrial-silver text-void-charcoal font-bold px-8 py-4 rounded-lg transition-all hover:bg-plasma-cyan disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formStatus === "SUBMITTING" ? "Transmitting..." : "Submit System Brief"}
              </button>
            </form>
          )}
        </div>

      </section>
    </main>
  );
}