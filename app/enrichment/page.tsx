"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles, Palette, Lightbulb, Gamepad2, Music, Drama as DramaIcon, Trophy, Layers, ArrowRight } from "lucide-react"
import { BookATourModal } from "@/components/book-a-tour-modal"
import { VisualPageHero } from "@/components/visual-page-hero"

export default function EnrichmentPage() {
  const [tourModalOpen, setTourModalOpen] = useState(false)

  const ateliers = [
    {
      title: "Clay Atelier",
      icon: Layers,
      description: "Children shape, press, roll, and build with clay while strengthening their hands and learning how materials respond."
    },
    {
      title: "Art Atelier",
      icon: Palette,
      description: "Children use paint, paper, natural objects, and recycled materials to show what they notice, imagine, and understand."
    },
    {
      title: "Digital Atelier",
      icon: Lightbulb,
      description: "Light, shadow, projection, and simple digital tools help children test ideas and make new connections."
    }
  ]

  const activities = [
    {
      title: "Project",
      icon: Lightbulb,
      description: "Teachers listen closely to children's questions, then guide small-group projects that let those ideas grow over time."
    },
    {
      title: "Tiny Town",
      icon: Gamepad2,
      description: "A pretend-play space where children practise language, cooperation, turn-taking, and everyday problem solving."
    },
    {
      title: "Sensory",
      icon: Sparkles,
      description: "Water, sand, texture, sound, and movement invite children to explore calmly and build early thinking skills."
    },
    {
      title: "Music",
      icon: Music,
      description: "Songs, rhythm, instruments, and movement support listening, memory, confidence, and joyful group participation."
    },
    {
      title: "Drama",
      icon: DramaIcon,
      description: "Role play, storytelling, and puppets help children speak clearly, listen to others, and step into new ideas."
    },
    {
      title: "ECA & PE",
      icon: Trophy,
      description: "Movement, games, and extra activities give children space to build coordination, confidence, and friendships."
    }
  ]

  return (
    <div className="min-h-screen bg-white font-sans pt-20">
      {/* Page Hero */}
      <VisualPageHero
        title="Enrichments and Ateliers"
        description="Practical, joyful spaces where children work with materials, movement, music, role play, and light."
        image="/images/enrichment_hero.png"
        imageAlt="Children engaging in Shomoukh atelier and enrichment activities"
      >
        <Button
          onClick={() => setTourModalOpen(true)}
          className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold px-8 py-3.5 rounded-md transition-all shadow-md inline-flex items-center gap-2"
        >
          Book a Visit
          <ArrowRight className="w-4 h-4" />
        </Button>
      </VisualPageHero>

      {/* Shomoukh Ateliers Section */}
      <section className="py-20 lg:py-28 border-b border-[#E2E6E7] bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Shomoukh Ateliers
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Our ateliers are working spaces, not display corners. Children investigate clay, art materials, light, and simple tools with the support of an atelierista and classroom teachers.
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
                  <p className="text-sm text-[#385E65] leading-relaxed">{atelier.description}</p>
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
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#123B43]">
              Our Activities
            </h2>
            <p className="text-base text-[#385E65] leading-relaxed">
              Daily enrichment is woven into the nursery week so children can practise new skills in natural, playful ways.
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
                    <p className="text-sm text-[#385E65] leading-relaxed">{act.description}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="pt-6 text-center">
            <Button
              onClick={() => setTourModalOpen(true)}
              className="bg-[#F0A080] hover:bg-[#E08E6E] text-white text-sm font-bold px-8 py-3.5 rounded-md transition-all shadow-md inline-flex items-center gap-2"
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
