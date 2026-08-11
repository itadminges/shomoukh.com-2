import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function EnvironmentSection() {
  const spaces = [
    {
      title: "Classroom Atrium",
      image: "/images/about_nursery.png",
      tag: "INDOOR LEARNING"
    },
    {
      title: "Outdoor Play & Organic Garden",
      image: "/images/env_outdoor.png",
      tag: "OUTDOOR DISCOVERY"
    },
    {
      title: "Creative Art Atelier",
      image: "/images/program_preschool.png",
      tag: "ART & SENSORY"
    },
    {
      title: "Reading & Quiet Nooks",
      image: "/images/program_flexcare.png",
      tag: "LITERACY"
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#F5F6F6] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
              Spaces That Inspire Learning
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Every square meter of our campus is designed to support natural movement, curiosity, safety, and creative exploration.
            </p>
          </div>

          <div>
            <Link href="/programs#facilities">
              <Button className="bg-[#123B43] hover:bg-[#0E2E35] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-md transition-all shadow-sm flex items-center gap-2">
                Explore Our Nursery
                <ArrowRight className="w-4 h-4 text-[#F0A080]" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Editorial Image Composition (1 Dominant + 3 Secondary) */}
        <ScrollStagger className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Dominant Image (7 cols) */}
          <ScrollStaggerItem className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto rounded-lg overflow-hidden border border-[#E2E6E7] shadow-sm group">
            <Image
              src={spaces[0].image}
              alt={spaces[0].title}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#123B43]/80 via-[#123B43]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#123B43] bg-[#FBE8DF] px-2.5 py-1 rounded-sm backdrop-blur-sm">
                {spaces[0].tag}
              </span>
              <h3 className="text-2xl font-bold font-heading pt-2 text-white">
                {spaces[0].title}
              </h3>
            </div>
          </ScrollStaggerItem>

          {/* 3 Grid Images (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {spaces.slice(1).map((space, idx) => (
              <ScrollStaggerItem
                key={idx}
                className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[#E2E6E7] shadow-sm group"
              >
                <Image
                  src={space.image}
                  alt={space.title}
                  fill
                  sizes="(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123B43]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#F0A080]">
                      {space.tag}
                    </span>
                    <h4 className="text-sm font-bold font-heading text-white">
                      {space.title}
                    </h4>
                  </div>
                </div>
              </ScrollStaggerItem>
            ))}
          </div>
        </ScrollStagger>
      </div>
    </section>
  )
}
