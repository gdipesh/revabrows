const reviews = [
  {
    text: 'Sashi was amazing. This was the first time I had zero pain during threading. She was patient, paid close attention to detail, and really listened to what I wanted. I asked for a cleanup without changing my brow shape, and I was very happy with the results.',
    author: 'Rebecca N.',
  },
  {
    text: 'I have never had a bad experience here. Every staff member is always very thorough with threading, and I trust them for both my brows and upper lip. The service is consistently reliable.',
    author: 'Yumna K.',
  },
  {
    text: 'I have been coming here for two years, and they always go above and beyond my expectations. The staff is very friendly and treats you like family.',
    author: 'Sonia C.',
  },
  {
    text: 'I have been going to this spot for eight years and would not go anywhere else. I love it here, and the prices are very affordable.',
    author: 'Sulema W.',
  },
  {
    text: 'They are always so gentle, and my eyebrows have never looked better. They leave them clean and smooth, and when I go during the week, the wait is usually only 10 to 15 minutes.',
    author: 'Christine C.',
  },
  {
    text: 'My family and I have been coming here for almost a decade. They are very gentle during threading, and the wait is never too long. Reva is definitely the place to go.',
    author: 'Kylie N.',
  },
]

export default function ReviewsSection() {
  return (
    <section className="py-28 px-6 lg:px-12 bg-blush/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 animate-on-scroll">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4">
            What Clients Say
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-espresso mb-4">Reviews</h2>
          <p className="font-sans text-sm text-muted max-w-lg mx-auto">
            Trusted by clients looking for the best beauty salon in Lawndale for eyebrow threading,
            brow shaping, and gentle beauty services.
          </p>
        </div>

        {/* Review grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="bg-cream p-8 border border-blush/60 hover:border-gold/40 transition-colors duration-300 animate-on-scroll group"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-gold text-sm">★</span>
                ))}
              </div>
              <p className="font-sans text-sm text-espresso/80 leading-relaxed mb-6 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-6 h-px bg-gold" />
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-mocha font-medium">
                  {review.author}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-on-scroll">
          <p className="font-display text-2xl italic text-espresso/70 mb-6">
            Join 1,000+ happy clients. Book your appointment today.
          </p>
          <a
            href="/book"
            className="inline-block border border-espresso text-espresso font-sans text-sm tracking-[0.2em] uppercase px-10 py-3.5 hover:bg-espresso hover:text-cream transition-all duration-300"
          >
            Book Now
          </a>
        </div>
      </div>
    </section>
  )
}
