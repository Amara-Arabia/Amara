import { AnimatedNumber } from '@/components/animated-number'
import { Button } from '@/components/button'
import { Container } from '@/components/container'
import { Footer } from '@/components/footer'
import { GradientPearl } from '@/components/gradient'
import { Navbar } from '@/components/navbar'
import { Heading, Lead, Subheading } from '@/components/text'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Amara coordinates company setup, residency, banking, and relocation for founders and executives entering the United Arab Emirates.',
}

function Header() {
  return (
    <Container id="about" className="mt-16">
      <Heading as="h1">Coordinating your UAE life and business.</Heading>
      <Lead className="mt-6 max-w-3xl">
        Amara is a commercial concierge service that helps founders, executives,
        and families coordinate the practical side of life and business in the
        UAE — from company setup and banking to everyday logistics and
        specialist professional services.
      </Lead>
      <section className="mt-16 grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
        <div className="max-w-lg">
          <h2 className="text-2xl font-medium tracking-tight">Our mission</h2>
          <p className="mt-6 text-sm/6 text-gray-600">
            At Amara, our mission is to remove friction for people building a
            life or business in the United Arab Emirates. We sit between our
            clients, vetted concierge contractors, and specialist professional
            service providers to make sure every moving part is coordinated,
            documented, and delivered on time.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            We believe that good coordination is a professional discipline. We
            take the time to understand each client&apos;s situation, map their
            obligations and priorities, and then quietly keep everything moving
            — so they can focus on decisions instead of chasing paperwork,
            approvals, and follow-ups. Our role is to bring clarity, continuity,
            and calm to what is usually a stressful, fragmented process.
          </p>
        </div>
        <div className="pt-20 lg:row-span-2 lg:-mr-16 xl:mr-auto">
          <div className="-mx-8 grid grid-cols-2 gap-4 sm:-mx-16 sm:grid-cols-4 lg:mx-0 lg:grid-cols-2 lg:gap-4 xl:gap-8">
            <div className="aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
              <img
                alt=""
                src="/company/1.jpg"
                className="block size-full object-cover"
              />
            </div>
            <div className="-mt-8 aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 lg:-mt-32">
              <img
                alt=""
                src="/company/2.jpg"
                className="block size-full object-cover"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
              <img
                alt=""
                src="/company/3.jpg"
                className="block size-full object-cover"
              />
            </div>
            <div className="-mt-8 aspect-square overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10 lg:-mt-32">
              <img
                alt=""
                src="/company/4.jpg"
                className="block size-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="max-lg:mt-16 lg:col-span-1">
          <Subheading>The numbers</Subheading>
          <hr className="mt-6 border-t border-gray-200" />
          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            <div className="flex flex-col gap-y-2 border-b border-dotted border-gray-200 pb-4">
              <dt className="text-sm/6 text-gray-600">Client engagements</dt>
              <dd className="order-first text-6xl font-medium tracking-tight">
                <AnimatedNumber start={20} end={75} />
              </dd>
            </div>
            <div className="flex flex-col gap-y-2 border-b border-dotted border-gray-200 pb-4">
              <dt className="text-sm/6 text-gray-600">Service partners</dt>
              <dd className="order-first text-6xl font-medium tracking-tight">
                <AnimatedNumber start={10} end={30} />
              </dd>
            </div>
            <div className="flex flex-col gap-y-2 max-sm:border-b max-sm:border-dotted max-sm:border-gray-200 max-sm:pb-4">
              <dt className="text-sm/6 text-gray-600">Projects coordinated</dt>
              <dd className="order-first text-6xl font-medium tracking-tight">
                <AnimatedNumber start={80} end={150} />
              </dd>
            </div>
            <div className="flex flex-col gap-y-2">
              <dt className="text-sm/6 text-gray-600">Hours saved for clients</dt>
              <dd className="order-first text-6xl font-medium tracking-tight">
                <AnimatedNumber start={1500} end={2500} />
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </Container>
  )
}

function Person({
  name,
  description,
  img,
}: {
  name: string
  description: string
  img: string
}) {
  return (
    <li className="flex items-center gap-4">
      <img alt="" src={img} className="size-12 rounded-full" />
      <div className="text-sm/6">
        <h3 className="font-medium">{name}</h3>
        <p className="text-gray-500">{description}</p>
      </div>
    </li>
  )
}

