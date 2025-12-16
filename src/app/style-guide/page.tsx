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
      src: '/Amara_Logomark.png',
      alt: 'Amara Logomark',
    },
    {
      name: 'Amara Golden Arch',
      src: '/amara_golden_arch.png',
      alt: 'Amara Logo Gold',
    },
    {
      name: 'Amara Mandala',
      src: '/amara_flower_icon.png',
      alt: 'Amara Icon',
    },
    
    {
      name: 'Amara Flower Pattern',
      src: '/amara_floral_pattern.jpg',
      alt: 'Amara Arabic Floral Pattern',
    },
    {
      name: 'Geometric Arabic Pattern Samples',
      src: '/amara_pattern_02.webp',
      alt: 'Amara Geometric Arabic Pattern Sample',
    },
    {
      name: 'Amara Text Brand Tones',
      src: '/amara_text_brand-tones.webp',
      alt: 'Amara Text Brand Tones',
    },
    {
      name: 'Amara Text Gold Gradient',
      src: '/amara_text_gold_gradient.webp',
      alt: 'Amara Text Brand Tones',
    },
    {
      name: 'Amara Text Crimson Gradient',
      src: '/amara_text_crimson_gradient.webp',
      alt: 'Amara Text Brand Tones',
    },
  ]

  return (
    <Container className="mt-16">
      <Heading as="h2" className="text-4xl sm:text-5xl">
        Logos, Icons and Digital Assets
      </Heading>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {logoItems.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-8 shadow-sm"
          >
            <div className="flex h-32 items-center justify-center">
              <img
                src={item.src}
                alt={item.alt}
                className="max-h-32 w-auto object-contain"
              />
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
        Samples of fonts and typography used by Amara for the website and the blog and research articles.
      </p>

      {/* Font Usage Guidelines */}
      <div className="mt-12 rounded-lg border border-gray-200 bg-gray-50 p-6">
        <p className="text-base font-medium text-gray-950">
          <span className="font-display">Italiana</span> is used for{' '}
          <strong>headings</strong> • <span className="font-sans">Switzer</span> is used for{' '}
          <strong>primary text</strong> • <span className="font-elegante">Amiri</span> is used for{' '}
          <strong>secondary text</strong>
        </p>
      </div>

      {/* Font Weight Samples */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Font Weights
        </h3>
        <div className="mt-6 space-y-6 rounded-lg border border-gray-200 bg-white p-8">
          {/* Italiana */}
          <div>
            <p className="text-sm font-semibold text-gray-950 mb-4">
              Italiana (Display Serif) - Google Fonts
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 400 (Regular)
                </p>
                <p className="mt-1 font-display text-xl font-normal">
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
            </div>
          </div>

          {/* Switzer */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm font-semibold text-gray-950 mb-4">
              Switzer (Sans-serif) - Fontshare
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 400 (Regular)
                </p>
                <p className="mt-1 font-sans text-xl font-normal">
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 500 (Medium)
                </p>
                <p className="mt-1 font-sans text-xl font-medium">
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 600 (Semibold)
                </p>
                <p className="mt-1 font-sans text-xl font-semibold">
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 700 (Bold)
                </p>
                <p className="mt-1 font-sans text-xl font-bold">
                  The quick brown fox jumps over the lazy dog
                </p>
              </div>
            </div>
          </div>

          {/* Amiri */}
          <div className="border-t border-gray-200 pt-6">
            <p className="text-sm font-semibold text-gray-950 mb-4">
              Amiri (Elegante Serif) - Google Fonts
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 400 (Regular)
                </p>
                <p className="mt-1 font-elegante text-xl font-normal">
                  Inspired by the Arabic word ʿImārah (architecture, prosperity)
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Weight 700 (Bold)
                </p>
                <p className="mt-1 font-elegante text-xl font-bold">
                  Inspired by the Arabic word ʿImārah (architecture, prosperity)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Typography Usage Samples */}
      <div className="mt-12">
        <h3 className="text-2xl font-medium tracking-tight text-gray-950">
          Typography Usage Samples
        </h3>
        <div className="mt-6 rounded-lg border border-gray-200 bg-white p-8">
          {/* H1 */}
          <div className="border-b border-gray-200 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Page Title (Website / Articles / Research Papers)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Italiana • Weight: 400 (Medium) • Size: 4xl (sm: 6xl) • Color: #A51C30 (Crimson) • Tracking: -0.05em (tighter)
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium tracking-tighter text-[#A51C30] sm:text-6xl">
              Sample Text for Display Purposes
            </h1>
          </div>

          {/* H2 */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Page Heading (Website / Articles / Research Papers)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Italiana • Weight: 400 (Medium) • Size: 4xl (sm: 5xl) • Color: #A51C30 (Crimson) • Tracking: -0.05em (tighter)
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tighter text-[#A51C30] sm:text-5xl">
            Sample Text for Display Purposes
            </h2>
          </div>

          {/* H3 */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Page Subheading (Website / Articles / Research Papers)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Italiana • Weight: 400 (Medium) • Size: 2xl • Color: Gold Gradient (#AF8B60 → #E4D0A7 → #876542) • Tracking: -0.025em (tight)
            </p>
            <h3 className="mt-3 bg-linear-to-r from-[#AF8B60] from-28% via-[#E4D0A7] via-70% to-[#876542] bg-clip-text font-display text-2xl font-medium tracking-tight text-transparent">
            Sample Text for Display Purposes
            </h3>
          </div>

          {/* H2 Article */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Section Heading (Articles / Research Papers)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Switzer • Weight: 500 (Medium) • Size: 2xl • Color: #111827 (gray-950) • Tracking: -0.025em (tight) • Line Height: 2rem
            </p>
            <h2 className="mt-3 text-2xl/8 font-medium tracking-tight text-gray-950">
             Sample - Section Heading
            </h2>
          </div>

          {/* H3 Article */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Subsection Heading (Articles / Research Papers)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Switzer • Weight: 500 (Medium) • Size: xl • Color: #111827 (gray-950) • Tracking: -0.025em (tight) • Line Height: 2rem
            </p>
            <h3 className="mt-3 text-xl/8 font-medium tracking-tight text-gray-950">
             Sample -  Subsection Heading
            </h3>
          </div>

          {/* Paragraph */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Paragraph (Body Text)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Switzer • Weight: 400 (Regular) • Size: base (16px) • Color: #111827 (gray-950) • Tracking: 0em (normal) • Line Height: 2rem
            </p>
            <p className="mt-3 text-base/8 text-gray-950">
              Sample - This is a sample paragraph of body text using Switzer. The text
              has proper line height and spacing for comfortable reading. This
              style is used throughout blog posts and articles for main content.
            </p>
          </div>

          {/* Blockquote */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Blockquote
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Switzer • Weight: 400 (Regular) • Size: base (16px) • Color: #111827 (gray-950) • Tracking: 0em (normal) • Line Height: 2rem • Border: Left 2px gray-300 • Padding: 1.5rem left
            </p>
            <blockquote className="mt-3 border-l-2 border-l-gray-300 pl-6 text-base/8 text-gray-950">
              Sample - This is a sample blockquote. It uses a left border and padding to
              distinguish quoted content from regular paragraphs.
            </blockquote>
          </div>

          {/* List */}
          <div className="border-b border-gray-200 pt-6 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              List (Bullet)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Switzer • Weight: 400 (Regular) • Size: base (16px) • Color: #111827 (gray-950) • Tracking: 0em (normal) • Line Height: 2rem • Marker: gray-400
            </p>
            <ul className="mt-3 list-disc pl-4 text-base/8 marker:text-gray-400">
              <li>Sample - First list item</li>
              <li>Sample - Second list item</li>
              <li>Sample - Third list item</li>
            </ul>
          </div>

          {/* Secondary Text with Amiri */}
          <div className="pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Secondary Text (Amiri)
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Font: Amiri • Weight: 400 (Regular) • Size: xl • Color: #111827 (gray-950) • Tracking: 0em (normal)
            </p>
            <p className="mt-3 font-elegante text-xl">
              Inspired by the Arabic word ʿImārah (architecture, prosperity)
            </p>
          </div>
        </div>
      </div>
    </Container>
  )
}

function ColorsSection() {
  const crimsonColors = [
    { name: 'Primary Crimson', hex: '#770F25', usage: 'Main brand color, headings' },
    { name: 'Lighter Crimson', hex: '#A51C30', usage: 'Accents, hover states' },
    { name: 'Darker Crimson', hex: '#510212', usage: 'Dark variants, backgrounds' },
    { name: 'Deep Crimson', hex: '#20040A', usage: 'Very dark backgrounds' },
  ]

  const goldColors = [
    { name: 'Primary Gold', hex: '#F3C366', usage: 'Primary gold color' },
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
