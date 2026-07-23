import type { Metadata } from "next"
import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"
import { SectionLabel, PillLink } from "@/components/pill-link"
import { values } from "@/lib/data"

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Shomoukh is a Reggio Emilia inspired nursery built on beauty, respect and unhurried wonder. Meet the philosophy behind our early childhood education.",
}

const milestones = [
  { year: "2012", title: "A small dream", text: "Shomoukh opens its doors with one sunlit room and a big belief in childhood." },
  { year: "2016", title: "Rooted in nature", text: "We add our garden classroom and forest program, taking learning outdoors." },
  { year: "2020", title: "The atelier", text: "Our art studio opens — a space for the hundred languages of expression." },
  { year: "2025", title: "A growing family", text: "Hundreds of children later, we remain devoted to the same gentle first principle." },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="our story"
        title="A gentle place to grow, wonder and belong."
        description="Shomoukh means something precious held with care. That is exactly how we treat childhood — as a rare, unrepeatable season deserving of beauty, patience and deep respect."
      />

      {/* Story split */}
      <section className="relative mx-auto max-w-6xl px-6 py-12 md:py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="mask-blob-1 relative aspect-[4/5] overflow-hidden shadow-soft">
                <Image
                  src="/images/about-story.png"
                  alt="A teacher reading with a child at Shomoukh"
                  fill
                  sizes="(max-width: 768px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionLabel>where it began</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl">
              We follow the child, not the clock.
            </h2>
            <div className="mt-5 space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              <p>
                Inspired by the Reggio Emilia approach, we see children as capable, curious and full of ideas.
                Our role is not to fill them, but to walk beside them — noticing, listening and gently opening doors.
              </p>
              <p>
                Every space is designed like a home: natural light, real materials, plants and soft corners.
                Because the environment is the child&apos;s third teacher, and beauty is never a luxury in childhood.
              </p>
            </div>
            <div className="mt-8">
              <PillLink href="/admissions">Book a visit</PillLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <SectionLabel className="justify-center">what we hold dear</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-4xl text-foreground md:text-5xl">
              Five little roots
            </h2>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <RevealItem key={v.title}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
                  <span
                    className="mx-auto flex size-12 items-center justify-center rounded-full font-serif text-xl text-foreground"
                    style={{ backgroundColor: ["var(--peach)", "var(--sage)", "var(--yellow)", "var(--blue)", "var(--olive)"][i % 5] }}
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative mx-auto max-w-4xl px-6 py-20 md:py-28">
        <Reveal className="text-center">
          <SectionLabel className="justify-center">our little history</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl">Chapters of Shomoukh</h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-border md:left-1/2" aria-hidden="true" />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.05}>
                <div
                  className={`relative flex flex-col gap-2 pl-12 md:w-1/2 md:pl-0 ${
                    i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
                  }`}
                >
                  <span
                    className="absolute left-2 top-1.5 size-4 rounded-full border-2 border-background bg-primary md:left-auto"
                    style={i % 2 === 0 ? { right: "-8px" } : { left: "-8px" }}
                    aria-hidden="true"
                  />
                  <span className="font-hand text-3xl text-coral">{m.year}</span>
                  <h3 className="font-serif text-2xl text-foreground">{m.title}</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
