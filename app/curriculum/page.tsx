"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Compass, Heart, Users, ArrowRight, BookOpen, Sun, Layers, CheckCircle2 } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export default function CurriculumPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const features = [
    {
      title: "Reggio Emilia Philosophy",
      description: "Viewing children as capable, curious researchers who construct knowledge through 100 languages of expression.",
      icon: Sparkles,
      tag: "Child-Centered Inquiry"
    },
    {
      title: "UK EYFS Framework",
      description: "Incorporating British Early Years Foundation Stage developmental benchmarks across 7 key areas of learning.",
      icon: Compass,
      tag: "Structured Milestones"
    },
    {
      title: "Omani Cultural Values",
      description: "Rooted in local heritage, social respect, and community warmth tailored for children in Oman.",
      icon: Heart,
      tag: "Local Heritage"
    },
    {
      title: "Atelier & Multi-Sensory",
      description: "Dedicated art, clay, and light ateliers that nurture creative problem-solving and self-confidence.",
      icon: Layers,
      tag: "Creative Exploration"
    }
  ]

  const learningPillars = [
    "Personal, Social & Emotional Development",
    "Communication & Language Expansion",
    "Physical Development & Motor Skills",
    "Early Literacy & Mark Making",
    "Foundational Mathematics & Logic",
    "Understanding the World & Eco Exploration",
    "Expressive Arts & Clay Atelier Design"
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              PEDAGOGICAL FRAMEWORK
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Our Educational Curriculum
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            A world-class early childhood framework blending the acclaimed Reggio Emilia inquiry model with the UK Early Years Foundation Stage (EYFS) standards.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              Book a Guided Visit
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Link href="/programs">
              <Button variant="outline" className="border-[#123B43]/20 text-[#123B43] hover:border-[#123B43] text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-lg transition-all">
                Explore Age Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              The Four Foundations of Our Early Years Pedagogy
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Every day at Shomoukh Nursery is structured to balance emotional well-being, creative exploration, physical activity, and social connections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, idx) => {
              const IconComp = item.icon
              return (
                <div
                  key={idx}
                  className="bg-[#FFFDF9] p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#F0A080] bg-[#FBE8DF] px-2.5 py-1 rounded-md inline-block">
                      {item.tag}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* EYFS Key Areas Grid */}
      <section className="py-20 bg-[#F5F6F6] border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              7 Key Areas of Learning & Development
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Our curriculum seamlessly weaves British EYFS benchmarks into rich, child-led inquiry projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {learningPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-xl border border-[#E2E6E7] shadow-xs flex items-center gap-3 hover:border-[#F0A080]/50 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0" />
                <span className="text-sm font-bold text-[#123B43]">{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
