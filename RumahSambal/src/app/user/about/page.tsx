import React from 'react'
import { createClient as createServerClient } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

export default async function Page(){
  const supabase = await createServerClient()
  const { data: infoData } = await supabase.from('restaurant_info').select('*')
  const { data: latestGallery } = await supabase.from('gallery').select('*').order('uploaded_at', { ascending:false }).limit(1)
  const map:any = {}
  (infoData||[]).forEach((i:any)=>map[i.key]=i.value)

  return (
    <div>
      <div className="card mb-4">
        {latestGallery?.[0] && <img src={latestGallery[0].image_url} className="w-full h-64 object-cover mb-2" />}
        <h1 className="text-2xl font-serif">Tentang {map.nama}</h1>
        <p className="mt-2">{map.tentang}</p>
        <div className="mt-2">Alamat: {map.alamat}</div>
        <div>Telpon: {map.telpon}</div>
      </div>
    </div>
  )
}
