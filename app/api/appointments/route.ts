import { NextResponse } from 'next/server'
import { createAdminSupabaseClient } from '@/lib/supabase-server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { service, service_price, date, time_slot, name, email, phone, notes } = body

    if (!service || !date || !time_slot || !name || !email || !phone) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 })
    }

    const supabase = await createAdminSupabaseClient()

    const { data: existing, error: slotError } = await supabase
      .from('appointments')
      .select('id')
      .eq('date', date)
      .eq('time_slot', time_slot)
      .eq('status', 'confirmed')
      .maybeSingle()

    if (slotError) {
      console.error('Slot check error:', slotError)
      return NextResponse.json({ error: `Database error: ${slotError.message}` }, { status: 500 })
    }

    if (existing) {
      return NextResponse.json({ error: 'This time slot is no longer available.' }, { status: 409 })
    }

    const { data, error: insertError } = await supabase
      .from('appointments')
      .insert([{ service, service_price, date, time_slot, name, email, phone, notes: notes || null, status: 'pending' }])
      .select()
      .single()

    if (insertError) {
      console.error('Insert error:', insertError)
      return NextResponse.json({ error: `Failed to save: ${insertError.message}` }, { status: 500 })
    }

    // Send email — track if it actually worked
    let emailSent = false
    if (process.env.RESEND_API_KEY) {
      try {
        const emailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from: 'Reva Brow Shapes <onboarding@resend.dev>',
            to: [email],
            subject: `Appointment Confirmed — ${service}`,
            html: `<div style="font-family:Georgia,serif;max-width:520px;margin:auto;padding:40px 20px;color:#3D2314">
              <h1 style="font-size:2rem;font-weight:300;letter-spacing:0.2em">REVA</h1>
              <p style="font-size:12px;letter-spacing:0.3em;color:#C9A96E;text-transform:uppercase">Brow Studio</p>
              <hr style="border:none;border-top:1px solid #E8D5C4;margin:24px 0"/>
              <h2 style="font-size:1.5rem;font-weight:300">Your appointment is confirmed!</h2>
              <table style="width:100%;font-size:14px;border-collapse:collapse;margin:24px 0">
                <tr><td style="padding:8px 0;color:#9B8478;width:110px">Service</td><td>${service} — ${service_price}</td></tr>
                <tr><td style="padding:8px 0;color:#9B8478">Date</td><td>${new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td></tr>
                <tr><td style="padding:8px 0;color:#9B8478">Time</td><td>${time_slot}</td></tr>
                <tr><td style="padding:8px 0;color:#9B8478">Location</td><td>15218 Hawthorne Blvd, Lawndale, CA 90260</td></tr>
              </table>
              <p style="font-size:13px;color:#9B8478">Need to reschedule? Call <a href="tel:3109709098" style="color:#8B6F5E">(310) 970-9098</a></p>
            </div>`,
          }),
        })
        emailSent = emailRes.ok
        if (!emailRes.ok) {
          const errBody = await emailRes.text()
          console.warn('Resend error:', errBody)
        }
      } catch (e) {
        console.error('Email fetch failed:', e)
      }
    }

    return NextResponse.json({ success: true, id: data.id, emailSent })

  } catch (err: unknown) {
    console.error('Unexpected error:', err)
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: `Failed to create appointment: ${message}` }, { status: 500 })
  }
}
