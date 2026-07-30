"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Calendar, MapPin, User, Mail, Phone, Baby, Sparkles } from "lucide-react"

export default function BookATourPage() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    parentFullName: "",
    childFullName: "",
    email: "",
    childGender: "Female",
    childDob: "",
    preferredVisitDateTime: "",
    phone: "",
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
              BOOK A VISIT
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Our Shomoukh Team is Eager to Welcome You
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Schedule a personalized campus tour at your convenience to visit our classrooms, ateliers, and outdoor spaces in Muscat.
          </p>
        </div>
      </section>

      {/* 02. Tour Booking Form */}
      <section className="py-20 max-w-3xl mx-auto px-6">
        <div className="bg-white p-8 lg:p-12 rounded-3xl border border-[#E2E6E7] shadow-xl">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 text-[#F0A080] mx-auto" />
              <h2 className="text-3xl font-bold font-heading text-[#123B43]">Tour Request Received</h2>
              <p className="text-sm text-[#385E65] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-bold text-[#123B43]">{formData.parentFullName}</span>. Our admissions coordinator for <span className="font-bold text-[#123B43]">{formData.campus}</span> will contact you shortly to confirm your visit date.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1 pb-4 border-b border-[#E2E6E7]">
                <h3 className="text-2xl font-bold font-heading text-[#123B43]">Schedule Your Guided Tour</h3>
                <p className="text-sm text-[#385E65]">Please provide your family details below:</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Parent Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Parent Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter parent full name"
                    value={formData.parentFullName}
                    onChange={(e) => setFormData({ ...formData, parentFullName: e.target.value })}
                    className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                  />
                </div>

                {/* Child Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Child Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter child full name"
                    value={formData.childFullName}
                    onChange={(e) => setFormData({ ...formData, childFullName: e.target.value })}
                    className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+968 9XXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                  />
                </div>

                {/* Child DOB */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Child Date of Birth</label>
                  <input
                    type="date"
                    value={formData.childDob}
                    onChange={(e) => setFormData({ ...formData, childDob: e.target.value })}
                    className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                  />
                </div>

                {/* Preferred Campus */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Preferred Campus *</label>
                  <select
                    value={formData.campus}
                    onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                    className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                  >
                    <option value="Al Mouj Campus">Al Mouj Campus</option>
                    <option value="Al Qurm Campus">Al Qurm Campus</option>
                  </select>
                </div>
              </div>

              {/* Preferred Date & Time */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Preferred Visit Date & Time *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sunday morning 9:00 AM"
                  value={formData.preferredVisitDateTime}
                  onChange={(e) => setFormData({ ...formData, preferredVisitDateTime: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#123B43] uppercase tracking-wider">Special Notes or Questions</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your child or any specific questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white border border-[#E2E6E7] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 transition-all"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold uppercase tracking-wider py-4 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Submit Tour Booking
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
