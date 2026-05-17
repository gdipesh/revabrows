'use client'

import { useState } from 'react'
import { Plus, Trash2, Save, Loader2, CheckCircle, AlertCircle } from 'lucide-react'

interface Service {
  id?: string
  name: string
  price: string
  category: string
  duration: string
  description: string
  sort_order: number
  is_active: boolean
}

interface BusinessHour {
  id?: string
  day_index: number
  day_name: string
  open_time: string
  close_time: string
  is_closed: boolean
}

interface BusinessInfo {
  id?: string
  business_name: string
  phone: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  tagline: string
  about_text: string
  google_maps_embed: string
}

interface BlockedDate {
  id?: string
  date: string
  reason: string
}

interface InitialData {
  services: Service[]
  hours: BusinessHour[]
  info: BusinessInfo | null
  blockedDates: BlockedDate[]
}

type Tab = 'services' | 'hours' | 'info' | 'blocked'

const CATEGORY_OPTIONS = ['threading', 'waxing', 'specialty']
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const DEFAULT_HOURS: BusinessHour[] = DAYS.map((day, i) => ({
  day_index: i,
  day_name: day,
  open_time: i === 0 ? '11:00' : '10:00',
  close_time: i === 0 ? '18:00' : '19:00',
  is_closed: false,
}))

const DEFAULT_INFO: BusinessInfo = {
  business_name: 'Reva Brow Shapes',
  phone: '(310) 970-9098',
  email: 'revathreading@gmail.com',
  address: '15218 Hawthorne Blvd',
  city: 'Lawndale',
  state: 'CA',
  zip: '90260',
  tagline: 'Brow studio + henna artistry',
  about_text: 'Welcome to Reva Brow Shapes, a trusted beauty salon in Lawndale, CA specializing in eyebrow threading, brow shaping, waxing, henna tattoos, eyebrow tinting, microblading, ombre brows, and facial services.',
  google_maps_embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.95!2d-118.3627!3d33.8938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b44b76ababab%3A0x123!2s15218+Hawthorne+Blvd%2C+Lawndale%2C+CA+90260!5e0!3m2!1sen!2sus!4v1234567890',
}