function Team() {
  return (
    <Container id="team" className="mt-32">
      <Subheading>Meet the team</Subheading>
      <Heading as="h3" className="mt-2">
        A small team focused on coordination and clarity.
      </Heading>
      <Lead className="mt-6 max-w-3xl">
        Amara is led by a lean, hands-on team with experience across accounting,
        operations, and service design — supported by a growing network of
        concierge contractors and specialist professional partners in the UAE.
      </Lead>
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="max-w-lg">
          <p className="text-sm/6 text-gray-600">
            Amara was created after seeing how difficult it is for founders and
            professionals to keep track of all the moving parts involved in
            relocating, setting up, and running operations in the UAE. Licences,
            visas, banking, regulatory filings, personal admin, and local
            service providers all sit in different systems, owned by different
            people, with no one responsible for the full picture.
          </p>
          <p className="mt-8 text-sm/6 text-gray-600">
            Our role is to sit in the middle — between clients, concierge
            contractors, and specialist providers — and quietly coordinate the
            work. Eben focuses on the service-provider and &quot;supply&quot;
            side, Georgia leads the client-facing &quot;demand&quot; side, and
            Nic acts as Senior Advisor and Strategic Operations Manager to keep
            everyone aligned, accountable, and on track to meet the obligations
            we commit to on behalf of our clients.
          </p>
          <div className="mt-6">
            <Button className="w-full sm:w-auto" href="#careers">
              Work with us
            </Button>
          </div>
        </div>
        <div className="max-lg:order-first max-lg:max-w-lg">
          <div className="aspect-3/2 overflow-hidden rounded-xl shadow-xl outline-1 -outline-offset-1 outline-black/10">
            <img
              alt=""
              src="/company/5.jpg"
              className="block size-full object-cover"
            />
          </div>
        </div>
      </div>
      <Subheading as="h3" className="mt-24">
        The core team & extended network
      </Subheading>
      <hr className="mt-6 border-t border-gray-200" />
      <ul
        role="list"
        className="mx-auto mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        <Person
          name="Eben Johansen"
          description="Founder & CEO, Service Provider Lead"
          img="/team/michael-foster.jpg"
        />
        <Person
          name="Georgia"
          description="Client Concierge Lead & Demand-Side Manager"
          img="/team/dries-vincent.jpg"
        />
        <Person
          name="Nic Lanham"
          description="Senior Advisor & Strategic Operations Manager"
          img="/team/celeste-vandermark.jpg"
        />
        <Person
          name="Concierge Contractor Network"
          description="On-the-ground support across Abu Dhabi & Dubai"
          img="/team/courtney-henry.jpg"
        />
        <Person
          name="Professional Service Partners"
          description="Legal, tax, accounting, PRO, and compliance specialists"
          img="/team/marcus-eldridge.jpg"
        />
        <Person
          name="Relocation & Lifestyle Partners"
          description="Housing, schooling, travel, and lifestyle coordination"
          img="/team/whitney-francis.jpg"
        />
        <Person
          name="Research & Knowledge Team"
          description="Guides, case studies, and regulatory insights on the UAE"
          img="/team/leonard-krasner.jpg"
        />
        <Person
          name="Digital Operations Support"
          description="Systems, workflows, and documentation for smooth delivery"
          img="/team/nolan-sheffield.jpg"
        />
        <Person
          name="Future Team Members"
          description="Concierge contractors and partner coordinators we are recruiting"
          img="/team/emily-selman.jpg"
        />
      </ul>
    </Container>
  )
}

function Investors() {
  return (
    <Container className="mt-32">
      <Subheading>Partners & network</Subheading>
      <Heading as="h3" className="mt-2">
        Supported by experienced professionals.
      </Heading>
      <Lead className="mt-6 max-w-3xl">
        Amara is built on relationships. We collaborate with a curated network
        of professional firms and independent specialists who share our standard
        for reliability, clear communication, and client care in the UAE.
      </Lead>
      <Subheading as="h3" className="mt-24">
        Professional firms
      </Subheading>
      <hr className="mt-6 border-t border-gray-200" />
      <ul
        role="list"
        className="mx-auto mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2"
      >
        <li>
          <img
            alt="Remington Schwartz"
            src="/investors/remington-schwartz.svg"
            className="h-14"
          />
          <p className="mt-6 max-w-lg text-sm/6 text-gray-500">
            Our legal and corporate-services partners help clients navigate
            company formation, commercial contracts, and local regulatory
            frameworks across the UAE. Through these relationships, we are able
            to offer coordinated support rather than sending clients to manage
            each firm independently.
          </p>
        </li>
        <li>
          <img alt="Deccel" src="/investors/deccel.svg" className="h-14" />
          <p className="mt-6 max-w-lg text-sm/6 text-gray-500">
            Our financial and accounting partners provide expertise in banking,
            tax, and compliance — from opening accounts and maintaining proper
            records to understanding how UAE rules interact with a client&apos;s
            home jurisdiction. Amara coordinates the work so clients receive a
            single, joined-up experience.
          </p>
        </li>
      </ul>
      <Subheading as="h3" className="mt-24">
        Individual advisors & specialists
      </Subheading>
      <hr className="mt-6 border-t border-gray-200" />
      <ul
        role="list"
        className="mx-auto mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        <Person
          name="Kristin Watson"
          description="Cross-border legal & structuring advisor"
          img="/individual-investors/kristin-watson.jpg"
        />
        <Person
          name="Emma Dorsey"
          description="Accounting and tax compliance specialist"
          img="/individual-investors/emma-dorsey.jpg"
        />
        <Person
          name="Alicia Bell"
          description="Relocation and lifestyle consultant"
          img="/individual-investors/alicia-bell.jpg"
        />
        <Person
          name="Jenny Wilson"
          description="Banking and financial services liaison"
          img="/individual-investors/jenny-wilson.jpg"
        />
        <Person
          name="Anna Roberts"
          description="People, culture, and HR advisory"
          img="/individual-investors/anna-roberts.jpg"
        />
        <Person
          name="Benjamin Russel"
          description="Operations, systems, and process improvement"
          img="/individual-investors/benjamin-russel.jpg"
        />
      </ul>
    </Container>
  )
}

