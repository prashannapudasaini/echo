"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Scene3D } from "./Scene3D";

export function HeroForge() {
  return (
    <section className="relative w-full h-screen min-h-[800px] flex items-center overflow-hidden">
      
      {/* 3D Background Layer */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>

      {/* Foreground Text Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col items-start pointer-events-none">
        <div className="max-w-3xl pointer-events-auto">
          
          <p className="font-mono text-plasma-cyan text-sm mb-6 tracking-widest uppercase">
            EchoForge Labs
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold text-industrial-silver leading-tight mb-6 tracking-tight">
            Engineered for Scale. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cobalt to-plasma-cyan">
              Built for Production.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-metric-gray mb-10 max-w-2xl leading-relaxed">
            EchoForge Labs designs and deploys mission-critical software architecture. From high-throughput commerce engines to real-time operational platforms, we build the systems that run your business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-electric-cobalt hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-full transition-all shadow-[0_0_20px_rgba(0,90,226,0.3)] hover:shadow-[0_0_30px_rgba(0,90,226,0.5)] flex items-center justify-center">
              Initiate Project
            </button>
            <button className="border border-white/20 hover:border-plasma-cyan hover:text-plasma-cyan text-industrial-silver font-bold px-8 py-4 rounded-full transition-all bg-void-charcoal/50 backdrop-blur-sm flex items-center justify-center">
              View Infrastructure &rarr;
            </button>
          </div>
          
        </div>
      </div>
      
      {/* Gradient Mask to smoothly transition into the rest of the site */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-void-charcoal to-transparent z-10 pointer-events-none" />
      
    </section>
  );
}