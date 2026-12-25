import type { Metadata } from "next";
import { services } from "@/data/services";
import { ArrowLink, PageHero, SectionHeading } from "@/components/ui";
import { FinalCta } from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, custom software, digital marketing and creative services for growing businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="What we do / 01" title="The right tools for your next chapter." description="From the first impression to the systems behind the scenes, find the digital support that fits your business." />
      <section className="listing-section section-pad">
        <div className="wrap">
          <SectionHeading eyebrow="Our capabilities" title="One partner. A lot of ways forward." description="Explore the services, or get in touch and we’ll help you find a starting point." />
          <div className="service-list">
            {services.map((service, index) => {
              const Icon = service.icon;
              return <article className="service-list-item" key={service.slug}>
                <span className="list-index">0{index + 1}</span>
                <span className="list-icon"><Icon size={20} /></span>
                <div><span className="card-category">{service.category}</span><h2>{service.title}</h2><p>{service.description}</p></div>
                <ArrowLink href={`/services/${service.slug}`}>Explore</ArrowLink>
              </article>;
            })}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
