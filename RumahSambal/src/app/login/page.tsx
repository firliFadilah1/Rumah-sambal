'use client'

import React, { useState } from 'react'
import { createClient } from '@/lib/supabaseClient'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function LoginPage(){
  const supabase = createClient()
  const router = useRouter()
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [tab,setTab] = useState<'admin'|'user'>('user')
  const [loading,setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true)
    try{
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      const { data: profile, error: pErr } = await supabase
        .from('profiles').select('role').eq('id', data.user?.id).single()
      if (pErr) throw pErr
      const dest = profile?.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'
      toast.success('Login berhasil')
      router.push(dest)
    }catch(err:any){
      console.error(err)
      toast.error(err.message || 'Login gagal')
    }finally{setLoading(false)}
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="w-full max-w-md">
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-serif">Masuk ke Rumah Sambal</h2>
            <div className="space-x-2">
              <button className={`px-3 py-1 rounded ${tab==='user'? 'bg-amber-700 text-white':''}`} onClick={()=>setTab('user')}>Login User</button>
              <button className={`px-3 py-1 rounded ${tab==='admin'? 'bg-amber-700 text-white':''}`} onClick={()=>setTab('admin')}>Login Admin</button>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <label className="block mb-2">Email
              <input className="w-full mt-1 p-2 border rounded" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
            </label>
            <label className="block mb-2">Password
              <input className="w-full mt-1 p-2 border rounded" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            </label>
            <button disabled={loading} className="w-full mt-4 bg-amber-700 text-white p-2 rounded">{loading? 'Loading...':'Masuk'}</button>
          </form>
        </div>
      </div>
    </div>
  )
}
