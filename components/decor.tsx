'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function Leaf({ className, color = '#9aa985' }: { className?: string; color?: string }) {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 2 C34 8 38 24 20 38 C2 24 6 8 20 2 Z"
        fill={color}
        opacity="0.9"
      />
      <path d="M20 6 L20 34" stroke="#fbf7ef" strokeWidth="1.4" opacity="0.6" />
    </svg>
  )
}

/** A layer of leaves that slowly drift and rotate. Purely decorative. */
export function FloatingLeaves({ className }: { className?: string }) {
  const leaves = [
    { top: '14%', left: '8%', size: 34, color: '#c6d0b3', dur: 11, delay: 0 },
    { top: '30%', left: '86%', size: 26, color: '#e79880', dur: 13, delay: 1.5 },
    { top: '62%', left: '12%', size: 22, color: '#f4dfa2', dur: 9, delay: 0.8 },
    { top: '72%', left: '80%', size: 30, color: '#9aa985', dur: 14, delay: 2 },
    { top: '48%', left: '48%', size: 18, color: '#f2c8a8', dur: 10, delay: 1 },
  ]
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {leaves.map((l, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top: l.top, left: l.left }}
          animate={{ y: [0, -26, 0], x: [0, 14, 0], rotate: [0, 25, 0] }}
          transition={{ duration: l.dur, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut', delay: l.delay }}
        >
          <Leaf color={l.color} className="opacity-70" />
        </motion.div>
      ))}
    </div>
  )
}

export function Clouds({ className }: { className?: string }) {
  const clouds = [
    { top: '12%', size: 160, dur: 60, from: '-20%', to: '120%', op: 0.7 },
    { top: '26%', size: 110, dur: 80, from: '-30%', to: '130%', op: 0.5 },
    { top: '6%', size: 90, dur: 95, from: '-15%', to: '120%', op: 0.45 },
  ]
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      {clouds.map((c, i) => (
        <motion.svg
          key={i}
          className="absolute"
          style={{ top: c.top, width: c.size, opacity: c.op }}
          viewBox="0 0 200 90"
          fill="none"
          initial={{ x: c.from }}
          animate={{ x: [c.from, c.to] }}
          transition={{ duration: c.dur, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
        >
          <ellipse cx="60" cy="55" rx="50" ry="28" fill="#fefcf7" />
          <ellipse cx="110" cy="45" rx="55" ry="34" fill="#fefcf7" />
          <ellipse cx="150" cy="58" rx="40" ry="24" fill="#fefcf7" />
        </motion.svg>
      ))}
    </div>
  )
}
