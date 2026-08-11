"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Heart,
  Users,
  Smile,
  BookOpen
} from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

interface ProgramData {
  title: string
  subtitle: string
  age: string
  hours: string
  ratio: string
  tag: string
  image: string
  overview: string
  highlights: string[]
  curriculumFocus: { title: string; description: string }[]
}

const programsData: Record<string, ProgramData> = {
  infants: {
    title: "Infants Program",
    subtitle: "Nurturing sensory exploration, emotional bonding & secure attachment",
    age: "3–11 Months",
    hours: "8:30 AM – 1:30 PM (Flex Care available 7:00 AM – 4:00 PM)",
    ratio: "1:3 Educator Ratio",
    tag: "Nurturing Care & Security",
    image: "/images/program_infants.png",
    overview:
      "Our Infants Program offers a warm, tranquil, and loving environment tailored to your baby's unique natural rhythm. Early childhood specialists focus on sensory discovery, motor development, language foundation, and responsive emotional care.",
    highlights: [
      "Individualized sleeping & feeding routines matching home schedules",
      "Sensory-rich atelier with natural textures, soft fabrics, and gentle lighting",
      "Tummy-time and gross motor development play zones",
      "Responsive caregiver bonding fostering secure emotional attachment",
      "Daily digital activity logs and photo updates via the Parents App"
    ],
    curriculumFocus: [
      {
        title: "Sensory & Physical Exploration",
        description: "Engaging infants with non-toxic wooden toys, mirrors, soft fabrics, and acoustic instruments to stimulate brain development."
      },
      {
        title: "Language & Sound Immersion",
        description: "Lullabies, story reading, gentle conversation, and interactive eye contact building foundational auditory processing."
      },
      {
        title: "Emotional Security & Care",
        description: "A calm, unhurried atmosphere led by experienced infant care specialists who honor each baby's unique personality."
      }
    ]
  },
  toddlers: {
    title: "Toddlers Program",
    subtitle: "Active inquiry, independence, language expansion & social connections",
    age: "12–35 Months",
    hours: "8:30 AM – 1:30 PM (Flex Care available 7:00 AM – 4:00 PM)",
    ratio: "1:5 Educator Ratio",
    tag: "Active Discovery & Socializing",
    image: "/images/program_toddlers.png",
    overview:
      "Toddlers are active explorers of their world. Our program builds confidence through Reggio Emilia-inspired provocations, rich vocabulary acquisition, creative clay and art ateliers, and joyful social interactions with peers.",
    highlights: [
      "Hands-on atelier exploration with clay, paints, sand, and water play",
      "Language development through storytelling, song, and peer dialogue",
      "Self-care & independence milestones (potty training support, self-feeding)",
      "Outdoor organic play park for gross motor coordination and balance",
      "Small-group project work encouraging collaborative problem-solving"
    ],
    curriculumFocus: [
      {
        title: "Atelier & Expressive Arts",
        description: "Open-ended materials and natural elements invite toddlers to experiment with color, shape, texture, and form."
      },
      {
        title: "Social-Emotional Milestones",
        description: "Learning turn-taking, empathy, self-expression, and positive conflict resolution guided by supportive educators."
      },
      {
        title: "Active Outdoor Discovery",
        description: "Daily garden explorations, balance bikes, climbing apparatus, and eco-sensory play spaces."
      }
    ]
  },
  preschool: {
    title: "Preschoolers Program",
    subtitle: "Inquiry-based projects, early literacy, math concepts & school readiness",
    age: "36–48 Months",
    hours: "8:30 AM – 1:30 PM (Flex Care available 7:00 AM – 4:00 PM)",
    ratio: "1:8 Educator Ratio",
    tag: "Inquiry & School Readiness",
    image: "/images/program_preschool.png",
    overview:
      "Our Preschoolers Program combines the UK EYFS framework with the Reggio Emilia philosophy. Children dive deep into long-term research projects, early mathematical reasoning, phonics, scientific inquiry, and collaborative creative arts.",
    highlights: [
      "Inquiry projects guided by child interests and teacher documentation",
      "Phonics, early reading, mark-making, and story creation studio",
      "Foundational numeracy, pattern recognition, and spatial logic",
      "Digital & Light Atelier investigations using projectors and light tables",
      "Preparation for primary school transition with strong self-confidence"
    ],
    curriculumFocus: [
      {
        title: "Project-Based Learning",
        description: "In-depth investigations into topics chosen by children, encouraging critical thinking, hypothesis testing, and presentation."
      },
      {
        title: "EYFS Early Literacy & Numeracy",
        description: "Structured yet playful exposure to letter sounds, counting, sorting, shapes, and expressive language skills."
      },
      {
        title: "Light & Digital Atelier",
        description: "Exploration of shadow, color mixing, geometry, and digital cameras as tools for learning."
      }
    ]
  },
  preschoolers: {
    title: "Preschoolers Program",
    subtitle: "Inquiry-based projects, early literacy, math concepts & school readiness",
    age: "36–48 Months",
    hours: "8:30 AM – 1:30 PM (Flex Care available 7:00 AM – 4:00 PM)",
    ratio: "1:8 Educator Ratio",
    tag: "Inquiry & School Readiness",
    image: "/images/program_preschool.png",
    overview:
      "Our Preschoolers Program combines the UK EYFS framework with the Reggio Emilia philosophy. Children dive deep into long-term research projects, early mathematical reasoning, phonics, scientific inquiry, and collaborative creative arts.",
    highlights: [
      "Inquiry projects guided by child interests and teacher documentation",
      "Phonics, early reading, mark-making, and story creation studio",
      "Foundational numeracy, pattern recognition, and spatial logic",
      "Digital & Light Atelier investigations using projectors and light tables",
      "Preparation for primary school transition with strong self-confidence"
    ],
    curriculumFocus: [
      {
        title: "Project-Based Learning",
        description: "In-depth investigations into topics chosen by children, encouraging critical thinking, hypothesis testing, and presentation."
      },
      {
        title: "EYFS Early Literacy & Numeracy",
        description: "Structured yet playful exposure to letter sounds, counting, sorting, shapes, and expressive language skills."
      },
      {
        title: "Light & Digital Atelier",
        description: "Exploration of shadow, color mixing, geometry, and digital cameras as tools for learning."
      }
    ]
  },
  flexcare: {
    title: "Flex Care & Extended Hours",
    subtitle: "Flexible morning and afternoon care designed for modern family schedules",
    age: "6–48 Months",
    hours: "7:00 AM – 4:00 PM (Customizable daily & weekly schedules)",
    ratio: "Small Group Care",
    tag: "Family Convenience & Quality",
    image: "/images/program_flexcare.png",
    overview:
      "Designed specifically for working parents, Flex Care offers safe, high-quality extended early childhood education. Children enjoy pre-nursery breakfast care, afternoon atelier sessions, outdoor play, quiet resting hours, and specialized enrichment.",
    highlights: [
      "Early Morning Pre-Care from 7:00 AM for early drop-offs",
      "Afternoon Extended Enrichment until 4:00 PM",
      "Flexible 3-day, 4-day, or 5-day attendance options",
      "Healthy snack options & quiet rest/nap rooms",
      "Seamless integration with core morning nursery curriculum"
    ],
    curriculumFocus: [
      {
        title: "Extended Atelier & Outdoor Play",
        description: "Afternoon creative studios, storytime, sensory gardening, and relaxed peer socializing."
      },
      {
        title: "Restful & Nurturing Atmosphere",
        description: "Dedicated quiet resting areas with individualized bedding and gentle supervision."
      },
      {
        title: "Customized Scheduling",
        description: "Tailored shift options allowing families to pick the exact days and hours they require."
      }
    ]
  },
  "flex-care": {
    title: "Flex Care & Extended Hours",
    subtitle: "Flexible morning and afternoon care designed for modern family schedules",
    age: "6–48 Months",
    hours: "7:00 AM – 4:00 PM (Customizable daily & weekly schedules)",
    ratio: "Small Group Care",
    tag: "Family Convenience & Quality",
    image: "/images/program_flexcare.png",
    overview:
      "Designed specifically for working parents, Flex Care offers safe, high-quality extended early childhood education. Children enjoy pre-nursery breakfast care, afternoon atelier sessions, outdoor play, quiet resting hours, and specialized enrichment.",
    highlights: [
      "Early Morning Pre-Care from 7:00 AM for early drop-offs",
      "Afternoon Extended Enrichment until 4:00 PM",
      "Flexible 3-day, 4-day, or 5-day attendance options",
      "Healthy snack options & quiet rest/nap rooms",
      "Seamless integration with core morning nursery curriculum"
    ],
    curriculumFocus: [
      {
        title: "Extended Atelier & Outdoor Play",
        description: "Afternoon creative studios, storytime, sensory gardening, and relaxed peer socializing."
      },
      {
        title: "Restful & Nurturing Atmosphere",
        description: "Dedicated quiet resting areas with individualized bedding and gentle supervision."
      },
      {
        title: "Customized Scheduling",
        description: "Tailored shift options allowing families to pick the exact days and hours they require."
      }
    ]
  }
}

