'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import FleetSection from '@/components/sections/FleetSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';
import FooterSection from '@/components/sections/FooterSection';
import { useAOS } from '@/hooks';
import { MethodologySection, GeographicSection, ClientsSection } from '@/components/sections';

export default function Home() {
  useAOS();

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <MethodologySection />
        <ServicesSection />
        <FleetSection />
        <GeographicSection />
        <ClientsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
