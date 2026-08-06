"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Heart, Sparkles, BookOpen, Calendar, ArrowRight } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export default function InvolvementPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const initiatives = [
    {
      title: "Parent-Teacher Association (PTA)",
      description: "A collaborative bridge between families and educators, organizing community events, ateliers, and seasonal gatherings.",
      icon: Users,
      tag: "Family Partnership"
    },
    {
      title: "Reggio Emilia Parent Workshops",
      description: "Interactive monthly sessions exploring early childhood inquiry, atelier research at home, and positive parenting strategies.",
      icon: BookOpen,
      tag: "Learning Workshops"
    },
    {
      title: "Community Cultural Celebrations",
      description: "Celebrating Omani National Day, Family Day, and international cultural events together as one nursery family.",
      icon: Heart,
      tag: "Cultural Events"
    }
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
              PARENT & COMMUNITY INVOLVEMENT
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Building Strong Connections Together
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            At Shomoukh Nursery School, we believe parents are the child's primary educators. We invite active participation in our ateliers, workshops, and community events.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              Join Our Community
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Initiatives Grid */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((item, idx) => {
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

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
