import type { Metadata } from 'next'
import { getUser } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'

export const metadata: Metadata = {
  title: 'Dashboard | Reva Brow Shapes',
  robots: { index: false, follow: false },
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser()

  // Double-check auth (middleware handles most cases, this is a safety net)
  if (!user) {
    redirect('/authenticate')
  }

  return (
    <div className="min-h-screen bg-espresso/5 flex">
      <DashboardSidebar userEmail={user.email ?? ''} />
      <main className="flex-1 lg:ml-64 min-h-screen">{children}</main>
    </div>
  )
}

