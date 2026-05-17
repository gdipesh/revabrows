import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { getBusinessInfo, getBusinessHours, formatTime } from '@/lib/data'

export default async function Footer() {
  const [info, hours] = await Promise.all([getBusinessInfo(), getBusinessHours()])

  // Group hours for display: find consecutive days with same schedule
  const openDays = hours.filter(h => !h.is_closed)
  const closedDays = hours.filter(h => h.is_closed)

  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="font-display text-3xl tracking-[0.2em] font-light">{info.business_name.split(' ')[0]}</div>
              <div className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase mt-1">Brow Studio</div>
            </div>
            <p className="font-sans text-sm text-cream/60 leading-relaxed">{info.tagline}</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-6">Navigate</h4>
            <ul className="space-y-3">
              {['Services', 'About', 'Gallery', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href={`/#${item.toLowerCase()}`} className="font-sans text-sm text-cream/60 hover:text-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/book" className="font-sans text-sm text-gold hover:text-cream transition-colors">
                  Book Appointment →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact — dynamic from business_info */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-gold mt-1 shrink-0" />
                <span className="font-sans text-sm text-cream/60 leading-relaxed">
                  {info.address}<br />{info.city}, {info.state} {info.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-gold shrink-0" />
                <a href={`tel:${info.phone.replace(/\D/g, '')}`} className="font-sans text-sm text-cream/60 hover:text-gold transition-colors">
                  {info.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-gold shrink-0" />
                <a href={`mailto:${info.email}`} className="font-sans text-sm text-cream/60 hover:text-gold transition-colors">
                  {info.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours — dynamic from business_hours */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-6">Hours</h4>
            <ul className="space-y-3">
              {openDays.map((h) => (
                <li key={h.day_index} className="flex items-start gap-3">
                  <Clock size={14} className="text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans text-sm text-cream/60">{h.day_name}</p>
                    <p className="font-sans text-sm text-cream">{formatTime(h.open_time)} – {formatTime(h.close_time)}</p>
                  </div>
                </li>
              ))}
              {closedDays.length > 0 && (
                <li className="flex items-start gap-3">
                  <Clock size={14} className="text-gold mt-0.5 shrink-0" />
                  <div>
                    <p className="font-sans text-sm text-cream/60">{closedDays.map(d => d.day_name).join(', ')}</p>
                    <p className="font-sans text-sm text-red-400">Closed</p>
                  </div>
                </li>
              )}
            </ul>
            <div className="mt-6 inline-flex items-center gap-2 bg-gold/20 border border-gold/30 px-3 py-1.5 rounded-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="font-sans text-xs text-gold">Walk-ins Welcome</span>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-cream/40">
            © {new Date().getFullYear()} {info.business_name}. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cream/40">
            Serving Lawndale · Redondo Beach · Hawthorne · Torrance · Gardena · Manhattan Beach
          </p>
        </div>
      </div>
    </footer>
  )
}
