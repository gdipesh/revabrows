import { createAdminSupabaseClient } from '@/lib/supabase-server'
import { formatDate } from '@/lib/utils'
import { Appointment } from '@/lib/types'
import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react'

async function getAppointments(): Promise<Appointment[]> {
  try {
    const supabase = await createAdminSupabaseClient()
    const { data } = await supabase
      .from('appointments')
      .select('*')
      .order('date', { ascending: true })
      .order('time_slot', { ascending: true })
    return (data as Appointment[]) || []
  } catch {
    return []
  }
}

export default async function DashboardPage() {
  const appointments = await getAppointments()
  const today = new Date().toISOString().split('T')[0]

  const stats = {
    total: appointments.length,
    today: appointments.filter((a) => a.date === today).length,
    pending: appointments.filter((a) => a.status === 'pending').length,
    confirmed: appointments.filter((a) => a.status === 'confirmed').length,
  }

  const upcomingToday = appointments.filter((a) => a.date === today)
  const upcoming = appointments.filter((a) => a.date >= today).slice(0, 10)

  const statCards = [
    { label: 'Total Appointments', value: stats.total, icon: Calendar, color: 'bg-espresso' },
    { label: 'Today', value: stats.today, icon: Clock, color: 'bg-gold' },
    { label: 'Pending Confirmation', value: stats.pending, icon: AlertCircle, color: 'bg-mocha' },
    { label: 'Confirmed', value: stats.confirmed, icon: CheckCircle, color: 'bg-green-700' },
  ]

  return (
    <div className="p-8 lg:p-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-espresso">Overview</h1>
        <p className="font-sans text-sm text-muted mt-1">{formatDate(today)}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {statCards.map((card) => (
          <div key={card.label} className="bg-white border border-blush/60 p-6">
            <div className={`w-10 h-10 ${card.color} rounded-sm flex items-center justify-center mb-4`}>
              <card.icon size={18} className="text-white" />
            </div>
            <div className="font-display text-4xl font-light text-espresso mb-1">{card.value}</div>
            <div className="font-sans text-xs tracking-[0.15em] uppercase text-muted">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Today's appointments */}
        <div className="bg-white border border-blush/60 p-6">
          <h2 className="font-display text-2xl font-light text-espresso mb-6">Today&apos;s Schedule</h2>
          {upcomingToday.length === 0 ? (
            <p className="font-sans text-sm text-muted py-8 text-center">No appointments today</p>
          ) : (
            <div className="space-y-3">
              {upcomingToday.map((apt) => (
                <div key={apt.id} className="flex items-center gap-4 p-3 bg-cream border border-blush/40">
                  <div className="text-center bg-espresso text-cream px-3 py-2 min-w-[60px]">
                    <div className="font-sans text-xs font-medium">{apt.time_slot}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-sans text-sm font-medium text-espresso truncate">{apt.name}</div>
                    <div className="font-sans text-xs text-muted truncate">{apt.service}</div>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming */}
        <div className="bg-white border border-blush/60 p-6">
          <h2 className="font-display text-2xl font-light text-espresso mb-6">Upcoming</h2>
          {upcoming.length === 0 ? (
            <p className="font-sans text-sm text-muted py-8 text-center">No upcoming appointments</p>
          ) : (
            <div className="space-y-2">
              {upcoming.map((apt) => (
                <div key={apt.id} className="flex items-center gap-3 py-3 border-b border-blush/40 last:border-0">
                  <div className="min-w-0 flex-1">
                    <div className="font-sans text-sm text-espresso font-medium">{apt.name}</div>
                    <div className="font-sans text-xs text-muted">
                      {formatDate(apt.date)} · {apt.time_slot} · {apt.service}
                    </div>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
            </div>
          )}
          <a href="/dashboard/appointments" className="block text-center font-sans text-xs tracking-[0.2em] uppercase text-gold hover:text-mocha mt-6 transition-colors">
            View All →
          </a>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-700',
    completed: 'bg-gray-100 text-gray-600',
  }
  return (
    <span className={`font-sans text-[10px] tracking-[0.1em] uppercase px-2 py-1 rounded-sm ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}
