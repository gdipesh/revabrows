'use client'

import { useState, useMemo } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { formatDate } from '@/lib/utils'
import type { DBService, BusinessHour } from '@/lib/data'
import { CheckCircle, ChevronRight, ChevronLeft, Loader2, Mail } from 'lucide-react'

type Step = 1 | 2 | 3 | 4

interface FormData {
  service: string
  service_price: string
  date: Date | undefined
  time_slot: string
  name: string
  email: string
  phone: string
  notes: string
}

interface Props {
  initialServices: DBService[]
  businessHours: BusinessHour[]
  blockedDates: string[]   // ['2025-12-25', '2025-12-26', ...]
}

const STEPS = ['Service', 'Date & Time', 'Your Details', 'Confirm']

// Generate time slots from open/close time e.g. "10:00" → "19:00" every 30min
function generateSlots(openTime: string, closeTime: string): string[] {
  const slots: string[] = []
  const [openH, openM] = openTime.split(':').map(Number)
  const [closeH, closeM] = closeTime.split(':').map(Number)
  let h = openH, m = openM
  while (h * 60 + m < closeH * 60 + closeM) {
    const ampm = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 || 12
    slots.push(`${h12}:${String(m).padStart(2, '0')} ${ampm}`)
    m += 30
    if (m >= 60) { m -= 60; h++ }
  }
  return slots
}

export default function BookingFlow({ initialServices, businessHours, blockedDates }: Props) {
  const [step, setStep] = useState<Step>(1)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState<FormData>({
    service: '', service_price: '', date: undefined,
    time_slot: '', name: '', email: '', phone: '', notes: '',
  })

  const updateForm = (updates: Partial<FormData>) => setForm(f => ({ ...f, ...updates }))

  // Determine which days are disabled: past days, closed days, and blocked dates
  function isDateDisabled(date: Date): boolean {
    const today = new Date(); today.setHours(0, 0, 0, 0)
    if (date < today) return true

    // Check if this weekday is marked closed in business hours
    const dayHours = businessHours.find(h => h.day_index === date.getDay())
    if (dayHours?.is_closed) return true

    // Check blocked dates
    const dateStr = date.toISOString().split('T')[0]
    if (blockedDates.includes(dateStr)) return true

    return false
  }

  // Generate available time slots based on selected date's business hours
  const availableSlots = useMemo(() => {
    if (!form.date) return []
    const dayHours = businessHours.find(h => h.day_index === form.date!.getDay())
    if (!dayHours || dayHours.is_closed) return []
    return generateSlots(dayHours.open_time, dayHours.close_time)
  }, [form.date, businessHours])

  async function handleSubmit() {
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, date: form.date?.toISOString().split('T')[0] }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setEmailSent(data.emailSent === true)
      setSuccess(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) return <SuccessScreen form={form} emailSent={emailSent} />

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center justify-center mb-12">
        {STEPS.map((s, i) => {
          const n = (i + 1) as Step
          const active = n === step, done = n < step
          return (
            <div key={s} className="flex items-center">
              <button
                onClick={() => done && setStep(n)}
                className={`flex flex-col items-center gap-2 ${done ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-sans text-sm transition-all ${
                  active ? 'border-espresso bg-espresso text-cream'
                  : done ? 'border-gold bg-gold text-espresso'
                  : 'border-blush text-muted'}`}>
                  {done ? <CheckCircle size={16} /> : n}
                </div>
                <span className={`font-sans text-xs tracking-[0.15em] uppercase hidden sm:block ${active ? 'text-espresso' : 'text-muted'}`}>
                  {s}
                </span>
              </button>
              {i < STEPS.length - 1 && <div className={`w-16 md:w-24 h-px mx-2 ${n < step ? 'bg-gold' : 'bg-blush'}`} />}
            </div>
          )
        })}
      </div>

      <div className="bg-white border border-blush/60 p-8 md:p-12">
        {step === 1 && <StepService form={form} update={updateForm} onNext={() => setStep(2)} services={initialServices} />}
        {step === 2 && <StepDateTime form={form} update={updateForm} onNext={() => setStep(3)} onBack={() => setStep(1)} isDateDisabled={isDateDisabled} availableSlots={availableSlots} />}
        {step === 3 && <StepDetails form={form} update={updateForm} onNext={() => setStep(4)} onBack={() => setStep(2)} />}
        {step === 4 && <StepConfirm form={form} onBack={() => setStep(3)} onSubmit={handleSubmit} loading={loading} error={error} />}
      </div>
    </div>
  )
}

