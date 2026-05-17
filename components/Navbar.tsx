'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { href: '/#services', label: 'Services' },
    { href: '/#about', label: 'About' },
    { href: '/#gallery', label: 'Gallery' },
    { href: '/#faq', label: 'FAQ' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-display text-2xl font-semibold tracking-[0.2em] text-espresso">
              REVA
            </span>
            <span className="font-sans text-[9px] tracking-[0.35em] text-mocha uppercase mt-0.5">
              Brow Studio
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-sans text-sm tracking-[0.15em] uppercase text-mocha hover:text-espresso transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:3109709098"
              className="flex items-center gap-2 font-sans text-sm text-mocha hover:text-espresso transition-colors"
            >
              <Phone size={14} />
              (310) 970-9098
            </a>
            <Link
              href="/book"
              className="bg-espresso text-cream font-sans text-sm tracking-[0.15em] uppercase px-6 py-2.5 hover:bg-mocha transition-colors duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-espresso"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream border-t border-blush">
          <div className="px-6 py-6 flex flex-col gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-sans text-sm tracking-[0.2em] uppercase text-mocha"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="bg-espresso text-cream font-sans text-sm tracking-[0.15em] uppercase px-6 py-3 text-center"
            >
              Book Appointment
            </Link>
            <a href="tel:3109709098" className="font-sans text-sm text-mocha text-center">
              (310) 970-9098
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