export default function SettingsClient({ initialData }: { initialData: InitialData }) {
  const [tab, setTab] = useState<Tab>('services')
  const [services, setServices] = useState<Service[]>(initialData.services)
  const [hours, setHours] = useState<BusinessHour[]>(
    initialData.hours.length > 0 ? initialData.hours : DEFAULT_HOURS
  )
  const [info, setInfo] = useState<BusinessInfo>(initialData.info || DEFAULT_INFO)
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>(initialData.blockedDates)
  const [saving, setSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle')

  async function save(endpoint: string, payload: unknown) {
    setSaving(true)
    setSaveStatus('idle')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      setSaveStatus(res.ok ? 'success' : 'error')
    } catch {
      setSaveStatus('error')
    } finally {
      setSaving(false)
      setTimeout(() => setSaveStatus('idle'), 3000)
    }
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'services', label: 'Services & Pricing' },
    { key: 'hours', label: 'Business Hours' },
    { key: 'info', label: 'Business Info' },
    { key: 'blocked', label: 'Blocked Dates' },
  ]

  return (
    <div>
      {/* Tab nav */}
      <div className="flex gap-1 mb-8 border-b border-blush">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`font-sans text-sm px-5 py-3 transition-colors border-b-2 -mb-px ${
              tab === t.key
                ? 'border-espresso text-espresso font-medium'
                : 'border-transparent text-muted hover:text-espresso'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Save status */}
      {saveStatus !== 'idle' && (
        <div className={`flex items-center gap-2 mb-6 px-4 py-3 text-sm font-sans ${
          saveStatus === 'success'
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          {saveStatus === 'success'
            ? <><CheckCircle size={15} /> Changes saved successfully!</>
            : <><AlertCircle size={15} /> Failed to save. Check your Supabase connection.</>
          }
        </div>
      )}

      {/* ── Services tab ── */}
      {tab === 'services' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="font-sans text-sm text-muted">Add, edit, or remove services. Toggle active to show/hide on the website.</p>
            <button
              onClick={() => setServices(prev => [...prev, {
                name: '', price: '', category: 'threading',
                duration: '', description: '', sort_order: prev.length, is_active: true
              }])}
              className="flex items-center gap-2 bg-espresso text-cream font-sans text-xs tracking-[0.15em] uppercase px-4 py-2.5 hover:bg-mocha transition-colors"
            >
              <Plus size={13} /> Add Service
            </button>
          </div>

          <div className="space-y-3">
            {services.map((svc, i) => (
              <div key={i} className={`bg-white border p-5 ${svc.is_active ? 'border-blush/60' : 'border-blush/30 opacity-60'}`}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Service Name</label>
                    <input
                      type="text"
                      value={svc.name}
                      onChange={e => setServices(prev => prev.map((s, j) => j === i ? { ...s, name: e.target.value } : s))}
                      className="w-full border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                      placeholder="Eyebrow Threading"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Price</label>
                    <input
                      type="text"
                      value={svc.price}
                      onChange={e => setServices(prev => prev.map((s, j) => j === i ? { ...s, price: e.target.value } : s))}
                      className="w-full border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                      placeholder="$10"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Category</label>
                    <select
                      value={svc.category}
                      onChange={e => setServices(prev => prev.map((s, j) => j === i ? { ...s, category: e.target.value } : s))}
                      className="w-full border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha bg-white"
                    >
                      {CATEGORY_OPTIONS.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Duration</label>
                    <input
                      type="text"
                      value={svc.duration}
                      onChange={e => setServices(prev => prev.map((s, j) => j === i ? { ...s, duration: e.target.value } : s))}
                      className="w-full border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                      placeholder="15 min"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Description (optional)</label>
                  <input
                    type="text"
                    value={svc.description}
                    onChange={e => setServices(prev => prev.map((s, j) => j === i ? { ...s, description: e.target.value } : s))}
                    className="w-full border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                    placeholder="Short description or note..."
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={svc.is_active}
                      onChange={e => setServices(prev => prev.map((s, j) => j === i ? { ...s, is_active: e.target.checked } : s))}
                      className="w-4 h-4 accent-espresso"
                    />
                    <span className="font-sans text-xs text-muted">Show on website</span>
                  </label>
                  <button
                    onClick={() => setServices(prev => prev.filter((_, j) => j !== i))}
                    className="flex items-center gap-1.5 font-sans text-xs text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={13} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <SaveButton onClick={() => save('/api/settings/services', { services })} saving={saving} />
          </div>
        </div>
      )}

      {/* ── Hours tab ── */}
      {tab === 'hours' && (
        <div>
          <p className="font-sans text-sm text-muted mb-6">Set your opening hours for each day. Toggle "Closed" for days you&apos;re not open.</p>
          <div className="space-y-3">
            {hours.map((day, i) => (
              <div key={i} className="bg-white border border-blush/60 p-5 flex flex-wrap items-center gap-4">
                <div className="w-28">
                  <span className="font-sans text-sm font-medium text-espresso">{day.day_name}</span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={day.is_closed}
                    onChange={e => setHours(prev => prev.map((h, j) => j === i ? { ...h, is_closed: e.target.checked } : h))}
                    className="w-4 h-4 accent-red-500"
                  />
                  <span className="font-sans text-xs text-muted">Closed</span>
                </label>
                {!day.is_closed && (
                  <>
                    <div className="flex items-center gap-2">
                      <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold">Open</label>
                      <input
                        type="time"
                        value={day.open_time}
                        onChange={e => setHours(prev => prev.map((h, j) => j === i ? { ...h, open_time: e.target.value } : h))}
                        className="border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold">Close</label>
                      <input
                        type="time"
                        value={day.close_time}
                        onChange={e => setHours(prev => prev.map((h, j) => j === i ? { ...h, close_time: e.target.value } : h))}
                        className="border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                      />
                    </div>
                  </>
                )}
                {day.is_closed && (
                  <span className="font-sans text-xs text-red-400 bg-red-50 border border-red-200 px-3 py-1">Closed</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <SaveButton onClick={() => save('/api/settings/hours', { hours })} saving={saving} />
          </div>
        </div>
      )}

      {/* ── Business Info tab ── */}
      {tab === 'info' && (
        <div className="max-w-2xl">
          <p className="font-sans text-sm text-muted mb-6">Update your contact info, address, and about text.</p>
          <div className="space-y-4">
            {([
              { key: 'business_name', label: 'Business Name' },
              { key: 'tagline', label: 'Tagline' },
              { key: 'phone', label: 'Phone' },
              { key: 'email', label: 'Email' },
              { key: 'address', label: 'Street Address' },
              { key: 'city', label: 'City' },
              { key: 'state', label: 'State' },
              { key: 'zip', label: 'ZIP Code' },
            ] as { key: keyof BusinessInfo; label: string }[]).map(field => (
              <div key={field.key}>
                <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">{field.label}</label>
                <input
                  type="text"
                  value={info[field.key] as string}
                  onChange={e => setInfo(prev => ({ ...prev, [field.key]: e.target.value }))}
                  className="w-full border border-blush px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-mocha"
                />
              </div>
            ))}
            <div>
              <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">About Text</label>
              <textarea
                value={info.about_text}
                onChange={e => setInfo(prev => ({ ...prev, about_text: e.target.value }))}
                rows={4}
                className="w-full border border-blush px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-mocha resize-none"
              />
            </div>
            <div>
              <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Google Maps Embed URL</label>
              <input
                type="text"
                value={info.google_maps_embed}
                onChange={e => setInfo(prev => ({ ...prev, google_maps_embed: e.target.value }))}
                className="w-full border border-blush px-4 py-2.5 font-sans text-sm focus:outline-none focus:border-mocha"
                placeholder="https://www.google.com/maps/embed?..."
              />
              <p className="font-sans text-xs text-muted mt-1">Get this from Google Maps → Share → Embed a map → copy src URL</p>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <SaveButton onClick={() => save('/api/settings/info', { info })} saving={saving} />
          </div>
        </div>
      )}

      {/* ── Blocked Dates tab ── */}
      {tab === 'blocked' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <p className="font-sans text-sm text-muted">Block specific dates (holidays, vacations). Clients won&apos;t be able to book these days.</p>
            <button
              onClick={() => setBlockedDates(prev => [...prev, { date: '', reason: '' }])}
              className="flex items-center gap-2 bg-espresso text-cream font-sans text-xs tracking-[0.15em] uppercase px-4 py-2.5 hover:bg-mocha transition-colors"
            >
              <Plus size={13} /> Block Date
            </button>
          </div>
          <div className="space-y-3">
            {blockedDates.length === 0 && (
              <div className="text-center py-12 border border-dashed border-blush">
                <p className="font-sans text-sm text-muted">No blocked dates. Click &quot;Block Date&quot; to add one.</p>
              </div>
            )}
            {blockedDates.map((bd, i) => (
              <div key={i} className="bg-white border border-blush/60 p-5 flex flex-wrap items-center gap-4">
                <div>
                  <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Date</label>
                  <input
                    type="date"
                    value={bd.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setBlockedDates(prev => prev.map((d, j) => j === i ? { ...d, date: e.target.value } : d))}
                    className="border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                  />
                </div>
                <div className="flex-1 min-w-[200px]">
                  <label className="block font-sans text-[10px] tracking-[0.25em] uppercase text-gold mb-1.5">Reason (optional)</label>
                  <input
                    type="text"
                    value={bd.reason}
                    onChange={e => setBlockedDates(prev => prev.map((d, j) => j === i ? { ...d, reason: e.target.value } : d))}
                    placeholder="Holiday, vacation, etc."
                    className="w-full border border-blush px-3 py-2 font-sans text-sm focus:outline-none focus:border-mocha"
                  />
                </div>
                <button
                  onClick={() => setBlockedDates(prev => prev.filter((_, j) => j !== i))}
                  className="flex items-center gap-1.5 font-sans text-xs text-red-400 hover:text-red-600 mt-5"
                >
                  <Trash2 size={13} /> Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-end">
            <SaveButton onClick={() => save('/api/settings/blocked-dates', { blockedDates })} saving={saving} />
          </div>
        </div>
      )}
    </div>
  )
}

function SaveButton({ onClick, saving }: { onClick: () => void; saving: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={saving}
      className="flex items-center gap-2 bg-gold text-espresso font-sans text-sm tracking-[0.2em] uppercase font-semibold px-8 py-3 hover:bg-espresso hover:text-cream transition-colors disabled:opacity-60"
    >
      {saving
        ? <><Loader2 size={15} className="animate-spin" /> Saving...</>
        : <><Save size={15} /> Save Changes</>
      }
    </button>
  )
}
