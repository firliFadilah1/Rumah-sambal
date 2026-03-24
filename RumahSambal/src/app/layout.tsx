import './globals.css'
import { Inter, Merriweather } from 'next/font/google'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const merri = Merriweather({ subsets: ['latin'], weight: '700', variable: '--font-serif' })

export const metadata = {
  title: 'Rumah Sambal',
  description: 'Marketplace restoran sederhana',
}

export default function RootLayout({ children }: { children: React.ReactNode }){
  return (
    <html lang="id">
      <body className={`${inter.variable} ${merri.variable}`}>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  )
}
