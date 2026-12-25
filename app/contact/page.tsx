import type { Metadata } from "next";
import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { phoneHref, siteConfig, whatsappLinks } from "@/config/site";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell INNOVEX DIGITAL about your business, idea or digital challenge. Let’s find a good next step together.",
};

export default function ContactPage() {
  return (
    <section className="contact-page section-pad">
      <div className="wrap">
        <div className="contact-heading"><Eyebrow>Start a conversation / 05</Eyebrow><h1>Let’s turn your idea into something <em>real.</em></h1><p>A little context is all we need to get started. Tell us where you’re headed and we’ll take it from there.</p></div>
        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-info-block"><span className="contact-info-icon"><MapPin size={18} /></span><div><span>Find us</span><p>{siteConfig.location}</p></div></div>
            <div className="contact-info-block"><span className="contact-info-icon"><Phone size={18} /></span><div><span>Phone</span><p><a href={phoneHref}>+91 {siteConfig.phone}</a></p></div></div>
            <div className="contact-info-block"><span className="contact-info-icon"><Send size={18} /></span><div><span>Email</span><p><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p></div></div>
            <div className="contact-info-block"><span className="contact-info-icon"><Clock3 size={18} /></span><div><span>Availability</span><p>{siteConfig.businessHours}</p></div></div>
            <div className="contact-whatsapp-list">
              <span className="contact-whatsapp-label">Prefer a quick chat?</span>
              {whatsappLinks.map(({ number, href }) => (
                <a className="contact-whatsapp" href={href} key={number} target="_blank" rel="noreferrer">
                  <span><MessageCircle size={18} /></span>
                  <div><small>WHATSAPP</small><strong>+91 {number}</strong></div>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            <div className="contact-response"><i /> We’ll reply as soon as we can.</div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
