import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Book an Appointment | Reva Brow Shapes',
  description: 'Book your eyebrow threading, microblading, waxing, or brow appointment at Reva Brow Shapes in Lawndale, CA.',
}

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children
}
