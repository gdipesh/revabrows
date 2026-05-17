import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ServicesSection from '@/components/ServicesSection'
import ReviewsSection from '@/components/ReviewsSection'
import GallerySection from '@/components/GallerySection'
import FaqSection from '@/components/FaqSection'
import AboutSection from '@/components/AboutSection'
import ScrollAnimator from '@/components/ScrollAnimator'
import { ArrowDown, Phone } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <ScrollAnimator />

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-espresso">
        {/* Background image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('
https://www.revabrowshapes.com/_next/image?url=%2Fpictures%2Feyebrow-threading-lawndale-ca.jpg&w=1920&q=75')`,
          }}
        />
        {/* Gold gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/30 to-espresso/80" />

        {/* Decorative arcs */}
        <div className="absolute top-0 left-0 w-64 h-64 border border-gold/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 border border-gold/10 rounded-full translate-x-1/3 translate-y-1/3" />

        {/* Content */}
        <div className="relative z-10 text-center px-6">
          <p
            className="font-sans text-gold text-xs tracking-[0.5em] uppercase mb-8 animate-fade-up"
            style={{ animationDelay: '0.1s', opacity: 0 }}
          >
            Brow Studio · Henna Artistry · Lawndale, CA
          </p>
          <h1
            className="font-display text-cream text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] font-light leading-none tracking-wider animate-fade-up"
            style={{ animationDelay: '0.3s', opacity: 0 }}
          >
            REVA
          </h1>
          <div
            className="ornament-line my-8 max-w-xs mx-auto animate-fade-up"
            style={{ animationDelay: '0.5s', opacity: 0 }}
          />
          <p
            className="font-display text-cream/80 text-xl md:text-2xl font-light tracking-wider italic animate-fade-up"
            style={{ animationDelay: '0.6s', opacity: 0 }}
          >
            Brow studio + henna artistry
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mt-12 animate-fade-up"
            style={{ animationDelay: '0.8s', opacity: 0 }}
          >
            <Link
              href="/book"
              className="bg-gold text-espresso font-sans text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-cream transition-colors duration-300 font-medium"
            >
              Book Appointment
            </Link>
            <a
              href="tel:3109709098"
              className="border border-cream/30 text-cream font-sans text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-cream/10 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={14} />
              (310) 970-9098
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#services"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/40 hover:text-gold transition-colors animate-bounce"
        >
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <ArrowDown size={14} />
        </a>
      </section>

      {/* ── Services ── */}
      <ServicesSection />

      {/* ── Reviews ── */}
      <ReviewsSection />

      {/* ── About ── */}
      <AboutSection />

      {/* ── Gallery ── */}
      <GallerySection />

      {/* ── Location & CTA ── */}
      <section className="py-24 px-6 lg:px-12 bg-espresso text-cream">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-4">Find Us</p>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-tight mb-8">
              Best Eyebrow Threading<br />in Lawndale, CA
            </h2>
            <p className="font-sans text-cream/60 leading-relaxed mb-8">
              Located at 15218 Hawthorne Blvd, Reva Brow Shapes serves clients from Lawndale, 
              Hawthorne, Torrance, Gardena, Redondo Beach, Manhattan Beach, and nearby South Bay communities.
              Walk-ins always welcome.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div>
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-2">Address</p>
                <p className="font-sans text-sm text-cream/80 leading-relaxed">
                  15218 Hawthorne Blvd<br />Lawndale, CA 90260
                </p>
              </div>
              <div>
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-2">Hours</p>
                <p className="font-sans text-sm text-cream/80 leading-relaxed">
                  Mon–Sat: 10am–7pm<br />Sunday: 11am–6pm
                </p>
              </div>
            </div>
            <Link
              href="/book"
              className="inline-block bg-gold text-espresso font-sans text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-cream transition-colors"
            >
              Book Now
            </Link>
          </div>

          {/* Map embed */}
          <div className="rounded-sm overflow-hidden h-80 md:h-96">
            <iframe
              title="Reva Brow Shapes location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.95!2d-118.3627!3d33.8938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b44b76ababab%3A0x123!2s15218+Hawthorne+Blvd%2C+Lawndale%2C+CA+90260!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <FaqSection />

      <Footer />
    </main>
  )
}
