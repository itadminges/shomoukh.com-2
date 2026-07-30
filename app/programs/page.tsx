"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  Clock,
  Calendar,
  ArrowRight,
  BookOpen,
  Users,
  Compass,
  Sparkles,
  Building2,
  Palette,
  Sun,
  ShieldCheck
} from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

export default function ProgramsPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const pillars = [
    {
      title: "Reggio Emilia Model",
      description:
        "Thoughtfully and carefully designed nursery schools, programs, and schedules – all created with the needs of both children and parents in mind.",
      icon: Sparkles,
      tag: "Child-Centered Discovery"
    },
    {
      title: "Inspired Teachers",
      description:
        "Dedicated early childhood professionals fully engaged in teaching careers, who benefit from our award-winning training and ongoing support.",
      icon: Users,
      tag: "Reggio Trained Educators"
    },
    {
      title: "Proven Early EYFS Approach",
      description:
        "Research-informed curriculum designed by experienced educators to inspire children not just to learn, but to think on their own.",
      icon: Compass,
      tag: "EYFS + Reggio Synergy"
    }
  ]

  const ageGroups = [
    {
      id: "infants",
      title: "Infants Program",
      age: "3–11 months",
      hours: "8:30 AM - 1:30 PM",
      description:
        "Providing your baby's brain with a strong foundation for learning, sensory exploration, and emotional security.",
      image: "/images/program_infants.png",
      tag: "Nurturing Care"
    },
    {
      id: "toddlers",
      title: "Toddlers Program",
      age: "12–35 months",
      hours: "8:30 AM - 1:30 PM",
      description:
        "Your child will explore the world around them, develop language skills, and form positive relations with peers.",
      image: "/images/program_toddlers.png",
      tag: "Active Inquiry"
    },
    {
      id: "preschool",
      title: "Preschoolers Program",
      age: "36–48 months",
      hours: "8:30 AM - 1:30 PM",
      description:
        "Your child will build early literacy, mathematical concepts, and confidence to meet complex creative challenges.",
      image: "/images/program_preschool.png",
      tag: "School Readiness"
    },
    {
      id: "flexcare",
      title: "Flex-Care & Extended",
      age: "6–48 months",
      hours: "7:00 AM - 4:00 PM",
      description:
        "To meet the individual needs of working families, we provide extended Pre-Care and After-Care enrichment.",
      image: "/images/program_flexcare.png",
      tag: "Extended Hours"
    }
  ]

  const facilities = [
    "Art and Clay Ateliers",
    "Digital / Light Atelier",
    "Drama & Storytelling Room",
    "Indoor Gymnasium",
    "Indoor Playground",
    "Children's Library",
    "Modern Outdoor Playgrounds",
    "Nurse's Clinic",
    "Open Outdoor Learning Spaces",
    "Organic Garden",
    "Pretend Play Areas – Tiny Towns",
    "Sand & Mud Kitchens",
    "Classrooms with Natural Light",
    "Piazza (Central Meeting Square)"
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* 01. Page Hero */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        {/* Soft Ambient Background Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              PROGRAMS & CURRICULUM
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Our Promise to Families
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Capturing the joys of childhood, nurturing each child's unique curiosity, and paving the way for lifelong success through the Reggio Emilia model.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              Book a Guided Tour
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Link href="/admissions">
              <Button variant="outline" className="border-[#123B43]/20 text-[#123B43] hover:border-[#123B43] text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-lg transition-all">
                Apply for Enrollment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 02. The Shomoukh Difference */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              THE SHOMOUKH DIFFERENCE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight">
              12 Months of Learning & Enrichment
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Shomoukh operates twelve (12) months per year across three academic terms plus a fun-filled summer camp. Working in small groups, children explore their environment, refine multi-sensory skills, and construct deep understanding together.
            </p>
          </div>

          {/* Three Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon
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
                      {pillar.tag}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 03. Curriculum & Pedagogy Cards */}
      <section className="py-20 bg-[#F5F6F6] border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* EYFS & Reggio */}
            <div className="bg-white p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#F0A080]" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                CURRICULUM
              </span>
              <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                EYFS & Reggio Integration
              </h3>
              <p className="text-xs text-[#385E65] leading-relaxed">
                We blend the UK Early Years Foundation Stage (EYFS) standards with the Reggio Emilia philosophy. This provides rigorous developmental benchmarks alongside child-led project work.
              </p>
            </div>

            {/* The Teacher */}
            <div className="bg-white p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#F0A080]" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                PEDAGOGY
              </span>
              <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                The Teacher as Researcher
              </h3>
              <p className="text-xs text-[#385E65] leading-relaxed">
                Educators observe, document, and co-construct learning paths alongside children, provoking critical thinking and creative dialogue.
              </p>
            </div>

            {/* The Environment */}
            <div className="bg-white p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                <Sun className="w-5 h-5 text-[#F0A080]" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                SPACES
              </span>
              <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                "The Third Teacher"
              </h3>
              <p className="text-xs text-[#385E65] leading-relaxed">
                Our light-filled classrooms, ateliers, and outdoor areas serve as dynamic learning partners, inviting open exploration and social connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Ages & Enrollment Cards */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              AGES & ENROLLMENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Age-Tailored Programs (6 Months – 4 Years)
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Every program is carefully structured around the child's developmental phase, providing optimal teacher-to-child ratios and specialized ateliers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ageGroups.map((group) => (
              <div
                key={group.id}
                className="bg-white rounded-2xl border border-[#E2E6E7] shadow-sm overflow-hidden flex flex-col justify-between hover:border-[#F0A080] hover:shadow-xl transition-all group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#123B43]/5">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#123B43] text-[#F0A080] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {group.age}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-[#F0A080] bg-[#FBE8DF] px-2.5 py-0.5 rounded-full inline-block">
                      {group.tag}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">
                      {group.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E6E7] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#123B43] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#F0A080]" />
                      Hours:
                    </span>
                    <span className="text-[#123B43] font-semibold">{group.hours}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Our Spaces / Facilities */}
      <section className="py-20 bg-[#F5F6F6] border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              OUR SPACES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Atelier & Campus Facilities
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Purpose-built spaces that encourage curiosity, creative expression, safety, and physical movement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilities.map((facility, fIdx) => (
              <div
                key={fIdx}
                className="bg-white p-5 rounded-xl border border-[#E2E6E7] shadow-xs flex items-center gap-3 hover:border-[#F0A080]/50 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0" />
                <span className="text-sm font-bold text-[#123B43]">{facility}</span>
              </div>
            ))}
          </div>

          <div className="pt-6 text-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
            >
              Schedule a Visit to Our Spaces
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 06. Admissions CTA */}
      <AdmissionsCTASection />

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
