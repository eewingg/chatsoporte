import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sign in | Business ERP',
  description: 'Secure access to your business operations dashboard.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body>{children}</body>
    </html>
  )
}
