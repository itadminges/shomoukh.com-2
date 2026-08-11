import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function AcademicPrograms() {
  const programs = [
    {
      id: "infants",
      title: "Infants Program",
      age: "3–11 Months",
      image: "/images/program_infants.png",
      description: "A serene, loving environment focusing on sensory exploration, motor development, secure attachment, and individualized care routines.",
      href: "/programs/infants"
    },
    {
      id: "toddlers",
      title: "Toddlers Program",
      age: "12–35 Months",
      image: "/images/program_toddlers.png",
      description: "Active discovery spaces encouraging language development, social interactions, fine motor skills, and independent exploration.",
      href: "/programs/toddlers"
    },
    {
      id: "preschool",
      title: "Preschoolers Program",
      age: "36–48 Months",
      image: "/images/program_preschool.png",
      description: "Project-based inquiry, early literacy, foundational math concepts, artistic expression, and collaborative social confidence.",
      href: "/programs/preschoolers"
    },
    {
      id: "flexcare",
      title: "Flex Care",
      age: "6–48 Months",
      image: "/images/program_flexcare.png",
      description: "Flexible morning and afternoon care options tailored to modern family schedules while maintaining high academic and developmental standards.",
      href: "/programs/flexcare"
    }
  ]

  return (
    <section id="programs" className="py-20 lg:py-28 bg-[#FFFFFF] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Section Header */}
        <ScrollReveal direction="up" className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
            Programs Designed for Every Stage of Early Development
          </h2>
          <p className="text-base text-[#385E65] leading-relaxed">
            Our curriculum adapts carefully to each developmental milestone, balancing emotional well-being, physical movement, and cognitive growth.
          </p>
        </ScrollReveal>

        {/* 4 Equal Editorial Program Cards */}
        <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <ScrollStaggerItem key={program.id}>
              <div className="group bg-white border border-[#E2E6E7] rounded-md overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full">
                {/* Dominant Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F6F6]">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#123B43] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm shadow-sm">
                    {program.age}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#123B43] font-heading group-hover:text-[#F0A080] transition-colors">
                      {program.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E2E6E7]">
                    <Link
                      href={program.href}
                      className="text-xs uppercase tracking-wider font-bold text-[#F0A080] hover:text-[#E08E6E] flex items-center gap-1.5 transition-colors"
                    >
                      Explore Program
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
