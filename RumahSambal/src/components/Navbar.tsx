'use client'

import React from 'react'
import { createClient } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function Navbar(){
  const supabase = createClient()
  const router = useRouter()

  async function logout(){
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <nav className="bg-white shadow">
      <div className="container flex justify-between items-center py-3">
        <div className="font-serif text-xl">Rumah Sambal</div>
        <div className="space-x-3">
          <a href="/user/dashboard">Home</a>
          <a href="/user/menu">Menu</a>
          <a href="/user/gallery">Galeri</a>
          <button onClick={logout} className="bg-amber-700 text-white px-3 py-1 rounded">Logout</button>
        </div>
      </div>
    </nav>
  )
}
