import { NextResponse } from 'next/server'
import { createAdminSupabaseClient, getUser } from '@/lib/supabase-server'

export async function POST(request: Request) {
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { hours } = await request.json()
    const supabase = await createAdminSupabaseClient()

    const { error } = await supabase
      .from('business_hours')
      .upsert(hours, { onConflict: 'day_index' })

    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to save hours' }, { status: 500 })
  }
}
