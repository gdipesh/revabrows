'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'Where can I get eyebrow threading near me in Lawndale?',
    a: 'Reva Brow Shapes is located at 15218 Hawthorne Blvd in Lawndale, CA 90260. We serve clients from Lawndale, Hawthorne, Torrance, Gardena, Redondo Beach, Manhattan Beach, and the greater South Bay area.',
  },
  {
    q: 'How much is eyebrow threading at Reva Brow Shapes?',
    a: 'Eyebrow threading is $10 for a standard cleanup. Upper lip and chin threading are $7 each. Full face threading is $35. Prices are affordable and transparent — no surprises.',
  },
  {
    q: 'How long does eyebrow threading take?',
    a: 'Eyebrow threading typically takes 10–15 minutes. Upper lip and chin each take about 5–10 minutes. Full face threading takes around 30–45 minutes.',
  },
  {
    q: 'How long does eyebrow threading last?',
    a: 'Results from eyebrow threading typically last 3–6 weeks, depending on your hair growth cycle. Most clients return every 3–4 weeks to maintain their shape.',
  },
  {
    q: 'Does eyebrow threading hurt?',
    a: 'Threading involves some mild discomfort since hair is being removed from the root, but most clients find it less irritating than waxing. Our team is known for being gentle and skilled, and many clients report zero pain during their sessions.',
  },
  {
    q: 'Is eyebrow threading better than waxing?',
    a: 'Threading is ideal for sensitive skin as no chemicals or heat touch the skin. It allows for more precise shaping and is gentle enough for those on retinol or other skin-sensitizing products. Waxing removes more hair at once and can be better for larger areas.',
  },
  {
    q: 'Does Reva Brow Shapes accept walk-ins for eyebrow threading?',
    a: 'Yes! Walk-ins are always welcome. During busy times, you may have a short wait, but most weekday visits have a wait of only 10–15 minutes. You can also book an appointment online to guarantee your spot.',
  },
  {
    q: 'What beauty services does Reva Brow Shapes offer?',
    a: 'We offer eyebrow threading, upper lip and chin threading, full face threading, eyebrow and body waxing, eyebrow tinting, henna tattoos, microblading, ombre brows, and facial services.',
  },
]

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 px-6 lg:px-12 bg-cream">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 animate-on-scroll">
          <p className="font-sans text-xs tracking-[0.5em] uppercase text-gold mb-4">Common Questions</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-espresso mb-6">FAQ</h2>
          <p className="font-sans text-sm text-muted">
            Everything you need to know about Lawndale&apos;s best threading shop. Can&apos;t find your answer?{' '}
            <a href="tel:3109709098" className="text-mocha hover:text-espresso underline underline-offset-4">
              Give us a call.
            </a>
          </p>
        </div>

        <div className="space-y-2 animate-on-scroll">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-blush hover:border-gold/40 transition-colors">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
              >
                <span className="font-sans text-sm font-medium text-espresso group-hover:text-mocha transition-colors pr-4">
                  {faq.q}
                </span>
                <span className="shrink-0 text-gold">
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 border-t border-blush/60">
                  <p className="font-sans text-sm text-espresso/70 leading-relaxed pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
