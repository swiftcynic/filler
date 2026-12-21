import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Self-hosted open-source fonts (SIL OFL 1.1): Hanken Grotesk for display, Inter for UI.
const hanken = localFont({
  src: '../public/fonts/HankenGrotesk-Variable.woff2',
  weight: '100 900',
  variable: '--font-hanken',
  display: 'swap',
})
const inter = localFont({
  src: '../public/fonts/Inter-Variable.woff2',
  weight: '100 900',
  variable: '--font-inter',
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
  themeColor: '#0a0d3a',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
