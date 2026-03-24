import React from 'react'

export default function AdminSidebar(){
  return (
    <div className="card">
      <h2 className="font-serif text-lg mb-2">Admin</h2>
      <ul className="space-y-2">
        <li><a href="/admin/dashboard">Dashboard</a></li>
        <li><a href="/admin/upload">Upload</a></li>
      </ul>
    </div>
  )
}
