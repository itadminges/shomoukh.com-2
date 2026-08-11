"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export function HeroSection() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  return (
    <>
      <section className="relative min-h-[84vh] lg:min-h-[88vh] flex items-center justify-center bg-[#FFFFFF] overflow-hidden font-sans">
        {/* Photographic Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_nursery.png"
            alt="Shomoukh Early Childhood Education Nursery Classroom"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center scale-105 transition-transform duration-1000"
          />
          {/* Organic White / Soft Peach Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pt-28 pb-16">
          <div className="max-w-2xl text-[#123B43] space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Brand Logo */}
            <div className="inline-block">
              <Image
                src="/Shomoukh-01.png"
                alt="Shomoukh Nursery School"
                width={240}
                height={75}
                className="h-14 sm:h-16 w-auto object-contain"
                priority
              />
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-normal leading-[1.08] text-[#123B43]">
              The First and Only Reggio Emilia Inspired Nursery School
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#385E65] font-medium leading-relaxed max-w-xl">
              In the Sultanate of Oman, education is a right and all children have potential.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button
                onClick={() => setTourModalOpen(true)}
                className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-normal font-bold px-7 py-3.5 rounded-md transition-all shadow-md flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book a Visit
              </Button>

              <Link href="/apply-online">
                <Button
                  className="bg-[#E5DA7D] hover:bg-[#D8CB6B] text-[#123B43] text-xs uppercase tracking-normal font-bold px-7 py-3.5 rounded-md transition-all shadow-md flex items-center gap-2"
                >
                  Apply Online
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>

              <Link
                href="/about"
                className="text-xs uppercase tracking-normal font-bold text-[#123B43] hover:text-[#F0A080] underline underline-offset-4 ml-2 transition-colors"
              >
                Discover Shomoukh
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </>
  )
}
