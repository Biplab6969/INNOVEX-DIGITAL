"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  MoveUpRight,
  Sparkles,
} from "lucide-react";
import { homepageServices } from "@/data/services";
import { industries } from "@/data/industries";
import { projects } from "@/data/projects";
import { siteConfig, whatsappHref } from "@/config/site";
import { ArrowLink, ButtonLink, Eyebrow, ScrollCue, SectionHeading } from "@/components/ui";

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title-line, .hero-copy, .hero-actions", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.11,
        ease: "power3.out",
      });
      gsap.to(".hero-orbit", {
        rotate: 18,
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1 },
      });
    }, heroRef);
    return () => context.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner wrap">
        <div className="hero-content">
          <p className="eyebrow hero-kicker"><span className="eyebrow-dot" />DIGITAL GROWTH PARTNER <span className="hero-kicker-separator">·</span> {siteConfig.location.toUpperCase()}</p>
          <h1>
            <span className="hero-title-line">We make</span>
            <span className="hero-title-line"><em>digital</em> work</span>
            <span className="hero-title-line">for you<span className="hero-period">.</span></span>
          </h1>
          <p className="hero-copy">From standout websites to smarter business tools and marketing that moves you forward — we build your next digital advantage.</p>
          <div className="hero-actions">
            <ButtonLink href="/services">Explore what we do</ButtonLink>
            <ButtonLink href="/contact" secondary>Let’s build something</ButtonLink>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract digital sculpture illustration">
          <div className="hero-art-label"><span>FIG. 01</span><span>GROWTH IN MOTION</span></div>
          <div className="hero-orbit">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="hero-core"><span className="core-spark">✳</span><span className="core-caption">MAKE<br />IT MOVE</span></div>
            <div className="orbit-node node-one" /><div className="orbit-node node-two" /><div className="orbit-node node-three" />
          </div>
          <div className="hero-art-caption"><span>IDEAS INTO<br />MOMENTUM</span><ArrowDownRight size={18} /></div>
        </div>
        <ScrollCue />
      </div>
      <div className="hero-bottomline wrap"><span>DESIGN</span><i>✳</i><span>TECHNOLOGY</span><i>✳</i><span>GROWTH</span><span className="hero-bottom-tag">01 — 06 / DIGITAL, WITH INTENT</span></div>
    </section>
  );
}

