import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Why } from "@/components/sections/why";
import { WhatIs } from "@/components/sections/what-is";
import { AppSection } from "@/components/sections/app";
import { WhyAnnual } from "@/components/sections/why-annual";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Included } from "@/components/sections/included";
import { Pricing } from "@/components/sections/pricing";
import { YearExample } from "@/components/sections/year";
import { Faq } from "@/components/sections/faq";
import { Closing } from "@/components/sections/closing";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Why />
      <WhatIs />
      <AppSection />
      <WhyAnnual />
      <HowItWorks />
      <Included />
      <Pricing />
      <YearExample />
      <Faq />
      <Closing />
    </main>
  );
}
