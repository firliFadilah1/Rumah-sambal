import React from 'react'

export default function GalleryGrid({items}:{items:any[]}){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(i=> (
        <div key={i.id} className="card">
          <img src={i.image_url} className="w-full h-48 object-cover" />
          <div className="mt-2">{i.caption}</div>
        </div>
      ))}
    </div>
  )
}
