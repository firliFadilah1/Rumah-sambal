'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabaseClient'
import toast from 'react-hot-toast'

type Tab = 'menu' | 'gallery' | 'info'

export default function UploadPage(){
  const supabase = createClient()
  const [tab,setTab] = useState<Tab>('menu')

  // Menu form
  const [name,setName] = useState('')
  const [price,setPrice] = useState<number | ''>('')
  const [desc,setDesc] = useState('')
  const [image,setImage] = useState<File | null>(null)
  const [menus, setMenus] = useState<any[]>([])
  const [loading,setLoading] = useState(false)

  // Gallery form
  const [galleryFiles,setGalleryFiles] = useState<FileList | null>(null)
  const [galleryCaption,setGalleryCaption] = useState('')
  const [gallery, setGallery] = useState<any[]>([])

  // Info form
  const [info, setInfo] = useState({ nama:'', tentang:'', alamat:'', telpon:'', jam_buka:'', gmaps_embed:'' })

  useEffect(()=>{ fetchLists() }, [])

  async function fetchLists(){
    const { data: menusData } = await supabase.from('menus').select('*').order('created_at', { ascending:false })
    const { data: galleryData } = await supabase.from('gallery').select('*').order('uploaded_at', { ascending:false })
    const { data: infoData } = await supabase.from('restaurant_info').select('*')
    setMenus(menusData || [])
    setGallery(galleryData || [])
    const map:any = {}
    (infoData||[]).forEach((i:any)=>map[i.key]=i.value)
    setInfo({
      nama: map.nama || '', tentang: map.tentang || '', alamat: map.alamat || '', telpon: map.telpon || '', jam_buka: map.jam_buka || '', gmaps_embed: map.gmaps_embed || ''
    })
  }

  async function handleUploadMenu(e: React.FormEvent){
    e.preventDefault()
    if (!name || !price || !image) return toast.error('Lengkapi semua field')
    setLoading(true)
    try{
      const fileName = `menu/${Date.now()}_${image.name}`
      const { data: upload, error: upErr } = await supabase.storage.from('aset-restoran').upload(fileName, image)
      if (upErr) throw upErr
      const image_url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${upload?.path}`
      const { error: insErr } = await supabase.from('menus').insert({ name, price, description: desc, image_url })
      if (insErr) throw insErr
      toast.success('Menu berhasil ditambahkan')
      setName(''); setPrice(''); setDesc(''); setImage(null)
      fetchLists()
    }catch(err:any){
      console.error(err)
      toast.error(err.message || 'Gagal tambah menu')
    }finally{setLoading(false)}
  }

  async function handleDeleteMenu(id:string){
    if (!confirm('Hapus menu ini?')) return
    const { error } = await supabase.from('menus').delete().eq('id', id)
    if (error) toast.error('Gagal hapus')
    else { toast.success('Terhapus'); fetchLists() }
  }

  async function handleUploadGallery(e: React.FormEvent){
    e.preventDefault()
    if (!galleryFiles || galleryFiles.length===0) return toast.error('Pilih gambar')
    setLoading(true)
    try{
      for (let i=0;i<galleryFiles.length;i++){
        const f = galleryFiles[i]
        const fileName = `galeri/${Date.now()}_${f.name}`
        const { data: upload, error: upErr } = await supabase.storage.from('aset-restoran').upload(fileName, f)
        if (upErr) throw upErr
        const image_url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${upload?.path}`
        const { error: insErr } = await supabase.from('gallery').insert({ image_url, caption: galleryCaption })
        if (insErr) throw insErr
      }
      toast.success('Galeri berhasil diupload')
      setGalleryFiles(null); setGalleryCaption('')
      fetchLists()
    }catch(err:any){ toast.error(err.message || 'Gagal upload galeri') }
    finally{ setLoading(false) }
  }

  async function handleDeleteGallery(id:string){
    if (!confirm('Hapus foto ini?')) return
    const { error } = await supabase.from('gallery').delete().eq('id', id)
    if (error) toast.error('Gagal hapus')
    else { toast.success('Terhapus'); fetchLists() }
  }

  async function handleSaveInfo(e: React.FormEvent){
    e.preventDefault()
    setLoading(true)
    try{
      const entries = Object.entries(info).map(([k,v])=>({ key:k, value:v }))
      for (const en of entries){
        const { error } = await supabase.from('restaurant_info').upsert(en)
        if (error) throw error
      }
      toast.success('Info tersimpan')
      fetchLists()
    }catch(err:any){ toast.error(err.message || 'Gagal simpan info') }
    finally{ setLoading(false) }
  }

  return (
    <div>
      <h1 className="text-2xl font-serif mb-4">Upload & Kelola</h1>
      <div className="mb-4 space-x-2">
        <button onClick={()=>setTab('menu')} className={`px-3 py-1 rounded ${tab==='menu'? 'bg-amber-700 text-white':''}`}>Menu</button>
        <button onClick={()=>setTab('gallery')} className={`px-3 py-1 rounded ${tab==='gallery'? 'bg-amber-700 text-white':''}`}>Galeri</button>
        <button onClick={()=>setTab('info')} className={`px-3 py-1 rounded ${tab==='info'? 'bg-amber-700 text-white':''}`}>Info</button>
      </div>

      {tab==='menu' && (
        <div className="card">
          <form onSubmit={handleUploadMenu}>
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
            <button className="mt-2 bg-amber-700 text-white px-3 py-1 rounded" disabled={loading}>{loading? 'Mengirim...':'Tambah Menu'}</button>
          </form>

          <div className="mt-4">
            <h3 className="font-serif">Daftar Menu</h3>
            <ul>
              {menus.map(m=>(
                <li key={m.id} className="flex justify-between items-center border-b py-2">
                  <div>
                    <div className="font-semibold">{m.name}</div>
                    <div className="text-sm">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits:0 }).format(Number(m.price))}</div>
                  </div>
                  <div>
                    <button onClick={()=>handleDeleteMenu(m.id)} className="text-red-600">Hapus</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab==='gallery' && (
        <div className="card">
          <form onSubmit={handleUploadGallery}>
            <label>Gambar (multiple)
              <input type="file" accept="image/*" multiple onChange={e=>setGalleryFiles(e.target.files)} />
            </label>
            <label>Keterangan
              <input className="w-full p-2 border" value={galleryCaption} onChange={e=>setGalleryCaption(e.target.value)} />
            </label>
            <button className="mt-2 bg-amber-700 text-white px-3 py-1 rounded" disabled={loading}>{loading? 'Uploading...':'Upload Galeri'}</button>
          </form>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {gallery.map(g=>(
              <div key={g.id} className="card">
                <img src={g.image_url} alt={g.caption} className="w-full h-40 object-cover" />
                <div className="flex justify-between items-center mt-2">
                  <div>{g.caption}</div>
                  <button onClick={()=>handleDeleteGallery(g.id)} className="text-red-600">Hapus</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab==='info' && (
        <div className="card">
          <form onSubmit={handleSaveInfo}>
            <label>Nama Restoran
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
            <label>Jam Buka
              <input className="w-full p-2 border" value={info.jam_buka} onChange={e=>setInfo({...info, jam_buka: e.target.value})} />
            </label>
            <label>Embed Maps URL
              <input className="w-full p-2 border" value={info.gmaps_embed} onChange={e=>setInfo({...info, gmaps_embed: e.target.value})} />
            </label>
            <button className="mt-2 bg-amber-700 text-white px-3 py-1 rounded" disabled={loading}>{loading? 'Menyimpan...':'Simpan Info'}</button>
          </form>
        </div>
      )}
    </div>
  )
}
