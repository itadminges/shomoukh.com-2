"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Send, CheckCircle2, Calendar, Sparkles, Clock } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [tourModalOpen, setTourModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    childDob: "",
    campus: "Al Mouj Campus",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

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
              GET IN TOUCH
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Our Campus Locations in Muscat
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Our admissions and admin teams are available across two convenient nursery campuses in Muscat to assist you with program inquiries, campus tours, and enrollment.
          </p>
        </div>
      </section>

      {/* 02. Two Campuses Cards */}
      <section className="py-20 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Al Mouj Campus */}
            <div className="bg-[#FFFDF9] p-8 lg:p-10 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-6 hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-[#F0A080] uppercase tracking-wider block">
                      Main Hub Campus
                    </span>
                    <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                      Al Mouj Campus
                    </h3>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#385E65] pt-2">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F0A080] shrink-0 mt-1" />
                  <span>Al Mouj Main Street, Main Community Hub, Muscat, Sultanate of Oman</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <a href="tel:+96824555515" className="text-[#123B43] font-bold hover:text-[#F0A080] transition-colors">
                    +968 24555515
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <a href="mailto:info.almouj@shomoukh.com" className="text-[#123B43] font-medium hover:underline">
                    info.almouj@shomoukh.com
                  </a>
                </p>
                <p className="flex items-center gap-3 pt-2 text-xs font-semibold text-[#123B43]">
                  <Clock className="w-4 h-4 text-[#F0A080] shrink-0" />
                  Hours: Sun – Thu, 7:00 AM – 4:00 PM
                </p>
              </div>
            </div>

            {/* Al Qurm Campus */}
            <div className="bg-[#FFFDF9] p-8 lg:p-10 rounded-2xl border border-[#E2E6E7] shadow-sm space-y-6 hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#123B43] text-[#F0A080] flex items-center justify-center shadow-md">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-[#F0A080] uppercase tracking-wider block">
                      Shatti Al Qurm Campus
                    </span>
                    <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                      Al Qurm Campus
                    </h3>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#385E65] pt-2">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F0A080] shrink-0 mt-1" />
                  <span>Al Suraj St, Shatti Al Qurm Way 3046, Bldg 355, Muscat, Sultanate of Oman</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <a href="tel:+96824600610" className="text-[#123B43] font-bold hover:text-[#F0A080] transition-colors">
                    +968 24600610
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F0A080] shrink-0" />
                  <a href="mailto:info.alqurum@shomoukh.com" className="text-[#123B43] font-medium hover:underline">
                    info.alqurum@shomoukh.com
                  </a>
                </p>
                <p className="flex items-center gap-3 pt-2 text-xs font-semibold text-[#123B43]">
                  <Clock className="w-4 h-4 text-[#F0A080] shrink-0" />
                  Hours: Sun – Thu, 7:00 AM – 4:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Contact Form & Tour Action Section */}
      <section className="py-20 lg:py-28 bg-[#F5F6F6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-8 lg:p-12 rounded-3xl border border-[#E2E6E7] shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                  SEND AN INQUIRY
                </span>
                <h2 className="text-3xl font-bold font-heading text-[#123B43]">
                  We Would Love to Hear From You
                </h2>
                <p className="text-sm text-[#385E65]">
                  Fill in the form below and our admissions coordinator will respond within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#FBE8DF]/50 border border-[#F0A080]/30 rounded-2xl text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#F0A080] mx-auto" />
                  <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm text-[#385E65]">
                    Thank you for reaching out to Shomoukh Nursery. Our team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                        Parent Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
                        placeholder="e.g. Sarah Al Hinai"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
                        placeholder="e.g. sarah@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
                        placeholder="+968 9XXXXXXX"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                        Preferred Campus *
                      </label>
                      <select
                        value={formData.campus}
                        onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all bg-white"
                      >
                        <option value="Al Mouj Campus">Al Mouj Campus</option>
                        <option value="Al Qurm Campus">Al Qurm Campus</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">
                      Your Message or Inquiry
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
                      placeholder="Ask any questions about programs, fees, or campus tours..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold uppercase tracking-wider py-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </Button>
                </form>
              )}
            </div>

            {/* Quick Tour Booking Card */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#123B43] to-[#1A4B55] text-white p-8 lg:p-10 rounded-3xl shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#F0A080]/10 rounded-full blur-2xl pointer-events-none" />

              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
                EXPERIENCE SHOMOUKH
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold font-heading">
                Prefer a Guided Tour of Our Ateliers?
              </h3>

              <p className="text-sm text-white/80 leading-relaxed">
                Book a personalized campus walk-through with our early childhood specialists. Observe children engaged in the Reggio Emilia ateliers and outdoor learning spaces.
              </p>

              <div className="pt-4">
                <Button
                  onClick={() => setTourModalOpen(true)}
                  className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold uppercase tracking-wider py-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Schedule a Visit Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
