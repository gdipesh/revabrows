import { createClient } from '@supabase/supabase-js'
import { SERVICES } from './types'

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

export interface BusinessInfo {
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

export interface BusinessHour {
  day_index: number
  day_name: string
  open_time: string
  close_time: string
  is_closed: boolean
}

export interface DBService {
  id: string
  name: string
  price: string
  category: string
  duration: string
  description: string
  sort_order: number
  is_active: boolean
}

const DEFAULT_INFO: BusinessInfo = {
  business_name: 'Reva Brow Shapes',
  phone: '(310) 970-9098',
  email: 'revathreading@gmail.com',
  address: '15218 Hawthorne Blvd',
  city: 'Lawndale',
  state: 'CA',
  zip: '90260',
  tagline: 'Brow studio + henna artistry',
  about_text: 'Welcome to Reva Brow Shapes, a trusted beauty salon in Lawndale, CA.',
  google_maps_embed: '',
}

const DEFAULT_HOURS: BusinessHour[] = [
  { day_index: 0, day_name: 'Sunday',    open_time: '11:00', close_time: '18:00', is_closed: false },
  { day_index: 1, day_name: 'Monday',    open_time: '10:00', close_time: '19:00', is_closed: false },
  { day_index: 2, day_name: 'Tuesday',   open_time: '10:00', close_time: '19:00', is_closed: false },
  { day_index: 3, day_name: 'Wednesday', open_time: '10:00', close_time: '19:00', is_closed: false },
  { day_index: 4, day_name: 'Thursday',  open_time: '10:00', close_time: '19:00', is_closed: false },
  { day_index: 5, day_name: 'Friday',    open_time: '10:00', close_time: '19:00', is_closed: false },
  { day_index: 6, day_name: 'Saturday',  open_time: '10:00', close_time: '19:00', is_closed: false },
]

export async function getBusinessInfo(): Promise<BusinessInfo> {
  try {
    const { data } = await getSupabase().from('business_info').select('*').single()
    return data || DEFAULT_INFO
  } catch {
    return DEFAULT_INFO
  }
}

export async function getBusinessHours(): Promise<BusinessHour[]> {
  try {
    const { data } = await getSupabase().from('business_hours').select('*').order('day_index')
    return (data && data.length > 0) ? data : DEFAULT_HOURS
  } catch {
    return DEFAULT_HOURS
  }
}

export async function getBlockedDates(): Promise<string[]> {
  try {
    const today = new Date().toISOString().split('T')[0]
    const { data } = await getSupabase()
      .from('blocked_dates')
      .select('date')
      .gte('date', today)
    return (data || []).map((d: { date: string }) => d.date)
  } catch {
    return []
  }
}

export async function getServices(): Promise<DBService[]> {
  try {
    const { data, error } = await getSupabase()
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    if (error || !data || data.length === 0) throw new Error('fallback')
    return data as DBService[]
  } catch {
    return SERVICES.map((s, i) => ({
      id: String(i), sort_order: i, is_active: true,
      description: s.description || '', duration: s.duration || '', ...s,
    }))
  }
}

// Format 24h "HH:MM" to "12:00 AM/PM"
export function formatTime(time24: string): string {
  const [h, m] = time24.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`
}
