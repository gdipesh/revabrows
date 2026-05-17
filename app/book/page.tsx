import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BookingFlow from '@/components/BookingFlow'
import { getServices, getBusinessHours, getBlockedDates, getBusinessInfo } from '@/lib/data'

export default async function BookPage() {
  const [services, hours, blockedDates, info] = await Promise.all([
    getServices(),
    getBusinessHours(),
    getBlockedDates(),
    getBusinessInfo(),
  ])

  return (
    <main>
      <Navbar />
      <div className="min-h-screen bg-cream pt-28 pb-20 px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4">Reserve Your Visit</p>
            <h1 className="font-display text-5xl md:text-6xl font-light text-espresso mb-4">Book an Appointment</h1>
            <p className="font-sans text-sm text-muted">
              Walk-ins always welcome · {info.phone}
            </p>
          </div>
          <BookingFlow
            initialServices={services}
            businessHours={hours}
            blockedDates={blockedDates}
          />
        </div>
      </div>
      <Footer />
    </main>
  )
}
