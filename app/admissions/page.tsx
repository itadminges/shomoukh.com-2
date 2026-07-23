import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"
import { SectionLabel, PillLink } from "@/components/pill-link"
import { Faq, type FaqItem } from "@/components/faq"
import { CalendarHeart, ClipboardList, HandHeart, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Joining the Shomoukh family is warm and simple. Learn our gentle admissions steps, tuition approach and answers to common questions.",
}

const steps = [
  {
    icon: CalendarHeart,
    title: "Book a visit",
    text: "Come see our spaces, meet our team and feel the warmth. Tours are relaxed, unhurried and full of tea.",
  },
  {
    icon: ClipboardList,
    title: "Share your story",
    text: "Tell us about your child — their rhythms, their loves, their little quirks. We build care around each family.",
  },
  {
    icon: HandHeart,
    title: "Gentle settling",
    text: "We ease your child in slowly, at their pace, with a familiar key educator beside them every step.",
  },
  {
    icon: Sparkles,
    title: "Welcome home",
    text: "Your child joins our little community, and a beautiful new chapter of their story begins.",
  },
]

const faqs: FaqItem[] = [
  {
    q: "What ages do you welcome?",
    a: "We care for children from 3 months to 5 years, across four age-based programs designed for exactly how children grow at each stage.",
  },
  {
    q: "What are your hours?",
    a: "We're open Monday to Friday, 7:30am to 6:00pm, with full-day and half-day options as well as flexible care to suit your family's needs.",
  },
  {
    q: "How does settling in work?",
    a: "Settling is gentle and gradual. We start with short shared visits and slowly extend, always led by your child's comfort and paired with a dedicated key educator.",
  },
  {
    q: "What is your approach to food?",
    a: "We serve wholesome, seasonal meals prepared fresh each day. Mealtimes are calm, social moments — we sit, talk and enjoy food together.",
  },
  {
    q: "Do you follow a specific philosophy?",
    a: "Yes — we're inspired by the Reggio Emilia approach, viewing children as capable and curious, with the environment as their third teacher.",
  },
  {
    q: "How do I secure a place?",
    a: "Places are limited to keep our groups small and intimate. After your visit, we'll guide you through a simple registration and a small deposit to hold your spot.",
  },
]

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="join our family"
        title="A warm, simple welcome."
        description="Choosing where your child spends their earliest years is a big, tender decision. We make the journey to Shomoukh gentle and clear."
      />

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
        <Reveal className="text-center">
          <SectionLabel className="justify-center">how it works</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl">Four gentle steps</h2>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <RevealItem key={step.title}>
                <div className="relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <span className="font-hand text-3xl text-coral">0{i + 1}</span>
                  <span
                    className="mt-3 flex size-12 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: ["var(--peach)", "var(--sage)", "var(--blue)", "var(--yellow)"][i] }}
                  >
                    <Icon className="size-6 text-foreground/70" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-foreground">{step.title}</h3>
                  <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </section>

      {/* Tuition */}
      <section className="relative overflow-hidden bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <Reveal>
            <SectionLabel>a note on tuition</SectionLabel>
            <h2 className="mt-4 text-balance font-serif text-4xl text-foreground md:text-5xl">
              Thoughtful care, transparently priced.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              Tuition varies by program and schedule. Every plan includes fresh daily meals, all learning materials, outdoor and studio sessions, and regular family updates. We&apos;ll share a clear, personalised breakdown during your visit.
            </p>
            <div className="mt-8">
              <PillLink href="/contact">Request pricing</PillLink>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid gap-4">
              {[
                { label: "Fresh, seasonal daily meals", tint: "var(--peach)" },
                { label: "All materials & the atelier", tint: "var(--sage)" },
                { label: "Outdoor & forest sessions", tint: "var(--olive)" },
                { label: "Weekly family journals", tint: "var(--blue)" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-soft"
                >
                  <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: item.tint }} />
                  <span className="text-foreground/80">{item.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <Reveal className="text-center">
          <SectionLabel className="justify-center">gentle answers</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl">Questions, answered</h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <Faq items={faqs} />
        </Reveal>
      </section>
    </>
  )
}
