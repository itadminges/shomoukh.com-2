import Image from "next/image"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Fatma Al-Busaidi",
      program: "Mother of Tariq (Toddlers Program)",
      image: "/images/staff_head_1.png",
      quote: "Shomoukh has provided an extraordinary foundation for Tariq. The Reggio Emilia approach allows him to express himself freely while building remarkable social confidence and vocabulary."
    },
    {
      name: "Dr. Jonathan Reynolds",
      program: "Father of Clara (Preschoolers Program)",
      image: "/images/hero_nursery.png",
      quote: "As international parents, finding a school that meets global standards while maintaining personal warmth was paramount. The educators at Shomoukh are world-class professionals."
    },
    {
      name: "Maryam Al-Harthy",
      program: "Mother of Zayd (Infants Program)",
      image: "/images/about_nursery.png",
      quote: "Leaving my 8-month-old infant was emotional, but the care, daily communication, and nurturing atmosphere gave our family complete peace of mind. We are deeply grateful."
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#123B43] text-white font-sans border-b border-white/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-14 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
            PARENT EXPERIENCES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight leading-[1.15]">
            Trusted by Families
          </h2>
          <p className="text-base text-white/80 leading-relaxed">
            Hear from parents who have experienced the warmth, academic quality, and dedication of Shomoukh Early Childhood Education.
          </p>
        </div>

        {/* 3 Sophisticated Testimonial Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/10 border border-white/20 p-8 rounded-md backdrop-blur-sm flex flex-col justify-between space-y-6 hover:border-[#F0A080] transition-colors"
            >
              <p className="text-sm text-white/95 leading-relaxed font-normal italic">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#F0A080]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-heading">
                    {item.name}
                  </h3>
                  <span className="text-[11px] text-[#F0A080] font-bold block pt-0.5">
                    {item.program}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