export function IntroSection() {
  return (
    <section className="intro section-pad" id="intro">
      <div className="wrap intro-layout">
        <div className="intro-side"><Eyebrow>A better kind of digital partner</Eyebrow><span className="intro-index">01 / 06</span></div>
        <div className="intro-main">
          <h2>Your business deserves more than just an <span>online presence.</span></h2>
          <div className="intro-bottom">
            <p>We combine creative thinking, modern technology and strategic marketing to help businesses attract customers, operate smarter and grow with confidence.</p>
            <div className="intro-stats">
              <div><strong>—</strong><span>Projects delivered<br /><small>Genuine figures coming soon</small></span></div>
              <div><strong>∞</strong><span>Room to grow<br /><small>Let’s define your next move</small></span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="services-section section-pad">
      <div className="wrap">
        <div className="section-head-row">
          <SectionHeading eyebrow="What we do" title="Everything your business needs to grow." description="The right mix of creative, technology and growth support — shaped around your goals." />
          <ArrowLink href="/services">All services</ArrowLink>
        </div>
        <div className="service-grid">
          {homepageServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link className={`service-card service-tone-${index % 4}`} href={`/services/${service.slug}`} key={service.slug}>
                <div className="service-card-top"><span className="service-number">0{index + 1}</span><span className="service-icon"><Icon size={21} strokeWidth={1.5} /></span><ArrowUpRight size={17} className="service-arrow" /></div>
                <div><span className="card-category">{service.category}</span><h3>{service.title}</h3><p>{service.description}</p></div>
                <span className="card-link">Explore service <ArrowRight size={15} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const pricingPlans = [
  {
    name: "Starter",
    price: "4,999",
    summary: "A clean online presence for a small business getting started.",
    features: ["Up to 5 responsive pages", "Mobile-first design", "Contact form and WhatsApp link", "Basic on-page SEO setup"],
    popular: false,
  },
  {
    name: "Professional",
    price: "14,999",
    summary: "A flexible website for a growing business ready for more enquiries.",
    features: ["Up to 10 custom-designed pages", "Enquiry or booking form", "Google Business Profile setup", "SEO and analytics foundations"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "39,999",
    summary: "A more capable website with a tailored customer journey.",
    features: ["Up to 20 pages, scoped to your needs", "Booking or catalogue integration", "Third-party integrations, scoped upfront", "Launch support and SEO setup"],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section className="pricing-section section-pad" id="pricing">
      <div className="wrap">
        <div className="pricing-heading">
          <Eyebrow>Transparent pricing</Eyebrow>
          <h2>Simple plans. Clear starting points.</h2>
          <p>Choose a website package that fits where your business is today. We’ll confirm the scope before work begins.</p>
        </div>
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <article className={`pricing-card${plan.popular ? " pricing-card-popular" : ""}`} key={plan.name}>
              {plan.popular ? <span className="pricing-badge">Most popular</span> : null}
              <div>
                <h3>{plan.name}</h3>
                <p className="pricing-price"><span>₹</span>{plan.price}</p>
                <p className="pricing-frequency">One-time website project · starting price</p>
                <p className="pricing-summary">{plan.summary}</p>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
                ))}
              </ul>
              <Link className="pricing-action" href="/contact">Discuss this plan <ArrowRight size={16} /></Link>
            </article>
          ))}
        </div>
        <p className="pricing-note">Prices are starting estimates for website projects. Hosting, domain renewals, ad spend, paid third-party tools and ongoing maintenance are quoted separately.</p>
      </div>
    </section>
  );
}

const differentiators = [
  ["01", "Strategy first", "We understand your business goals before recommending what to build."],
  ["02", "Technology that works", "Scalable, practical digital products your team can use with confidence."],
  ["03", "Design that connects", "Intuitive experiences that make the next step feel natural."],
  ["04", "Growth that matters", "Better visibility and customer journeys, with progress you can actually measure."],
];

