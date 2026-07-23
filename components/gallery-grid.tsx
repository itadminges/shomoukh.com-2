"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

const items = [
  { src: "/images/gallery-1.png", alt: "Children stacking wooden blocks", span: "row-span-2" },
  { src: "/images/gallery-2.png", alt: "A child watering a plant" },
  { src: "/images/gallery-4.png", alt: "Story time on a woven rug" },
  { src: "/images/gallery-3.png", alt: "A child's watercolor painting", span: "row-span-2" },
  { src: "/images/gallery-5.png", alt: "Sensory play with natural loose parts" },
  { src: "/images/gallery-6.png", alt: "Children playing in the garden" },
  { src: "/images/program-toddlers.png", alt: "Toddler at an easel" },
  { src: "/images/program-preschool.png", alt: "Preschoolers in the garden classroom", span: "row-span-2" },
  { src: "/images/philosophy.png", alt: "Natural materials arranged on a table" },
]

export function GalleryGrid() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <>
      <div className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((item, i) => (
          <motion.button
            key={item.src + i}
            type="button"
            onClick={() => setActive(item.src)}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden rounded-3xl shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${item.span ?? ""}`}
          >
            <Image
              src={item.src || "/placeholder.svg"}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 45vw, 30vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-brown/0 transition-colors duration-500 group-hover:bg-brown/15" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-brown/70 p-6 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute right-6 top-6 flex size-11 items-center justify-center rounded-full bg-card text-foreground shadow-soft"
            >
              <X className="size-5" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/3] w-full max-w-3xl overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={active || "/placeholder.svg"} alt="Gallery image" fill className="object-cover" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
