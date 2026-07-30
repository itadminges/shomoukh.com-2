"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X, ZoomIn, Sparkles, Camera } from "lucide-react"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [activeImage, setActiveImage] = useState<string | null>(null)

  const categories = [
    "All",
    "Learning",
    "Creative Activities",
    "Outdoor Learning",
    "Events",
    "Campus"
  ]

  const galleryItems = [
    {
      src: "/images/hero_nursery.png",
      category: "Learning",
      title: "Collaborative Wooden Block Building"
    },
    {
      src: "/images/program_infants.png",
      category: "Campus",
      title: "Infant Sensory Playroom"
    },
    {
      src: "/images/program_toddlers.png",
      category: "Learning",
      title: "Toddler Sensory Exploration"
    },
    {
      src: "/images/program_preschool.png",
      category: "Creative Activities",
      title: "Reggio Emilia Art Atelier"
    },
    {
      src: "/images/env_outdoor.png",
      category: "Outdoor Learning",
      title: "Organic Play Garden & Outdoor Studio"
    },
    {
      src: "/images/program_flexcare.png",
      category: "Campus",
      title: "Quiet Reading Nook"
    },
    {
      src: "/images/about_nursery.png",
      category: "Campus",
      title: "Central Architectural Atrium"
    },
    {
      src: "/images/staff_head_1.png",
      category: "Events",
      title: "Parent Workshop Session"
    }
  ]

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)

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
              PHOTO GALLERY & CAMPUS LIFE
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Life at Shomoukh in Photos
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Explore authentic moments of discovery, artistic expression, project work, and outdoor adventure across our Muscat campuses.
          </p>
        </div>
      </section>

      {/* 02. Category Filter Tabs */}
      <section className="py-8 bg-white border-b border-[#E2E6E7] sticky top-20 z-20 shadow-xs backdrop-blur-md bg-white/90">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs uppercase tracking-wider font-bold px-6 py-2.5 rounded-full transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-[#123B43] text-white shadow-md ring-1 ring-[#F0A080]/40"
                    : "bg-[#F5F6F6] text-[#385E65] hover:bg-[#FBE8DF] hover:text-[#123B43]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Gallery Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setActiveImage(item.src)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer bg-[#123B43]/5"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B43]/90 via-[#123B43]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#F0A080] bg-[#123B43]/60 px-2.5 py-1 rounded-md self-start mb-2 backdrop-blur-xs">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold font-heading leading-tight">
                    {item.title}
                  </h3>
                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full text-[#123B43] shadow-md">
                    <ZoomIn className="w-4 h-4 text-[#F0A080]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Fullscreen Lightbox Modal */}
      {activeImage && (
        <Dialog open={!!activeImage} onOpenChange={() => setActiveImage(null)}>
          <DialogContent className="max-w-4xl p-0 bg-black/95 border-none overflow-hidden text-white">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={activeImage}
                alt="Enlarged gallery photo"
                fill
                className="object-contain"
              />
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* 05. Admissions CTA */}
      <AdmissionsCTASection />
    </div>
  )
}
