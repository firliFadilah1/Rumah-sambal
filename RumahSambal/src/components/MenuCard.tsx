import React from 'react'

export default function MenuCard({menu}:{menu:any}){
  return (
    <div className="card">
      <img src={menu.image_url} className="w-full h-40 object-cover mb-2" />
      <div className="font-semibold">{menu.name}</div>
      <div className="text-sm text-gray-600">{menu.description}</div>
      <div className="mt-2 font-bold">{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits:0 }).format(Number(menu.price))}</div>
    </div>
  )
}
