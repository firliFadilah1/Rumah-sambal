import React from 'react'
import { createClient as createServerClient } from '@/lib/supabaseServer'

export const dynamic = 'force-dynamic'

export default async function Page(){
  const supabase = await createServerClient()
  const { data: gallery } = await supabase.from('gallery').select('*').order('uploaded_at', { ascending:false })

  return (
    <div>
      <h1 className="text-2xl font-serif mb-4">Galeri</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gallery?.map(g => (
          <div key={g.id} className="card">
            <img src={g.image_url} alt={g.caption} className="w-full h-60 object-cover" />
            <div className="mt-2">{g.caption}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