function Testimonial() {
  return (
    <div className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-3xl sm:aspect-5/4 lg:aspect-3/4">
      <img
        alt=""
        src="/amara/EbenJohansen.webp"
        className="absolute inset-0 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl bg-linear-to-t from-black from-10% to-75% ring-1 ring-gray-950/10 ring-inset lg:from-25%"
      />
      <figure className="relative p-10">
        <blockquote>
          <p className="relative text-xl/7 text-white before:absolute before:-translate-x-full before:content-['“'] after:absolute after:content-['”']">
            Amara aims to keep every moving to keep your relocation or setup on track —
            visas, banking, housing, and the small things you didn&apos;t even know you needed to ask about.            
          </p>
        </blockquote>
        <figcaption className="mt-6 border-t border-white/20 pt-6">
          <p className="text-sm/6 font-medium text-white">Eben Johansen</p>
          <p className="text-sm/6 font-medium">
          <span className="bg-linear-to-r from-[#E4D0A7] from-28% via-[#876542] via-70% to-[#AF8B60] bg-clip-text text-transparent">
              Founder &amp; CEO, Amara
            </span>
          </p>
        </figcaption>
      </figure>
    </div>
  )
}

function Careers() {
  return (
    <Container id="careers" className="my-32">
      <Subheading>Careers</Subheading>
      <Heading as="h3" className="mt-2">
        Join our concierge and partner network.
      </Heading>
      <Lead className="mt-6 max-w-3xl">
        We work with a mix of core team members, freelance concierge
        contractors, and specialist partners — primarily in the UAE, with some
        roles that can be delivered remotely. If you care about follow-through,
        clear communication, and operational excellence, we&apos;d like to hear
        from you.
      </Lead>
      <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-[1fr_24rem]">
        <div className="lg:max-w-2xl">
          <Subheading as="h3">Open positions</Subheading>
          <div>
            <table className="w-full text-left">
              <colgroup>
                <col className="w-2/3" />
                <col className="w-1/3" />
                <col className="w-0" />
              </colgroup>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Location</th>
                  <th scope="col">Read more</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="colgroup" colSpan={3} className="px-0 pt-10 pb-0">
                    <div className="-mx-4 rounded-lg bg-gray-50 px-4 py-3 text-sm/6 font-semibold">
                      Concierge &amp; Client Services
                    </div>
                  </th>
                </tr>
                <tr className="border-b border-dotted border-gray-200 text-sm/6 font-normal">
                  <td className="px-0 py-4">
                    Concierge Contractor (Freelance)
                  </td>
                  <td className="px-0 py-4 text-gray-600">
                    Abu Dhabi / Dubai
                  </td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
                <tr className="border-b border-dotted border-gray-200 text-sm/6 font-normal">
                  <td className="px-0 py-4">
                    Client Concierge &amp; Engagement Specialist
                  </td>
                  <td className="px-0 py-4 text-gray-600">Hybrid, UAE</td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
                <tr className="text-sm/6 font-normal">
                  <td className="px-0 py-4">
                    Relocation &amp; Lifestyle Coordinator (Associate)
                  </td>
                  <td className="px-0 py-4 text-gray-600">Hybrid, UAE</td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
                <tr>
                  <th scope="colgroup" colSpan={3} className="px-0 pt-5 pb-0">
                    <div className="-mx-4 rounded-lg bg-gray-50 px-4 py-3 text-sm/6 font-semibold">
                      Operations &amp; Partnerships
                    </div>
                  </th>
                </tr>
                <tr className="border-b border-dotted border-gray-200 text-sm/6 font-normal">
                  <td className="px-0 py-4">
                    Partner Success &amp; Service Provider Coordinator
                  </td>
                  <td className="px-0 py-4 text-gray-600">Hybrid, UAE</td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
                <tr className="border-b border-dotted border-gray-200 text-sm/6 font-normal">
                  <td className="px-0 py-4">
                    Operations &amp; Scheduling Assistant
                  </td>
                  <td className="px-0 py-4 text-gray-600">Remote / UAE</td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
                <tr className="text-sm/6 font-normal">
                  <td className="px-0 py-4">
                    Research &amp; Content Associate (Guides &amp; Case Studies)
                  </td>
                  <td className="px-0 py-4 text-gray-600">Remote</td>
                  <td className="px-0 py-4 text-right">
                    <Button variant="outline" href="#">
                      View listing
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <Testimonial />
      </div>
    </Container>
  )
}

export default function Company() {
  return (
    <main className="overflow-hidden">
      <GradientPearl />
      <Container>
        <Navbar />
      </Container>
      <Header />
      <Team />
      <Investors />
      <Careers />
      <Footer />
    </main>
  )
}
