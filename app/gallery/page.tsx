import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { GalleryGrid } from "@/components/gallery-grid"
import { Reveal } from "@/components/reveal"
import { SectionLabel, PillLink } from "@/components/pill-link"

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A glimpse into everyday life at Shomoukh — natural play, art, nature and the quiet magic of childhood unfolding.",
}

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="little moments"
        title="A glimpse into our days."
        description="No staged smiles — just real, unhurried moments of wonder, mess, focus and joy. This is what childhood looks like at Shomoukh."
      />

      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <GalleryGrid />
      </section>

      <section className="relative overflow-hidden bg-yellow/40 py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <SectionLabel className="justify-center">see it in person</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-4xl text-foreground md:text-5xl">
              Photos are lovely. Visiting is magic.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Come feel the warmth for yourself. Book a gentle morning tour and meet the little community that makes Shomoukh so special.
            </p>
            <div className="mt-8">
              <PillLink href="/admissions">Book a tour</PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
