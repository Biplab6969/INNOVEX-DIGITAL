import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return <><PageHero eyebrow="The details" title="Privacy, plainly." description="This starter website does not send or store form submissions. The contact form currently demonstrates a simulated success state only." /><section className="legal-content section-pad"><div className="wrap"><h2>Enquiries and personal information</h2><p>When a backend or email service is connected, this page should be updated to explain what information is collected, how it is used, how long it is retained and how people can request access or deletion.</p><p>For now, the form runs entirely in your browser and does not transmit submitted details.</p></div></section></>;
}
