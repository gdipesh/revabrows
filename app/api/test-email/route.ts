import { NextResponse } from 'next/server'
import { getUser } from '@/lib/supabase-server'

export async function GET() {
  // Only callable when logged in as admin
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'Login to dashboard first' }, { status: 401 })

  const key = process.env.RESEND_API_KEY
  if (!key) return NextResponse.json({ error: 'RESEND_API_KEY is missing from .env.local' }, { status: 400 })
  if (!key.startsWith('re_')) return NextResponse.json({ error: 'RESEND_API_KEY looks wrong — should start with re_' }, { status: 400 })

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from: 'onboarding@resend.dev',
        to: [user.email],   // sends to your admin email
        subject: 'Reva Brow Shapes — Email Test',
        html: '<p>Email is working! 🎉 Your Resend integration is set up correctly.</p>',
      }),
    })
    const body = await res.json()
    if (res.ok) {
      return NextResponse.json({ success: true, message: `Test email sent to ${user.email}`, resend_id: body.id })
    } else {
      return NextResponse.json({ error: 'Resend rejected the request', details: body }, { status: 400 })
    }
  } catch (err: unknown) {
    return NextResponse.json({ error: 'Network error contacting Resend', details: String(err) }, { status: 500 })
  }
}
