import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoCarousel from "@/components/LogoCarousel";
import WhatWeDo from "@/components/WhatWeDo";
import RealCases from "@/components/RealCases";
import Incubadora from "@/components/Incubadora";
import DashboardSect from "@/components/DashboardSect";
import ServicesGrid from "@/components/ServicesGrid";
import Process from "@/components/Process";
import FinalCTA from "@/components/FinalCTA";
import SeedToTree from "@/components/SeedToTree";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoCarousel />
      <WhatWeDo />
      <RealCases />
      <Incubadora />
      <DashboardSect />
      <ServicesGrid />
      <Process />
      <FAQ />
      <SeedToTree />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