/* ── Step 1: Service ── */
function StepService({ form, update, onNext, services }: {
  form: FormData; update: (u: Partial<FormData>) => void; onNext: () => void; services: DBService[]
}) {
  const categories = [
    { key: 'threading', label: 'Threading' },
    { key: 'waxing', label: 'Waxing' },
    { key: 'specialty', label: 'Specialty Services' },
  ]
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-espresso mb-8">Choose a Service</h2>
      <div className="space-y-8">
        {categories.map(cat => {
          const items = services.filter(s => s.category === cat.key)
          if (!items.length) return null
          return (
            <div key={cat.key}>
              <h3 className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4">{cat.label}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {items.map(s => (
                  <button key={s.id} onClick={() => update({ service: s.name, service_price: s.price })}
                    className={`p-4 border text-left transition-all ${form.service === s.name ? 'border-espresso bg-espresso text-cream' : 'border-blush hover:border-mocha/40 hover:bg-blush/20'}`}>
                    <div className={`font-sans text-sm font-medium ${form.service === s.name ? 'text-cream' : 'text-espresso'}`}>{s.name}</div>
                    <div className={`font-display text-base mt-1 ${form.service === s.name ? 'text-gold' : 'text-mocha'}`}>{s.price}</div>
                    {s.duration && <div className={`font-sans text-xs mt-1 ${form.service === s.name ? 'text-cream/60' : 'text-muted'}`}>{s.duration}</div>}
                    {s.description && <div className={`font-sans text-xs mt-0.5 italic ${form.service === s.name ? 'text-cream/50' : 'text-muted'}`}>{s.description}</div>}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-10 flex justify-end">
        <button onClick={onNext} disabled={!form.service}
          className="flex items-center gap-2 bg-espresso text-cream font-sans text-sm tracking-[0.15em] uppercase px-10 py-4 disabled:opacity-40 hover:bg-mocha transition-colors">
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

/* ── Step 2: Date & Time (uses live hours + blocked dates) ── */
function StepDateTime({ form, update, onNext, onBack, isDateDisabled, availableSlots }: {
  form: FormData; update: (u: Partial<FormData>) => void
  onNext: () => void; onBack: () => void
  isDateDisabled: (d: Date) => boolean
  availableSlots: string[]
}) {
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-espresso mb-8">Pick a Date & Time</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4">Select Date</p>
          <DayPicker
            mode="single"
            selected={form.date}
            onSelect={d => update({ date: d, time_slot: '' })}
            disabled={isDateDisabled}
            startMonth={new Date()}
          />
        </div>
        <div>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-gold mb-4">
            {form.date
              ? `Available Times — ${form.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}`
              : 'Select a date first'}
          </p>
          {form.date ? (
            availableSlots.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {availableSlots.map(slot => (
                  <button key={slot} onClick={() => update({ time_slot: slot })}
                    className={`py-2.5 border font-sans text-sm transition-all ${form.time_slot === slot ? 'border-espresso bg-espresso text-cream' : 'border-blush hover:border-mocha/50 text-espresso'}`}>
                    {slot}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 border border-dashed border-blush">
                <p className="font-sans text-sm text-muted text-center px-4">This day is closed.<br />Please select another date.</p>
              </div>
            )
          ) : (
            <div className="flex items-center justify-center h-48 border border-dashed border-blush">
              <p className="font-sans text-sm text-muted">Choose a date to see available times</p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-10 flex justify-between">
        <button onClick={onBack} className="flex items-center gap-2 border border-blush text-mocha font-sans text-sm tracking-[0.15em] uppercase px-8 py-3.5 hover:border-mocha transition-colors">
          <ChevronLeft size={16} /> Back
        </button>
        <button onClick={onNext} disabled={!form.date || !form.time_slot}
          className="flex items-center gap-2 bg-espresso text-cream font-sans text-sm tracking-[0.15em] uppercase px-10 py-4 disabled:opacity-40 hover:bg-mocha transition-colors">
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

/* ── Step 3: Contact details ── */
function StepDetails({ form, update, onNext, onBack }: {
  form: FormData; update: (u: Partial<FormData>) => void; onNext: () => void; onBack: () => void
}) {
  const valid = form.name.trim() && form.email.includes('@') && form.phone.trim()
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-espresso mb-8">Your Details</h2>
      <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
        <div className="md:col-span-2">
          <label className="font-sans text-xs tracking-[0.3em] uppercase text-gold block mb-2">Full Name *</label>
          <input type="text" value={form.name} onChange={e => update({ name: e.target.value })}
            className="w-full border border-blush px-4 py-3 font-sans text-sm focus:outline-none focus:border-mocha transition-colors"
            placeholder="Your full name" />
        </div>
        <div>
          <label className="font-sans text-xs tracking-[0.3em] uppercase text-gold block mb-2">Email *</label>
          <input type="email" value={form.email} onChange={e => update({ email: e.target.value })}
            className="w-full border border-blush px-4 py-3 font-sans text-sm focus:outline-none focus:border-mocha transition-colors"
            placeholder="you@email.com" />
        </div>
        <div>
          <label className="font-sans text-xs tracking-[0.3em] uppercase text-gold block mb-2">Phone *</label>
          <input type="tel" value={form.phone} onChange={e => update({ phone: e.target.value })}
            className="w-full border border-blush px-4 py-3 font-sans text-sm focus:outline-none focus:border-mocha transition-colors"
            placeholder="(310) 000-0000" />
        </div>
        <div className="md:col-span-2">
          <label className="font-sans text-xs tracking-[0.3em] uppercase text-gold block mb-2">Notes (optional)</label>
          <textarea value={form.notes} onChange={e => update({ notes: e.target.value })} rows={3}
            className="w-full border border-blush px-4 py-3 font-sans text-sm focus:outline-none focus:border-mocha transition-colors resize-none"
            placeholder="Any special requests..." />
        </div>
      </div>
      <div className="mt-10 flex justify-between">
        <button onClick={onBack} className="flex items-center gap-2 border border-blush text-mocha font-sans text-sm tracking-[0.15em] uppercase px-8 py-3.5 hover:border-mocha transition-colors">
          <ChevronLeft size={16} /> Back
        </button>
        <button onClick={onNext} disabled={!valid}
          className="flex items-center gap-2 bg-espresso text-cream font-sans text-sm tracking-[0.15em] uppercase px-10 py-4 disabled:opacity-40 hover:bg-mocha transition-colors">
          Review Booking <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}

/* ── Step 4: Confirm ── */
function StepConfirm({ form, onBack, onSubmit, loading, error }: {
  form: FormData; onBack: () => void; onSubmit: () => void; loading: boolean; error: string
}) {
  const rows = [
    { label: 'Service', value: `${form.service} — ${form.service_price}` },
    { label: 'Date', value: form.date ? formatDate(form.date.toISOString().split('T')[0]) : '' },
    { label: 'Time', value: form.time_slot },
    { label: 'Name', value: form.name },
    { label: 'Email', value: form.email },
    { label: 'Phone', value: form.phone },
    ...(form.notes ? [{ label: 'Notes', value: form.notes }] : []),
  ]
  return (
    <div>
      <h2 className="font-display text-3xl font-light text-espresso mb-8">Confirm Your Appointment</h2>
      <div className="border border-blush divide-y divide-blush max-w-lg mb-8">
        {rows.map(r => (
          <div key={r.label} className="flex px-6 py-4">
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-gold w-24 shrink-0 mt-0.5">{r.label}</span>
            <span className="font-sans text-sm text-espresso">{r.value}</span>
          </div>
        ))}
      </div>
      {error && <div className="bg-red-50 border border-red-200 text-red-700 font-sans text-sm px-4 py-3 mb-6 max-w-lg">{error}</div>}
      <div className="flex justify-between max-w-lg">
        <button onClick={onBack} disabled={loading} className="flex items-center gap-2 border border-blush text-mocha font-sans text-sm tracking-[0.15em] uppercase px-8 py-3.5 hover:border-mocha transition-colors disabled:opacity-40">
          <ChevronLeft size={16} /> Back
        </button>
        <button onClick={onSubmit} disabled={loading}
          className="flex items-center gap-2 bg-gold text-espresso font-sans text-sm tracking-[0.15em] uppercase font-medium px-10 py-4 hover:bg-espresso hover:text-cream transition-colors disabled:opacity-60">
          {loading ? <><Loader2 size={16} className="animate-spin" /> Booking...</> : 'Confirm Appointment'}
        </button>
      </div>
    </div>
  )
}

/* ── Success screen ── */
function SuccessScreen({ form, emailSent }: { form: FormData; emailSent: boolean }) {
  return (
    <div className="text-center py-16">
      <div className="w-20 h-20 rounded-full bg-gold/20 border border-gold flex items-center justify-center mx-auto mb-8">
        <CheckCircle size={36} className="text-gold" />
      </div>
      <h2 className="font-display text-4xl font-light text-espresso mb-4">You&apos;re booked!</h2>
      <p className="font-sans text-sm text-muted mb-2">
        {form.service} · {form.date?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} · {form.time_slot}
      </p>
      <div className={`inline-flex items-center gap-2 mt-4 mb-10 px-4 py-2 border font-sans text-sm ${emailSent ? 'border-green-200 bg-green-50 text-green-800' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
        <Mail size={14} />
        {emailSent ? `Confirmation sent to ${form.email}` : `Booking confirmed — email not configured yet`}
      </div>
      <div className="block">
        <a href="/" className="inline-block bg-espresso text-cream font-sans text-sm tracking-[0.15em] uppercase px-10 py-4 hover:bg-mocha transition-colors">
          Back to Home
        </a>
      </div>
    </div>
  )
}
