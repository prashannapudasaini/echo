import { portfolioData } from "@/data/portfolio";
import { XRayToggle } from "./XRayToggle";

export function ImpactPortfolio() {
  return (
    <section className="w-full relative py-20">
      
      {/* Section Header */}
      <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-8">
        <div>
          <h2 className="text-sm font-mono text-plasma-cyan tracking-widest uppercase mb-4">
            // 02. Real-World Impact
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-industrial-silver max-w-2xl">
            Systems that perform in production, not just local demos.
          </h3>
        </div>
        <div className="text-metric-gray max-w-sm text-sm">
          <p>
            Toggle between the front-end user experience and the underlying backend infrastructure to see how we engineer scalability from the database layer up.
          </p>
        </div>
      </div>

      {/* The Projects Stack */}
      <div className="flex flex-col gap-32">
        {portfolioData.map((project) => (
          <XRayToggle 
            key={project.id}
            projectName={project.projectName}
            metric={project.metric}
            frontEndImage={project.frontEndImage}
            backEndCode={project.backEndCode}
          />
        ))}
      </div>
      
    </section>
  );
}