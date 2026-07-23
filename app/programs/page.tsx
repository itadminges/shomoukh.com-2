import type { Metadata } from "next"
import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { Reveal } from "@/components/reveal"
import { SectionLabel, PillLink } from "@/components/pill-link"
import { programs } from "@/lib/data"
import { Clock, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Age-based programs at Shomoukh — Infants, Toddlers, Preschool and Flex Care. Each a thoughtfully designed chapter in your child's early years.",
}

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        eyebrow="age-based adventures"
        title="Four chapters, one beautiful story."
        description="From the very first cuddle to confident, school-ready explorers — each program is designed for exactly how children grow at that tender age."
      />

      <div className="space-y-24 py-12 md:space-y-36 md:py-20">
        {programs.map((program, i) => (
          <section
            key={program.slug}
            id={program.slug}
            className="mx-auto max-w-6xl scroll-mt-32 px-6"
          >
            <div
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div className={`relative ${i % 2 === 0 ? "mask-blob-1" : "mask-blob-2"} aspect-[4/5] overflow-hidden shadow-soft`}>
                  <Image
                    src={program.image}
                    alt={`${program.title} program`}
                    fill
                    sizes="(max-width: 768px) 90vw, 45vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 opacity-20 mix-blend-multiply"
                    style={{ backgroundColor: program.tint }}
                  />
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <span className="font-hand text-2xl text-coral">{program.chapter}</span>
                <h2 className="mt-2 font-serif text-4xl text-foreground md:text-5xl">{program.title}</h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  {program.age}
                </p>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                  {program.description}
                </p>

                <div className="mt-6 flex flex-col gap-3 text-sm text-foreground/80">
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="size-4 text-terracotta" />
                    {program.tagline}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="size-4 text-terracotta" />
                    {program.schedule}
                  </span>
                </div>

                <div className="mt-8">
                  <PillLink href="/admissions" variant="soft">
                    Enquire about this program
                  </PillLink>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="relative overflow-hidden bg-sage/40 py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <SectionLabel className="justify-center">not sure where to begin?</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-4xl text-foreground md:text-5xl">
              Let&apos;s find the right chapter together.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Every child is different. Book a gentle visit and we&apos;ll help you find the program that fits your family beautifully.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <PillLink href="/admissions">Book a tour</PillLink>
              <PillLink href="/contact" variant="outline">
                Ask a question
              </PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
