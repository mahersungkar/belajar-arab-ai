import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Noto_Naskh_Arabic } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta' })
const naskh = Noto_Naskh_Arabic({ subsets: ['arabic'], variable: '--font-naskh' })

export const metadata: Metadata = {
  title: { default: 'KUBA | Belajar Bahasa Arab', template: '%s | KUBA' },
  description: 'Belajar bahasa Arab bersama KUBA: program terarah, pengajar berpengalaman, dan latihan AI interaktif.',
  metadataBase: new URL('https://kursuskuba.com'),
}
export const viewport: Viewport = { themeColor: '#090a0f', width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body className={`${jakarta.variable} ${naskh.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
