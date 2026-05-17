import { createAdminSupabaseClient } from '@/lib/supabase-server'
import { Appointment } from '@/lib/types'
import AppointmentsClient from '@/components/dashboard/AppointmentsClient'

async function getAppointments(): Promise<Appointment[]> {
  try {
    const supabase = await createAdminSupabaseClient()
    const { data } = await supabase
      .from('appointments')
      .select('*')
      .order('date', { ascending: false })
      .order('time_slot', { ascending: true })
    return (data as Appointment[]) || []
  } catch {
    return []
  }
}

export default async function AppointmentsPage() {
  const appointments = await getAppointments()

  return (
    <div className="p-8 lg:p-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-espresso">Appointments</h1>
        <p className="font-sans text-sm text-muted mt-1">{appointments.length} total bookings</p>
      </div>
      <AppointmentsClient initialAppointments={appointments} />
    </div>
  )
}
