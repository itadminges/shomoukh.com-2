import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { IntroSection } from "@/components/intro-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { AcademicPrograms } from "@/components/academic-programs"
import { WhyShomoukhSection } from "@/components/why-shomoukh-section"
import { EnvironmentSection } from "@/components/environment-section"
import { EventsSection } from "@/components/events-section"
import { GalleryPreviewSection } from "@/components/gallery-preview-section"
import { TeamPreviewSection } from "@/components/team-preview-section"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FCFAF7]">
      {/* 07. Hero Section */}
      <HeroSection />

      {/* 08. Quick Statistics Strip */}
      <StatsSection />

      {/* 09. About / Institutional Introduction */}
      <IntroSection />

      {/* 10. Educational Philosophy */}
      <PhilosophySection />

      {/* 11. Learning Journey / Programs */}
      <AcademicPrograms />

      {/* 12. Why Shomoukh */}
      <WhyShomoukhSection />

      {/* 13. Campus / Learning Environment */}
      <EnvironmentSection />

      {/* 15. Life at Shomoukh / Events */}
      <EventsSection />

      {/* 16. Gallery Preview */}
      <GalleryPreviewSection />

      {/* 17. Team Preview */}
      <TeamPreviewSection />

      {/* 18. Admissions CTA */}
      <AdmissionsCTASection />
    </div>
  )
}
