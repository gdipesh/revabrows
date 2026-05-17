import { signIn } from '@/lib/auth-actions'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard Login | Reva Brow Shapes',
  robots: { index: false, follow: false },
}

interface Props {
  searchParams: Promise<{ error?: string; redirect?: string }>
}

export default async function AuthenticatePage({ searchParams }: Props) {
  const params = await searchParams
  const error = params.error
  const redirectTo = params.redirect || '/dashboard'

  return (
    <div className="min-h-screen bg-espresso flex flex-col items-center justify-center px-6 relative overflow-hidden">

      {/* Decorative background rings */}
      <div className="absolute top-0 left-0 w-96 h-96 border border-gold/10 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] border border-gold/8 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-gold/5 rounded-full pointer-events-none" />

      {/* Card */}
      <div className="relative w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex flex-col items-center">
            <span className="font-display text-cream text-5xl tracking-[0.3em] font-light">REVA</span>
            <span className="font-sans text-gold text-[9px] tracking-[0.5em] uppercase mt-1">Brow Studio</span>
          </Link>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-6" />
          <p className="font-sans text-cream/50 text-xs tracking-[0.3em] uppercase mt-6">
            Reva Brow Shapes Analytics
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6 bg-red-950/60 border border-red-800/60 text-red-300 font-sans text-sm px-4 py-3 text-center">
            {decodeURIComponent(error)}
          </div>
        )}

        {/* Form */}
        <form action={signIn} className="space-y-4">
          <input type="hidden" name="redirect" value={redirectTo} />

          <div>
            <label className="block font-sans text-[10px] tracking-[0.35em] uppercase text-gold/80 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="w-full bg-white/5 border border-white/10 focus:border-gold/50 focus:bg-white/8 text-cream font-sans text-sm px-4 py-3.5 outline-none transition-all duration-200 placeholder:text-cream/20"
              placeholder="admin@revabrowshapes.com"
            />
          </div>

          <div>
            <label className="block font-sans text-[10px] tracking-[0.35em] uppercase text-gold/80 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full bg-white/5 border border-white/10 focus:border-gold/50 focus:bg-white/8 text-cream font-sans text-sm px-4 py-3.5 outline-none transition-all duration-200 placeholder:text-cream/20"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gold text-espresso font-sans text-sm tracking-[0.25em] uppercase font-semibold py-4 mt-2 hover:bg-cream transition-colors duration-300"
          >
            Access Dashboard
          </button>
        </form>

        {/* Back to site */}
        <div className="text-center mt-8">
          <Link
            href="/"
            className="font-sans text-xs text-cream/30 hover:text-cream/60 transition-colors tracking-wide underline underline-offset-4"
          >
            Back to website
          </Link>
        </div>
      </div>
    </div>
  )
}
