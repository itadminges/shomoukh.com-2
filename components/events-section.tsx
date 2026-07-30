import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, MapPin } from "lucide-react"

export function EventsSection() {
  const events = [
    {
      date: "OCT 12",
      year: "2026",
      title: "Family Engagement & Heritage Day",
      category: "COMMUNITY EVENT",
      description: "An interactive morning celebrating Omani cultural heritage, collaborative art projects, and family outdoor activities.",
      location: "Main Campus Garden"
    },
    {
      date: "NOV 04",
      year: "2026",
      title: "Annual Creative Arts & Atelier Exhibition",
      category: "EXHIBITION",
      description: "Showcasing student artwork, sculpture, and sensory explorations created throughout the autumn term.",
      location: "Art Atelier & Gallery"
    },
    {
      date: "NOV 18",
      year: "2026",
      title: "Outdoor Discovery & Eco-Garden Day",
      category: "OUTDOOR LEARNING",
      description: "Hands-on planting, sensory garden exploration, and nature play workshops for all early years programs.",
      location: "Eco-Play Park"
    },
    {
      date: "DEC 02",
      year: "2026",
      title: "Parent Workshop: Early Literacy at Home",
      category: "PARENT RESOURCE",
      description: "Guidance from our lead educators on supporting language development and storytelling in early childhood.",
      location: "Parent Resource Center"
    }
  ]

  return (
    <section className="py-20 lg:py-28 bg-[#F5F6F6] font-sans border-b border-[#E2E6E7]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              NURSERY LIFE
            </span>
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
        </div>

        {/* Structured Editorial Event List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E2E6E7] p-6 rounded-md shadow-sm hover:border-[#F0A080] transition-colors flex items-start gap-6"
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
                <h3 className="text-lg font-bold text-[#123B43] font-heading leading-snug">
                  {event.title}
                </h3>
                <p className="text-xs text-[#385E65] leading-relaxed">
                  {event.description}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#385E65] pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#F0A080]" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
