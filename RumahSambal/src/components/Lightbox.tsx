'use client'

import React, { useState } from 'react'

export default function Lightbox({images}:{images:string[]}){
  const [open,setOpen] = useState(false)
  const [idx,setIdx] = useState(0)
  if (!images || images.length===0) return null
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((src,i)=> (
          <img key={i} src={src} className="w-full h-48 object-cover cursor-pointer" onClick={()=>{setIdx(i); setOpen(true)}} />
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <button onClick={()=>setOpen(false)} className="absolute top-4 right-4 text-white">Tutup</button>
          <button className="absolute left-4 text-white" onClick={()=>setIdx((idx-1+images.length)%images.length)}>Prev</button>
          <img src={images[idx]} className="max-w-3xl max-h-[80vh]" />
          <button className="absolute right-4 text-white" onClick={()=>setIdx((idx+1)%images.length)}>Next</button>
        </div>
      )}
    </div>
  )
}
