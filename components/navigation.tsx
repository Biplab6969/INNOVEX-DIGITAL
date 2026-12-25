"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { contactHref, phoneHref, siteConfig, whatsappHref } from "@/config/site";

const links = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 20);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="nav-inner wrap">
          <Link href="/" className="brand" aria-label={`${siteConfig.name} home`}>
            <span className="brand-mark"><span /><span /><span /></span>
            <span>INNOVEX DIGITAL</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={pathname.startsWith(link.href) ? "active" : ""}>
                {link.label}
              </Link>
            ))}
          </nav>
          <Link className="nav-cta" href="/contact">Let’s talk <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <nav aria-label="Mobile navigation">
              {[{ label: "Home", href: "/" }, ...links, { label: "Contact", href: "/contact" }].map((link, index) => (
                <motion.div key={link.href} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
                  <Link href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={21} /></Link>
                </motion.div>
              ))}
            </nav>
            <p>{siteConfig.location}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = Object.entries(siteConfig.social).filter(([, href]) => href);
  return (
    <footer className="site-footer">
      <div className="footer-top wrap">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <span className="brand-mark"><span /><span /><span /></span>
            <span>INNOVEX DIGITAL</span>
          </Link>
          <p>Creative design, thoughtful technology<br />and growth built around your business.</p>
          <span className="footer-location">Based in {siteConfig.location}</span>
        </div>
        <div className="footer-column"><span className="footer-label">Explore</span><Link href="/services">Services</Link><Link href="/industries">Industries</Link><Link href="/work">Our work</Link><Link href="/about">About us</Link></div>
        <div className="footer-column"><span className="footer-label">Get in touch</span><Link href="/contact">Start a project <ArrowUpRight size={14} /></Link><a href={phoneHref}>+91 {siteConfig.phone}</a><a href={contactHref}>{siteConfig.email}</a><a href={whatsappHref} target="_blank" rel="noreferrer">WhatsApp +91 {siteConfig.whatsappNumbers[0]}</a><span>{siteConfig.location}</span><span className="footer-label footer-social-label">Follow along</span>{socialLinks.length ? socialLinks.map(([name, href]) => <a href={href} key={name} target="_blank" rel="noreferrer">{name}</a>) : <span>Social links coming soon</span>}</div>
        <div className="footer-note"><span className="footer-label">Have a good one?</span><p>Tell us what you’re building.<br />We’ll help you find the next step.</p><Link href="/contact" className="footer-arrow">Start a conversation <ArrowUpRight size={16} /></Link></div>
      </div>
      <div className="footer-bottom wrap">
        <span>© {year} {siteConfig.name}. All rights reserved.</span>
        <span>Made for what’s next <i aria-hidden="true">✳</i></span>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
      </div>
    </footer>
  );
}
