"use client"

import Image from "next/image"

interface Partner {
  name: string
  url: string
  logo: string
  alt: string
}

const partners: Partner[] = [
  {
    name: "Shomoukh GES",
    url: "https://ges.om/",
    logo: "/images/partners/ges.png",
    alt: "Shomoukh GES - Global Education Services"
  },
  {
    name: "Cognia Accreditation",
    url: "https://www.cognia.org/",
    logo: "/images/partners/cognia.png",
    alt: "Shomoukh Cognia Accreditation"
  },
  {
    name: "Early Years Alliance",
    url: "https://www.eyalliance.org.uk/",
    logo: "/images/partners/eyalliance.jpg",
    alt: "Early Years Alliance Member"
  },
  {
    name: "Ministry of Education (MOE)",
    url: "https://home.moe.gov.om/",
    logo: "/images/partners/moe.png",
    alt: "Shomoukh MOE Approved"
  }
]

// Duplicate list 6 times for smooth, seamless, infinite looping
const scrollList = [...partners, ...partners, ...partners, ...partners, ...partners, ...partners]

export function PartnersSlider() {
  return (
    <section className="py-8 sm:py-10 bg-[#FFFFFF] border-t border-[#E2E6E7] relative overflow-hidden font-sans">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        {/* Infinite Horizontal Marquee Container */}
        <div
          className="relative w-full overflow-x-auto scrollbar-none py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex items-center gap-8 sm:gap-12 w-max animate-marquee hover:[animation-play-state:paused]">
            {scrollList.map((partner, idx) => (
              <div
                key={idx}
                className="shrink-0 w-[200px] sm:w-[240px] md:w-[260px]"
              >
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={partner.name}
                  className="group block p-2 text-center transition-transform duration-300 hover:scale-105"
                >
                  <div className="relative h-20 sm:h-24 w-full flex items-center justify-center">
                    <Image
                      src={partner.logo}
                      alt={partner.alt}
                      fill
                      sizes="(min-width: 768px) 260px, (min-width: 640px) 240px, 200px"
                      className="object-contain p-2 transition-transform duration-300"
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
