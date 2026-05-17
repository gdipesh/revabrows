import { createAdminSupabaseClient } from '@/lib/supabase-server'
import SettingsClient from '@/components/dashboard/SettingsClient'

async function getSettings() {
  try {
    const supabase = await createAdminSupabaseClient()

    const [servicesRes, hoursRes, infoRes, blockedRes] = await Promise.all([
      supabase.from('services').select('*').order('category').order('sort_order'),
      supabase.from('business_hours').select('*').order('day_index'),
      supabase.from('business_info').select('*').single(),
      supabase.from('blocked_dates').select('*').order('date'),
    ])

    return {
      services: servicesRes.data || [],
      hours: hoursRes.data || [],
      info: infoRes.data || null,
      blockedDates: blockedRes.data || [],
    }
  } catch {
    return { services: [], hours: [], info: null, blockedDates: [] }
  }
}

export default async function SettingsPage() {
  const settings = await getSettings()

  return (
    <div className="p-8 lg:p-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-light text-espresso">Settings</h1>
        <p className="font-sans text-sm text-muted mt-1">
          Manage your services, business hours, and info — changes reflect on the live site instantly.
        </p>
      </div>
      <SettingsClient initialData={settings} />
    </div>
  )
}
