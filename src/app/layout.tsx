import '@/styles/tailwind.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: '%s - AMARA',
    default: 'AMARA - Market Entry Concierge for Executives',
  },
  description:
    'AMARA coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
  openGraph: {
    title: 'AMARA - Market Entry Concierge for Executives',
    description: 'AMARA coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
    siteName: 'AMARA',
  },
  twitter: {
    title: 'AMARA - Market Entry Concierge for Executives',
    description: 'AMARA coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/css?f%5B%5D=switzer@400,500,600,700&amp;display=swap"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Italiana&family=Amiri:wght@400;700&display=swap"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="AMARA Blog"
          href="/blog/feed.xml"
        />
      </head>
      <body className="text-gray-950 antialiased">{children}</body>
    </html>
  )
}
