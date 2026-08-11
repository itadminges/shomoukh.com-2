import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function IntroSection() {
  const strengths = [
    {
      title: "Child-Centered Learning",
      description: "Tailored educational pathways that respect each child's individual pace, interests, and developmental milestones."
    },
    {
      title: "Experienced Educators",
      description: "Qualified early-years specialists dedicated to nurturing emotional security, curiosity, and critical thinking."
    },
    {
      title: "Purpose-Built Environment",
      description: "Intentionally designed indoor and outdoor spaces that act as a third educator, sparking creativity and discovery."
    },
    {
      title: "Strong Parent Partnership",
      description: "Transparent daily communication and collaborative engagement ensuring families remain active partners."
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* 45% Image Column */}
          <ScrollReveal direction="right" className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-lg border border-[#E2E6E7]">
              <Image
                src="/images/about_nursery.png"
                alt="Shomoukh Early Childhood Learning Environment"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            {/* Badge */}
            <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#FBE8DF] border border-[#F0A080]/40 text-[#123B43] p-6 rounded-md shadow-xl max-w-[220px]">
              <span className="text-3xl font-bold font-heading block text-[#F0A080]">100%</span>
              <span className="text-xs uppercase tracking-wider font-bold">
                Reggio Emilia Inspired Excellence
              </span>
            </div>
          </ScrollReveal>

          {/* 55% Content Column */}
          <ScrollReveal direction="left" className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
                A Strong Beginning for Every Child
              </h2>
            </div>

            <p className="text-base text-[#385E65] leading-relaxed font-normal">
              Shomoukh Early Childhood Education is an International Early Years Nursery School, inspired by the Reggio Emilia approach, originated in Italy. In our school, children are viewed as unique, capable, resilient, creative, curious, and intelligent. We embrace everyone's culture while offering children a wide range of opportunities to become confident and prepare them to meet future challenges.
            </p>

            {/* 4 Strengths Grid */}
            <ScrollStagger className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {strengths.map((item, idx) => (
                <ScrollStaggerItem key={idx} className="space-y-1.5 border-l-2 border-[#F0A080] pl-4">
                  <h3 className="text-base font-bold text-[#123B43] font-heading flex items-center gap-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#385E65] leading-relaxed">
                    {item.description}
                  </p>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>

            <div className="pt-4">
              <Link href="/about">
                <Button className="bg-[#123B43] hover:bg-[#0E2E35] text-white text-xs uppercase tracking-wider font-bold px-7 py-3 rounded-md transition-all shadow-sm flex items-center gap-2">
                  About Shomoukh
                  <ArrowRight className="w-4 h-4 text-[#F0A080]" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
