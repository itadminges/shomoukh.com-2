"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, Palette, Sun, Lightbulb, Gamepad2, Music, Drama as DramaIcon, Trophy, Layers, ArrowRight } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"

export default function EnrichmentPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const ateliers = [
    {
      title: "Clay Atelier",
      icon: Layers,
      description: "Children are experimenting with clay, a soft and natural material with a smooth or floury texture that can be shaped by the gestures of their hand or using various tools."
    },
    {
      title: "Art Atelier",
      icon: Palette,
      description: "Children have access to stimulating resources and they are encouraged to use multiple ways and symbolic languages, tools, and materials to express themselves."
    },
    {
      title: "Digital Atelier",
      icon: Lightbulb,
      description: "Children use light in different forms as well as analogical and digital tools to investigate and research new connections, learning strategies, and explore the area of logic and imagination."
    }
  ]

  const activities = [
    {
      title: "Project",
      icon: Lightbulb,
      description: "At Shomoukh, we follow a project-based approach that helps children further explore their ideas and make connections with the world around them. These ideas are normally generated through brainstorming and careful observations of each child's individual interests."
    },
    {
      title: "Tiny Town",
      icon: Gamepad2,
      description: "A pretend play area that helps children learn about themselves and balance their own ideas with others. Pretend play requires thinking strategies and promotes the development of skills and knowledge."
    },
    {
      title: "Sensory",
      icon: Sparkles,
      description: "Children are engaged in activities that promote play, creativity, and exploration, while stimulating their senses. Sensory play plays an important role in brain development as it encourages the use of problem-solving strategies and supports language development."
    },
    {
      title: "Music",
      icon: Music,
      description: "Music activities balance the body and mind and also improve children's ability to learn. Our children are exposed to music from a very young age to develop all of their potentials and talents."
    },
    {
      title: "Drama",
      icon: DramaIcon,
      description: "Through role playing, our students act out assigned roles related to favorite stories. Puppetry is also a beloved form of art. These activities promote communication, improve social skills, and help students become more confident in life from an early age."
    },
    {
      title: "ECA & PE",
      icon: Trophy,
      description: "Through Extra Curricular Activities including Physical Education and Sports, our children are given opportunities to explore new interests, make new friends, and build various skills in different environments."
    }
  ]

  return (
    <div className="min-h-screen bg-white font-sans pt-20">
      {/* Page Hero */}
      <section className="bg-gradient-to-b from-[#FBE8DF]/40 via-white to-white text-[#123B43] py-16 sm:py-20 lg:py-24 pt-28 sm:pt-32 border-b border-[#E2E6E7] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 space-y-4">
          <div className="inline-block bg-[#FBE8DF] border border-[#F0A080]/30 px-3.5 py-1.5 rounded-sm">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              ENRICHMENTS
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-3xl leading-[1.15] text-[#123B43]">
            Shomoukh Fun Space: Smart & Innovative Learning
          </h1>
          <p className="text-base sm:text-lg text-[#385E65] max-w-2xl leading-relaxed font-medium">
            Spaces and activities designed to inspire imagination, research, sensory discovery, and hands-on expression.
          </p>
        </div>
      </section>

      {/* Shomoukh Ateliers Section */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              RESEARCH & CREATIVITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Shomoukh Ateliers
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Shomoukh ateliers are viewed as spaces where a group of children work together, using their imagination, creativity, and knowledge to experiment with different materials, technologies, and tools, under the encouragement and supervision of the Atelierista (artist). The Atelier is not just an art corner but rather a place of research where kids are invited to experiment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ateliers.map((atelier, idx) => {
              const IconComp = atelier.icon
              return (
                <div key={idx} className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-4 hover:border-[#F0A080] transition-colors">
                  <div className="w-12 h-12 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-[#123B43]">{atelier.title}</h3>
                  <p className="text-xs text-[#385E65] leading-relaxed">{atelier.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Activities Section */}
      <section className="py-20 bg-[#F5F6F6] border-b border-[#E2E6E7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0A080] block">
              EXPERIENCES & PLAY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Our Activities
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Vibrant activities structured to promote curiosity, social interaction, physical wellbeing, and confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((act, idx) => {
              const IconComp = act.icon
              return (
                <div key={idx} className="bg-white p-8 rounded-md border border-[#E2E6E7] shadow-sm space-y-4 flex flex-col justify-between hover:border-[#F0A080] transition-colors">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-md bg-[#123B43] text-[#F0A080] flex items-center justify-center">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold font-heading text-[#123B43]">{act.title}</h3>
                    <p className="text-xs text-[#385E65] leading-relaxed">{act.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-6 text-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-xs uppercase tracking-wider font-bold px-8 py-3.5 rounded-md transition-all shadow-md inline-flex items-center gap-2"
            >
              Book a Visit to Explore Enrichments
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      <BookATourModal isOpen={tourModalOpen} onClose={() => setTourModalOpen(false)} />
    </div>
  )
}
