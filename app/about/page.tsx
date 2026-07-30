import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Heart,
  Sparkles,
  Users,
  Recycle,
  ShieldCheck,
  Compass,
  Quote,
  Target,
  Eye,
  Award,
  CheckCircle2
} from "lucide-react"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

export default function AboutPage() {
  const corePrinciples = [
    {
      title: "Community",
      description:
        "At Shomoukh, we believe in diversity while deeply respecting Omani values. We organize various activities and events throughout the academic year to build a strong sense of community.",
      icon: Users,
      tag: "Omani Values & Global Outlook"
    },
    {
      title: "Giving Back",
      description:
        "Our school has close ties with the local community and organizes various events during the academic year to support those in need.",
      icon: Heart,
      tag: "Social Responsibility"
    },
    {
      title: "Environment",
      description:
        "We constantly promote environmental sustainability and awareness through our activities, teaching the importance of Reducing, Reusing, and Recycling.",
      icon: Recycle,
      tag: "Eco-Sustainability"
    },
    {
      title: "Health & Safety",
      description:
        "We make your child's health and safety our top priority. Our standards are the highest in the industry, meeting or exceeding all local and state guidelines.",
      icon: ShieldCheck,
      tag: "Highest Care Standards"
    }
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* 01. Page Hero Banner */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        {/* Soft Ambient Glows */}
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              ABOUT SHOMOUKH NURSERY
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Welcome to Shomoukh Nursery Schools
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            The First & Only <span className="text-[#123B43] font-semibold underline decoration-[#F0A080]/60 decoration-2 underline-offset-4">Reggio Emilia Inspired Nursery School</span> in the Sultanate of Oman.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Link href="/admissions">
              <Button className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2">
                Join Our Family
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/book-a-tour">
              <Button variant="outline" className="border-[#123B43]/20 text-[#123B43] hover:border-[#123B43] text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-lg transition-all">
                Book a Campus Tour
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 02. Main Welcome & Reggio Emilia Intro */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-2xl bg-white group">
              <Image
                src="/images/about_nursery.png"
                alt="Shomoukh Early Childhood Nursery Campus"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123B43]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-[#F0A080] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Muscat Campus
                </span>
                <p className="text-sm font-semibold mt-2 text-white/90">
                  Nurturing environment designed with natural light & open ateliers
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-3 py-1 rounded-full">
                <Compass className="w-3.5 h-3.5 text-[#F0A080]" />
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
                  OUR PHILOSOPHY & ETHOS
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43] leading-snug">
                Inspired by the Reggio Emilia Approach
              </h2>

              <p className="text-base text-[#385E65] leading-relaxed">
                Shomoukh Early Childhood Education is an International Early Years Nursery School, inspired by the Reggio Emilia approach, originated in Italy. In our school, children are viewed as unique, capable, resilient, creative, curious, and intelligent. We embrace everyone's culture while offering children a wide range of opportunities to become confident and prepare them to meet future challenges.
              </p>

              <div className="p-5 bg-[#FFFDF9] rounded-xl border border-[#F0A080]/30 shadow-xs relative">
                <Quote className="w-6 h-6 text-[#F0A080] mb-2" />
                <p className="text-sm text-[#385E65] leading-relaxed italic">
                  Our students are active citizens who reach their full potential within a safe, healthy, nurturing, and aesthetic environment that respects their rights and opinions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Mission & Vision Cards */}
      <section className="py-20 border-b border-[#E2E6E7] bg-gradient-to-b from-white to-[#FDF7F2]/60">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="bg-white p-8 lg:p-10 rounded-2xl border border-[#F0A080]/30 shadow-lg relative overflow-hidden group hover:border-[#F0A080] transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FBE8DF] rounded-bl-full -z-0 group-hover:scale-110 transition-transform" />
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                  OUR MISSION
                </span>
                <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                  Lifelong Learning & Creativity
                </h3>
                <p className="text-sm text-[#385E65] leading-relaxed">
                  Our mission is to provide high-quality childcare services and promote the development of creativity and self-confidence of children in a positive, friendly, and respectful learning environment to prepare them for a lifelong learning experience. We value partnerships between the nursery, parents, and the community.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white p-8 lg:p-10 rounded-2xl border border-[#F0A080]/30 shadow-lg relative overflow-hidden group hover:border-[#F0A080] transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FBE8DF] rounded-bl-full -z-0 group-hover:scale-110 transition-transform" />
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                  OUR VISION
                </span>
                <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                  A Happy & Nurturing Environment
                </h3>
                <p className="text-sm text-[#385E65] leading-relaxed">
                  Our Vision at Shomoukh nursery school is to create a happy and fun environment that emphasizes the social, emotional, physical, and mental development of each child, ensuring they flourish in confidence and curious inquiry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Core Principles Grid */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              CORE PRINCIPLES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              The Four Foundations of Shomoukh
            </h2>
            <p className="text-sm text-[#385E65]">
              Guiding principles that shape every child's day-to-day nursery experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {corePrinciples.map((principle, idx) => {
              const IconComp = principle.icon
              return (
                <div
                  key={idx}
                  className="bg-white p-7 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FBE8DF] text-[#123B43] group-hover:bg-[#123B43] group-hover:text-[#F0A080] transition-colors flex items-center justify-center shadow-xs">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#F0A080] bg-[#FBE8DF]/50 px-2.5 py-1 rounded-md inline-block">
                      {principle.tag}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">
                      {principle.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 05. Admissions CTA */}
      <AdmissionsCTASection />
    </div>
  )
}
