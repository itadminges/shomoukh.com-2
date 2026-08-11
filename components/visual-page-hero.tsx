import Image from "next/image"
import type { ReactNode } from "react"

type VisualPageHeroProps = {
  title: string
  description: string
  image: string
  imageAlt: string
  children?: ReactNode
}

export function VisualPageHero({
  title,
  description,
  image,
  imageAlt,
  children,
}: VisualPageHeroProps) {
  return (
    <section className="relative min-h-[58vh] lg:min-h-[64vh] flex items-center bg-white overflow-hidden border-b border-[#E2E6E7]">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          priority
          className="object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/84 to-white/32" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/88 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 lg:px-12 pt-28 pb-16">
        <div className="max-w-2xl text-[#123B43] space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-normal leading-[1.08]">
            {title}
          </h1>
          <p className="text-base sm:text-xl text-[#385E65] font-medium leading-relaxed max-w-xl">
            {description}
          </p>
          {children && (
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
