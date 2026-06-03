import { HeroForge } from "@/components/sections/HeroForge";
import { SystemArchitecture } from "@/components/sections/SystemArchitecture";
import { ImpactPortfolio } from "@/components/sections/ImpactPortfolio";
import { TechBentoBox } from "@/components/sections/TechBentoBox";
import { FoundersLogic } from "@/components/sections/FoundersLogic";
import { MetricHero } from "@/components/sections/MetricHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { JournalGrid } from "@/components/sections/JournalGrid";
import { RecentWork } from "@/components/sections/RecentWork";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen">
      {/* Background Blueprint Grid Layer */}
      <div className="absolute inset-0 z-[-1] bg-grid-pattern opacity-20 pointer-events-none fixed" />
      
      <HeroForge />
      
      <div className="py-40 flex flex-col gap-40 max-w-7xl mx-auto px-6 lg:px-8 w-full z-10">
        <SystemArchitecture />
        <ImpactPortfolio />
        <TechBentoBox />
        <ServicesGrid />
        <JournalGrid />
        <RecentWork />
      
      </div>

      <FoundersLogic />
    </main>
  );
}

