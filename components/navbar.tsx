"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useScroll, useMotionValueEvent } from "framer-motion"
import { BookATourModal } from "@/components/book-a-tour-modal"

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/enrichment", label: "Enrichments" },
  { href: "/programs", label: "Programs" },
  { href: "/admissions", label: "Admission" },
  { href: "/parents", label: "Parents" },
  { href: "/contact", label: "Contact Us" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [tourModalOpen, setTourModalOpen] = useState(false)
  const pathname = usePathname()

  const isHomePage = pathname === "/"
  const forceSolid = !isHomePage || isScrolled

  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 30 && !isScrolled) {
      setIsScrolled(true)
    } else if (latest <= 30 && isScrolled) {
      setIsScrolled(false)
    }
  })

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans border-b",
          forceSolid
            ? "bg-white/95 backdrop-blur-md border-[#E2E6E7] shadow-sm py-3"
            : "bg-white/90 backdrop-blur-sm border-[#E2E6E7]/60 py-4"
        )}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <nav className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="shrink-0 relative z-10">
              <Image
                src="/Shomoukh-01.png"
                alt="Shomoukh Nursery School Logo"
                width={190}
                height={60}
                className="h-10 lg:h-12 w-auto object-contain transition-all duration-300"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      "text-xs font-semibold transition-colors duration-200 uppercase tracking-wider",
                      isActive
                        ? "text-[#F0A080] font-bold border-b-2 border-[#F0A080] pb-1"
                        : "text-[#123B43] hover:text-[#F0A080]"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* Right Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/apply-online">
                <Button className="bg-[#E5DA7D] hover:bg-[#D8CB6B] text-[#123B43] text-xs uppercase tracking-wider font-bold px-4 py-2.5 rounded-md transition-all shadow-sm">
                  Apply Online
                </Button>
              </Link>

              <Button
                onClick={() => setTourModalOpen(true)}
                className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-md transition-all shadow-sm flex items-center gap-2"
              >
                Book a Visit
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              className="xl:hidden p-2 rounded-md transition-colors text-[#123B43]"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[#123B43] text-white flex flex-col pt-6 px-6 pb-8 overflow-y-auto animate-in fade-in duration-200">
          {/* Drawer Header with Logo */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <Image
                src="/Shomoukh-01.png"
                alt="Shomoukh Nursery School Logo"
                width={160}
                height={50}
                className="h-10 w-auto object-contain bg-white/90 p-1.5 rounded-md"
              />
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-white/80 hover:text-white rounded-md"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0A080] border-b border-white/10 pb-2">
              NAVIGATION
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-heading font-medium tracking-tight transition-colors py-1 flex items-center justify-between",
                    isActive ? "text-[#F0A080] font-bold" : "hover:text-[#F0A080]"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#F0A080]" />}
                </Link>
              )
            })}
          </div>

          <div className="mt-auto pt-8 border-t border-white/10 space-y-3">
            <Link
              href="/apply-online"
              onClick={() => setIsOpen(false)}
              className="w-full bg-[#E5DA7D] hover:bg-[#D8CB6B] text-[#123B43] font-bold py-3 rounded-md text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              Apply Online
            </Link>

            <Button
              onClick={() => {
                setIsOpen(false)
                setTourModalOpen(true)
              }}
              className="w-full bg-[#F0A080] hover:bg-[#E08E6E] text-white font-bold py-3 rounded-md text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              Book a Visit
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Global Tour Modal */}
      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </>
  )
}
