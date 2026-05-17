'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from '@/lib/auth-actions'
import {
  LayoutDashboard,
  CalendarDays,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/appointments', label: 'Appointments', icon: CalendarDays, exact: false },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings, exact: false },
]

interface Props {
  userEmail: string
}

export default function DashboardSidebar({ userEmail }: Props) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  function isActive(href: string, exact: boolean) {
    return exact ? pathname === href : pathname.startsWith(href)
  }

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-8 border-b border-cream/10">
        <div className="font-display text-2xl tracking-[0.2em] text-cream">REVA</div>
        <div className="font-sans text-[9px] tracking-[0.4em] text-gold uppercase mt-1">Admin Dashboard</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const active = isActive(href, exact)
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 font-sans text-sm rounded-sm transition-all ${
                active
                  ? 'bg-gold/20 text-gold border border-gold/20'
                  : 'text-cream/60 hover:text-cream hover:bg-cream/8 border border-transparent'
              }`}
            >
              <Icon size={15} className={active ? 'text-gold' : ''} />
              {label}
              {active && <span className="ml-auto w-1 h-1 rounded-full bg-gold" />}
            </Link>
          )
        })}

        <div className="pt-4 border-t border-cream/10 mt-4 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-4 py-3 font-sans text-sm text-cream/40 hover:text-cream/70 transition-colors rounded-sm border border-transparent"
          >
            <ExternalLink size={15} />
            View Website
          </Link>
        </div>
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-cream/10">
        <div className="flex items-center gap-3 px-4 py-3 mb-2">
          <div className="w-7 h-7 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
            <span className="font-sans text-xs text-gold font-medium">
              {userEmail.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-sans text-xs text-cream/50 truncate">{userEmail}</p>
            <p className="font-sans text-[10px] text-gold/70 tracking-[0.15em] uppercase">Admin</p>
          </div>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="w-full flex items-center gap-3 px-4 py-2.5 font-sans text-sm text-cream/40 hover:text-red-400 hover:bg-red-950/30 transition-colors rounded-sm border border-transparent text-left"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </form>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="w-64 min-h-screen bg-espresso text-cream hidden lg:flex flex-col fixed top-0 left-0 z-40 shadow-2xl">
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-espresso border-b border-cream/10 flex items-center justify-between px-6 h-16">
        <div className="flex flex-col leading-none">
          <span className="font-display text-cream text-lg tracking-[0.2em]">REVA</span>
          <span className="font-sans text-[8px] text-gold tracking-[0.3em] uppercase">Dashboard</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-cream"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <aside className="w-72 bg-espresso flex flex-col shadow-2xl">
            <SidebarContent />
          </aside>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Mobile top bar spacer */}
      <div className="lg:hidden h-16" />
    </>
  )
}
