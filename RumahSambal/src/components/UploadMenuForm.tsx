'use client'

import React, { useState } from 'react'
import { createClient } from '@/lib/supabaseClient'
import toast from 'react-hot-toast'

export default function UploadMenuForm(){
  const supabase = createClient()
  const [name,setName] = useState('')
  const [price,setPrice] = useState<number|''>('')
  const [desc,setDesc] = useState('')
  const [image,setImage] = useState<File | null>(null)
  const [loading,setLoading] = useState(false)

  async function submit(e:React.FormEvent){
    e.preventDefault()
    if (!name || !price || !image) return toast.error('Lengkapi data')
    setLoading(true)
    try{
      const fileName = `menu/${Date.now()}_${image.name}`
      const { data: upload, error: upErr } = await supabase.storage.from('aset-restoran').upload(fileName, image)
      if (upErr) throw upErr
      const image_url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${upload?.path}`
      const { error } = await supabase.from('menus').insert({ name, price, description: desc, image_url })
      if (error) throw error
      toast.success('Menu ditambahkan')
      setName(''); setPrice(''); setDesc(''); setImage(null)
    }catch(err:any){ toast.error(err.message || 'Gagal') }
    finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <label>Nama
        <input className="w-full p-2 border" value={name} onChange={e=>setName(e.target.value)} />
      </label>
      <label>Harga
        <input className="w-full p-2 border" type="number" value={price as any} onChange={e=>setPrice(Number(e.target.value))} />
      </label>
      <label>Deskripsi
        <textarea className="w-full p-2 border" value={desc} onChange={e=>setDesc(e.target.value)} />
      </label>
      <label>Gambar
        <input type="file" accept="image/*" onChange={e=>setImage(e.target.files?.[0]||null)} />
      </label>
      <button className="bg-amber-700 text-white px-3 py-1 rounded" disabled={loading}>{loading? 'Menyimpan...':'Tambah'}</button>
    </form>
  )
}
