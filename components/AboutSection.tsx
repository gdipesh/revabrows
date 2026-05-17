const stats = [
  { value: '7', label: 'Days Open / Week' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '15+', label: 'Services Offered' },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 lg:px-12 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <div className="animate-on-scroll">
            <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4">About Us</p>
            <h2 className="font-display text-5xl md:text-6xl font-light text-espresso mb-8 leading-tight">
              Why Choose<br />Reva Brow Shapes
            </h2>
            <div className="space-y-4 font-sans text-sm text-espresso/70 leading-relaxed">
              <p>
                Welcome to Reva Brow Shapes, a trusted beauty salon in Lawndale, CA specializing in 
                eyebrow threading, brow shaping, waxing, henna tattoos, eyebrow tinting, microblading, 
                ombre brows, and facial services.
              </p>
              <p>
                We help clients achieve clean, natural-looking results with beauty services designed to 
                enhance each person's features. Our experienced team is known for gentle threading, 
                detailed brow shaping, and personalized care.
              </p>
              <p>
                We focus on precision, comfort, and consistency so every client leaves feeling confident 
                in their results.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-blush">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-4xl md:text-5xl font-light text-espresso mb-2">
                    {stat.value}
                  </div>
                  <div className="font-sans text-xs tracking-[0.15em] uppercase text-muted leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-on-scroll">
            <div className="aspect-[3/4] bg-blush overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80"
                alt="Reva Brow Shapes salon interior"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 -z-10" />
            {/* Badge */}
            <div className="absolute -bottom-8 -left-8 bg-espresso text-cream p-6 shadow-xl">
              <div className="font-display text-3xl font-light">8+</div>
              <div className="font-sans text-xs tracking-[0.2em] uppercase text-gold mt-1">
                Years Serving<br />the Community
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
