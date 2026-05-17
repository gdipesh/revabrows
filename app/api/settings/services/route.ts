import { NextResponse } from 'next/server'
import { createAdminSupabaseClient, getUser } from '@/lib/supabase-server'

export async function POST(request: Request) {
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { services } = await request.json()
    const supabase = await createAdminSupabaseClient()

    // Upsert all services (insert or update)
    const { error } = await supabase
      .from('services')
      .upsert(
        services.map((s: Record<string, unknown>, i: number) => ({ ...s, sort_order: i })),
        { onConflict: 'id' }
      )

    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to save services' }, { status: 500 })
  }
}
