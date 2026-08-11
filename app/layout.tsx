import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import localFont from 'next/font/local'
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PartnersSlider } from "@/components/partners-slider"
import { SmoothScroll } from "@/components/smooth-scroll"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"
import './globals.css'

const catamaran = localFont({
  src: [
    {
      path: '../public/Font/catamaran-latin.woff2',
      weight: '100 900',
      style: 'normal',
    },
  ],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.alshomoukh.com'),
  title: 'Shomoukh Early Childhood Education | Premium Early-Years Nursery Muscat',
  description: 'A nurturing early-years environment where children develop confidence, curiosity, creativity and the skills to thrive. Reggio Emilia inspired education for ages 6 to 48 months in Muscat, Oman.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Shomoukh Early Childhood Education',
    description: 'Reggio Emilia inspired early-years education in Muscat, Oman.',
    images: [{ url: '/Shomoukh-01.png', alt: 'Shomoukh Nursery Logo' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${catamaran.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FCFAF7] text-[#123B43] flex flex-col min-h-screen selection:bg-[#F0A080] selection:text-white">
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
