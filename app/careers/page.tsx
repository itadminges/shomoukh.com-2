"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Briefcase, GraduationCap, Users, Heart, Sparkles, Mail, ArrowRight } from "lucide-react"

export default function CareersPage() {
  const roles = [
    {
      title: "Lead Reggio Educator",
      category: "Pedagogy & Classroom",
      description: "Guiding child-led research projects, atelier provocations, and documentation across infant, toddler, or preschool ateliers.",
      icon: GraduationCap
    },
    {
      title: "Atelieriste & Art Specialist",
      category: "Creative Arts",
      description: "Managing clay, light, and multi-sensory ateliers to stimulate children's artistic expression and symbolic languages.",
      icon: Sparkles
    },
    {
      title: "Infant Care Specialist",
      category: "Early Care",
      description: "Providing warm, individualized infant routines, tummy-time play, and responsive caregiver attachment.",
      icon: Heart
    },
    {
      title: "Campus Administration & Support",
      category: "Operations",
      description: "Welcoming nursery families, coordinating admissions, and assisting daily campus operations in Muscat.",
      icon: Briefcase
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
            <Briefcase className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              JOIN OUR EDUCATIONAL TEAM
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Careers at Shomoukh Nursery
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Join an international team of passionate early childhood educators, atelieristas, and care professionals shaping early childhood in Oman.
          </p>
        </div>
      </section>

      {/* Open Opportunities */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Career Paths & Opportunities
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              We offer ongoing professional development, award-winning Reggio Emilia training, and a supportive workplace environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roles.map((role, idx) => {
              const IconComp = role.icon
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
                      {role.category}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">
                      {role.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Contact Box */}
          <div className="bg-[#123B43] text-white p-8 lg:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading">Submit Your CV</h3>
              <p className="text-sm text-white/80 max-w-xl">
                Interested in joining our team? Send your CV and cover letter to our campus recruitment team.
              </p>
            </div>
            <a
              href="mailto:info.almouj@shomoukh.com"
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md transition-all shrink-0 flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Email Careers Team
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
