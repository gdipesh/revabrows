import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export const revalidate = 60 // revalidate every 60s

export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const [hoursRes, infoRes, blockedRes] = await Promise.all([
      supabase.from('business_hours').select('*').order('day_index'),
      supabase.from('business_info').select('*').single(),
      supabase.from('blocked_dates').select('date').gte('date', new Date().toISOString().split('T')[0]),
    ])

    return NextResponse.json({
      hours: hoursRes.data || [],
      info: infoRes.data || null,
      blockedDates: (blockedRes.data || []).map((d: { date: string }) => d.date),
    })
  } catch (err) {
    console.error('Business data fetch error:', err)
    return NextResponse.json({ hours: [], info: null, blockedDates: [] })
  }
}
