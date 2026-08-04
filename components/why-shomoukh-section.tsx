import { Home, ShieldCheck, Award, Gamepad2, Sparkles } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function WhyShomoukhSection() {
  const features = [
    {
      icon: Home,
      title: "Home-like Environment",
      description: "Warm, aesthetic, and welcoming spaces designed to feel like a second home for your child."
    },
    {
      icon: ShieldCheck,
      title: "Safe & Secure",
      description: "Highest health & safety standards in the industry, meeting and exceeding all guidelines."
    },
    {
      icon: Award,
      title: "Quality Educators",
      description: "Dedicated early childhood professionals engaged as researchers learning alongside children."
    },
    {
      icon: Gamepad2,
      title: "Play to Learn",
      description: "Student-centered, Reggio Emilia-inspired project-based exploration and play."
    },
    {
      icon: Sparkles,
      title: "Modern & Innovative",
      description: "State-of-the-art ateliers, digital light studios, and creative provocations for young minds."
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#F5F6F6] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <ScrollReveal direction="up" className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
            Why Families Choose Shomoukh
          </h2>
          <p className="text-base text-[#385E65] leading-relaxed">
            In the Sultanate of Oman, education is a right and all children have potential.
          </p>
        </ScrollReveal>

        {/* 5 Feature Blocks */}
        <ScrollStagger className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {features.map((feature, idx) => {
            const IconComp = feature.icon
            return (
              <ScrollStaggerItem key={idx}>
                <div className="bg-white p-6 rounded-md border border-[#E2E6E7] shadow-sm hover:border-[#F0A080] transition-colors space-y-4 flex flex-col justify-between h-full">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div className="text-xs font-bold text-[#F0A080]">Feature 0{idx + 1}</div>
                    <h3 className="text-lg font-bold text-[#123B43] font-heading leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </ScrollStaggerItem>
            )
          })}
        </ScrollStagger>
      </div>
    </section>
  )
}
