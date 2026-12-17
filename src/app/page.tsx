import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DashboardsSection } from "@/components/sections/DashboardsSection";
import { EcommerceSection } from "@/components/sections/EcommerceSection";
import { EquipmentSection } from "@/components/sections/EquipmentSection";
import { GiftrankSection } from "@/components/sections/GiftrankSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

/**
 * Página principal de GuaTek.
 */
export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <GiftrankSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <EcommerceSection />
        <DashboardsSection />
        <AboutSection />
        <EquipmentSection />
        <ContactSection />
      </main>

      <Footer />

      <WhatsAppFloat />
    </>
  );
}
