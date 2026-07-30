"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Compass,
  Sparkles,
  Users,
  Palette,
  HeartHandshake,
  Quote,
  CheckCircle2,
  BookOpen
} from "lucide-react"

export function PhilosophySection() {
  const [activePillar, setActivePillar] = useState(0)

  const pillars = [
    {
      id: "capable-learners",
      number: "01",
      icon: Compass,
      title: "Children as Capable Learners",
      subtitle: "Curious, competent & full of potential",
      description:
        "We view children as naturally curious, competent, and full of potential. Our curriculum encourages them to explore, question, experiment, and express ideas through multi-sensory experiences.",
      tags: ["Multi-Sensory", "Curiosity-Led", "Self-Directed"],
      image: "/images/program_preschool.png",
      imageCaption: "Hands-on discovery & multi-sensory learning studio"
    },
    {
      id: "environment-educator",
      number: "02",
      icon: Palette,
      title: "Environment as an Educator",
      subtitle: "Thoughtfully crafted ateliers & natural light",
      description:
        "Our learning spaces are intentionally crafted with natural light, organic materials, and open-ended atelier areas that invite inquiry, independence, and creative collaboration.",
      tags: ["Natural Light", "Organic Materials", "Atelier Areas"],
      image: "/images/env_outdoor.png",
      imageCaption: "Natural light, open-ended atelier & exploration spaces"
    },
    {
      id: "learning-relationships",
      number: "03",
      icon: HeartHandshake,
      title: "Learning Through Relationships",
      subtitle: "Active partnership between child, teacher & family",
      description:
        "Deep learning happens in connection. Educators, children, and families work in active partnership, respecting each child's voice and constructing knowledge together.",
      tags: ["Family Partnership", "Co-Construction", "Child Voice"],
      image: "/images/about_nursery.png",
      imageCaption: "Collaborative learning & child-family partnerships"
    }
  ]

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-[#FFFDF9] via-[#FDF7F2] to-[#FBE8DF]/40 font-sans border-b border-[#E2E6E7] relative overflow-hidden">
      {/* Soft Decorative Ambient Background Elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F0A080]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 lg:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-3.5 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              OUR PHILOSOPHY
            </span>
            <span className="text-[#F0A080] font-bold">•</span>
            <span className="text-[11px] font-semibold text-[#385E65] tracking-wide">
              Reggio Emilia Inspired
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
            Learning Through Curiosity, Connection and Discovery
          </h2>

          <div className="relative mt-4 p-5 sm:p-6 bg-white/80 backdrop-blur-md rounded-xl border border-[#F0A080]/25 shadow-sm">
            <div className="absolute -left-1 top-4 bottom-4 w-1 bg-[#F0A080] rounded-full" />
            <div className="flex gap-3 items-start">
              <Quote className="w-6 h-6 text-[#F0A080] shrink-0 mt-0.5" />
              <p className="text-sm sm:text-base text-[#385E65] leading-relaxed italic font-medium">
                Rooted in the internationally acclaimed Reggio Emilia philosophy, our approach nurtures the{" "}
                <span className="font-semibold text-[#123B43] not-italic underline decoration-[#F0A080]/50 decoration-2 underline-offset-4">
                  100 languages of children
                </span>
                —valuing their individual expression through art, movement, building, and dialogue.
              </p>
            </div>
          </div>
        </div>

        {/* Content & Interactive Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: 3 Pillars (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon
              const isActive = activePillar === idx

              return (
                <div
                  key={pillar.id}
                  onClick={() => setActivePillar(idx)}
                  className={`group relative p-6 sm:p-7 rounded-2xl transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? "bg-white shadow-xl shadow-[#123B43]/5 border-[#F0A080] ring-1 ring-[#F0A080]/30"
                      : "bg-white/70 hover:bg-white border-[#E2E6E7] hover:border-[#F0A080]/40 shadow-xs hover:shadow-md"
                  }`}
                >
                  {/* Left Active Line Indicator */}
                  <div
                    className={`absolute left-0 top-6 bottom-6 w-1.5 rounded-r-full transition-all duration-300 ${
                      isActive ? "bg-[#F0A080]" : "bg-transparent group-hover:bg-[#F0A080]/30"
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    {/* Icon & Pillar Number */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? "bg-[#123B43] text-[#F0A080] shadow-md"
                            : "bg-[#FBE8DF] text-[#123B43] group-hover:bg-[#123B43] group-hover:text-[#F0A080]"
                        }`}
                      >
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold font-mono tracking-widest text-[#F0A080] bg-[#FBE8DF]/60 px-2 py-1 rounded">
                        {pillar.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-[#123B43] font-heading group-hover:text-[#123B43]">
                          {pillar.title}
                        </h3>
                        {isActive && (
                          <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0" />
                        )}
                      </div>

                      <p className="text-sm text-[#385E65] leading-relaxed">
                        {pillar.description}
                      </p>

                      {/* Pillar Tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {pillar.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className={`text-[11px] font-medium px-2.5 py-1 rounded-full transition-colors ${
                              isActive
                                ? "bg-[#FBE8DF] text-[#123B43] border border-[#F0A080]/30"
                                : "bg-[#F5F6F6] text-[#385E65]"
                            }`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* CTA Buttons */}
            <div className="pt-6 flex flex-wrap items-center gap-4">
              <Link href="/about#philosophy">
                <Button className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center gap-2.5 group">
                  Explore Our Approach
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>

              <Link href="/about">
                <Button variant="outline" className="border-[#123B43]/20 hover:border-[#123B43] text-[#123B43] text-xs uppercase tracking-wider font-bold px-6 py-3.5 rounded-lg transition-all flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#F0A080]" />
                  Read Full Philosophy
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Multi-Layered Visual Display (5 cols) */}
          <div className="lg:col-span-5 relative lg:sticky lg:top-28">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white group">
              {/* Image with smooth transition based on active pillar */}
              <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden bg-[#123B43]/5">
                <Image
                  src={pillars[activePillar].image}
                  alt={pillars[activePillar].title}
                  fill
                  className="object-cover object-center transition-all duration-700 ease-out group-hover:scale-105"
                  priority
                />

                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B43]/90 via-[#123B43]/30 to-transparent" />

                {/* Floating Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-white/90 backdrop-blur-md text-[#123B43] text-xs font-bold px-3 py-1.5 rounded-full shadow-md border border-white/50 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
                    Pillar {pillars[activePillar].number}
                  </span>
                  <span className="bg-[#123B43]/80 backdrop-blur-md text-white text-[11px] font-medium px-3 py-1.5 rounded-full">
                    Reggio Emilia Model
                  </span>
                </div>

                {/* Bottom Content Card Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 space-y-2 text-white">
                  <div className="text-xs uppercase tracking-widest font-bold text-[#F0A080]">
                    {pillars[activePillar].subtitle}
                  </div>
                  <h4 className="text-lg font-bold font-heading leading-tight">
                    {pillars[activePillar].title}
                  </h4>
                  <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                    {pillars[activePillar].imageCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Overlapping Badge Card */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-[#E2E6E7] items-center gap-3 max-w-xs z-20">
              <div className="w-10 h-10 rounded-lg bg-[#FBE8DF] text-[#F0A080] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-[#123B43]" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#123B43]">100 Languages of Children</p>
                <p className="text-[11px] text-[#385E65]">Art • Movement • Dialogue • Inquiry</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

