'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Program } from '@/lib/data'

export function ProgramCard({ program, index = 0 }: { program: Program; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      <Link
        href={`/programs#${program.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={program.image}
            alt={`${program.title} program at Shomoukh`}
            fill
            sizes="(max-width: 768px) 90vw, 30vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 opacity-30 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-10"
            style={{ backgroundColor: program.tint }}
          />
          <span className="absolute left-4 top-4 rounded-full bg-card/85 px-3 py-1 font-hand text-lg text-terracotta backdrop-blur-sm">
            {program.chapter}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {program.age}
          </p>
          <h3 className="mt-1 font-serif text-2xl text-foreground">{program.title}</h3>
          <p className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
            {program.description}
          </p>
          <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Read this chapter
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
