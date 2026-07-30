import Image from "next/image"

export function AffiliationsSection() {
  const partners = [
    { name: "Global Educational Services", label: "GES Education Group", logo: "/ges-logo.png" },
    { name: "Shomoukh Nursery School", label: "Muscat Campus", logo: "/Shomoukh-01.png" },
    { name: "Reggio Emilia Alliance", label: "Inspired Education Member", logo: "/ges-logo.png" },
    { name: "Ministry of Education Oman", label: "Licensed Institution", logo: "/Shomoukh-01.png" }
  ]

  return (
    <section className="py-14 bg-[#FFFFFF] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-8 text-center">
        <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080]">
          OUR EDUCATION NETWORK & ACCREDITATION
        </span>

        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 transition-opacity">
          {partners.map((partner, idx) => (
            <div key={idx} className="flex items-center gap-3 transition-all py-2">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={120}
                height={40}
                className="h-9 w-auto object-contain"
              />
              <div className="text-left border-l border-[#E2E6E7] pl-3">
                <span className="text-xs font-bold text-[#123B43] block font-heading">
                  {partner.name}
                </span>
                <span className="text-[10px] text-[#385E65] block font-medium">
                  {partner.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
