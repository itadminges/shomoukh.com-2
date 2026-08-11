import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function GalleryPreviewSection() {
  const images = [
    { src: "/images/hero_nursery.png", title: "Interactive Classrooms", span: "col-span-1 md:col-span-2 row-span-2" },
    { src: "/images/env_outdoor.png", title: "Outdoor Eco Play Park", span: "col-span-1 row-span-1" },
    { src: "/images/program_preschool.png", title: "Art & Sensory Atelier", span: "col-span-1 row-span-1" },
    { src: "/images/program_toddlers.png", title: "Toddler Building Blocks", span: "col-span-1 row-span-1" },
    { src: "/images/program_flexcare.png", title: "Quiet Reading Nook", span: "col-span-1 row-span-1" },
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#FBE8DF] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
              Life at Shomoukh
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Take a visual tour through our daily activities, interactive classrooms, and outdoor play areas.
            </p>
          </div>

          <div>
            <Link href="/gallery">
              <Button className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-md transition-all shadow-sm flex items-center gap-2">
                Explore Our Campus
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Editorial Masonry/Grid */}
        <ScrollStagger className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px]">
          {images.map((item, idx) => (
            <ScrollStaggerItem
              key={idx}
              className={`relative rounded-md overflow-hidden border border-[#E2E6E7] shadow-sm group ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(min-width: 768px) 25vw, 100vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123B43]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-bold font-heading drop-shadow-sm">
                  {item.title}
                </span>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
