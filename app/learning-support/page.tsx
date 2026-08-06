"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export default function LearningSupportPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const strategies = [
    "Individualized early childhood learning plans",
    "Tailored atelier and sensory adaptations",
    "Targeted speech & fine motor support",
    "Continuous developmental milestone tracking",
    "Close parent-educator partnership & daily logs"
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Heart className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              INDIVIDUALIZED CARE & INCLUSION
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Early Childhood Learning Support
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            At Shomoukh Nursery School, we embrace individual neurodiversity and ensure every infant, toddler, and preschooler receives tailored guidance in an inclusive environment.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              Consult Our Specialists
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Strategies Grid */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              A Collaborative Developmental Framework
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Our early childhood educators and specialists work hand-in-hand with parents to create a supportive classroom atmosphere where unique strengths are nurtured.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {strategies.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FFFDF9] p-5 rounded-xl border border-[#E2E6E7] shadow-xs flex items-center gap-3 hover:border-[#F0A080]/50 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0" />
                <span className="text-sm font-bold text-[#123B43]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
