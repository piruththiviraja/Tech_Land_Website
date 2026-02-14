import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Tech Land - Building Clarity in Digital Chaos',
  description: 'Premium SaaS architecture and development. We transform ideas into scalable systems.',
  keywords: ['SaaS', 'Development', 'Architecture', 'Tech Stack', 'Startups'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
