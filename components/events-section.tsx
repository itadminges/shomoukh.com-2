import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, MapPin } from "lucide-react"
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from "@/components/scroll-reveal"

export function EventsSection() {
  const currentYear = new Date().getFullYear().toString()

  const events = [
    {
      date: "OCT 12",
      year: currentYear,
      title: "Family Engagement & Heritage Day",
      category: "COMMUNITY EVENT",
      description: "An interactive morning celebrating Omani cultural heritage, collaborative art projects, and family outdoor activities.",
      location: "Main Campus Garden",
      href: "/gallery"
    },
    {
      date: "NOV 04",
      year: currentYear,
      title: "Annual Creative Arts & Atelier Exhibition",
      category: "EXHIBITION",
      description: "Showcasing student artwork, sculpture, and sensory explorations created throughout the autumn term.",
      location: "Art Atelier & Gallery",
      href: "/enrichment"
    },
    {
      date: "NOV 18",
      year: currentYear,
      title: "Outdoor Discovery & Eco-Garden Day",
      category: "OUTDOOR LEARNING",
      description: "Hands-on planting, sensory garden exploration, and nature play workshops for all early years programs.",
      location: "Eco-Play Park",
      href: "/about"
    },
    {
      category: "CULTURAL CELEBRATION",
      title: "Oman National Day Festival",
      location: "Shomoukh Nursery Gardens",
      description: "A celebration of Omani heritage, culture, traditional music, and student art installations honoring the Sultanate.",
      href: "/gallery"
    },
    {
      date: "DEC 05",
      year: currentYear,
      category: "PEDAGOGY WORKSHOP",
      title: "The 100 Languages of Children Workshop",
      location: "Parent Resource Hub",
      description: "Interactive session for parents on how to support multi-sensory exploration and child-led inquiry at home.",
      href: "/parents"
    },
    {
      date: "JAN 20",
      year: currentYear,
      category: "EXHIBITION",
      title: "Annual Children's Project Exhibition",
      location: "Main Exhibition Atelier",
      description: "Showcasing term-long student research projects, sculptures, and collaborative storytelling documentation.",
      href: "/gallery"
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#F5F6F6] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-[#123B43] tracking-tight leading-[1.15]">
              Learning Beyond the Classroom
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Our calendar is filled with rich cultural celebrations, family workshops, and seasonal exhibitions.
            </p>
          </div>

          <div>
            <Link href="/about">
              <Button className="bg-[#123B43] hover:bg-[#0E2E35] text-white text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-md transition-all shadow-sm flex items-center gap-2">
                View All Events
                <ArrowRight className="w-4 h-4 text-[#F0A080]" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Structured Editorial Event List */}
        <ScrollStagger className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, idx) => (
            <ScrollStaggerItem key={idx}>
              <Link
                href={event.href}
                className="bg-white border border-[#E2E6E7] p-6 rounded-md shadow-sm hover:border-[#F0A080] hover:shadow-md transition-all flex items-start gap-6 group h-full"
              >
                {/* Date Box */}
                <div className="bg-[#FBE8DF] text-[#123B43] p-3.5 rounded-md text-center shrink-0 min-w-[76px] border border-[#F0A080]/30">
                  <span className="text-xs font-bold font-heading uppercase block text-[#F0A080]">
                    {event.date}
                  </span>
                  <span className="text-[10px] font-bold text-[#123B43] block pt-0.5">
                    {event.year}
                  </span>
                </div>

                {/* Event Info */}
                <div className="space-y-2 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#F0A080]">
                    {event.category}
                  </span>
                  <h3 className="text-lg font-bold text-[#123B43] font-heading leading-snug group-hover:text-[#F0A080] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs text-[#385E65] leading-relaxed">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-[#385E65] pt-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F0A080]" />
                      <span>{event.location}</span>
                    </div>
                    <span className="text-xs font-bold text-[#F0A080] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Learn More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  )
}
