import { clsx } from 'clsx'
import { Subheading } from './text'

// Update this array with real partner/client logos when available
// Format: { name: string, src: string, alt: string }
const logos: Array<{ name: string; src: string; alt: string }> = [
  // Add real logos here when available
  // Example:
  // { name: 'Partner 1', src: '/logo-cloud/partner1.svg', alt: 'Partner 1' },
]

export function LogoCloud({
  className,
}: React.ComponentPropsWithoutRef<'div'>) {
  // If no logos are available, return null to hide the section
  if (logos.length === 0) {
    return null
  }

  return (
    <div className={clsx(className, 'py-12')}>
      <div className="text-center">
        <Subheading className="text-gray-500">Trusted by</Subheading>
      </div>
      <div
        className={clsx(
          'mt-8 flex justify-between max-sm:mx-auto max-sm:max-w-md max-sm:flex-wrap max-sm:justify-evenly max-sm:gap-x-4 max-sm:gap-y-4',
        )}
      >
        {logos.map((logo) => (
          <img
            key={logo.name}
            alt={logo.alt}
            src={logo.src}
            className="h-9 max-sm:mx-auto sm:h-8 lg:h-12 opacity-60 grayscale transition-opacity hover:opacity-100 hover:grayscale-0"
          />
        ))}
      </div>
    </div>
  )
}
