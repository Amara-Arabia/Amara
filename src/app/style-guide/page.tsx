import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientPearl } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Style Guide',
  description:
    'Amara branding guidelines, typography, colors, and design system documentation.',
}

function Header() {
  return (
    <Container className="mt-16">
      <Heading as="h1">Branding & Corporate Identity</Heading>
    </Container>
  )
}

function AmaraSection() {
  return (
    <Container className="mt-16">
      <Heading as="h2" className="text-4xl sm:text-5xl">
        Amara
      </Heading>
      <p className="mt-6 max-w-3xl text-base/8 text-gray-600">
        Inspired by the Arabic word ʿImārah (architecture, prosperity), AMARA
        symbolizes strength, elegance, and growth. It reflects Abu Dhabi&apos;s
        balance of heritage and progress — a brand built to connect, elevate,
        and shape corporate excellence.
      </p>
    </Container>
  )
}

function BrandVoiceSection() {
  return (
    <Container className="mt-16">
      <Heading as="h2" className="text-4xl sm:text-5xl">
        Brand Voice
      </Heading>
      <p className="mt-6 max-w-3xl text-base/8 text-gray-600">
        <span className="font-semibold text-gray-950">
          Refined · Confident · Welcoming · UAE-Luxury Professionalism
        </span>
        <br />
        <br />
        AMARA speaks to elite entrepreneurs, executives, and investors seeking
        trusted business guidance in Abu Dhabi — combining hospitality with
        high-level precision.
      </p>
    </Container>
  )
}

function TaglineSection() {
  return (
    <Container className="mt-16">
      <div className="flex items-center gap-3">
        <Heading as="h2" className="text-4xl sm:text-5xl">
          Tagline
        </Heading>
        <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
          pending
        </span>
      </div>
      <p className="mt-6 max-w-3xl text-base/8 text-gray-600">
        AMARA positions itself as the go-to Commercial Concierge for Corporate
        Excellence in Abu Dhabi.
      </p>
      <div className="mt-6">
        <p className="text-sm font-semibold text-gray-700">Work in progress options:</p>
        <ul className="mt-3 space-y-2 text-base/8 text-gray-600">
          <li>• Simply Trusted. Quietly Excellent</li>
          <li>• Your path and partner in the UAE.</li>
          <li>• ...</li>
        </ul>
      </div>
    </Container>
  )
}

