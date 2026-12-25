import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/ui";
import { FinalCta } from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore concept projects and creative directions from INNOVEX DIGITAL.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work / 03" title="A little glimpse of what’s possible." description="We believe a good idea deserves a thoughtful digital experience. These concept projects show the kind of directions we love exploring." />
      <section className="work-list section-pad"><div className="wrap">
        <div className="work-list-intro"><span className="concept-tag">CONCEPT EXPLORATIONS</span><p>All projects shown here are illustrative concepts — not commissioned client work.</p></div>
        <div className="project-grid work-page-grid">{projects.map((project, index) => <article className={`project-card ${project.className}`} key={project.title}>
          <div className="project-visual"><div className="project-window"><span className="project-window-top"><b /><b /><b /><small>{project.category.toUpperCase()} / CONCEPT</small></span><div className="project-window-copy"><span>{index === 0 ? "THE ART OF" : index === 1 ? "A SLOWER" : "OBJECTS FOR"}</span><strong>{index === 0 ? "ESCAPE." : index === 1 ? "MORNING." : "EVERYDAY."}</strong><small>{index === 0 ? "A stay shaped by the sea." : index === 1 ? "Coffee. Company. A little ritual." : "Thoughtful finds, made to last."}</small></div><span className="project-window-shape" /></div><span className="concept-tag">CONCEPT PROJECT</span></div>
          <div className="project-meta"><div><span>{project.number} / {project.category}</span><h2>{project.title}</h2><p>{project.type}</p></div><span>{project.services}</span></div>
          <div className="project-detail-note">Concept direction <ArrowUpRight size={15} /></div>
        </article>)}</div>
      </div></section>
      <FinalCta />
    </>
  );
}
