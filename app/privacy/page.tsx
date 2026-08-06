"use client"

import { ShieldCheck, Sparkles } from "lucide-react"

export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information Collection",
      content: "At Shomoukh Nursery School, we are committed to protecting the privacy of our nursery children, parents, guardians, and website visitors. We collect personal details when you submit inquiries through our online forms, tour booking portals, or enrollment applications."
    },
    {
      title: "2. Use of Information",
      content: "Information collected is used strictly for nursery administration, tour scheduling, child safety, health disclosure requirements, and direct parent communication. We never sell or share your family's personal information with unauthorized third parties."
    },
    {
      title: "3. Child & Family Data Security",
      content: "We implement robust digital and physical security standards to maintain the confidentiality of child health records, emergency contacts, and family IDs. Data is accessible only by authorized nursery admissions and medical personnel."
    },
    {
      title: "4. Cookies & Digital Platform Analytics",
      content: "Our digital platforms use essential cookies to optimize user navigation and performance. Aggregated usage metrics assist us in improving website accessibility."
    },
    {
      title: "5. Parent Rights",
      content: "Parents and legal guardians retain full rights to request updates, corrections, or deletion of stored family contact information."
    },
    {
      title: "6. Contact Admissions & Administration",
      content: "For any questions regarding our privacy standards or data protection, please contact info.almouj@shomoukh.com or info.alqurum@shomoukh.com."
    }
  ]

  return (
    <div className="min-h-screen bg-[#FCFAF7] font-sans pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FDF5F0] to-[#FBE8DF]/40 text-[#123B43] py-20 sm:py-24 lg:py-28 pt-28 sm:pt-36 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F0A080]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#FBE8DF] border border-[#F0A080]/30 px-4 py-1.5 rounded-full shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#F0A080]" />
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#123B43]">
              DATA PROTECTION
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl leading-[1.15] text-[#123B43]">
            Privacy Policy
          </h1>

          <p className="text-base sm:text-xl text-[#385E65] max-w-3xl leading-relaxed font-medium">
            Our commitment to protecting family privacy, child health data, and digital security at Shomoukh Nursery School.
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 space-y-10">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-[#FFFDF9] p-8 rounded-2xl border border-[#E2E6E7] space-y-3">
              <h2 className="text-xl font-bold font-heading text-[#123B43] border-l-4 border-[#F0A080] pl-4">
                {section.title}
              </h2>
              <p className="text-sm text-[#385E65] leading-relaxed pl-4">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