export default function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const program = programsData[resolvedParams.slug.toLowerCase()]

  if (!program) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            {program.title}
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            {program.subtitle}
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              Book a Visit
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Link href="/apply-online">
              <Button
                variant="outline"
                className="border-[#123B43]/20 text-[#123B43] hover:border-[#123B43] text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-lg transition-all"
              >
                Apply Online Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Program Details Overview Grid */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white group">
              <Image
                src={program.image}
                alt={program.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute top-4 right-4 bg-[#123B43] text-[#F0A080] text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                {program.age}
              </div>
            </div>

            {/* Overview & Quick Info */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
                Designed for Key Developmental Milestones
              </h2>
              <p className="text-base text-[#385E65] leading-relaxed">
                {program.overview}
              </p>

              <div className="bg-[#FFFDF9] p-6 rounded-xl border border-[#E2E6E7] space-y-3">
                <div className="flex items-center gap-3 text-xs font-bold text-[#123B43]">
                  <Clock className="w-4 h-4 text-[#F0A080]" />
                  <span>Program Hours: <span className="font-normal text-[#385E65]">{program.hours}</span></span>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold text-[#123B43]">
                  <Users className="w-4 h-4 text-[#F0A080]" />
                  <span>Staffing Ratio: <span className="font-normal text-[#385E65]">{program.ratio}</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-[#F5F6F6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              What Makes Our {program.title} Unique
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {program.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-[#E2E6E7] flex items-start gap-4 shadow-xs"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-[#123B43] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Focus Areas */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Core Pillars of Learning & Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {program.curriculumFocus.map((focus, idx) => (
              <div
                key={idx}
                className="bg-[#FFFDF9] p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FBE8DF] text-[#123B43] flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-[#F0A080]" />
                </div>
                <h3 className="text-xl font-bold font-heading text-[#123B43]">{focus.title}</h3>
                <p className="text-xs text-[#385E65] leading-relaxed">{focus.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <AdmissionsCTASection />

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
