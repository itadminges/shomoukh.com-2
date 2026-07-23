"use client"

import { motion } from "framer-motion"
import { Butterfly } from "@/components/butterfly"
import { FloatingLeaves, Clouds } from "@/components/decor"

type PageHeaderProps = {
  eyebrow: string
  title: string
  description?: string
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
      <Clouds />
      <FloatingLeaves />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-hand text-2xl text-coral md:text-3xl"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-3 text-balance font-serif text-5xl leading-[1.05] text-foreground md:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>

        {description ? (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            {description}
          </motion.p>
        ) : null}

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-8 flex justify-center"
        >
          <Butterfly animate="flap" size={44} />
        </motion.div>
      </div>
    </header>
  )
}
