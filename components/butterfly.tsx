'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type ButterflyProps = {
  className?: string
  /** flap = gently flaps forever; flap-twice = two flaps then rest; still = static */
  animate?: 'flap' | 'flap-twice' | 'still'
  size?: number
  /** delay (s) before flapping begins */
  flapDelay?: number
}

/**
 * Vector recreation of the coral butterfly from the Shomoukh logo.
 * Two upper wings + two lower wings, soft body, curved antennae with dots.
 * Wings flap by scaling on the X axis around the central body.
 */
export function Butterfly({ className, animate = 'flap', size = 64, flapDelay = 0 }: ButterflyProps) {
  const wingFlap =
    animate === 'flap'
      ? {
          scaleX: [1, 0.72, 1],
          transition: {
            duration: 1.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut' as const,
            delay: flapDelay,
          },
        }
      : animate === 'flap-twice'
        ? {
            scaleX: [1, 0.62, 1, 0.62, 1],
            transition: {
              duration: 1.1,
              ease: 'easeInOut' as const,
              delay: flapDelay,
            },
          }
        : {}

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={cn('overflow-visible', className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wingCoral" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efa88f" />
          <stop offset="100%" stopColor="#e08a6e" />
        </linearGradient>
      </defs>

      {/* Wings flap as a group around the central axis (x=60) */}
      <motion.g
        style={{ transformOrigin: '60px 60px', transformBox: 'view-box' } as React.CSSProperties}
        animate={wingFlap}
      >
        {/* Left upper wing */}
        <path
          d="M58 55 C40 24, 8 18, 6 40 C4 58, 34 60, 58 62 Z"
          fill="url(#wingCoral)"
          stroke="#cf7256"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Left lower wing */}
        <path
          d="M58 62 C38 70, 12 76, 16 94 C20 108, 46 92, 58 74 Z"
          fill="url(#wingCoral)"
          stroke="#cf7256"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Right upper wing */}
        <path
          d="M62 55 C80 24, 112 18, 114 40 C116 58, 86 60, 62 62 Z"
          fill="url(#wingCoral)"
          stroke="#cf7256"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Right lower wing */}
        <path
          d="M62 62 C82 70, 108 76, 104 94 C100 108, 74 92, 62 74 Z"
          fill="url(#wingCoral)"
          stroke="#cf7256"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Wing spots */}
        <circle cx="30" cy="40" r="4" fill="#fbeadf" opacity="0.85" />
        <circle cx="90" cy="40" r="4" fill="#fbeadf" opacity="0.85" />
        <circle cx="34" cy="88" r="3" fill="#fbeadf" opacity="0.8" />
        <circle cx="86" cy="88" r="3" fill="#fbeadf" opacity="0.8" />
      </motion.g>

      {/* Body */}
      <path
        d="M60 46 C63 46, 64 52, 64 62 C64 74, 62 86, 60 92 C58 86, 56 74, 56 62 C56 52, 57 46, 60 46 Z"
        fill="#d9805f"
        stroke="#cf7256"
        strokeWidth="1.5"
      />
      {/* Antennae */}
      <path d="M60 48 C56 38, 50 32, 44 30" stroke="#cf7256" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M60 48 C64 38, 70 32, 76 30" stroke="#cf7256" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="43" cy="29" r="3.2" fill="#e79880" stroke="#cf7256" strokeWidth="1.5" />
      <circle cx="77" cy="29" r="3.2" fill="#e79880" stroke="#cf7256" strokeWidth="1.5" />
    </svg>
  )
}
