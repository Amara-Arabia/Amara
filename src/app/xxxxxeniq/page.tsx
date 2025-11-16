import { Fragment } from 'react'

import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { Gradient } from '@/components/gradient'
import { Lead, Heading, Subheading } from '@/components/text'
import { Navbar } from '@/components/navbar'
import { Link } from '@/components/link'
import type { Metadata } from 'next'

const funnelStages = [
  {
    title: 'Awareness',
    lines: [
      'Meta (Facebook, Instagram, WhatsApp)',
      'Paid & organic reach',
    ],
  },
  {
    title: 'Interest',
    lines: [
      'Post engagement, clicks',
      'Traffic to landing pages',
    ],
  },
  {
    title: 'Capture',
    lines: [
      'WordPress + Elementor forms',
      'Meta Lead Ads',
    ],
  },
  {
    title: 'Sync & Storage',
    lines: [
      'Zapier routing',
      'Google Sheets as CRM',
    ],
  },
  {
    title: 'Nurture',
    lines: [
      'Mailchimp email sequences',
      'WhatsApp follow-ups (where applicable)',
    ],
  },
  {
    title: 'Qualification',
    lines: [
      'Lead scoring & tagging',
      'Manual review & handoff',
    ],
  },
]

type ToolStep = {
  name: string
  icon: string
  alt: string
}

type TimelineItem = {
  label: string
  title: string
  description: string
  steps?: ToolStep[]
}

const toolConnections = [
  {
    name: 'Meta Suite',
    description: '(FB / IG / WhatsApp Ads & Posts)',
    supports: ['Awareness', 'Capture'],
    icon: 'https://cdn.simpleicons.org/meta/0866FF',
    iconAlt: 'Meta logo',
    primaryFunction:
      'Drives paid reach, social engagement, and direct lead acquisition through owned campaigns.',
  },
  {
    name: 'WordPress + Elementor',
    description: '(Landing pages & forms)',
    supports: ['Capture'],
    icon: 'https://cdn.simpleicons.org/wordpress/21759B',
    iconAlt: 'WordPress logo',
    primaryFunction:
      'Hosts conversion-focused landing pages and structured qualification forms.',
  },
  {
    name: 'Zapier',
    description: '(Automation middleware)',
    supports: ['Sync & Storage', 'Nurture'],
    icon: 'https://cdn.simpleicons.org/zapier/FF4A00',
    iconAlt: 'Zapier logo',
    primaryFunction:
      'Automates lead routing, normalizes data, and synchronizes downstream apps.',
  },
  {
    name: 'Google Sheets',
    description: '(Lead repository)',
    supports: ['Sync & Storage', 'Qualification'],
    icon: 'https://cdn.simpleicons.org/googlesheets/34A853',
    iconAlt: 'Google Sheets logo',
    primaryFunction:
      'Serves as the lightweight CRM for retention, tracking, and reporting.',
  },
  {
    name: 'Mailchimp',
    description: '(Email & tagging)',
    supports: ['Nurture', 'Qualification'],
    icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
    iconAlt: 'Mailchimp logo',
    primaryFunction:
      'Delivers automated nurture journeys, tagging, and segmentation rules.',
  },
]

