"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Monitor, Smartphone, Download, UserCheck, ShieldCheck, ArrowUpRight, Bell, Calendar, Camera } from "lucide-react"

export default function ParentsPage() {
  const portalFeatures = [
    {
      title: "Real-time Activity Logs",
      description: "Receive updates, photos, and notes on your child's daily explorations, atelier work, and meals.",
      icon: Camera
    },
    {
      title: "Direct Educator Messaging",
      description: "Communicate directly with lead teachers and administration in a secure environment.",
      icon: UserCheck
    },
    {
      title: "Event Calendar & Notices",
      description: "Stay informed about upcoming nursery events, parent workshops, and term dates.",
      icon: Calendar
    },
    {
      title: "Digital Attendance & Health",
      description: "Track check-in times, health logs, and emergency contact details securely.",
      icon: ShieldCheck
    }
  ]

  return (
    <div className="min-h-screen bg-white font-sans pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FBE8DF]/40 via-white to-white text-[#123B43] py-16 sm:py-20 lg:py-24 pt-28 sm:pt-32 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-4">
          <div className="inline-block bg-[#FBE8DF] border border-[#F0A080]/30 px-3.5 py-1.5 rounded-sm">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              PARENT RESOURCES
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-3xl leading-[1.15] text-[#123B43]">
            Shomoukh Parents Portal
          </h1>
          <p className="text-base sm:text-lg text-[#385E65] max-w-2xl leading-relaxed font-medium">
            Access the parent portal for multiple platforms to stay seamlessly connected with your child's daily learning journey.
          </p>
        </div>
      </section>

      {/* Main Access Cards */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              MULTI-PLATFORM ACCESS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Choose Your Platform
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Sign in via web browser or download the dedicated mobile app for your mobile devices.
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
                <p className="text-xs text-[#385E65] leading-relaxed">
                  Click the link & sign in to the Shomoukh nursery school's parent portal directly from any desktop or laptop browser.
                </p>
              </div>
              <a
                href="https://portal.alshomoukh.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#123B43] hover:bg-[#0E2E35] text-white text-xs uppercase tracking-wider font-bold py-3.5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2"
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
                <p className="text-xs text-[#385E65] leading-relaxed">
                  Download Shomoukh nursery school's app for your iOS devices from the Apple App Store.
                </p>
              </div>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold py-3.5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2"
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
                <p className="text-xs text-[#385E65] leading-relaxed">
                  Download Shomoukh nursery school's app for your Android devices from Google Play.
                </p>
              </div>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold py-3.5 rounded-md transition-all shadow-sm flex items-center justify-center gap-2"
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
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              PORTAL CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              What You Can Do on the Parent Portal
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
                  <p className="text-xs text-[#385E65] leading-relaxed">{feat.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
