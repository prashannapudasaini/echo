"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500",
        scrolled ? "bg-void-charcoal/90 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-4 h-4 bg-electric-cobalt group-hover:bg-plasma-cyan transition-colors" />
          <span className="font-bold text-2xl tracking-tighter text-industrial-silver">
            EchoForge.
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-metric-gray hover:text-industrial-silver transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link 
          href="/contact" 
          className="hidden md:flex items-center justify-center bg-industrial-silver text-void-charcoal px-6 py-2.5 rounded-full text-sm font-bold hover:bg-plasma-cyan transition-all duration-300 hover:scale-105"
        >
          Let's Talk
        </Link>
      </div>
    </header>
  );
}