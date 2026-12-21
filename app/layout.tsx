import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Self-hosted so the build never has to reach Google Fonts (Nunito, SIL OFL 1.1).
const nunito = localFont({
  src: '../public/fonts/Nunito-Variable.woff2',
  weight: '200 1000',
  variable: '--font-nunito',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Filler',
  description: 'A two-player colour capture game. Share one screen and fill the board.',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#11141f',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
