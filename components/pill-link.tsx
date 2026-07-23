import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'outline' | 'soft'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-primary-foreground shadow-soft hover:bg-terracotta hover:-translate-y-0.5',
  outline:
    'border border-foreground/20 text-foreground hover:border-primary hover:text-primary hover:-translate-y-0.5',
  soft: 'bg-accent/60 text-accent-foreground hover:bg-accent hover:-translate-y-0.5',
}

export function PillLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 ease-out',
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  )
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-hand text-2xl text-terracotta',
        className,
      )}
    >
      <span className="h-px w-8 bg-terracotta/50" />
      {children}
    </span>
  )
}
