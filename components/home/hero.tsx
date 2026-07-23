'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PillLink } from '@/components/pill-link'
import { Clouds, FloatingLeaves } from '@/components/decor'
import { Butterfly } from '@/components/butterfly'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
      {/* Ambient background scene */}
      <Clouds className="opacity-90" />
      <FloatingLeaves />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy */}
        <div className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="font-hand text-3xl text-terracotta"
          >
            A Reggio Emilia inspired nursery
          </motion.span>

          <h1 className="mt-3 text-balance font-serif text-5xl leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
            {['Where Every', "Child\u2019s Story", 'Begins.'].map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.12 }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.55 }}
            className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            A warm, nature-filled home for early childhood, where wonder is
            nurtured, creativity is celebrated, and every small discovery is a
            new page in a lifelong story.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <PillLink href="/contact">
              Book a Tour <ArrowRight className="size-4" />
            </PillLink>
            <PillLink href="/about" variant="outline">
              Explore Our Story
            </PillLink>
          </motion.div>
        </div>

        {/* Imagery — organic framed hero photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
          className="relative"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="mask-blob-1 absolute inset-0 -rotate-2 bg-sage/50" />
            <motion.div
              className="mask-blob-1 relative h-full w-full overflow-hidden shadow-lift"
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease }}
            >
              <Image
                src="/images/hero-classroom.png"
                alt="Children exploring a sunlit, nature-filled nursery classroom"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
            </motion.div>

            {/* Floating butterfly resting near the frame */}
            <motion.div
              className="absolute -right-4 top-6"
              animate={{ y: [0, -12, 0], rotate: [-4, 6, -4] }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            >
              <Butterfly size={52} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
