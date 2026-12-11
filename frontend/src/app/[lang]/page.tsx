import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ClientLogos } from "@/components/sections/ClientLogos";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HireOnFastwork } from "@/components/sections/HireOnFastwork";
import { Integrations } from "@/components/sections/Integrations";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { Process } from "@/components/sections/Process";
import { QuoteCta } from "@/components/sections/QuoteCta";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonial } from "@/components/sections/Testimonial";
import { Work } from "@/components/sections/Work";
import { FastworkPopup } from "@/components/ui/FastworkPopup";
import { getDictionary } from "@/i18n/getDictionary";

export default async function Home() {
  const dict = await getDictionary();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientLogos />
        <Services />
        <TechStack />
        <Integrations />
        <HireOnFastwork />
        <Work />
        <MarqueeBand />
        <Process />
        <QuoteCta />
        <Testimonial />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FastworkPopup t={dict.popup} />
    </>
  );
}
