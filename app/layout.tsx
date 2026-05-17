import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Reva Brow Shapes | Eyebrow Threading, Microblading & Brow Studio',
  description:
    'Visit Reva Brow Shapes for eyebrow threading, brow shaping, tinting, waxing, henna, facials, microblading, and ombre brows in Lawndale, CA. Walk-ins and appointments welcome.',
  keywords: 'eyebrow threading, microblading, brow shaping, waxing, henna, Lawndale CA',
  openGraph: {
    title: 'Reva Brow Shapes | Eyebrow Threading & Brow Studio in Lawndale, CA',
    description: 'Expert eyebrow threading, microblading, waxing & brow services in Lawndale, CA.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-cream text-espresso antialiased">{children}</body>
    </html>
  )
}
