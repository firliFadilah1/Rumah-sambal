import React from 'react'
import { createClient as createServerClient } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

export default async function Page(){
  const supabase = await createServerClient()
  const { data: infoData } = await supabase.from('restaurant_info').select('*')
  const map:any = {}
  (infoData||[]).forEach((i:any)=>map[i.key]=i.value)

  return (
    <div>
      <h1 className="text-2xl font-serif mb-4">Lokasi & Kontak</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="font-semibold">Alamat</h2>
          <div>{map.alamat}</div>
          <div className="mt-2">Telpon: {map.telpon}</div>
          <div className="mt-2">Jam: {map.jam_buka}</div>
        </div>
        <div className="card">
          {map.gmaps_embed ? (
            <iframe src={map.gmaps_embed} className="w-full h-64" />
          ) : (
            <div className="h-64 flex items-center justify-center">Peta tidak tersedia</div>
          )}
        </div>
      </div>
    </div>
  )
}