export function WhyUsSection() {
  return (
    <section className="why-section section-pad">
      <div className="wrap why-layout">
        <div className="why-intro"><Eyebrow>Why INNOVEX DIGITAL</Eyebrow><h2>Not just another <span>digital agency.</span></h2><p>We bring the pieces together, so your digital presence feels coherent, capable and built for what comes next.</p><Link href="/about" className="text-link">Get to know us <ArrowUpRight size={16} /></Link><span className="why-stamp">BUILT<br />AROUND<br /><i>YOU</i></span></div>
        <div className="why-list">{differentiators.map(([number, title, text]) => <div className="why-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={17} /></div>)}</div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section className="industries-section section-pad">
      <div className="wrap">
        <div className="section-head-row">
          <SectionHeading eyebrow="Built for your world" title="We understand your industry. We build for your growth." description="Digital solutions should fit the way your business really works." />
          <ArrowLink href="/industries">All industries</ArrowLink>
        </div>
        <div className="industry-grid">
          {industries.slice(0, 4).map((industry, index) => {
            const Icon = industry.icon;
            return <Link href={`/industries/${industry.slug}`} key={industry.slug} className={`industry-card industry-card-${index + 1} ${industry.imageClass}`}>
              <div className="industry-art"><span className="scene-sun" /><span className="scene-shape shape-a" /><span className="scene-shape shape-b" /><span className="scene-shape shape-c" /><span className="industry-art-icon"><Icon size={19} /></span><span className="industry-art-label">DIGITAL, MADE PERSONAL</span></div>
              <div className="industry-info"><div><span className="card-category">0{index + 1} / INDUSTRY</span><h3>{industry.title}</h3><p>{industry.description}</p></div><span className="round-arrow"><ArrowUpRight size={17} /></span></div>
            </Link>;
          })}
        </div>
        <div className="industry-more"><span>Also creating momentum for</span>{industries.slice(4).map((industry) => <Link href={`/industries/${industry.slug}`} key={industry.slug}>{industry.title}<ArrowUpRight size={13} /></Link>)}</div>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="work-section section-pad">
      <div className="wrap">
        <div className="section-head-row">
          <SectionHeading eyebrow="Selected directions" title="Ideas turned into digital experiences." description="A glimpse at the kind of digital worlds we love to create. These are clearly labelled concept explorations, not client work." />
          <ArrowLink href="/work">Explore the work</ArrowLink>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => <article className={`project-card ${project.className}`} key={project.title}>
            <Link href="/work" className="project-visual" aria-label={`View ${project.title} concept details`}>
              <div className="project-window"><span className="project-window-top"><b /><b /><b /><small>{project.category.toUpperCase()} / CONCEPT</small></span><div className="project-window-copy"><span>{index === 0 ? "THE ART OF" : index === 1 ? "A SLOWER" : "OBJECTS FOR"}</span><strong>{index === 0 ? "ESCAPE." : index === 1 ? "MORNING." : "EVERYDAY."}</strong><small>{index === 0 ? "A stay shaped by the sea." : index === 1 ? "Coffee. Company. A little ritual." : "Thoughtful finds, made to last."}</small></div><span className="project-window-shape" /></div>
              <span className="project-open"><ArrowUpRight size={18} /></span>
              <span className="concept-tag">CONCEPT PROJECT</span>
            </Link>
            <div className="project-meta"><div><span>{project.number} / {project.category}</span><h3>{project.title}</h3><p>{project.type}</p></div><span>{project.services}</span></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Discover", "We listen closely, learn how your business works and get clear on the opportunity."],
  ["02", "Strategize", "We turn what we learn into a focused design, technology and growth plan."],
  ["03", "Build", "We design, develop and refine the right solution — together, at every step."],
  ["04", "Grow", "We launch with care, learn from real use and keep making things better."],
];

export function ProcessSection() {
  return (
    <section className="process-section section-pad">
      <div className="wrap">
        <SectionHeading eyebrow="A clear way forward" title="From first idea to final experience." description="Good work comes from a good partnership. Here’s how we move from conversation to meaningful progress." />
        <div className="process-grid">{steps.map(([number, title, description]) => <article className="process-step" key={number}><span className="process-number">{number}<i /></span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="testimonial-section section-pad">
      <div className="wrap testimonial-layout"><div><Eyebrow>Good work, good relationships</Eyebrow><h2>Trust is built through <span>real results.</span></h2></div><div className="testimonial-placeholder"><span className="quote-mark">“</span><p>We’ll let the work and the people we work with speak for themselves. Genuine client stories will appear here when they’re ready.</p><span className="testimonial-note"><Sparkles size={15} /> Client stories coming soon</span></div></div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="cta-orb" aria-hidden="true"><span>✳</span></div>
      <div className="wrap cta-content"><Eyebrow>Ready when you are</Eyebrow><h2>Your next big move <span>starts here.</span></h2><p>Have an idea, a business to grow or a digital challenge to solve? Let’s create something meaningful together.</p>      <div className="cta-actions"><ButtonLink href="/contact">Start a project</ButtonLink><a className="button button-secondary" href={whatsappHref} target={whatsappHref.startsWith("https://") ? "_blank" : undefined} rel="noreferrer">{whatsappHref.startsWith("https://") ? "Talk on WhatsApp" : "Request a WhatsApp chat"} <MoveUpRight size={16} /></a></div><div className="cta-note"><Check size={14} /> No pressure. Just a good first conversation.</div></div>
    </section>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{children}</motion.div>;
}
