'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Butterfly } from '@/components/butterfly'

/**
 * The Shomoukh wordmark with its butterfly animated: it drifts in on a soft
 * curved path, circles once, lands on the top-right of the word and flaps
 * its wings twice before settling. Uses the exact same vector butterfly.
 */
export function AnimatedLogo({ className }: { className?: string }) {
  const reduce = useReducedMotion()

  return (
    <div className={className}>
      <div className="relative inline-block">
        <Image
          src="/shomoukh-logo.png"
          alt="Shomoukh — for early childhood education"
          width={520}
          height={190}
          priority
          className="h-auto w-[min(80vw,520px)] select-none"
        />

        {!reduce && (
          <motion.div
            className="absolute right-[1%] top-[-16%] z-10"
            initial={{ x: 240, y: -70, rotate: 18, opacity: 0 }}
            animate={{
              x: [240, 70, -50, 20, 0],
              y: [-70, -150, -70, -120, 0],
              rotate: [18, -10, 12, -6, 0],
              opacity: [0, 1, 1, 1, 1],
            }}
            transition={{
              duration: 3.4,
              ease: [0.4, 0, 0.2, 1],
              times: [0, 0.3, 0.55, 0.8, 1],
              delay: 0.4,
            }}
          >
            {/* Flap twice, timed to begin right as it lands (~3.8s in) */}
            <Butterfly size={56} animate="flap-twice" flapDelay={3.8} />
          </motion.div>
        )}
      </div>
    </div>
  )
}
