import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Inter, Fredoka } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Shomoukh Early Childhood Education | Premium Early-Years Nursery Muscat',
  description: 'A nurturing early-years environment where children develop confidence, curiosity, creativity and the skills to thrive. Reggio Emilia inspired education for ages 6 to 48 months in Muscat, Oman.',
  icons: {
    icon: [
      { url: '/Shomoukh-01.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/Shomoukh-01.png',
  },
  openGraph: {
    title: 'Shomoukh Early Childhood Education',
    description: 'Reggio Emilia inspired early-years education in Muscat, Oman.',
    images: [{ url: '/Shomoukh-01.png', alt: 'Shomoukh Nursery Logo' }],
  },
}

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PartnersSlider } from "@/components/partners-slider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fredoka.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FCFAF7] text-[#252525] flex flex-col min-h-screen selection:bg-[#DE8F69] selection:text-white">
        <SmoothScroll>
          <ScrollProgress />
          <BackToTop />
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <PartnersSlider />
          <Footer />
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  )
}
