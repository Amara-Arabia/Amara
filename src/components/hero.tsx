import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { GradientPearl } from '@/components/gradient'
import { Navbar } from '@/components/navbar'

export function Hero() {
  return (
    <>
      {/* Image section with navbar */}
      <div className="relative min-h-screen">
        {/* Geometric pattern background */}
        <div
          className="absolute inset-0 bg-[length:auto_100%] bg-center bg-no-repeat md:bg-contain"
          style={{
            backgroundImage: 'url(/amara_pattern.webp)',
          }}
        />
        {/* Semi-transparent gradient overlay to maintain readability */}
        <GradientPearl className="absolute inset-0 luminosity-50 opacity-5" />

        <Container className="relative">
          <Navbar />
        </Container>
      </div>

      {/* Content section below image with solid background */}
      <div className="bg-white">
        <Container>
          <div className="pt-16 pb-24 sm:pt-24 sm:pb-32 md:pt-32 md:pb-48">
            <h1 className="font-display font-semibold tracking-normal text-balance text-[#A51C30] text-shadow-sm text-4xl/[0.8] sm:text-5xl/[0.8] md:text-6xl/[0.8]">
              Your UAE Journey Starts Here
            </h1>
            <p className="text-balance mt-8 max-w-2xl text-xl/7 font-medium text-gray-800/75 sm:text-2xl/8">
              We help entrepreneurs, executives, and foreign entities establish a strong operational foothold in the UAE — coordinating every trusted service you need to get started.
            </p>
            <div className="mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
              <Button href="#contact">Book an Intro Call</Button>
              <Button variant="secondary" href="/#services">
                What We Handle →
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </>
  )
}

