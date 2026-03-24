import React from 'react'
import { redirect } from 'next/navigation'
import { createClient as createServerClient } from '@/lib/supabaseServer'
import Navbar from '@/components/Navbar'

export const dynamic = 'force-dynamic'

export default async function UserLayout({ children }: { children: React.ReactNode }){
  const supabase = await createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')
  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar />
      <div className="container py-8">{children}</div>
    </div>
  )
}
