import { NextResponse } from 'next/server'
import { createAdminSupabaseClient } from '@/lib/supabase-server'
import { SERVICES } from '@/lib/types'

export async function GET() {
  try {
    const supabase = await createAdminSupabaseClient()
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })

    if (error) throw error

    // If table is empty, seed fallback from types.ts
    const services = (data && data.length > 0)
      ? data
      : SERVICES.map((s, i) => ({ ...s, id: String(i), sort_order: i, is_active: true, description: s.description || '' }))

    return NextResponse.json({ services }, {
      headers: {
        // Cache for 60s on CDN, revalidate in background
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    })
  } catch (err) {
    console.error('Services fetch error:', err)
    // Always fall back to static data so the page never breaks
    const fallback = SERVICES.map((s, i) => ({
      ...s, id: String(i), sort_order: i, is_active: true, description: s.description || ''
    }))
    return NextResponse.json({ services: fallback })
  }
}
