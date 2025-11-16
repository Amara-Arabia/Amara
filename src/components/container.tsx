import { clsx } from 'clsx'
import type React from 'react'

export function Container({
  className,
  children,
  ...rest
}: React.ComponentProps<'div'>) {
  return (
    <div {...rest} className={clsx(className, 'px-6 lg:px-8')}>
      <div className="mx-auto max-w-2xl lg:max-w-7xl">{children}</div>
    </div>
  )
}
