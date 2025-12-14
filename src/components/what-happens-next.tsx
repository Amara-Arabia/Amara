'use client'

import { Container } from '@/components/container'
import { Heading, Subheading } from '@/components/text'
import { Button } from '@/components/button'
import { CheckIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'

const steps = [
  { number: 1, title: '1. Discovery', description: 'Initial consultation and needs assessment' },
  { number: 2, title: '2. Scoping', description: 'Requirements definition and planning' },
  {
    number: 3,
    title: '3. Project Proposal',
    description: 'Creation and presentation of project proposal',
  },
  {
    number: 4,
    title: '4. Engagement Model',
    description: 'Agreement on engagement terms and model',
  },
  {
    number: 5,
    title: '5. Ongoing Management',
    description: 'Continuous coordination, reporting, and support',
  },
]

function classNames(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ')
}

export function WhatHappensNext() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
     
      <Container className="relative">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-start gap-x-8 gap-y-16 sm:gap-y-24 lg:grid-cols-2 lg:mx-0 lg:max-w-none">
          {/* Left Timeline */}
          <div>
            <div>
              <Subheading>What happens next</Subheading>
              <Heading as="h2" className="mt-2">
                Your journey with Amara
              </Heading>
              <p className="mt-6 mb-10 text-lg leading-8 text-gray-600">
                A streamlined process designed to get you established in the UAE
                efficiently and confidently.
              </p>
            </div>
            <nav aria-label="Progress">
              <ol role="list" className="overflow-hidden">
                {steps.map((step, stepIdx) => {
                  // Compute status based on activeStep
                  const isComplete = stepIdx < activeStep
                  const isCurrent = stepIdx === activeStep
                  const isActive = stepIdx === activeStep

                  return (
                    <li
                      key={step.number}
                      className={classNames(
                        stepIdx !== steps.length - 1 ? 'pb-10' : '',
                        'relative'
                      )}
                    >
                      {/* Progress bar */}
                      <div
                        aria-hidden="true"
                        className={classNames(
                          'absolute top-4 left-4 mt-0.5 -ml-px h-full w-0.5',
                          isComplete
                            ? 'bg-[#9D7948]'
                            : 'bg-gray-300'
                        )}
                      />
                      {/* Step icon and content */}
                      <div className="group relative flex items-start">
                        <span className="flex h-9 items-center">
                          <button
                            type="button"
                            onClick={() => setActiveStep(stepIdx)}
                            className={classNames(
                              'relative z-10 flex size-8 items-center justify-center rounded-full transition-all',
                              isComplete
                                ? 'bg-[#9D7948] hover:bg-[#9D7948]/90'
                                : 'border-2',
                              isComplete
                                ? ''
                                : isCurrent
                                  ? 'border-[#9D7948] bg-white hover:border-[#9D7948]/80'
                                  : 'border-gray-300 bg-white group-hover:border-[#876542]'
                            )}
                          >
                            {isComplete ? (
                              <CheckIcon className="size-5 text-white" />
                            ) : (
                              <span
                                className={classNames(
                                  'size-2.5 rounded-full transition-colors',
                                  isCurrent
                                    ? 'bg-[#9D7948]'
                                    : 'bg-transparent group-hover:bg-[#876542]'
                                )}
                              />
                            )}
                          </button>
                        </span>
                        <span className="ml-4 flex min-w-0 flex-col">
                          <span
                            className={classNames(
                              'text-lg font-semibold',
                              isComplete
                                ? 'text-[#9D7948]'
                                : isCurrent
                                  ? 'text-[#A51C30]'
                                  : 'text-gray-500'
                            )}
                          >
                            {step.title}
                          </span>
                          {isActive && (
                            <span className="mt-1 text-sm leading-6 text-gray-600">
                              {step.description}
                            </span>
                          )}
                        </span>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </div>

          {/* Right Visual */}
          <div className="lg:pr-4">
          <div className="relative overflow-hidden rounded-3xl px-6 pt-64 pb-4 shadow-2xl sm:px-12 lg:px-8 xl:px-10">
                  <img
                    alt="UAE Market Entry"
                    src="/amara_pattern.webp"
                    className="absolute inset-0 size-full object-cover brightness-75 saturate-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#E3CB98] via-[#9D7948] to-[#E9D5A7] opacity-85" />

                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 -ml-16 -translate-x-1/2 -translate-y-1/2 transform-gpu blur-3xl"
                  >
                    <div
                      style={{
                        clipPath:
                          'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                      }}
                      className="aspect-1097/845 w-274.25 bg-gradient-to-tr from-[#E9D5A7] to-[#9D7948] opacity-100"
                    />
                  </div>
              <figure className="relative isolate">
                <svg
                  fill="none"
                  viewBox="0 0 162 128"
                  aria-hidden="true"
                  className="absolute -top-4 -left-2 -z-10 h-32 stroke-white/30"
                >
                  <path
                    d="M65.5697 118.507L65.8918 118.89C68.9503 116.314 71.367 113.253 73.1386 109.71C74.9162 106.155 75.8027 102.28 75.8027 98.0919C75.8027 94.237 75.16 90.6155 73.8708 87.2314C72.5851 83.8565 70.8137 80.9533 68.553 78.5292C66.4529 76.1079 63.9476 74.2482 61.0407 72.9536C58.2795 71.4949 55.276 70.767 52.0386 70.767C48.9935 70.767 46.4686 71.1668 44.4872 71.9924L44.4799 71.9955L44.4726 71.9988C42.7101 72.7999 41.1035 73.6831 39.6544 74.6492C38.2407 75.5916 36.8279 76.455 35.4159 77.2394L35.4047 77.2457L35.3938 77.2525C34.2318 77.9787 32.6713 78.3634 30.6736 78.3634C29.0405 78.3634 27.5131 77.2868 26.1274 74.8257C24.7483 72.2185 24.0519 69.2166 24.0519 65.8071C24.0519 60.0311 25.3782 54.4081 28.0373 48.9335C30.703 43.4454 34.3114 38.345 38.8667 33.6325C43.5812 28.761 49.0045 24.5159 55.1389 20.8979C60.1667 18.0071 65.4966 15.6179 71.1291 13.7305C73.8626 12.8145 75.8027 10.2968 75.8027 7.38572C75.8027 3.6497 72.6341 0.62247 68.8814 1.1527C61.1635 2.2432 53.7398 4.41426 46.6119 7.66522C37.5369 11.6459 29.5729 17.0612 22.7236 23.9105C16.0322 30.6019 10.618 38.4859 6.47981 47.558C2.4901 56.6544 0.5 66.6148 0.5 77.4391C0.5 84.2996 1.61702 90.7679 3.85425 96.8404C6.08991 102.749 9.12394 108.02 12.959 112.654C16.8027 117.138 21.2829 120.739 26.4034 123.459C31.5505 126.033 37.0873 127.316 43.0178 127.316C47.5035 127.316 51.6783 126.595 55.5376 125.148C59.5516 123.542 63.0052 121.456 65.9019 118.881Z"
                    id="blur-shape"
                  />
                  <use x={86} href="#blur-shape" />
                </svg>

                <blockquote className="mt-4 text-lg font-semibold text-white">
  <p>
    &quot;Our workflow is designed around clarity and execution. From
    initial market assessment through compliance, entity setup,
    operational enablement, and ongoing advisory, we make sure every
    phase advances the client’s objectives — no loose ends, no gaps in
    accountability.&quot;
  </p>
</blockquote>
<figcaption className="mt-4 text-sm text-white/90">
  <span className="font-medium">Nic Lanham</span>
  <span className="ml-2 text-white/75">
    Co-Founder & COO, Amara Arabia
  </span>
</figcaption>

              </figure>
            </div>
            <div className="mt-10">
              <Button href="#contact">Get Started</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
