"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  Clock,
  ArrowRight,
  BookOpen,
  Users,
  Compass,
  Sparkles,
  Sun
} from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"
import { VisualPageHero } from "@/components/visual-page-hero"

export default function ProgramsPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const pillars = [
    {
      title: "Reggio Emilia Model",
      description:
        "Children learn through observation, conversation, materials, and long-form projects shaped by their interests.",
      icon: Sparkles,
      tag: "Child-led inquiry"
    },
    {
      title: "Inspired Teachers",
      description:
        "Our educators observe closely, document learning, and plan experiences that meet each age group with care.",
      icon: Users,
      tag: "Attentive educators"
    },
    {
      title: "EYFS Foundation",
      description:
        "EYFS milestones give clear structure while the Reggio approach keeps learning active, expressive, and meaningful.",
      icon: Compass,
      tag: "Clear early-years goals"
    }
  ]

  const ageGroups = [
    {
      id: "infants",
      title: "Infants Program",
      age: "3–11 months",
      hours: "8:30 AM - 1:30 PM",
      description:
        "Gentle routines, sensory play, and close relationships help babies feel safe, settled, and ready to explore.",
      image: "/images/program_infants.png",
      tag: "Nurturing Care"
    },
    {
      id: "toddlers",
      title: "Toddlers Program",
      age: "12–35 months",
      hours: "8:30 AM - 1:30 PM",
      description:
        "Toddlers build language, movement, independence, and early friendships through hands-on daily experiences.",
      image: "/images/program_toddlers.png",
      tag: "Active Inquiry"
    },
    {
      id: "preschool",
      title: "Preschoolers Program",
      age: "36–48 months",
      hours: "8:30 AM - 1:30 PM",
      description:
        "Preschoolers practise early literacy, number sense, collaboration, and creative thinking before the next stage.",
      image: "/images/program_preschool.png",
      tag: "School Readiness"
    },
    {
      id: "flexcare",
      title: "Flex-Care & Extended",
      age: "6–48 months",
      hours: "7:00 AM - 4:00 PM",
      description:
        "Extended care gives working families a calm, familiar setting before and after the core nursery day.",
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
      <VisualPageHero
        title="Programs for Every Early Stage"
        description="Age-appropriate care and learning for children from infancy through preschool, guided by Reggio Emilia and EYFS."
        image="/images/programs_hero.png"
        imageAlt="Shomoukh early childhood learning environment"
      >
        <Button
          onClick={() => setTourModalOpen(true)}
          className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold px-8 py-3.5 rounded-md shadow-md hover:shadow-lg transition-all flex items-center gap-2"
        >
          Book a Guided Tour
          <ArrowRight className="w-4 h-4" />
        </Button>
        <Link href="/admissions">
          <Button variant="outline" className="border-[#123B43]/20 text-[#123B43] hover:border-[#123B43] text-sm font-bold px-7 py-3.5 rounded-md transition-all">
            Apply for Enrollment
          </Button>
        </Link>
      </VisualPageHero>

      {/* 02. The Shomoukh Difference */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-normal">
              A Nursery Year That Supports Family Life
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Shomoukh runs across three academic terms, with summer camp options and extended-care support. Children learn in small groups with teachers who know them well.
            </p>
          </div>

          {/* Three Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const IconComp = pillar.icon
              return (
                <div
                  key={idx}
                  className="bg-[#FFFDF9] p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] transition-colors group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#F0A080] bg-[#FBE8DF] px-2.5 py-1 rounded-md inline-block">
                      {pillar.tag}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#385E65] leading-relaxed">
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
            <div className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] transition-colors">
              <div className="w-10 h-10 rounded-md bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#F0A080]" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                EYFS & Reggio Integration
              </h3>
              <p className="text-sm text-[#385E65] leading-relaxed">
                EYFS gives clear developmental goals while Reggio Emilia keeps the learning hands-on, social, and connected to children's ideas.
              </p>
            </div>

            {/* The Teacher */}
            <div className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] transition-colors">
              <div className="w-10 h-10 rounded-md bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#F0A080]" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                The Teacher as Researcher
              </h3>
              <p className="text-sm text-[#385E65] leading-relaxed">
                Teachers watch, listen, document, and plan next steps so learning grows from what children are actually doing.
              </p>
            </div>

            {/* The Environment */}
            <div className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] transition-colors">
              <div className="w-10 h-10 rounded-md bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                <Sun className="w-5 h-5 text-[#F0A080]" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                "The Third Teacher"
              </h3>
              <p className="text-sm text-[#385E65] leading-relaxed">
                Classrooms, ateliers, outdoor areas, and the piazza are arranged so children can choose, test, revisit, and share their work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Ages & Enrollment Cards */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Age-Tailored Programs
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Each program is planned around the child's age, daily rhythm, growing independence, and need for secure relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ageGroups.map((group) => (
              <div
                key={group.id}
                className="bg-white rounded-md border border-[#E2E6E7] shadow-sm overflow-hidden flex flex-col justify-between hover:border-[#F0A080] transition-colors group"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#123B43]/5">
                  <Image
                    src={group.image}
                    alt={group.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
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
                    <p className="text-sm text-[#385E65] leading-relaxed">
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

                  <div className="pt-3">
                    <Link
                      href={`/programs/${group.id}`}
                      className="text-sm font-bold text-[#F0A080] hover:text-[#E08E6E] flex items-center gap-1.5 transition-colors"
                    >
                      Explore Details
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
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
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Atelier & Campus Facilities
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Spaces are calm, bright, and practical, with clear areas for art, movement, pretend play, reading, gardening, and outdoor discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {facilities.map((facility, fIdx) => (
              <div
                key={fIdx}
                className="bg-white p-5 rounded-md border border-[#E2E6E7] shadow-xs flex items-center gap-3 hover:border-[#F0A080]/50 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0" />
                <span className="text-sm font-bold text-[#123B43]">{facility}</span>
              </div>
            ))}
          </div>

          <div className="pt-6 text-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold px-8 py-3.5 rounded-md transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2"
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
