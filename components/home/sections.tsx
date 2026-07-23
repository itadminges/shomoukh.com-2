'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { PillLink, SectionLabel } from '@/components/pill-link'
import { ProgramCard } from '@/components/program-card'
import { Reveal } from '@/components/reveal'
import { Butterfly } from '@/components/butterfly'
import { programs, testimonials } from '@/lib/data'

/* ---------------- About preview ---------------- */
export function AboutPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="mask-blob-2 absolute -inset-3 rotate-3 bg-peach/40" />
            <div className="mask-blob-2 relative h-full w-full overflow-hidden shadow-lift">
              <Image
                src="/images/about-story.png"
                alt="A teacher and child reading together in a warm classroom"
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <SectionLabel>our story</SectionLabel>
          <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl">
            A gentle place to grow, wonder and belong.
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Shomoukh began with a simple belief: that childhood deserves beauty,
            time and deep respect. Inspired by the Reggio Emilia philosophy, we
            create environments where children lead their own learning through
            play, nature and the hundred languages of expression.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Every corner is intentional. Every material is chosen with care.
            Every day is an invitation to explore.
          </p>
          <div className="mt-8">
            <PillLink href="/about" variant="soft">
              Read More <ArrowRight className="size-4" />
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Philosophy preview ---------------- */
export function PhilosophyPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="relative flex min-h-[70vh] items-center justify-center py-32">
        <motion.div style={{ y }} className="absolute inset-0 -z-10">
          <Image
            src="/images/philosophy.png"
            alt="Children's hands exploring natural materials"
            fill
            sizes="100vw"
            className="scale-110 object-cover"
          />
          <div className="absolute inset-0 bg-foreground/45" />
        </motion.div>

        <Reveal className="mx-auto max-w-3xl px-6 text-center">
          <span className="font-hand text-3xl text-cream">our philosophy</span>
          <blockquote className="mt-4 text-balance font-serif text-3xl leading-snug text-cream md:text-5xl">
            &ldquo;The child is made of a hundred languages — a hundred ways of
            thinking, of playing, of speaking.&rdquo;
          </blockquote>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-cream/85">
            We follow the child. Learning here is not rushed or measured — it
            unfolds through curiosity, relationships and the natural world.
          </p>
          <div className="mt-8 flex justify-center">
            <PillLink href="/about" variant="primary">
              Learn More <ArrowRight className="size-4" />
            </PillLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------- Programs preview ---------------- */
export function ProgramsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <SectionLabel className="justify-center">age-based adventures</SectionLabel>
        <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl">
          Four chapters, one beautiful story.
        </h2>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
          Each program is a collectible chapter in your child&rsquo;s early
          years — thoughtfully designed for how they grow.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map((program, i) => (
          <ProgramCard key={program.slug} program={program} index={i} />
        ))}
      </div>
    </section>
  )
}

/* ---------------- Learning environment (masonry) ---------------- */
const galleryImgs = [
  { src: '/images/gallery-1.png', alt: 'Child stacking wooden blocks', span: 'row-span-2' },
  { src: '/images/gallery-2.png', alt: 'Child watering a plant', span: '' },
  { src: '/images/gallery-4.png', alt: 'Story time on a woven rug', span: '' },
  { src: '/images/gallery-3.png', alt: 'Watercolor painting in progress', span: 'row-span-2' },
  { src: '/images/gallery-5.png', alt: 'Sensory play with natural loose parts', span: '' },
  { src: '/images/gallery-6.png', alt: 'Children playing outdoors', span: '' },
]

export function LearningEnvironment() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel className="justify-center">the environment</SectionLabel>
          <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl">
            The environment is the third teacher.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Natural light, soft materials and open space — every detail invites
            children to slow down and explore.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
          {galleryImgs.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Testimonials ---------------- */
export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <SectionLabel className="justify-center">from our families</SectionLabel>
        <h2 className="mt-4 text-balance font-serif text-4xl leading-tight text-foreground md:text-5xl">
          Loved by little ones and their grown-ups.
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
            className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft"
          >
            <blockquote className="flex-1 text-pretty font-serif text-xl leading-relaxed text-foreground">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <span className="relative size-14 overflow-hidden rounded-full ring-2 ring-accent">
                <Image src={t.image} alt={t.name} fill sizes="56px" className="object-cover" />
              </span>
              <span>
                <span className="block font-semibold text-foreground">{t.name}</span>
                <span className="block text-sm text-muted-foreground">{t.role}</span>
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}

/* ---------------- Closing CTA ---------------- */
export function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-sage/40 py-28">
      <motion.div
        className="pointer-events-none absolute left-[10%] top-10"
        animate={{ y: [0, -16, 0], rotate: [-5, 5, -5] }}
        transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      >
        <Butterfly size={44} />
      </motion.div>

      <Reveal className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <span className="font-hand text-3xl text-terracotta">turn the page</span>
        <h2 className="mt-3 text-balance font-serif text-4xl leading-tight text-foreground md:text-6xl">
          Ready to Begin Your Child&rsquo;s Journey?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/75">
          Come and feel the warmth for yourself. Book a private tour and see
          where your child&rsquo;s story could begin.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <PillLink href="/contact">
            Book a Tour <ArrowRight className="size-4" />
          </PillLink>
          <PillLink href="/contact" variant="outline">
            Contact Us
          </PillLink>
        </div>
      </Reveal>
    </section>
  )
}
