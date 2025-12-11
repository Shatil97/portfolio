import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DevPortfolio | Next Gen',
  description: 'A Full Stack Developer & UX/UI Designer Portfolio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className="antialiased selection:bg-purple-500 selection:text-white min-h-screen">
        {children}
      </body>
    </html>
  )
}
