import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Nunito, Caveat } from 'next/font/google'
import { SmoothScroll } from '@/components/smooth-scroll'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['SOFT', 'WONK', 'opsz'],
})

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://shomoukh.example.com'),
  title: {
    default: 'Shomoukh — For Early Childhood Education',
    template: '%s · Shomoukh Nursery',
  },
  description:
    'A Reggio Emilia inspired nursery where every child\u2019s story begins. Warm, nature-based early childhood education rooted in wonder, creativity and care.',
  keywords: [
    'nursery',
    'early childhood education',
    'Reggio Emilia',
    'Montessori',
    'preschool',
    'childcare',
    'Shomoukh',
  ],
  openGraph: {
    title: 'Shomoukh — For Early Childhood Education',
    description:
      'A Reggio Emilia inspired nursery where every child\u2019s story begins.',
    type: 'website',
    images: ['/images/hero-classroom.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: '/shomoukh-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fbf7ef',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${nunito.variable} ${caveat.variable} bg-background`}
    >
      <body className="antialiased paper-texture min-h-screen">
        <SmoothScroll />
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
