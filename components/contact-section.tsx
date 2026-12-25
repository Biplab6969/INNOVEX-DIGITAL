import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactHref, phoneHref, siteConfig, whatsappLinks } from "@/config/site";
import { Eyebrow } from "@/components/ui";

export function ContactSection() {
  return (
    <section className="contact-strip" aria-labelledby="contact-strip-title">
      <div className="wrap contact-strip-inner">
        <div className="contact-strip-copy">
          <Eyebrow>One conversation can move things forward</Eyebrow>
          <h2 id="contact-strip-title">Let’s make your next move <span>real.</span></h2>
          <p>Have an idea, a business to grow or a digital challenge to solve? Reach out directly or tell us about your project.</p>
          <Link href="/contact" className="contact-strip-cta">Tell us about your project <ArrowUpRight size={16} /></Link>
        </div>
        <div className="contact-strip-links" aria-label="Contact details">
          <a className="contact-strip-link" href={phoneHref}>
            <span>PHONE</span><strong>+91 {siteConfig.phone}</strong><ArrowUpRight size={16} />
          </a>
          <a className="contact-strip-link" href={contactHref}>
            <span>EMAIL</span><strong>{siteConfig.email}</strong><ArrowUpRight size={16} />
          </a>
          {whatsappLinks.map(({ number, href }, index) => (
            <a className="contact-strip-link" href={href} key={number} target="_blank" rel="noreferrer">
              <span>WHATSAPP · 0{index + 1}</span><strong>+91 {number}</strong><ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
