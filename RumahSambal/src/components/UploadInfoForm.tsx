'use client'

import React, { useState } from 'react'
import { createClient } from '@/lib/supabaseClient'
import toast from 'react-hot-toast'

export default function UploadInfoForm({initial}:{initial:any}){
  const supabase = createClient()
  const [info,setInfo] = useState(initial)
  const [loading,setLoading] = useState(false)

  async function submit(e:React.FormEvent){
    e.preventDefault()
    setLoading(true)
    try{
      const entries = Object.entries(info).map(([k,v])=>({ key:k, value:v }))
      for (const en of entries){
        const { error } = await supabase.from('restaurant_info').upsert(en)
        if (error) throw error
      }
      toast.success('Tersimpan')
    }catch(err:any){ toast.error(err.message || 'Gagal') }
    finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <label>Nama
        <input className="w-full p-2 border" value={info.nama} onChange={e=>setInfo({...info, nama: e.target.value})} />
      </label>
      <label>Tentang
        <textarea className="w-full p-2 border" value={info.tentang} onChange={e=>setInfo({...info, tentang: e.target.value})} />
      </label>
      <label>Alamat
        <input className="w-full p-2 border" value={info.alamat} onChange={e=>setInfo({...info, alamat: e.target.value})} />
      </label>
      <label>Telpon
        <input className="w-full p-2 border" value={info.telpon} onChange={e=>setInfo({...info, telpon: e.target.value})} />
      </label>
      <label>Jam buka
        <input className="w-full p-2 border" value={info.jam_buka} onChange={e=>setInfo({...info, jam_buka: e.target.value})} />
      </label>
      <label>Embed Maps URL
        <input className="w-full p-2 border" value={info.gmaps_embed} onChange={e=>setInfo({...info, gmaps_embed: e.target.value})} />
      </label>
      <button className="bg-amber-700 text-white px-3 py-1 rounded" disabled={loading}>{loading? 'Menyimpan...':'Simpan'}</button>
    </form>
  )
}
