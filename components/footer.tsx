"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Linkedin, Youtube, ArrowUpRight } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export function Footer() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  return (
    <footer className="bg-[#F5F6F6] text-[#123B43] pt-16 lg:pt-20 pb-10 border-t border-[#E2E6E7] font-sans">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-[#E2E6E7]">
          {/* Column 1: Institutional Intro & Logo */}
          <div className="lg:col-span-1 space-y-5">
            <Link href="/" className="inline-block">
              <Image
                src="/Shomoukh-01.png"
                alt="Shomoukh Nursery School Logo"
                width={200}
                height={65}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#385E65] leading-relaxed">
              A premier early-years institution providing a Reggio Emilia-inspired learning environment where children develop confidence, curiosity, and creativity.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-[#123B43] hover:bg-[#F0A080] text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#123B43] hover:bg-[#F0A080] text-white flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#123B43] hover:bg-[#F0A080] text-white flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-[#123B43] hover:bg-[#F0A080] text-white flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: About Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#123B43]">
              About Shomoukh
            </h4>
            <ul className="space-y-2.5 text-xs text-[#385E65]">
              <li><Link href="/about" className="hover:text-[#F0A080] transition-colors">Our Story & Philosophy</Link></li>
              <li><Link href="/about#philosophy" className="hover:text-[#F0A080] transition-colors">Educational Ethos</Link></li>
              <li><Link href="/about#mission" className="hover:text-[#F0A080] transition-colors">Mission & Vision</Link></li>
              <li><Link href="/about#principles" className="hover:text-[#F0A080] transition-colors">Core Principles</Link></li>
            </ul>
          </div>

          {/* Column 3: Learning Programs */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#123B43]">
              Programs
            </h4>
            <ul className="space-y-2.5 text-xs text-[#385E65]">
              <li><Link href="/programs#infants" className="hover:text-[#F0A080] transition-colors">Infants (3–11 Months)</Link></li>
              <li><Link href="/programs#toddlers" className="hover:text-[#F0A080] transition-colors">Toddlers (12–35 Months)</Link></li>
              <li><Link href="/programs#preschool" className="hover:text-[#F0A080] transition-colors">Preschoolers (36–48 Months)</Link></li>
              <li><Link href="/programs#flexcare" className="hover:text-[#F0A080] transition-colors">Flex-Care (6–48 Months)</Link></li>
              <li><Link href="/programs#facilities" className="hover:text-[#F0A080] transition-colors">Our Spaces & Ateliers</Link></li>
            </ul>
          </div>

          {/* Column 4: Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#123B43]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-[#385E65]">
              <li><Link href="/admissions" className="hover:text-[#F0A080] transition-colors">Admissions Process</Link></li>
              <li><Link href="/apply-online" className="hover:text-[#F0A080] transition-colors">Apply Online Form</Link></li>
              <li><Link href="/enrichment" className="hover:text-[#F0A080] transition-colors">Enrichments & Activities</Link></li>
              <li><Link href="/parents" className="hover:text-[#F0A080] transition-colors">Parent Portal & App</Link></li>
              <li>
                <button
                  onClick={() => setTourModalOpen(true)}
                  className="hover:text-[#E08E6E] text-left transition-colors text-[#F0A080] font-bold flex items-center gap-1"
                >
                  Book a Visit <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Details (Both Campuses) */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#123B43]">
              Our Campuses
            </h4>
            <div className="space-y-3 text-xs text-[#385E65]">
              <div>
                <p className="font-bold text-[#123B43]">Al Mouj Campus</p>
                <p className="text-[#385E65]">Al Mouj Main Street, Muscat</p>
                <p className="text-[#F0A080] font-bold">Ph: +968 24555515</p>
                <p className="text-[#385E65]">info.almouj@shomoukh.com</p>
              </div>
              <div className="pt-2 border-t border-[#E2E6E7]">
                <p className="font-bold text-[#123B43]">Al Qurm Campus</p>
                <p className="text-[#385E65]">Al Suraj St, Shatti Al Qurm Way 3046</p>
                <p className="text-[#F0A080] font-bold">Ph: +968 24600610</p>
                <p className="text-[#385E65]">info.alqurum@shomoukh.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#385E65]">
          <div>
            Copyright © 2026, Global Education Services L.L.C. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#F0A080] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#F0A080] transition-colors">Terms & Conditions</Link>
            <div className="flex items-center gap-2 border-l border-[#E2E6E7] pl-6 text-[#123B43] font-bold">
              <span>Shomoukh Nursery School</span>
            </div>
          </div>
        </div>
      </div>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </footer>
  )
}
