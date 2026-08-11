"use client"

import { Monitor, Smartphone, Download, UserCheck, ShieldCheck, ArrowUpRight, Calendar, Camera } from "lucide-react"
import { VisualPageHero } from "@/components/visual-page-hero"

export default function ParentsPage() {
  const portalFeatures = [
    {
      title: "Real-time Activity Logs",
      description: "Follow daily notes, photos, meals, rest, and classroom moments in one place.",
      icon: Camera
    },
    {
      title: "Direct Educator Messaging",
      description: "Send practical questions to teachers and the nursery team through the portal.",
      icon: UserCheck
    },
    {
      title: "Event Calendar & Notices",
      description: "Check nursery events, parent workshops, reminders, and term dates.",
      icon: Calendar
    },
    {
      title: "Digital Attendance & Health",
      description: "Keep attendance, health notes, and emergency contact details up to date.",
      icon: ShieldCheck
    }
  ]

  return (
    <div className="min-h-screen bg-white font-sans pt-20">
      {/* Hero */}
      <VisualPageHero
        title="Parents Portal"
        description="Stay connected with your child's nursery day through the web portal or mobile app."
        image="/images/parents_hero.png"
        imageAlt="Shomoukh parent and child accessing mobile app updates"
      />

      {/* Main Access Cards */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Choose Your Access
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Use the web portal from a desktop browser, or download the app for your phone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Web-App */}
            <div className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#F0A080] transition-colors">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                  <Monitor className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-[#123B43]">Web-App Portal</h3>
                  <p className="text-sm text-[#385E65] leading-relaxed">
                  Sign in to the Shomoukh parent portal from any desktop or laptop browser.
                </p>
              </div>
              <a
                href="https://portal.alshomoukh.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#123B43] hover:bg-[#0E2E35] text-white text-sm font-bold py-3.5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2"
              >
                Sign In to Web Portal
                <ArrowUpRight className="w-4 h-4 text-[#F0A080]" />
              </a>
            </div>

            {/* iOS */}
            <div className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#F0A080] transition-colors">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                  <Smartphone className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-[#123B43]">iOS App</h3>
                  <p className="text-sm text-[#385E65] leading-relaxed">
                  Download the Shomoukh parent app for iPhone and iPad.
                </p>
              </div>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold py-3.5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download for iOS
              </a>
            </div>

            {/* Android */}
            <div className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-6 flex flex-col justify-between hover:border-[#F0A080] transition-colors">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                  <Smartphone className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-[#123B43]">Android App</h3>
                  <p className="text-sm text-[#385E65] leading-relaxed">
                  Download the Shomoukh parent app for Android phones and tablets.
                </p>
              </div>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold py-3.5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download for Android
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-[#F5F6F6] border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              What Parents Can Do
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portalFeatures.map((feat, idx) => {
              const IconComp = feat.icon
              return (
                <div key={idx} className="bg-white p-6 rounded-md border border-[#E2E6E7] shadow-sm space-y-3 hover:border-[#F0A080] transition-colors">
                  <div className="w-10 h-10 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-[#123B43]">{feat.title}</h3>
                  <p className="text-sm text-[#385E65] leading-relaxed">{feat.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
