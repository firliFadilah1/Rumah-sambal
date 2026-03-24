'use client'

import React, { useState } from 'react'
import { createClient } from '@/lib/supabaseClient'
import toast from 'react-hot-toast'

export default function UploadGalleryForm(){
  const supabase = createClient()
  const [files,setFiles] = useState<FileList | null>(null)
  const [caption,setCaption] = useState('')
  const [loading,setLoading] = useState(false)

  async function submit(e:React.FormEvent){
    e.preventDefault()
    if (!files || files.length===0) return toast.error('Pilih gambar')
    setLoading(true)
    try{
      for (let i=0;i<files.length;i++){
        const f = files[i]
        const fileName = `galeri/${Date.now()}_${f.name}`
        const { data: upload, error: upErr } = await supabase.storage.from('aset-restoran').upload(fileName, f)
        if (upErr) throw upErr
        const image_url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${upload?.path}`
        const { error } = await supabase.from('gallery').insert({ image_url, caption })
        if (error) throw error
      }
      toast.success('Galeri diupload')
      setFiles(null); setCaption('')
    }catch(err:any){ toast.error(err.message || 'Gagal') }
    finally{ setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <label>Gambar (multiple)
        <input type="file" accept="image/*" multiple onChange={e=>setFiles(e.target.files)} />
      </label>
      <label>Keterangan
        <input className="w-full p-2 border" value={caption} onChange={e=>setCaption(e.target.value)} />
      </label>
      <button className="bg-amber-700 text-white px-3 py-1 rounded" disabled={loading}>{loading? 'Uploading...':'Upload'}</button>
    </form>
  )
}
