import { NextResponse } from 'next/server'
import { createAdminSupabaseClient, getUser } from '@/lib/supabase-server'

export async function POST(request: Request) {
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { blockedDates } = await request.json()
    const supabase = await createAdminSupabaseClient()

    // Delete all existing, then re-insert (simplest approach for this small dataset)
    await supabase.from('blocked_dates').delete().neq('id', '00000000-0000-0000-0000-000000000000')

    const toInsert = blockedDates.filter((d: { date: string }) => d.date)
    if (toInsert.length > 0) {
      const { error } = await supabase.from('blocked_dates').insert(toInsert)
      if (error) throw error
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to save blocked dates' }, { status: 500 })
  }
}
