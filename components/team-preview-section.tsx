import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, GraduationCap } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function TeamPreviewSection() {
  const team = [
    {
      name: "Dr. Eleanor Vance",
      role: "Head of Early Childhood Education",
      qualification: "Ph.D. in Early Childhood Development, Oxford",
      image: "/images/staff_head_1.png"
    },
    {
      name: "Sarah Al-Riyami",
      role: "Lead Reggio Emilia Specialist",
      qualification: "M.Ed. Early Years Education, Melbourne",
      image: "/images/hero_nursery.png"
    },
    {
      name: "Claire Dupont",
      role: "Infant & Toddler Care Coordinator",
      qualification: "B.A. Child Psychology, Sorbonne",
      image: "/images/program_infants.png"
    },
    {
      name: "Tariq Al-Lawati",
      role: "Outdoor Learning & Physical Development",
      qualification: "B.Sc. Sports Science & Early Years",
      image: "/images/env_outdoor.png"
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
              Experienced Educators. Caring Relationships.
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Our team of international early-years specialists bring passion, high qualifications, and deep empathy to every child's development.
            </p>
          </div>

          <div>
            <Link href="/about">
              <Button className="bg-[#123B43] hover:bg-[#0E2E35] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-md transition-all shadow-sm flex items-center gap-2">
                Meet Our Team
                <ArrowRight className="w-4 h-4 text-[#F0A080]" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* 4 Professional Staff Cards */}
        <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <ScrollStaggerItem key={idx}>
              <div className="bg-white border border-[#E2E6E7] rounded-md overflow-hidden shadow-sm hover:border-[#F0A080] transition-colors flex flex-col h-full">
                <div className="relative aspect-[4/5] bg-[#F5F6F6]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#123B43] font-heading leading-tight">
                      {member.name}
                    </h3>
                    <span className="text-xs font-bold text-[#F0A080] block pt-1 leading-snug">
                      {member.role}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#E2E6E7] flex items-start gap-2 text-[11px] text-[#385E65] leading-normal">
                    <GraduationCap className="w-4 h-4 text-[#123B43] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{member.qualification}</span>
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