const leadCapturePaths: TimelineItem[] = [
  {
    label: 'Path 1',
    title: 'Boosted Meta Post → Website Contact Form → Nurture',
    description:
      'User clicks through a boosted Facebook/Instagram post to a landing page, submits a WordPress/Elementor contact form, which is logged, sent via Zapier into the central leads sheet (Google Sheets/CRM), tagged by source, and enrolled into an entry-level Mailchimp nurture sequence.',
    steps: [
      {
        name: 'Meta Post',
        icon: 'https://cdn.simpleicons.org/meta/0866FF',
        alt: 'Meta logo',
      },
      {
        name: 'WordPress Form',
        icon: 'https://cdn.simpleicons.org/wordpress/21759B',
        alt: 'WordPress logo',
      },
      {
        name: 'Zapier',
        icon: 'https://cdn.simpleicons.org/zapier/FF4A00',
        alt: 'Zapier logo',
      },
      {
        name: 'Google Sheets',
        icon: 'https://cdn.simpleicons.org/googlesheets/34A853',
        alt: 'Google Sheets logo',
      },
      {
        name: 'Mailchimp',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
    ],
  },
  {
    label: 'Path 2',
    title: 'Boosted Meta Post → Qualifying Form → High-Intent Routing',
    description:
      'User lands on a higher-intent qualifying form capturing service interest, budget, and timeline. Submission is synced via Zapier to the central leads sheet, scored, and either routed into a high-intent sequence with sales alerts (phone/WhatsApp follow-up) or into a structured nurture track.',
    steps: [
      {
        name: 'Meta Post',
        icon: 'https://cdn.simpleicons.org/meta/0866FF',
        alt: 'Meta logo',
      },
      {
        name: 'Qualifying Form',
        icon: 'https://cdn.simpleicons.org/wordpress/21759B',
        alt: 'WordPress logo',
      },
      {
        name: 'Zapier',
        icon: 'https://cdn.simpleicons.org/zapier/FF4A00',
        alt: 'Zapier logo',
      },
      {
        name: 'Google Sheets',
        icon: 'https://cdn.simpleicons.org/googlesheets/34A853',
        alt: 'Google Sheets logo',
      },
      {
        name: 'Mailchimp',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
      {
        name: 'WhatsApp Follow-Up',
        icon: 'https://cdn.simpleicons.org/whatsapp/25D366',
        alt: 'WhatsApp logo',
      },
    ],
  },
  {
    label: 'Path 3',
    title: 'Meta Native Lead Ads → Direct Capture → Central Repository',
    description:
      'Lead submits a native Meta lead form. Zapier (Meta connector) pushes full field data into the central leads sheet, tags as “Meta Lead Ad”, optionally syncs to Mailchimp with appropriate tags, and flags high-value profiles for manual follow-up.',
    steps: [
      {
        name: 'Meta Lead Ad',
        icon: 'https://cdn.simpleicons.org/meta/0866FF',
        alt: 'Meta logo',
      },
      {
        name: 'Zapier',
        icon: 'https://cdn.simpleicons.org/zapier/FF4A00',
        alt: 'Zapier logo',
      },
      {
        name: 'Google Sheets',
        icon: 'https://cdn.simpleicons.org/googlesheets/34A853',
        alt: 'Google Sheets logo',
      },
      {
        name: 'Mailchimp Tag',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
    ],
  },
  {
    label: 'Path 4',
    title: 'Newsletter Subscription → Mailchimp-Centric Nurture',
    description:
      'User subscribes via Mailchimp or an embedded website form. They are added directly to the Mailchimp audience, segmented (e.g. newsletter-only, community member), enrolled into a welcome/education flow, and driven back to key pages and offers.',
    steps: [
      {
        name: 'Mailchimp Form',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
      {
        name: 'Audience Segments',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
      {
        name: 'Automated Flow',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
    ],
  },
  {
    label: 'Path 5',
    title: 'Organic Social & Community → Website → Standard Capture',
    description:
      'Traffic from Facebook/Instagram profiles, groups, and links lands on offer or contact pages. Submitted forms follow the same standardized Zapier → central leads sheet → Mailchimp process used in Path 1/2.',
    steps: [
      {
        name: 'Organic Social',
        icon: 'https://cdn.simpleicons.org/meta/0866FF',
        alt: 'Meta logo',
      },
      {
        name: 'Website Form',
        icon: 'https://cdn.simpleicons.org/wordpress/21759B',
        alt: 'WordPress logo',
      },
      {
        name: 'Zapier',
        icon: 'https://cdn.simpleicons.org/zapier/FF4A00',
        alt: 'Zapier logo',
      },
      {
        name: 'Google Sheets',
        icon: 'https://cdn.simpleicons.org/googlesheets/34A853',
        alt: 'Google Sheets logo',
      },
      {
        name: 'Mailchimp',
        icon: 'https://cdn.simpleicons.org/mailchimp/FFE01B',
        alt: 'Mailchimp logo',
      },
    ],
  },
]

const nurtureLayers: TimelineItem[] = [
  {
    label: 'Layer 1',
    title: 'Data Consolidation',
    description:
      'All capture paths push through Zapier into a single structured leads repository (Google Sheets or light CRM), including name, email, phone (if available), source channel, campaign, timestamp, and key qualifying fields.',
  },
  {
    label: 'Layer 2',
    title: 'Segmentation & Lead Scoring',
    description:
      'Rules-based logic (Zapier or CRM) assigns lead scores and segments (cold, warm, high-intent, existing customer), creating a usable view for targeting and prioritisation.',
  },
  {
    label: 'Layer 3',
    title: 'Automated Nurture',
    description:
      'Segmented leads sync into Mailchimp with tags. Drip sequences deliver educational content, offers, reminders, and event/product promos. Optional WhatsApp flows can support FAQs and soft booking prompts.',
  },
  {
    label: 'Layer 4',
    title: 'Sales Escalation for High-Value Leads',
    description:
      'High-intent leads trigger internal notifications, tasks for manual outreach (phone, personalised email, 1:1 WhatsApp), and status updates in the central repository (contacted, in discussion, converted).',
  },
  {
    label: 'Layer 5',
    title: 'Transaction & Feedback Loop',
    description:
      'Conversions (Stripe payments, bookings, registrations) are logged against the lead record. Data feeds back into campaign reporting (CPL, ROAS, CPA) and triggers post-purchase flows for onboarding, reviews, referrals, and retention.',
  },
]

export const metadata: Metadata = {
  title: 'Xeniq Prospecting Funnel | AMARA',
  description:
    'Understand the full Xeniq lead generation lifecycle, including funnel stages, tooling, and the supporting data strategy.',
}

function FunnelVisualization() {
  return (
    <section aria-labelledby="xeniq-funnel" className="py-24">
      <Container>
        <Subheading>Xeniq Prospecting Lifecycle</Subheading>
        <Heading id="xeniq-funnel" as="h2" className="mt-3 max-w-4xl">
          Funnel flow across awareness, capture, qualification, nurture, and conversion
        </Heading>
        <Lead className="mt-6 max-w-3xl text-gray-600">
          The Xeniq lifecycle moves prospects from boosted promotions and
          organic community touchpoints into consolidated data flows, segmented
          nurture programs, and escalations for high-intent conversations.
        </Lead>

        <div className="mt-8 rounded-4xl border border-sky-200/20">
          <ProspectingLifecycleTimeline />
          <ToolOrbit tools={toolConnections} />
        </div>
      </Container>
    </section>
  )
}

function ProspectingLifecycleTimeline() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="text-2xl font-semibold tracking-tight text-gray-900">
          Capture Paths and Nurture Layers
        </h3>
        <p className="mt-4 text-sm text-gray-600">
          A unified view of how Meta promotions, website forms, newsletters,
          and community interactions route into structured nurture programs and
          sales follow-up.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-4xl">
        <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-600">
          Lead Capture Paths
        </h4>

        <div className="mt-6 space-y-8">
          {leadCapturePaths.map((item, index) => {
            const steps = item.steps ?? []

            return (
              <div key={item.label} className="relative pl-10">
                <div className="absolute -left-3 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[11px] font-semibold text-white shadow-lg shadow-blue-200/70">
                  {index + 1}
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-700/80">
                    {item.label}
                  </div>
                  <h5 className="text-sm font-semibold text-gray-900 sm:text-base">
                    {item.title}
                  </h5>
                  <p className="text-xs text-gray-600 sm:text-sm">
                    {item.description}
                  </p>
                  {steps.length > 0 && (
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {steps.map((step, stepIndex) => (
                        <Fragment key={`${item.label}-${step.name}`}>
                          <div className="flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 shadow-sm shadow-slate-200/60">
                            <span className="inline-flex size-7 items-center justify-center rounded-full bg-white shadow-sm shadow-slate-200/50">
                              <img
                                src={step.icon}
                                alt={step.alt}
                                width={20}
                                height={20}
                                className="size-5"
                                loading="lazy"
                              />
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                              {step.name}
                            </span>
                          </div>
                          {stepIndex !== steps.length - 1 && (
                            <span className="text-sm font-semibold text-slate-400">
                              →
                            </span>
                          )}
                        </Fragment>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-4xl">
        <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-600">
          Nurture &amp; Conversion Layers
        </h4>

        <div className="mt-6 space-y-8">
          {nurtureLayers.map((layer, index) => (
            <div key={layer.label} className="relative pl-10">
              <div className="absolute -left-4 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-slate-600 text-[10px] font-bold text-slate-100 shadow-sm">
                {index + 1}
              </div>

              <div className="space-y-1">
                <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-700/80">
                  {layer.label}
                </div>
                <h5 className="text-sm font-semibold text-gray-900 sm:text-base">
                  {layer.title}
                </h5>
                <p className="text-xs text-gray-600 sm:text-sm">
                  {layer.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-600">
         XENIQ ECOSYSTEM: WP/Elementor • Meta • Zapier • Google Sheets • Mailchimp 
        </p>
      </div>
    </div>
  )
}

function ToolOrbit({
  tools,
}: {
  tools: Array<
    typeof toolConnections[number] & {
      primaryFunction: string
    }
  >
}) {
  const orbitOffsets = [
    { x: 0, y: -140 },
    { x: 120, y: -60 },
    { x: 120, y: 80 },
    { x: -120, y: 80 },
    { x: -120, y: -60 },
  ]

  return (
    <div className="mt-16 flex flex-col items-center gap-12">
      <div className="relative h-72 w-72 max-w-full rounded-full bg-[radial-gradient(circle_at_center,#ffffff_0%,#e0f2fe_99%,#bae6fd_99%)] shadow-inner shadow-slate-200/80">
        <div className="absolute inset-0 rounded-full border border-slate-200/60" />
        <div className="absolute inset-6 rounded-full border border-slate-100/60" />
        <div className="absolute inset-14 rounded-full border border-slate-50/60" />
        <div className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg shadow-slate-200/40">
          <span className="text-xl font-semibold uppercase tracking-wide text-slate-700">
            Xeniq
          </span>
        </div>
        {tools.map((tool, index) => {
          const offset = orbitOffsets[index] ?? { x: 0, y: 0 }
          return (
            <div
              key={`${tool.name}-orbit`}
              className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md shadow-slate-200/40 ring-1 ring-slate-200/40"
              style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
            >
              <img
                src={tool.icon}
                alt={tool.iconAlt}
                width={32}
                height={32}
                className="size-7"
                loading="lazy"
              />
            </div>
          )
        })}
      </div>

      <div className="w-full rounded-3xl border border-slate-200/40 bg-slate-50/60 p-8 shadow-lg shadow-slate-200/40">
        <div className="grid gap-6 lg:grid-cols-2">
          {tools.map((tool) => (
            <div
              key={`${tool.name}-details`}
              className="rounded-2xl bg-white/70 p-5 shadow-sm shadow-slate-200/40 backdrop-blur"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-slate-50">
                  <img
                    src={tool.icon}
                    alt={tool.iconAlt}
                    width={28}
                    height={28}
                    className="size-7"
                    loading="lazy"
                  />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">
                    {tool.description}
                  </p>
                  <p className="text-base font-semibold text-slate-900">
                    {tool.name}
                  </p>
                </div>
              </div>
              <dl className="mt-4 space-y-2 text-sm text-slate-900">
                <div>
                  <dt className="font-semibold uppercase tracking-widest text-slate-600/80">
                    Function
                  </dt>
                  <dd className="mt-1 text-slate-800/90">
                    {tool.primaryFunction}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-widest text-slate-600/80">
                    Supports
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-2">
                    {tool.supports.map((stage) => (
                      <span
                        key={`${tool.name}-${stage}-chip`}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700"
                      >
                        {stage}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function StrategyDocument() {
  return (
    <section aria-labelledby="xeniq-strategy" className="bg-white py-24">
      <Container>
        <Subheading>Strategy Document</Subheading>
        <Heading id="xeniq-strategy" as="h2" className="mt-3 max-w-4xl">
          Prospecting Lifecycle — Xeniq Lead Generation System
        </Heading>
        <article className="prose prose-slate mt-8 max-w-none">
          <p>A | ASSUMPTIONS ON Funnel Overview</p>
          <p>A1. Prospecting Lifecycle (Funnel View)</p>
          <p>
            The Xeniq prospecting lifecycle describes the complete journey from
            initial audience reach to qualified lead handoff. It is built on an
            integrated digital-marketing ecosystem combining website, social,
            email, and automation tools.
          </p>
          <p>FUNNEL STAGES</p>
          <ul>
            <li>
              <p>
                <strong>Awareness</strong>
              </p>
              <p>Social media reach and advertising through Meta.</p>
              <p>(Facebook, Instagram, WhatsApp)</p>
            </li>
            <li>
              <p>
                <strong>Interest</strong>
              </p>
              <p>Engagement with content and lead magnets.</p>
            </li>
            <li>
              <p>
                <strong>Capture</strong>
              </p>
              <p>Conversion via WordPress forms (Elementor) or Meta Lead Ads.</p>
            </li>
            <li>
              <p>
                <strong>Sync &amp; Data Storage</strong>
              </p>
              <p>
                Data routed by Zapier into Google Sheets (serves as
                CRM/Repository) and synced with Mailchimp.
              </p>
            </li>
            <li>
              <p>
                <strong>Nurture</strong>
              </p>
              <p>
                Email sequences and optional WhatsApp follow-ups through
                Mailchimp campaigns.
              </p>
            </li>
            <li>
              <p>
                <strong>Qualification</strong>
              </p>
              <p>
                Manual or semi-automated review to identify sales-ready
                leads.
              </p>
            </li>
          </ul>
          <p>A2. Integrated Prospecting Stack (System Architecture)</p>
          <p>CORE SYSTEM COMPONENTS:</p>
          <ul>
            <li>
              <p>
                <strong>Website CMS:</strong> WordPress (Elementor)
              </p>
              <ul>
                <li>Landing pages with embedded lead and qualification forms.</li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Form Engine:</strong> WordPress Forms Plugin
              </p>
              <ul>
                <li>Standardized form fields for consistent data capture.</li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Automation Middleware:</strong> Zapier
              </p>
              <ul>
                <li>Routes submissions to Google Sheets and Mailchimp.</li>
                <li>Enforces naming conventions and data normalization.</li>
              </ul>
            </li>
            <li>
              <p>
                <strong>CRM / Repository:</strong> Google Sheets
              </p>
              <ul>
                <li>
                  Serves as the central lightweight CRM for lead management and
                  reporting.
                </li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Email Marketing:</strong> Mailchimp
              </p>
              <ul>
                <li>
                  Nurture and segmentation engine for drip campaigns and
                  newsletters.
                </li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Social &amp; Ads:</strong> Meta Platforms
              </p>
              <ul>
                <li>
                  Paid lead generation through Facebook, Instagram, and
                  WhatsApp.
                </li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Optional Messaging:</strong> WhatsApp Business
              </p>
              <ul>
                <li>
                  Personalized contact for qualified or warm leads.
                </li>
              </ul>
            </li>
          </ul>
          <p>CORE PROCESS WORKFLOWS:</p>
          <ul>
            <li>User submits form or ad lead.</li>
            <li>
              Zapier automation captures submission → routes to Google Sheets
              (lead log).
            </li>
            <li>
              Mailchimp syncs the same contact → begins nurture campaign.
            </li>
            <li>
              Google Sheets maintains master record with timestamps, source
              tags, and engagement notes.
            </li>
          </ul>
          <p>B | OPTIMIZATION OF BD Data Strategy</p>
          <p>B1. Nurture &amp; Conversion Process Flow</p>
          <ul>
            <li>
              <p>
                <strong>Stage 1: Data Capture</strong>
              </p>
              <p>All inbound leads originate from WordPress or Meta lead ads.</p>
            </li>
            <li>
              <p>
                <strong>Stage 2: Data Sync &amp; Segmentation</strong>
              </p>
              <p>
                Zapier ensures all entries include full metadata (name, contact
                info, interest, source).
              </p>
            </li>
            <li>
              <p>
                <strong>Stage 3: Automated Follow-Up</strong>
              </p>
              <p>
                Mailchimp automations deliver sequenced nurture emails based on
                lead type or campaign.
              </p>
            </li>
            <li>
              <p>
                <strong>Stage 4: Qualification</strong>
              </p>
              <p>
                Leads meeting predefined engagement or scoring thresholds are
                escalated for manual contact.
              </p>
            </li>
          </ul>
          <p>B2. DATA MANAGEMENT AND RETENTION</p>
          <ul>
            <li>
              <p>
                <strong>Centralize Lead Storage</strong>
              </p>
              <p>
                Consolidate all capture sources into one Google Sheet to reduce
                fragmentation.
              </p>
            </li>
            <li>
              <p>
                <strong>Maintain Data Quality</strong>
              </p>
              <p>
                Map and validate all form fields to ensure complete and uniform
                datasets.
              </p>
            </li>
            <li>
              <p>
                <strong>Track Source Attribution</strong>
              </p>
              <p>
                Implement UTM tracking or Meta Pixel for campaign-level
                performance.
              </p>
            </li>
            <li>
              <p>
                <strong>Segment for Precision</strong>
              </p>
              <p>
                Apply Mailchimp tags by campaign, product interest, or region.
              </p>
            </li>
            <li>
              <p>
                <strong>Automate Responsiveness</strong>
              </p>
              <p>
                Configure conditional automations for quick follow-ups based on
                lead scoring.
              </p>
            </li>
            <li>
              <p>
                <strong>Future AI Automation and Productivity Boost</strong>
              </p>
              <p>
                Deploy AI chat or pre-qualification bots for lead screening and
                scheduling.
              </p>
            </li>
          </ul>
        </article>
      </Container>
    </section>
  )
}

export default function XeniqPage() {
  return (
    <div className="relative overflow-hidden">
      <div className="relative isolate bg-gray-950 pb-24 text-white">
        <Gradient className="pointer-events-none absolute inset-0 opacity-80" />
        <div className="absolute inset-0 bg-[url(/images/pexels-diego-f-parra-33199-15129778.jpg)] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gray-950/50" />
        <Container className="relative">
          <Navbar />
          <div className="relative z-10 py-24 sm:py-32 lg:py-40">
            <Subheading dark>Xeniq Growth</Subheading>
            <Heading as="h1" dark className="mt-4 max-w-3xl">
              Prospecting lifecycle insights and tooling visibility
            </Heading>
            <Lead className="mt-6 max-w-2xl text-gray-200">
              Explore the full funnel journey from awareness through
              qualification, and review the underlying playbooks that power
              Xeniq&apos;s lead generation engine.
            </Lead>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="#xeniq-funnel">View Funnel Overview</Button>
              <Button href="#xeniq-strategy" variant="secondary">
                Read Strategy Summary
              </Button>
            </div>
          </div>
        </Container>
      </div>
      <main>
        <FunnelVisualization />
        <section className="bg-gray-50 py-16">
          <Container className="flex flex-col gap-6 text-sm text-gray-600 sm:text-base">
            <p>
              Need to coordinate the funnel build-out? Reach out to our team to
              explore implementation support and managed services.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/company#contact">Talk to AMARA</Button>
              <Link
                href="/faq"
                className="text-sm font-semibold text-slate-700 hover:text-slate-800"
              >
                Review common questions
              </Link>
            </div>
          </Container>
        </section>
        <StrategyDocument />
      </main>
      <Footer />
    </div>
  )
}

