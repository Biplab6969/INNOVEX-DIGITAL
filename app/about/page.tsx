import type { Metadata } from "next";
import { ArrowUpRight, Compass, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Eyebrow, PageHero } from "@/components/ui";
import { FinalCta } from "@/components/home-sections";

export const metadata: Metadata = {
  title: "About",
  description: "Meet INNOVEX DIGITAL: thoughtful design, useful technology and business-minded growth.",
};

const values = [
  { icon: Compass, title: "Curiosity first", body: "Understand the people and the problem before deciding what to make." },
  { icon: Lightbulb, title: "Useful by design", body: "Make every interaction clear, considered and helpful." },
  { icon: ShieldCheck, title: "Built with care", body: "Choose dependable technology and communicate openly along the way." },
  { icon: Sparkles, title: "Always improving", body: "Stay open to learning, iteration and better ways of doing things." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="A little about us / 04" title="We believe every business deserves better digital experiences." description="INNOVEX DIGITAL brings creative design, modern technology and practical growth thinking together — all in service of businesses with somewhere to go." />
      <section className="about-story section-pad"><div className="wrap about-story-layout"><div className="about-story-mark"><span>ID</span><small>BASED IN<br />{siteConfig.location.toUpperCase()}</small><i>✳</i></div><div><Eyebrow>Our point of view</Eyebrow><h2>Good digital work starts with understanding <em>your business.</em></h2><p>We’re building a digital growth partner for businesses that want to show up with clarity, serve customers better and make their next move with confidence.</p><p>Our story is still being written. We’ll share more about the people, milestones and work behind INNOVEX DIGITAL as those details are ready.</p></div></div></section>
      <section className="about-purpose section-pad"><div className="wrap about-purpose-grid"><article><Eyebrow>Our mission</Eyebrow><h2>Make digital progress feel possible.</h2><p>Help businesses grow through thoughtful design, useful technology and digital marketing grounded in their goals.</p></article><article><Eyebrow>Our vision</Eyebrow><h2>A better digital future for every business.</h2><p>Build a more connected business landscape where good ideas have the tools and experiences to reach their potential.</p></article></div></section>
      <section className="values-section section-pad"><div className="wrap"><Eyebrow>What guides us</Eyebrow><h2>Our values, in practice.</h2><div className="values-grid">{values.map(({ icon: Icon, title, body }, index) => <article key={title}><span>0{index + 1}</span><Icon size={22} strokeWidth={1.5} /><h3>{title}</h3><p>{body}</p></article>)}</div><div className="team-note">Our team, experience and qualifications <span>We’ll share verified details here as they’re ready.</span></div></div></section>
      <section className="about-approach"><div className="wrap about-approach-inner"><Eyebrow>Our approach</Eyebrow><h2>Make it clear.<br /><span>Make it matter.</span></h2><p>Thoughtful partnerships. Clear decisions. Digital work that earns its place in your business.</p><a href="/contact">Let’s talk about your next step <ArrowUpRight size={16} /></a></div></section>
      <FinalCta />
    </>
  );
}
