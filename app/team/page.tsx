import type { Metadata } from "next"
import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"
import { SectionLabel, PillLink } from "@/components/pill-link"
import { team } from "@/lib/data"

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the gentle, dedicated educators of Shomoukh — the people who make our nursery feel like a second home for every child.",
}

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="the people behind the wonder"
        title="Gentle hearts, dedicated hands."
        description="Our educators are the soul of Shomoukh — patient, playful and endlessly curious. They don't just teach; they truly see each child."
      />

      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <RevealGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {team.map((member, i) => (
            <RevealItem key={member.name}>
              <div className="group flex h-full flex-col gap-6 rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:flex-row">
                <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl sm:w-40">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 90vw, 160px"
                    className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col">
                  <h2 className="font-serif text-2xl text-foreground">{member.name}</h2>
                  <p className="text-sm font-semibold uppercase tracking-wider text-terracotta">
                    {member.role}
                  </p>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                  <p className="mt-3 font-hand text-xl text-coral">&ldquo;{member.note}&rdquo;</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Join us */}
      <section className="relative overflow-hidden bg-blue/40 py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <SectionLabel className="justify-center">grow with us</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-4xl text-foreground md:text-5xl">
              Do you dream in the language of childhood?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              We&apos;re always looking for warm, curious educators who believe childhood deserves beauty and care. If that&apos;s you, we&apos;d love to hear from you.
            </p>
            <div className="mt-8">
              <PillLink href="/contact">Join our team</PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
