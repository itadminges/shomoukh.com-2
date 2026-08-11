"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Send, CheckCircle2, Calendar, Clock, Navigation } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { VisualPageHero } from "@/components/visual-page-hero"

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

  const campuses = [
    {
      name: "Al Mouj Campus",
      label: "Main community hub",
      address: "Al Mouj Main Street, Main Community Hub, Muscat, Sultanate of Oman",
      phone: "+968 24555515",
      phoneHref: "tel:+96824555515",
      email: "info.almouj@shomoukh.com",
      emailHref: "mailto:info.almouj@shomoukh.com",
      image: "/images/almouj_campus.svg",
    },
    {
      name: "Al Qurm Campus",
      label: "Shatti Al Qurm",
      address: "Al Suraj St, Shatti Al Qurm Way 3046, Bldg 355, Muscat, Sultanate of Oman",
      phone: "+968 24600610",
      phoneHref: "tel:+96824600610",
      email: "info.alqurum@shomoukh.com",
      emailHref: "mailto:info.alqurum@shomoukh.com",
      image: "/images/alqurm_campus.svg",
    },
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* 01. Page Hero */}
      <VisualPageHero
        title="Contact Shomoukh"
        description="Speak with our admissions team, book a campus visit, or ask a question about programs, timings, and enrollment."
        image="/images/contact_hero.png"
        imageAlt="Shomoukh luxury nursery campus facade in Muscat"
      >
        <Button
          onClick={() => setTourModalOpen(true)}
          className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold px-8 py-3.5 rounded-md shadow-md hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Book a Visit
        </Button>
      </VisualPageHero>

      {/* 02. Two Campuses Cards */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-normal">
              Two Campuses in Muscat
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Choose the campus that best fits your family. Both locations support admissions inquiries, tours, and nursery enrollment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 bg-[#123B43] text-white rounded-md overflow-hidden min-h-[420px] relative">
              <Image
                src="/images/campus_network_bg.svg"
                alt="Muscat campus network connecting Al Mouj and Al Qurm"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-[#123B43]/55" />
              <div className="relative z-10 h-full p-8 lg:p-10 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-sm font-bold text-[#F0A080]">Campus network</span>
                  <h3 className="text-3xl font-bold font-heading leading-tight">
                    Al Mouj and Al Qurm
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    Two convenient nursery locations connected by one admissions team, shared standards, and the same early-years approach.
                  </p>
                </div>

                <div className="relative mt-10 py-8">
                  <div className="absolute left-8 right-8 top-1/2 h-px bg-white/35" />
                  {campuses.map((campus, idx) => (
                    <div
                      key={campus.name}
                      className={`relative z-10 inline-flex w-1/2 flex-col ${idx === 0 ? "items-start" : "items-end"} gap-3`}
                    >
                      <div className="w-14 h-14 rounded-full bg-[#F0A080] text-white flex items-center justify-center shadow-lg">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div className={`${idx === 0 ? "text-left" : "text-right"}`}>
                        <p className="text-sm font-bold">{campus.name}</p>
                        <p className="text-xs text-white/75">{campus.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {campuses.map((campus) => (
                <div key={campus.name} className="bg-[#FFFDF9] rounded-md border border-[#E2E6E7] shadow-sm overflow-hidden hover:border-[#F0A080] transition-colors">
                  <div className="relative aspect-[4/3] bg-[#123B43]/5">
                    <Image
                      src={campus.image}
                      alt={`${campus.name} visual`}
                      fill
                      sizes="(min-width: 1024px) 29vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-5">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center shrink-0">
                        <Navigation className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-[#F0A080] block">{campus.label}</span>
                        <h3 className="text-2xl font-bold font-heading text-[#123B43]">{campus.name}</h3>
                      </div>
                    </div>

                    <div className="space-y-3 text-sm text-[#385E65]">
                      <p className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#F0A080] shrink-0 mt-1" />
                        <span>{campus.address}</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-[#F0A080] shrink-0" />
                        <a href={campus.phoneHref} className="text-[#123B43] font-bold hover:text-[#F0A080] transition-colors">
                          {campus.phone}
                        </a>
                      </p>
                      <p className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-[#F0A080] shrink-0" />
                        <a href={campus.emailHref} className="text-[#123B43] font-medium hover:underline">
                          {campus.email}
                        </a>
                      </p>
                      <p className="flex items-center gap-3 pt-2 text-sm font-semibold text-[#123B43]">
                        <Clock className="w-4 h-4 text-[#F0A080] shrink-0" />
                        Hours: Sun - Thu, 7:00 AM - 4:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Contact Form & Tour Action Section */}
      <section className="py-20 lg:py-28 bg-[#F5F6F6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7 bg-white p-8 lg:p-12 rounded-md border border-[#E2E6E7] shadow-sm space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold font-heading text-[#123B43]">
                  Send an Inquiry
                </h2>
                <p className="text-sm text-[#385E65]">
                  Share your details and our admissions coordinator will follow up.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#FBE8DF]/50 border border-[#F0A080]/30 rounded-md text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#F0A080] mx-auto" />
                  <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-[#385E65]">
                    Thank you for contacting Shomoukh. Our team will be in touch shortly.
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
                        className="w-full px-4 py-3 rounded-md border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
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
                        className="w-full px-4 py-3 rounded-md border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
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
                        className="w-full px-4 py-3 rounded-md border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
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
                        className="w-full px-4 py-3 rounded-md border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all bg-white"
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
                      className="w-full px-4 py-3 rounded-md border border-[#E2E6E7] focus:border-[#F0A080] focus:ring-2 focus:ring-[#F0A080]/20 text-sm outline-none transition-all"
                      placeholder="Ask about programs, fees, campus tours, or availability..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold py-4 rounded-md shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Inquiry
                  </Button>
                </form>
              )}
            </div>

            {/* Quick Tour Booking Card */}
            <div className="lg:col-span-5 bg-[#123B43] text-white p-8 lg:p-10 rounded-md shadow-sm space-y-6 relative overflow-hidden">
              <span className="text-xs font-bold text-[#F0A080] block">
                Campus tours
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold font-heading">
                Prefer to Visit First?
              </h3>

              <p className="text-sm text-white/80 leading-relaxed">
                Book a guided visit with our admissions team and see the classrooms, ateliers, and outdoor learning spaces.
              </p>

              <div className="pt-4">
                <Button
                  onClick={() => setTourModalOpen(true)}
                  className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold py-4 rounded-md shadow-md transition-all flex items-center justify-center gap-2"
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
