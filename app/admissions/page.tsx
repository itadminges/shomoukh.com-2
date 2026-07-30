"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  CheckCircle2,
  FileText,
  Calendar,
  ArrowRight,
  UserCheck,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  ClipboardList
} from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

export default function AdmissionsPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const steps = [
    {
      step: "01",
      title: "Book a Campus Tour",
      description:
        "Visit Shomoukh nursery school together with your child during working hours to experience our ateliers and natural learning spaces firsthand.",
      actionLabel: "Schedule Tour",
      actionType: "modal"
    },
    {
      step: "02",
      title: "Submit Online Application",
      description:
        "Submit your child's details, health records, and family preferences through our convenient online admissions portal.",
      actionLabel: "Apply Online",
      actionHref: "/apply-online"
    },
    {
      step: "03",
      title: "Secure Your Enrollment",
      description:
        "Upon application review and space confirmation, proceed with initial term registration to lock in your child's place.",
      actionLabel: "Contact Admissions",
      actionHref: "/contact"
    }
  ]

  const requiredDocuments = [
    "Child's Birth Certificate Copy",
    "Child's Passport & Resident Identity Card",
    "Parent/Guardian Passport & Civil IDs",
    "Up-to-Date Immunization / Vaccination Record",
    "4 Recent Passport-Sized Photographs",
    "Completed Emergency & Health Disclosure Form"
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* 01. Page Hero */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#123B43]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              ADMISSIONS & REGISTRATION
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Begin Your Child's Journey at Shomoukh
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Admissions are offered on an ongoing basis. While main registration takes place prior to the academic year, we welcome applications year-round subject to space availability.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book a Visit
            </Button>
            <Link href="/apply-online">
              <Button
                variant="outline"
                className="border-[#123B43]/20 text-[#123B43] hover:border-[#123B43] text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-lg transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-[#F0A080]" />
                Apply Online Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 02. Welcome Banner */}
      <section className="py-20 lg:py-24 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="bg-gradient-to-r from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 p-8 lg:p-12 rounded-3xl border border-[#F0A080]/30 shadow-lg space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              WELCOME FAMILIES
            </span>
            <h2 className="text-3xl font-bold font-heading text-[#123B43]">
              Join Our Diverse & Nurturing Community
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed max-w-3xl">
              Our dedicated admissions team looks forward to meeting your family. We offer full-time and flexible early education programs for children aged 6 months to 4 years within a safe, inspiring environment.
            </p>
          </div>
        </div>
      </section>

      {/* 03. Three Steps to Enrollment */}
      <section className="py-20 lg:py-28 bg-[#F5F6F6] border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              SIMPLE ENROLLMENT PROCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Three Easy Steps to Join
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] font-mono font-bold text-lg flex items-center justify-center shadow-md">
                    {st.step}
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#385E65] leading-relaxed">
                    {st.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E6E7]">
                  {st.actionType === "modal" ? (
                    <button
                      onClick={() => setTourModalOpen(true)}
                      className="text-xs uppercase tracking-wider font-bold text-[#F0A080] hover:text-[#E08E6E] flex items-center gap-1.5 transition-colors group-hover:translate-x-1 duration-300"
                    >
                      {st.actionLabel} <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <Link
                      href={st.actionHref!}
                      className="text-xs uppercase tracking-wider font-bold text-[#F0A080] hover:text-[#E08E6E] flex items-center gap-1.5 transition-colors group-hover:translate-x-1 duration-300"
                    >
                      {st.actionLabel} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Required Documentation */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#FBE8DF] px-3 py-1 rounded-full">
              <ClipboardList className="w-3.5 h-3.5 text-[#F0A080]" />
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
                CHECKLIST
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Required Enrollment Documents
            </h2>
            <p className="text-base text-[#385E65]">
              Please prepare copies of the following documents prior to final registration:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {requiredDocuments.map((doc, dIdx) => (
              <div
                key={dIdx}
                className="bg-[#FFFDF9] p-5 rounded-xl border border-[#E2E6E7] flex items-center gap-3 shadow-xs hover:border-[#F0A080]/50 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-[#F0A080] shrink-0" />
                <span className="text-sm font-bold text-[#123B43]">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Admissions CTA */}
      <AdmissionsCTASection />

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
