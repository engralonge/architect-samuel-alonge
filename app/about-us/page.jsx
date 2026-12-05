import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import CredentialsStrip from "@/components/CredentialsStrip";
import ClientsStrip from "@/components/ClientsStrip";
import { company, partners } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("About | Crystal Stairs Ltd", "Crystal Stairs Ltd is an Abuja architecture, contract management and procurement consultancy, incorporated in 1999 and registered with ARCON and ACAN.", "/about-us");

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro eyebrow="About" title="Crystal Stairs Ltd" copy={company.tagline} />
      <section className="bg-white px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="section-label">Our story</p>
          <div>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">Creative design, sustainable procurement, local realities.</h2>
            {company.story.map((paragraph) => <p key={paragraph.slice(0, 24)} className="mt-6 max-w-3xl text-lg leading-8 text-accl-muted">{paragraph}</p>)}
          </div>
        </div>
      </section>
      <section className="bg-accl-paper px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-[1480px]">
          <p className="section-label">What we stand for</p>
          <div className="mt-10 grid gap-px bg-accl-line md:grid-cols-3">
            {company.principles.map((item, index) => (
              <article key={item.title} className="bg-white p-8">
                <span className="text-xs font-semibold uppercase tabular-nums tracking-[0.2em] text-accl-brick">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-12 font-display text-3xl leading-tight">{item.title}</h2>
                <p className="mt-5 leading-7 text-accl-muted">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="credentials" className="bg-accl-ink px-5 py-20 text-white md:px-8 lg:py-28">
        <div className="mx-auto max-w-[1480px]">
          <p className="section-label text-accl-warm">Credentials</p>
          <h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-5xl">Registered, regulated and professionally accountable.</h2>
          <div className="mt-12"><CredentialsStrip dark /></div>
        </div>
      </section>
      <section id="partners" className="bg-white px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.32fr_1fr]">
          <p className="section-label">Clients & partners</p>
          <div>
            <ClientsStrip />
            {partners.map((partner) => <div key={partner.name} className="mt-12 border-l-2 border-accl-brick pl-6"><h2 className="font-display text-3xl">{partner.name}</h2><p className="mt-3 max-w-2xl leading-7 text-accl-muted">{partner.note}</p></div>)}
            <div className="mt-12 flex flex-wrap gap-8 text-sm"><Link href="/people" className="inline-flex min-h-11 items-center border-b border-accl-brick text-accl-brick">Meet the team</Link><Link href="/projects" className="inline-flex min-h-11 items-center border-b border-accl-brick text-accl-brick">See our projects</Link></div>
          </div>
        </div>
      </section>
    </main>
  );
}
