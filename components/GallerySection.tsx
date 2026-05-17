const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1560869713-bf8b1d4f30b8?w=600&q=80',
    alt: 'Eyebrow threading close-up',
  },
  {
    src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80',
    alt: 'Brow shaping technique',
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    alt: 'Threading technician working',
  },
  {
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80',
    alt: 'Salon interior',
  },
]

export default function GallerySection() {
  return (
    <section id="gallery" className="py-28 px-6 lg:px-12 bg-espresso/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4">Our Work</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-espresso">Gallery</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="group relative aspect-square overflow-hidden bg-blush animate-on-scroll"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
