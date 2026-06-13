import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter_Tight } from 'next/font/google'
import './globals.css'

const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'Go Green — Gaya Hidup Hijau untuk Masa Depan',
  description: 'Platform keberlanjutan untuk membantu Anda menjalani gaya hidup ramah lingkungan. Lacak jejak karbon, bergabung dengan komunitas global, dan mulai perjalanan hijau Anda hari ini.',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#18181b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={interTight.variable}>
      <body className="font-sans antialiased bg-white text-[#18181b]">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
