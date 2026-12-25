import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/data/industries";
import { PageHero, SectionHeading } from "@/components/ui";
import { FinalCta } from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Industries",
  description: "Digital solutions designed around hotels, restaurants, retail, travel and growing local businesses.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero eyebrow="Who we work with / 02" title="Digital that gets your business." description="Different businesses have different rhythms. We get curious about yours before we build a thing." />
      <section className="industry-directory section-pad"><div className="wrap">
        <SectionHeading eyebrow="Industry solutions" title="Your world. Your way forward." description="Explore ideas shaped around the everyday realities and ambitions of your industry." />
        <div className="industry-directory-grid">{industries.map((industry, index) => {
          const Icon = industry.icon;
          return <Link href={`/industries/${industry.slug}`} key={industry.slug} className={`directory-card ${industry.imageClass}`}>
            <div className="directory-art"><span className="scene-sun" /><span className="scene-shape shape-a" /><span className="scene-shape shape-b" /><span className="scene-shape shape-c" /><Icon size={20} /></div>
            <div className="directory-copy"><span className="card-category">0{index + 1} / SOLUTIONS</span><h2>{industry.title}</h2><p>{industry.description}</p><span className="text-link">Explore solutions <ArrowUpRight size={16} /></span></div>
          </Link>;
        })}</div>
      </div></section>
      <FinalCta />
    </>
  );
}
