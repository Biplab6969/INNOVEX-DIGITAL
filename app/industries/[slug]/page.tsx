import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { FinalCta } from "@/components/home-sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  return industry ? { title: industry.title, description: industry.description } : {};
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  const Icon = industry.icon;
  return (
    <>
      <section className="industry-detail-hero wrap">
        <div className="industry-detail-copy"><Eyebrow>Solutions for / {industry.title}</Eyebrow><h1>{industry.shortTitle}<span>.</span></h1><p>{industry.description}</p><ButtonLink href="/contact">Let’s talk about your business</ButtonLink></div>
        <div className={`industry-detail-art ${industry.imageClass}`}><span className="scene-sun" /><span className="scene-shape shape-a" /><span className="scene-shape shape-b" /><span className="scene-shape shape-c" /><div className="industry-art-icon"><Icon size={24} /></div><span className="industry-art-label">MADE FOR YOUR BUSINESS</span></div>
      </section>
      <section className="industry-solutions section-pad"><div className="wrap industry-solution-layout"><div><Eyebrow>Thoughtful solutions</Eyebrow><h2>Made for the way you work.</h2><p>Useful digital tools should feel like a natural extension of your business — not another thing to work around.</p></div><div className="solution-list">{industry.solutions.map((solution, index) => <div key={solution}><span>0{index + 1}</span><Check size={17} /><p>{solution}</p></div>)}</div></div></section>
      <section className="related-section section-pad"><div className="wrap"><div className="related-heading"><Eyebrow>Ways we can help</Eyebrow><h2>Start with what you need most.</h2></div><div className="related-industries">{services.slice(0, 5).map((service) => <Link href={`/services/${service.slug}`} key={service.slug}><span>{service.title}</span><ArrowUpRight size={16} /></Link>)}</div></div></section>
      <FinalCta />
    </>
  );
}
