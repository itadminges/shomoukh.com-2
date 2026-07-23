'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Butterfly } from '@/components/butterfly'

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/team', label: 'Team' },
  { href: '/blog', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-cream pt-24">
      {/* Closing quote — the last page of the story */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <span className="font-hand text-3xl text-terracotta">the end, for now</span>
          <p className="mt-4 text-balance font-serif text-3xl leading-snug text-foreground md:text-4xl">
            &ldquo;Childhood is the one story that stays with us forever.&rdquo;
          </p>
        </motion.div>
      </div>

      {/* Drifting butterflies */}
      <motion.div
        className="pointer-events-none absolute left-[12%] top-24 z-0"
        animate={{ y: [0, -14, 0], x: [0, 8, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      >
        <Butterfly size={40} />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute right-[16%] top-40 z-0 opacity-70"
        animate={{ y: [0, -18, 0], x: [0, -10, 0], rotate: [5, -5, 5] }}
        transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      >
        <Butterfly size={30} />
      </motion.div>

      {/* Nav + brand */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-16">
        <div className="flex flex-col items-center gap-8">
          <Link href="/" aria-label="Shomoukh home">
            <Image
              src="/shomoukh-logo.png"
              alt="Shomoukh — for early childhood education"
              width={240}
              height={88}
              className="h-14 w-auto"
            />
          </Link>
          <nav>
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm font-semibold text-foreground/70 transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-center text-sm text-muted-foreground">
            {'\u00A9'} {new Date().getFullYear()} Shomoukh Nursery. Crafted with care for early
            childhood.
          </p>
        </div>
      </div>

      {/* Rolling hills with tiny flowers */}
      <div className="relative z-0 h-40 w-full md:h-52" aria-hidden="true">
        <svg
          className="absolute bottom-0 left-0 h-full w-full"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 160 C240 90 420 120 720 150 C1020 180 1200 110 1440 140 L1440 240 L0 240 Z"
            fill="#c6d0b3"
          />
          <path
            d="M0 190 C280 140 520 200 820 180 C1120 160 1260 210 1440 185 L1440 240 L0 240 Z"
            fill="#9aa985"
          />
        </svg>
        {/* Tiny flowers on the hill */}
        <div className="absolute bottom-8 left-[18%] flex items-end gap-8 md:bottom-12">
          {[0, 1, 2].map((i) => (
            <Flower key={i} delay={i * 0.2} />
          ))}
        </div>
        <div className="absolute bottom-10 right-[22%] hidden items-end gap-10 md:flex md:bottom-16">
          {[0, 1].map((i) => (
            <Flower key={i} delay={0.3 + i * 0.2} />
          ))}
        </div>
      </div>
    </footer>
  )
}

function Flower({ delay = 0 }: { delay?: number }) {
  return (
    <motion.svg
      width="26"
      height="46"
      viewBox="0 0 26 46"
      fill="none"
      animate={{ rotate: [-3, 3, -3] }}
      transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut', delay }}
      style={{ transformOrigin: 'bottom center' }}
    >
      <path d="M13 46 L13 20" stroke="#7f8f66" strokeWidth="2" strokeLinecap="round" />
      <circle cx="13" cy="12" r="6" fill="#f2c8a8" />
      <circle cx="7" cy="16" r="4" fill="#f4dfa2" />
      <circle cx="19" cy="16" r="4" fill="#e79880" />
      <circle cx="13" cy="12" r="2.5" fill="#c77d54" />
    </motion.svg>
  )
}
