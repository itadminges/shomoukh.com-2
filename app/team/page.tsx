import Image from "next/image"
import { GraduationCap, Sparkles, Award } from "lucide-react"
import { AdmissionsCTASection } from "@/components/admissions-cta-section"

export default function TeamPage() {
  const leadership = [
    {
      name: "Dr. Eleanor Vance",
      role: "Head of Early Childhood Education",
      qualification: "Ph.D. Early Childhood Development, Oxford",
      bio: "Over 18 years leading top-tier international early years centers in Europe and the Gulf, specializing in Reggio Emilia inquiry models.",
      image: "/images/staff_head_1.png",
      tag: "Academic Leadership"
    },
    {
      name: "Sarah Al-Riyami",
      role: "Lead Reggio Emilia Curriculum Specialist",
      qualification: "M.Ed. Early Childhood Education, Melbourne",
      bio: "Pioneering child-led inquiry and sensory atelier environments tailored for multicultural learners in Oman.",
      image: "/images/hero_nursery.png",
      tag: "Curriculum & Atelier"
    }
  ]

  const teachers = [
    {
      name: "Claire Dupont",
      role: "Infant Care Coordinator",
      qualification: "B.A. Child Psychology, Sorbonne",
      bio: "Dedicated specialist in infant motor milestones, secure attachment, and primary caregiver relationships.",
      image: "/images/program_infants.png",
      tag: "Infant Care"
    },
    {
      name: "Tariq Al-Lawati",
      role: "Outdoor Play & Physical Development Specialist",
      qualification: "B.Sc. Sports Science & Early Years",
      bio: "Designing sensory eco-gardens, gross motor movement courses, and nature-based play.",
      image: "/images/env_outdoor.png",
      tag: "Outdoor & Movement"
    },
    {
      name: "Amira Al-Balushi",
      role: "Toddler Lead Educator",
      qualification: "B.Ed. Early Childhood, Sultan Qaboos University",
      bio: "Fostering language development, early social empathy, and creative building projects.",
      image: "/images/program_toddlers.png",
      tag: "Toddlers Lead"
    },
    {
      name: "Hannah Smith",
      role: "Preschool Atelieriste & Art Specialist",
      qualification: "M.A. Fine Arts & Child Education, Edinburgh",
      bio: "Guiding children through clay, watercolor, sculpture, and natural material projects in the atelier.",
      image: "/images/program_preschool.png",
      tag: "Atelier Specialist"
    }
  ]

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
              OUR EDUCATORS & LEADERSHIP
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            The People Behind Shomoukh
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Our qualified international educators bring warmth, deep early-years expertise, and genuine care to every stage of child development.
          </p>
        </div>
      </section>

      {/* 02. Leadership Section */}
      <section className="py-20 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              ACADEMIC LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Educational Leadership & Directors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((member, idx) => (
              <div
                key={idx}
                className="bg-[#FFFDF9] border border-[#E2E6E7] rounded-2xl p-7 flex flex-col sm:flex-row gap-6 items-start shadow-sm hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative w-36 h-48 shrink-0 rounded-xl overflow-hidden bg-[#123B43]/5 border border-[#E2E6E7]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="144px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-3 flex-1">
                  <span className="text-[11px] font-semibold text-[#F0A080] bg-[#FBE8DF] px-2.5 py-0.5 rounded-full inline-block">
                    {member.tag}
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-[#123B43]">
                    {member.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#385E65] block">
                    {member.role}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-[#385E65] pb-1">
                    <GraduationCap className="w-4 h-4 text-[#F0A080]" />
                    <span className="font-medium">{member.qualification}</span>
                  </div>
                  <p className="text-xs text-[#385E65] leading-relaxed pt-2 border-t border-[#E2E6E7]">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Faculty & Specialist Educators */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-[#F5F6F6]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              FACULTY & SPECIALISTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Reggio Emilia Trained Educators
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teachers.map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E6E7] rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-[#F0A080] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#123B43]/5 border border-[#E2E6E7]">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-[#F0A080] bg-[#FBE8DF] px-2.5 py-0.5 rounded-full inline-block">
                    {t.tag}
                  </span>
                  <h3 className="text-xl font-bold font-heading text-[#123B43]">
                    {t.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#385E65] block">
                    {t.role}
                  </span>
                  <p className="text-xs text-[#385E65] leading-relaxed">
                    {t.bio}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E2E6E7] flex items-center gap-1.5 text-[11px] text-[#385E65]">
                  <GraduationCap className="w-3.5 h-3.5 text-[#F0A080] shrink-0" />
                  <span className="truncate">{t.qualification}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Admissions CTA */}
      <AdmissionsCTASection />
    </div>
  )
}