function LogoSection() {
  const logoItems = [
    {
      name: 'Amara Logo',
      src: '/amara_logo.webp',
      alt: 'Amara Logo',
    },
    {
      name: 'Amara Logomark',
      component: 'Mark',
    },
    {
      name: 'Amara Icon',
      src: '/amara_icon.webp',
      alt: 'Amara Icon',
    },
    {
      name: 'Amara Golden Arch',
      src: '/amara_logo_gold.webp',
      alt: 'Amara Logo Gold',
    },
    {
      name: 'Amara Arabic-Flower Mark',
      src: '/amara_pattern_03.webp',
      alt: 'Amara Arabic Floral Pattern',
    },
    {
      name: 'Amara Arabic-Geometric Pattern',
      src: '/amara_pattern_06.webp',
      alt: 'Amara Arabic Geometric Pattern',
    },
  ]

  return (
    <Container className="mt-16">
      <Heading as="h2" className="text-4xl sm:text-5xl">
        Logo
      </Heading>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {logoItems.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
          >
            <div className="flex h-32 items-center justify-center">
              {item.component === 'Mark' ? (
                <svg
                  viewBox="0 0 34 34"
                  fill="none"
                  className="h-20 w-20 text-gray-950"
                >
                  <path
                    d="M19.598 18.5C18.7696 19.9349 16.9348 20.4265 15.4999 19.5981C14.065 18.7696 13.5734 16.9349 14.4018 15.5C15.2303 14.0651 17.065 13.5735 18.4999 14.4019C19.9348 15.2303 20.4264 17.0651 19.598 18.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M23.232 10.2058C22.6797 11.1623 21.4565 11.4901 20.4999 10.9378C19.5433 10.3855 19.2156 9.16235 19.7679 8.20576C20.3201 7.24918 21.5433 6.92143 22.4999 7.47371C23.4565 8.026 23.7842 9.24918 23.232 10.2058Z"
                    fill="currentColor"
                  />
                  <path
                    d="M19.7679 25.7944C19.2156 24.8378 19.5433 23.6146 20.4999 23.0623C21.4565 22.51 22.6797 22.8378 23.232 23.7944C23.7843 24.7509 23.4565 25.9741 22.4999 26.5264C21.5433 27.0787 20.3202 26.7509 19.7679 25.7944Z"
                    fill="currentColor"
                  />
                  <path
                    d="M25.9999 19.0001C24.8953 19.0001 23.9999 18.1047 23.9999 17.0001C23.9999 15.8956 24.8953 15.0001 25.9999 15.0001C27.1045 15.0001 27.9999 15.8956 27.9999 17.0001C27.9999 18.1047 27.1045 19.0001 25.9999 19.0001Z"
                    fill="currentColor"
                  />
                  <path
                    d="M14.232 25.7942C13.6797 26.7508 12.4565 27.0786 11.4999 26.5263C10.5433 25.974 10.2156 24.7508 10.7679 23.7942C11.3201 22.8376 12.5433 22.5099 13.4999 23.0622C14.4565 23.6145 14.7842 24.8376 14.232 25.7942Z"
                    fill="currentColor"
                  />
                  <path
                    d="M10.7679 10.2059C10.2157 9.24936 10.5434 8.02618 11.5 7.4739C12.4566 6.92161 13.6798 7.24936 14.232 8.20595C14.7843 9.16253 14.4566 10.3857 13.5 10.938C12.5434 11.4903 11.3202 11.1625 10.7679 10.2059Z"
                    fill="currentColor"
                  />
                  <path
                    d="M7.99999 19.0002C6.89542 19.0002 5.99999 18.1047 5.99999 17.0002C5.99999 15.8956 6.89542 15.0002 7.99999 15.0002C9.10456 15.0002 9.99999 15.8956 9.99999 17.0002C9.99999 18.1047 9.10456 19.0002 7.99999 19.0002Z"
                    fill="currentColor"
                  />
                  <path
                    d="M25.8659 3.64359C25.5898 4.12188 24.9782 4.28575 24.4999 4.00961C24.0216 3.73347 23.8577 3.12188 24.1339 2.64359C24.41 2.16529 25.0216 2.00142 25.4999 2.27756C25.9782 2.5537 26.1421 3.16529 25.8659 3.64359Z"
                    fill="currentColor"
                  />
                  <path
                    d="M33.0001 18.0002C32.4478 18.0002 32.0001 17.5524 32.0001 17.0002C32.0001 16.4479 32.4478 16.0002 33.0001 16.0002C33.5523 16.0002 34.0001 16.4479 34.0001 17.0002C34.0001 17.5524 33.5523 18.0002 33.0001 18.0002Z"
                    fill="currentColor"
                  />
                  <path
                    d="M31.3561 9.86594C30.8778 10.1421 30.2663 9.97821 29.9901 9.49992C29.714 9.02162 29.8778 8.41003 30.3561 8.13389C30.8344 7.85775 31.446 8.02162 31.7222 8.49992C31.9983 8.97821 31.8344 9.5898 31.3561 9.86594Z"
                    fill="currentColor"
                  />
                  <path
                    d="M30.3563 25.866C29.878 25.5899 29.7141 24.9783 29.9903 24.5C30.2664 24.0217 30.878 23.8578 31.3563 24.134C31.8346 24.4101 31.9985 25.0217 31.7223 25.5C31.4462 25.9783 30.8346 26.1422 30.3563 25.866Z"
                    fill="currentColor"
                  />
                  <path
                    d="M16.0001 33.0001C16.0001 32.4478 16.4478 32.0001 17.0001 32.0001C17.5524 32.0001 18.0001 32.4478 18.0001 33.0001C18.0001 33.5524 17.5524 34.0001 17.0001 34.0001C16.4478 34.0001 16.0001 33.5524 16.0001 33.0001Z"
                    fill="currentColor"
                  />
                  <path
                    d="M24.134 31.3566C23.8579 30.8783 24.0218 30.2667 24.5001 29.9905C24.9784 29.7144 25.59 29.8783 25.8661 30.3566C26.1422 30.8349 25.9784 31.4464 25.5001 31.7226C25.0218 31.9987 24.4102 31.8349 24.134 31.3566Z"
                    fill="currentColor"
                  />
                  <path
                    d="M9.86593 31.3564C9.58978 31.8347 8.97819 31.9986 8.4999 31.7224C8.02161 31.4463 7.85773 30.8347 8.13388 30.3564C8.41002 29.8781 9.02161 29.7142 9.4999 29.9904C9.97819 30.2665 10.1421 30.8781 9.86593 31.3564Z"
                    fill="currentColor"
                  />
                  <path
                    d="M1 18.0001C0.447715 18.0001 -3.44684e-08 17.5524 0 17.0001C3.44684e-08 16.4478 0.447715 16.0001 1 16.0001C1.55228 16.0001 2 16.4478 2 17.0001C2 17.5524 1.55228 18.0001 1 18.0001Z"
                    fill="currentColor"
                  />
                  <path
                    d="M3.64329 25.866C3.16499 26.1422 2.5534 25.9783 2.27726 25.5C2.00112 25.0217 2.16499 24.4101 2.64329 24.134C3.12158 23.8578 3.73317 24.0217 4.00931 24.5C4.28545 24.9783 4.12158 25.5899 3.64329 25.866Z"
                    fill="currentColor"
                  />
                  <path
                    d="M2.6435 9.86602C2.1652 9.58987 2.00133 8.97828 2.27747 8.49999C2.55361 8.0217 3.1652 7.85782 3.6435 8.13397C4.12179 8.41011 4.28566 9.0217 4.00952 9.49999C3.73338 9.97828 3.12179 10.1422 2.6435 9.86602Z"
                    fill="currentColor"
                  />
                  <path
                    d="M16.0001 1C16.0001 0.447715 16.4478 -4.87226e-08 17.0001 0C17.5524 4.87226e-08 18.0001 0.447715 18.0001 1C18.0001 1.55228 17.5524 2 17.0001 2C16.4478 2 16.0001 1.55228 16.0001 1Z"
                    fill="currentColor"
                  />
                  <path
                    d="M8.13398 3.64371C7.85783 3.16542 8.02171 2.55383 8.5 2.27768C8.97829 2.00154 9.58988 2.16542 9.86603 2.64371C10.1422 3.122 9.97829 3.73359 9.5 4.00973C9.02171 4.28588 8.41012 4.122 8.13398 3.64371Z"
                    fill="currentColor"
                  />
                </svg>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="max-h-32 w-auto object-contain"
                />
              )}
            </div>
            <p className="mt-4 text-center text-sm font-medium text-gray-950">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </Container>
  )
}

function TypographySection() {
  return (
    <Container className="mt-16">
      <Heading as="h2" className="text-4xl sm:text-5xl">
        Fonts and Typography
      </Heading>
      <p className="mt-6 max-w-3xl text-base/8 text-gray-600">
        Samples of all fonts and typography used by Amara. (Lean on the samples
        used in the website and the sanity blog setup for articles and research)
      </p>

      {/* Switzer - Sans-serif */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Switzer
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Sans-serif, default body font (loaded from Fontshare)
        </p>
        <div className="mt-6 space-y-4 rounded-lg border border-gray-200 bg-white p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Weight 400 (Regular)
            </p>
            <p className="mt-2 font-sans text-xl">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Weight 500 (Medium)
            </p>
            <p className="mt-2 font-sans text-xl font-medium">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Weight 600 (Semibold)
            </p>
            <p className="mt-2 font-sans text-xl font-semibold">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Weight 700 (Bold)
            </p>
            <p className="mt-2 font-sans text-xl font-bold">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
        </div>
      </div>

      {/* Italiana - Display */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Italiana
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Display serif font for headings (Google Fonts)
        </p>
        <div className="mt-6 space-y-6 rounded-lg border border-gray-200 bg-white p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Heading 1 (H1)
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium tracking-tighter text-[#A51C30] sm:text-6xl">
              Branding & Corporate Identity
            </h1>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Heading 2 (H2)
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-tighter text-[#A51C30] sm:text-5xl">
              Amara
            </h2>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Heading 3 (H3)
            </p>
            <h3 className="mt-2 bg-linear-to-r from-[#AF8B60] from-28% via-[#E4D0A7] via-70% to-[#876542] bg-clip-text font-display text-2xl font-medium tracking-tight text-transparent">
              Typography Samples
            </h3>
          </div>
        </div>
      </div>

      {/* Amiri - Elegante */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Amiri
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Elegante serif font, Arabic-inspired (Google Fonts)
        </p>
        <div className="mt-6 space-y-4 rounded-lg border border-gray-200 bg-white p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Weight 400 (Regular)
            </p>
            <p className="mt-2 font-elegante text-xl">
              Inspired by the Arabic word ʿImārah (architecture, prosperity)
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Weight 700 (Bold)
            </p>
            <p className="mt-2 font-elegante text-xl font-bold">
              Inspired by the Arabic word ʿImārah (architecture, prosperity)
            </p>
          </div>
        </div>
      </div>

      {/* Blog/Article Typography Samples */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Blog & Article Typography
        </h3>
        <p className="mt-2 text-sm text-gray-600">
          Typography styles used in blog posts and articles
        </p>
        <div className="mt-6 space-y-6 rounded-lg border border-gray-200 bg-white p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Paragraph (Body Text)
            </p>
            <p className="mt-2 text-base/8 text-gray-950">
              This is a sample paragraph of body text using Switzer. The text
              has proper line height and spacing for comfortable reading. This
              style is used throughout blog posts and articles for main content.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Heading 2 (Article)
            </p>
            <h2 className="mt-2 text-2xl/8 font-medium tracking-tight text-gray-950">
              Section Heading
            </h2>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Heading 3 (Article)
            </p>
            <h3 className="mt-2 text-xl/8 font-medium tracking-tight text-gray-950">
              Subsection Heading
            </h3>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Blockquote
            </p>
            <blockquote className="mt-2 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950">
              This is a sample blockquote. It uses a left border and padding to
              distinguish quoted content from regular paragraphs.
            </blockquote>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              List (Bullet)
            </p>
            <ul className="mt-2 list-disc pl-4 text-base/8 marker:text-gray-400">
              <li>First list item</li>
              <li>Second list item</li>
              <li>Third list item</li>
            </ul>
          </div>
        </div>
      </div>
    </Container>
  )
}

function ColorsSection() {
  const crimsonColors = [
    { name: 'Primary Crimson', hex: '#A51C30', usage: 'Main brand color, headings' },
    { name: 'Lighter Crimson', hex: '#D15052', usage: 'Accents, hover states' },
    { name: 'Darker Crimson', hex: '#770F25', usage: 'Dark variants, backgrounds' },
    { name: 'Deep Crimson', hex: '#20040A', usage: 'Very dark backgrounds' },
  ]

  const goldColors = [
    { name: 'Medium Gold', hex: '#AF8B60', usage: 'Primary gold color' },
    { name: 'Light Gold', hex: '#E4D0A7', usage: 'Light accents, gradients' },
    { name: 'Dark Gold', hex: '#876542', usage: 'Dark gold variants' },
    { name: 'Warm Gold', hex: '#d6be7c', usage: 'Warm tones in gradients' },
    { name: 'Pale Gold', hex: '#ebe8de', usage: 'Subtle backgrounds' },
  ]

  return (
    <Container className="mt-16">
      <Heading as="h2" className="text-4xl sm:text-5xl">
        Colors and Tones
      </Heading>
      <p className="mt-6 max-w-3xl text-base/8 text-gray-600">
        Color palette of the tones used across the website with emphasis on the
        gradients, noting the main colors of Amara&apos;s brand is Crimson and
        Gold.
      </p>

      {/* Crimson Colors */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Crimson Colors
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {crimsonColors.map((color) => (
            <div
              key={color.hex}
              className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
            >
              <div
                className="h-32 w-full"
                style={{ backgroundColor: color.hex }}
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-gray-950">
                  {color.name}
                </p>
                <p className="mt-1 font-mono text-xs text-gray-600">
                  {color.hex}
                </p>
                <p className="mt-2 text-xs text-gray-500">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gold Colors */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Gold Colors
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {goldColors.map((color) => (
            <div
              key={color.hex}
              className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
            >
              <div
                className="h-32 w-full"
                style={{ backgroundColor: color.hex }}
              />
              <div className="p-4">
                <p className="text-sm font-semibold text-gray-950">
                  {color.name}
                </p>
                <p className="mt-1 font-mono text-xs text-gray-600">
                  {color.hex}
                </p>
                <p className="mt-2 text-xs text-gray-500">{color.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gradients */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Gradients
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Crimson Gradient */}
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <div
              className="h-32 w-full"
              style={{
                background: 'linear-gradient(115deg, #770F25 0%, #20040A 70%, #A51C30 90%)',
              }}
            />
            <div className="p-4">
              <p className="text-sm font-semibold text-gray-950">
                Crimson Gradient
              </p>
              <p className="mt-1 text-xs text-gray-600">
                From #770F25 via #20040A to #A51C30
              </p>
              <p className="mt-2 text-xs text-gray-500">
                Used in backgrounds and accent sections
              </p>
            </div>
          </div>

          {/* Gold Gradient */}
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <div
              className="h-32 w-full"
              style={{
                background: 'linear-gradient(115deg, #d6be7c 0%, #d6be7c 70%, #ebe8de 90%)',
              }}
            />
            <div className="p-4">
              <p className="text-sm font-semibold text-gray-950">
                Gold Gradient
              </p>
              <p className="mt-1 text-xs text-gray-600">
                From #d6be7c via #d6be7c to #ebe8de
              </p>
              <p className="mt-2 text-xs text-gray-500">
                Warm gold tones for elegant backgrounds
              </p>
            </div>
          </div>

          {/* Gold Text Gradient */}
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="h-32 flex items-center justify-center w-full bg-gray-50">
              <h3
                className="text-2xl font-display font-medium"
                style={{
                  background: 'linear-gradient(to right, #AF8B60 28%, #E4D0A7 70%, #876542)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Gold Text Gradient
              </h3>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-gray-950">
                Gold Text Gradient
              </p>
              <p className="mt-1 text-xs text-gray-600">
                From #AF8B60 via #E4D0A7 to #876542
              </p>
              <p className="mt-2 text-xs text-gray-500">
                Used for H3 headings and special text
              </p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default function StyleGuide() {
  return (
    <main className="overflow-hidden">
      <GradientPearl />
      <Container>
        <Navbar />
      </Container>
      <Header />
      <AmaraSection />
      <BrandVoiceSection />
      <TaglineSection />
      <LogoSection />
      <TypographySection />
      <ColorsSection />
      <Footer />
    </main>
  )
}
