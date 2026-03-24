import React from 'react'
import { createClient as createServerClient } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

export default async function Page(){
  const supabase = await createServerClient()
  const { data: menus } = await supabase.from('menus').select('*').order('created_at', { ascending:false })

  return (
    <div>
      <h1 className="text-2xl font-serif mb-4">Menu</h1>
      {(!menus || menus.length===0) ? (
        <div className="card">Belum ada menu.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {menus.map(m=> (
            <div key={m.id} className="card">
              <img src={m.image_url} alt={m.name} className="w-full h-40 object-cover mb-2" />
              <div className="font-semibold">{m.name}</div>
              <div className="text-sm text-gray-600">{m.description}</div>
              <div className="mt-2 font-bold">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits:0 }).format(Number(m.price))}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
