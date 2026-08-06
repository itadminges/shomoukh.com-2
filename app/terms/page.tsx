"use client"

import { FileText, Sparkles } from "lucide-react"

export default function TermsPage() {
  const sections = [
    {
      title: "1. Website & Portal Terms",
      content: "Welcome to the Shomoukh Nursery School website and digital platforms. By accessing and using our website, parent portal, or application tools, you agree to adhere to these terms and conditions of use."
    },
    {
      title: "2. Intellectual Property",
      content: "All photographs, atelier curriculum documentation, branding logos, text, and design assets are the intellectual property of Global Education Services L.L.C. and Shomoukh Nursery School, protected under international copyright regulations."
    },
    {
      title: "3. Acceptable Use",
      content: "Users may not engage in unlawful data extraction, unauthorized platform access, or malicious distribution of website resources."
    },
    {
      title: "4. Nursery Information & Services Disclaimer",
      content: "While every effort is made to maintain up-to-date program schedules, fee schedules, and campus details, Shomoukh Nursery School reserves the right to refine academic terms and facility operations as required by Ministry guidelines."
    },
    {
      title: "5. Limitation of Liability",
      content: "Shomoukh Nursery School shall not be held liable for indirect damages arising from external site navigation or network connectivity interruptions."
    },
    {
      title: "6. Governing Law",
      content: "These terms and conditions are governed by and construed in accordance with the laws of the Sultanate of Oman."
    }
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <FileText className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              LEGAL TERMS
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Terms & Conditions
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Governing the use of digital platforms, application services, and website interactions for Shomoukh Nursery School.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-10">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-[#FFFDF9] p-8 rounded-2xl border border-[#E2E6E7] space-y-3">
              <h2 className="text-xl font-bold font-heading text-[#123B43] border-l-4 border-[#F0A080] pl-4">
                {section.title}
              </h2>
              <p className="text-sm text-[#385E65] leading-relaxed pl-4">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
