"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileText, Book, Calendar, Mail, Download, ArrowRight, BookOpen, Sparkles } from "lucide-react"

export default function PublicationsPage() {
  const publications = [
    {
      title: "Parent Welcome & Orientation Guide 2026/27",
      date: "ACADEMIC YEAR 2026/27",
      category: "Parent Guide",
      description: "Essential information regarding nursery hours, atelier schedules, drop-off protocols, health policies, and daily Parents App usage."
    },
    {
      title: "Reggio Emilia Early Years Pedagogy Handbook",
      date: "AUTUMN EDITION",
      category: "Educational Guide",
      description: "An overview of how child-led research projects, atelier provocations, and documentation shape early learning at Shomoukh."
    },
    {
      title: "Nursery Term Newsletter & Community Update",
      date: "TERM RECAP",
      category: "Community Newsletter",
      description: "Highlights of seasonal ateliers, outdoor play park milestones, and parent workshop sessions across both Muscat campuses."
    }
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              RESOURCES & PUBLICATIONS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Nursery Handbooks & Parent Resources
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Explore downloadable parent guides, term newsletters, and educational handbooks from Shomoukh Nursery School.
          </p>
        </div>
      </section>

      {/* Publications Grid */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {publications.map((pub, idx) => (
              <div
                key={idx}
                className="bg-[#FFFDF9] p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#F0A080] bg-[#FBE8DF] px-2.5 py-1 rounded-md inline-block">
                    {pub.category}
                  </span>
                  <h3 className="text-xl font-bold font-heading text-[#123B43]">
                    {pub.title}
                  </h3>
                  <p className="text-xs text-[#385E65] leading-relaxed">
                    {pub.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E6E7] flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#123B43]">{pub.date}</span>
                  <button className="text-xs font-bold text-[#F0A080] hover:text-[#E08E6E] flex items-center gap-1.5 transition-colors">
                    Download Guide <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
