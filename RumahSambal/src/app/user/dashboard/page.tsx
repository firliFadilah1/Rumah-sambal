import React from 'react'
import { createClient as createServerClient } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

export default async function Page(){
  const supabase = await createServerClient()
  const { data: infoData } = await supabase.from('restaurant_info').select('*')
  const map:any = {}
  (infoData||[]).forEach((i:any)=>map[i.key]=i.value)
  const { data: menus } = await supabase.from('menus').select('*').order('created_at', { ascending: false }).limit(3)
  const { data: gallery } = await supabase.from('gallery').select('*')

  return (
    <div>
      <h1 className="text-2xl font-serif mb-4">Selamat datang di {map.nama || 'Restoran'}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {menus?.map((m:any)=> (
          <div key={m.id} className="card">
            <img src={m.image_url} className="w-full h-40 object-cover mb-2" />
            <div className="font-semibold">{m.name}</div>
            <div className="text-sm text-gray-600">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits:0 }).format(Number(m.price))}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <a href="/user/gallery" className="card text-center">Galeri</a>
        <a href="/user/menu" className="card text-center">Menu</a>
        <a href="/user/location" className="card text-center">Lokasi</a>
        <a href="/user/about" className="card text-center">Tentang</a>
      </div>

      <div className="mt-6">Total foto galeri: {gallery?.length || 0}</div>
    </div>
  )
}
