import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return <><PageHero eyebrow="The details" title="Terms of use." description="A simple note about this demonstration website and the information it contains." /><section className="legal-content section-pad"><div className="wrap"><h2>Website information</h2><p>This site is a frontend starter and portfolio-style presentation. Project visuals are labelled concept explorations and do not represent commissioned work, active client relationships or guaranteed results.</p><p>Business contact details and operational policies should be reviewed and replaced before publishing this site for commercial use.</p></div></section></>;
}
