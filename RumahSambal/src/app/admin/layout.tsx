import React from 'react'
import { redirect } from 'next/navigation'
import { createClient as createServerClient } from '@/lib/supabaseServer'
import AdminSidebar from '@/components/AdminSidebar'

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }: { children: React.ReactNode }){
  const supabase = await createServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile, error } = await supabase
    .from('profiles').select('role').eq('id', user.id).single()

  if (error || profile?.role !== 'admin') {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <div className="container flex gap-6 py-8">
        <aside className="w-64">
          <AdminSidebar />
        </aside>
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
