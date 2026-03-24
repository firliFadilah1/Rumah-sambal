import React from 'react'
import { createClient as createServerClient } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

interface Menu { id: string; name: string; price: string; created_at: string }

export default async function Page(){
  const supabase = await createServerClient()
  const [{ count: menuCount }, { count: galleryCount }, { data: infoData }] = await Promise.all([
    supabase.from('menus').select('*', { count: 'exact' }).then(r=>r.count || 0),
    supabase.from('gallery').select('*', { count: 'exact' }).then(r=>r.count || 0),
    supabase.from('restaurant_info').select('value').in('key', ['nama']).then(r=>r.data)
  ])

  // fetch 5 latest menus
  const { data: latest } = await supabase.from('menus').select('*').order('created_at', { ascending: false }).limit(5)

  return (
    <div>
      <h1 className="text-2xl font-serif mb-4">Dashboard Admin</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card">Total Menu: <strong>{menuCount}</strong></div>
        <div className="card">Total Galeri: <strong>{galleryCount}</strong></div>
        <div className="card">Nama Restoran: <strong>{infoData?.[0]?.value || '—'}</strong></div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-serif text-lg">Menu Terbaru</h2>
          <a href="/admin/upload" className="bg-amber-700 text-white px-3 py-1 rounded">Upload</a>
        </div>
        <table className="w-full table-auto">
          <thead>
            <tr><th className="text-left">Nama</th><th>Harga</th><th>Created</th></tr>
          </thead>
          <tbody>
            {latest?.map((m: any)=>(
              <tr key={m.id}>
                <td>{m.name}</td>
                <td>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits:0 }).format(Number(m.price))}</td>
                <td>{new Date(m.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
