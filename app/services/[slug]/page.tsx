import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, MoveUpRight } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { FinalCta } from "@/components/home-sections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: service.title, description: service.description } : {};
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <section className="detail-hero wrap">
        <div className="detail-copy"><Eyebrow>{service.category} / Service</Eyebrow><h1>{service.title}<span>.</span></h1><p>{service.description}</p><ButtonLink href="/contact">Let’s talk about it</ButtonLink></div>
        <div className="detail-visual"><span className="detail-visual-orbit" /><span className="detail-visual-mark"><Icon size={42} strokeWidth={1.3} /></span><span className="detail-visual-caption">DIGITAL<br />WITH INTENT</span><span className="detail-visual-index">ID / 0{services.indexOf(service) + 1}</span></div>
      </section>
      <section className="detail-body section-pad">
        <div className="wrap detail-columns">
          <div className="detail-statement"><Eyebrow>A considered approach</Eyebrow><h2>Made to solve the right problem — <em>beautifully.</em></h2><p>{service.description} We shape each engagement around your goals, your team and the people you want to reach.</p></div>
          <div className="detail-content">
            <div className="detail-block"><h3>What it makes possible</h3><ul>{service.outcomes.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></div>
            <div className="detail-block"><h3>What we can build together</h3><ul>{service.features.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></div>
          </div>
        </div>
      </section>
      <section className="service-process section-pad"><div className="wrap service-process-layout"><div><Eyebrow>How we work</Eyebrow><h2>A clear process, from day one.</h2><p>We keep the work collaborative and the decisions grounded in what matters to your business.</p></div><div className="service-process-list">{service.process.map((step, index) => <div key={step}><span>0{index + 1}</span><p>{step}</p><ArrowRight size={16} /></div>)}</div></div></section>
      <section className="related-section section-pad"><div className="wrap"><div className="related-heading"><Eyebrow>Where it fits</Eyebrow><h2>Built for businesses like yours.</h2></div><div className="related-industries">{industries.slice(0, 4).map((industry) => <Link href={`/industries/${industry.slug}`} key={industry.slug}><span>{industry.title}</span><MoveUpRight size={16} /></Link>)}</div></div></section>
      <FinalCta />
    </>
  );
}
