'use client'

import { useState } from 'react'
import { Appointment, AppointmentStatus } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { Search, Phone, Mail } from 'lucide-react'

const STATUS_OPTIONS: AppointmentStatus[] = ['pending', 'confirmed', 'cancelled', 'completed']

export default function AppointmentsClient({ initialAppointments }: { initialAppointments: Appointment[] }) {
  const [appointments, setAppointments] = useState(initialAppointments)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [updating, setUpdating] = useState<string | null>(null)

  async function updateStatus(id: string, status: AppointmentStatus) {
    setUpdating(id)
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
      }
    } finally {
      setUpdating(null)
    }
  }

  const filtered = appointments.filter((a) => {
    const matchSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase()) ||
      a.service.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'all' || a.status === filterStatus
    return matchSearch && matchStatus
  })

  const statusColors: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-800 border-amber-200',
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
    completed: 'bg-gray-100 text-gray-600 border-gray-200',
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search by name, email, service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-blush pl-10 pr-4 py-2.5 font-sans text-sm bg-white focus:outline-none focus:border-mocha transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`font-sans text-xs tracking-[0.15em] uppercase px-4 py-2 border transition-colors ${
                filterStatus === s
                  ? 'bg-espresso text-cream border-espresso'
                  : 'border-blush text-muted hover:border-mocha'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-blush/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-blush/60 bg-cream">
                {['Client', 'Service', 'Date', 'Time', 'Contact', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold px-6 py-4 text-left">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blush/40">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="font-sans text-sm text-muted text-center py-16">
                    No appointments found
                  </td>
                </tr>
              ) : (
                filtered.map((apt) => (
                  <tr key={apt.id} className="hover:bg-cream/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-sans text-sm font-medium text-espresso">{apt.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-sans text-sm text-espresso">{apt.service}</div>
                      <div className="font-sans text-xs text-gold">{apt.service_price}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-sans text-sm text-espresso whitespace-nowrap">
                        {formatDate(apt.date)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-sans text-sm text-espresso">{apt.time_slot}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <a href={`mailto:${apt.email}`} className="flex items-center gap-1.5 font-sans text-xs text-muted hover:text-mocha transition-colors">
                          <Mail size={11} /> {apt.email}
                        </a>
                        <a href={`tel:${apt.phone}`} className="flex items-center gap-1.5 font-sans text-xs text-muted hover:text-mocha transition-colors">
                          <Phone size={11} /> {apt.phone}
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-sans text-[10px] tracking-[0.1em] uppercase px-2 py-1 border ${statusColors[apt.status]}`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={apt.status}
                        onChange={(e) => updateStatus(apt.id, e.target.value as AppointmentStatus)}
                        disabled={updating === apt.id}
                        className="font-sans text-xs border border-blush px-2 py-1.5 bg-white focus:outline-none focus:border-mocha disabled:opacity-50 cursor-pointer"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="font-sans text-xs text-muted mt-4">
        Showing {filtered.length} of {appointments.length} appointments
      </p>
    </div>
  )
}
