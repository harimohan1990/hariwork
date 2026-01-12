import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Hari Mohan | Software Architect | Enterprise Solutions & AI Systems',
  description: 'Software Architect specializing in system design, distributed systems, enterprise solutions, and AI/ML infrastructure. Designing scalable architectures with React, Next.js, TypeScript, Python, and cloud platforms.',
  keywords: 'Software Architect, System Architecture, Enterprise Solutions, Distributed Systems, React, Next.js, TypeScript, Python, AI, ML, Cloud Architecture',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#0ea5e9',
  other: {
    'format-detection': 'telephone=no',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
