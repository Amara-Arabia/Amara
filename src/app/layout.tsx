import '@/styles/tailwind.css'
import { Italiana, Amiri } from 'next/font/google'
import type { Metadata } from 'next'

const italiana = Italiana({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
})

const amiri = Amiri({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-elegante',
})

export const metadata: Metadata = {
  title: {
    template: '%s - Amara',
    default: 'Amara - Market Entry Concierge for Executives',
  },
  description:
    'Amara coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
  openGraph: {
    title: 'Amara - Market Entry Concierge for Executives',
    description: 'Amara coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
    siteName: 'Amara',
  },
  twitter: {
    title: 'Amara - Market Entry Concierge for Executives',
    description: 'Amara coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${italiana.variable} ${amiri.variable}`}>
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/css?f%5B%5D=switzer@400,500,600,700&amp;display=swap"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Amara Articles"
          href="/blog/feed.xml"
        />
      </head>
      <body className="text-gray-950 antialiased">{children}</body>
    </html>
  )
}
