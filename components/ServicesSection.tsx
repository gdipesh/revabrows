import { getServices } from '@/lib/data'

const categories = [
  { key: 'threading', label: 'Threading', icon: '✦' },
  { key: 'waxing',    label: 'Waxing',    icon: '◈' },
  { key: 'specialty', label: 'Specialty', icon: '◇' },
]

export default async function ServicesSection() {
  const services = await getServices()

  return (
    <section id="services" className="py-28 px-6 lg:px-12 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-on-scroll">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4">What We Offer</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-espresso mb-6">Our Brow Services</h2>
          <div className="ornament-line max-w-xs mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {categories.map(cat => {
            const items = services.filter(s => s.category === cat.key)
            if (!items.length) return null
            return (
              <div key={cat.key} className="animate-on-scroll">
                <div className="text-center mb-8">
                  <span className="font-display text-gold text-2xl">{cat.icon}</span>
                  <h3 className="font-display text-3xl font-light text-espresso mt-2">{cat.label}</h3>
                  <div className="w-12 h-px bg-gold mx-auto mt-4" />
                </div>
                <ul className="space-y-1">
                  {items.map(service => (
                    <li key={service.id} className="flex items-start justify-between py-3 border-b border-blush/60 group">
                      <div className="flex-1">
                        <span className="font-sans text-sm text-espresso group-hover:text-mocha transition-colors">{service.name}</span>
                        {service.description && <p className="font-sans text-xs text-muted mt-0.5 italic">{service.description}</p>}
                      </div>
                      <span className="font-display text-base text-mocha ml-4 shrink-0">{service.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-20 animate-on-scroll">
          <p className="font-sans text-sm text-muted mb-6">Prices may vary. Walk-ins welcome — no appointment needed for most services.</p>
          <a href="/book" className="inline-block bg-espresso text-cream font-sans text-sm tracking-[0.2em] uppercase px-12 py-4 hover:bg-mocha transition-colors duration-300">
            Book an Appointment
          </a>
        </div>
      </div>
    </section>
  )
}
