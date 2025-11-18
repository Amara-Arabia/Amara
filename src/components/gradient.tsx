import { clsx } from 'clsx'

type DivProps = React.ComponentPropsWithoutRef<'div'>

// Core renderer to keep class composition consistent
function GradientBase({ className, gradientClasses, ...props }: DivProps & { gradientClasses: string }) {
  return <div {...props} className={clsx(className, gradientClasses)} />
}

// Gold (default): warm soft gold with subtle pearl highlight
export function GradientGold(props: DivProps) {
  return (
    <GradientBase
      {...props}
      gradientClasses="bg-linear-115 to-[#ebe8de] via-[#d6be7c] via-70% from-[#d6be7c] to-90% sm:bg-linear-145"
    />
  )
}

// Pearl: gentle off-white with faint champagne warmth
export function GradientPearl(props: DivProps) {
  return (
    <GradientBase
      {...props}
      gradientClasses="bg-linear-115 to-[#f5f5f0] via-[#eae6d9] via-70% from-[#ffffff] to-90% sm:bg-linear-145"
    />
  )
}

// Orange: vibrant amber/orange for callouts
export function GradientCrimson(props: DivProps) {
  return (
    <GradientBase
      {...props}
      gradientClasses="bg-linear-115 to-[#A51C30] via-[#20040A] via-70% from-[#770F25] to-90% sm:bg-linear-145"
    />
  )
}

// Magenta: luxury magenta with gold base — used previously in background
export function GradientMagenta(props: DivProps) {
  return (
    <GradientBase
      {...props}
      gradientClasses="bg-linear-115 to-[#c95d5d] via-[#a04a92] via-70% from-[#d6be7c] sm:bg-linear-145"
    />
  )
}

// Background variant (magenta accent) to replicate previous GradientBackground
export function GradientBackgroundMagenta() {
  return (
    <div className="relative mx-auto max-w-7xl">
      <div
        className={clsx(
          'absolute -top-44 -right-60 h-60 w-xl transform-gpu md:right-0',
          'bg-linear-115 to-[#c95d5d] via-[#a04a92] via-70% from-[#d6be7c]',
          'rotate-[-10deg] rounded-full blur-3xl',
        )}
      />
    </div>
  )
}

// Background variant using Pearl palette
export function GradientBackgroundPearl() {
  return (
    <div className="relative mx-auto max-w-7xl">
      <div
        className={clsx(
          'absolute -top-44 -right-60 h-60 w-xl transform-gpu md:right-0',
          'bg-linear-115 to-[#f5f5f0] via-[#eae6d9] via-70% from-[#ffffff]',
          'rotate-[-10deg] rounded-full blur-3xl',
        )}
      />
    </div>
  )
}

// Backward compatibility exports (safe to remove later):
// - Gradient -> GradientGold
// - GradientBackground -> GradientBackgroundMagenta
export const Gradient = GradientPearl
export const GradientBackground = GradientBackgroundPearl
