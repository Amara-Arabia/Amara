'use client'

import Image from 'next/image'
import { clsx } from 'clsx'

const logos: Array<{ name: string; src: string; alt: string; tall?: boolean }> = [
  { name: 'ADQ', src: '/logo-cloud/logo_ADQ.svg', alt: 'ADQ' },
  { name: 'QWILR', src: '/logo-cloud/logo_QWILR.svg', alt: 'QWILR' },
  { name: 'TEAMWORK', src: '/logo-cloud/logo_TEAMWORK.svg', alt: 'TEAMWORK', tall: true },
  { name: 'XERO', src: '/logo-cloud/logo_XERO.webp', alt: 'XERO' },
  { name: 'ADIO', src: '/logo-cloud/logo_ADIO.webp', alt: 'ADIO' },
  { name: 'AIRTABLE', src: '/logo-cloud/logo_AIRTABLE.webp', alt: 'AIRTABLE', tall: true },
  { name: 'CIMA', src: '/logo-cloud/logo_CIMA.webp', alt: 'CIMA' },
  { name: 'FTA Text', src: '/logo-cloud/logo_UAE_gov_dark.webp', alt: 'FTA Text', tall: true },
  { name: 'FINANCE HOUSE', src: '/logo-cloud/logo_FINANCEHOUSE.webp', alt: 'FINANCE HOUSE' },
  { name: 'DIFC', src: '/logo-cloud/logo_DIFC.webp', alt: 'DIFC' },
  { name: 'EMARATAX', src: '/logo-cloud/logo_EMARATAX.webp', alt: 'EMARATAX', tall: true },
  { name: 'DMCC', src: '/logo-cloud/logo_DMCC.webp', alt: 'DMCC' },
  { name: 'ZOHO', src: '/logo-cloud/logo_ZOHO.webp', alt: 'ZOHO' },
  { name: 'WIO', src: '/logo-cloud/logo-WIO.webp', alt: 'WIO' },
]

export function LogoCloud({
  className,
}: React.ComponentPropsWithoutRef<'section'>) {
  // If no logos are available, return null to hide the section
  if (logos.length === 0) {
    return null
  }

  return (
    <section className={clsx(className, 'bg-transparent px-4 py-8 sm:px-6 sm:py-12')}>
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-center text-sm text-zinc-700 dark:text-zinc-300 sm:mb-8 sm:text-lg">
          Our experience is your assurance and peace of mind:
        </p>

        <div className="overflow-hidden">
          <div className="relative w-full">
            <ul
              role="list"
              className="flex animate-marquee gap-x-8 w-max sm:gap-x-12"
            >
              {logos.concat(logos).map((company, index) => (
                <li
                  key={`${company.name}-${index}`}
                  className="flex shrink-0 items-center justify-center h-16 w-28 sm:h-20 sm:w-40"
                >
                  <Image
                    src={company.src}
                    alt={company.alt}
                    height={company.tall ? 72 : 56}
                    width={company.tall ? 96 : 72}
                    loading="lazy"
                    className={clsx(
                      'w-auto object-contain grayscale dark:invert opacity-80 transition',
                      company.tall
                        ? 'max-h-16 sm:max-h-28'
                        : 'max-h-12 sm:max-h-20'
                    )}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  )
}
