import {
  HomeHero,
  IntroSection,
  ServicesSection,
  PricingSection,
  WhyUsSection,
  IndustriesSection,
  WorkSection,
  ProcessSection,
  TestimonialSection,
  FinalCta,
} from "@/components/home-sections";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <IntroSection />
      <ServicesSection />
      <PricingSection />
      <WhyUsSection />
      <IndustriesSection />
      <WorkSection />
      <ProcessSection />
      <TestimonialSection />
      <FinalCta />
    </>
  );
}
