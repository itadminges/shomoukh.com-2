"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, Phone, Mail, Clock, MapPin } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { ScrollReveal } from "@/components/scroll-reveal"

export function AdmissionsCTASection() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  return (
    <>
      <section className="py-20 lg:py-28 bg-[#FBE8DF] text-[#123B43] font-sans border-b border-[#E2E6E7] relative">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 7 Columns */}
            <ScrollReveal direction="left" className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
                Give Your Child a Strong Start
              </h2>
              <p className="text-base text-[#385E65] leading-relaxed max-w-xl">
                Discover our Reggio Emilia-inspired learning environment, meet our qualified educators, and find the right program for your child's developmental journey.
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button
                  onClick={() => setTourModalOpen(true)}
                  className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-md transition-all shadow-md flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Visit
                </Button>

                <Link href="/apply-online">
                  <Button
                    className="bg-[#E5DA7D] hover:bg-[#D8CB6B] text-[#123B43] text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-md transition-all shadow-sm flex items-center gap-2"
                  >
                    Apply Online
                    <ArrowRight className="w-4 h-4 text-[#123B43]" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>

            {/* Right 5 Columns: Admissions Contact Card */}
            <ScrollReveal direction="right" className="lg:col-span-5 bg-white border border-[#E2E6E7] p-8 rounded-lg shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-[#123B43] font-heading border-b border-[#E2E6E7] pb-4">
                Admissions Contact Office
              </h3>
              <ul className="space-y-4 text-xs text-[#385E65]">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <span>+968 24555515 / +968 24600610</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <span>info.almouj@shomoukh.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <span>Sunday – Thursday: 07:00 AM – 04:00 PM</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F0A080] shrink-0 mt-0.5" />
                  <span>Al Mouj Campus & Al Qurm Campus, Muscat</span>
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </>
  )
}
