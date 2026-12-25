import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import { Navigation, Footer } from "@/components/navigation";
import { SmoothScroll } from "@/components/animations";
import { ContactSection } from "@/components/contact-section";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "INNOVEX DIGITAL — Digital growth, thoughtfully built",
    template: "%s | INNOVEX DIGITAL",
  },
  description:
    "Creative design, thoughtful technology and digital growth for ambitious businesses in Digha and beyond.",
  openGraph: {
    title: "INNOVEX DIGITAL — Digital growth, thoughtfully built",
    description: "A digital growth and technology partner for ambitious businesses.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body>
        <SmoothScroll />
        <Navigation />
        <main>{children}</main>
        <ContactSection />
        <Footer />
      </body>
    </html>
  );
}
