import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { processSteps, services } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Services | Crystal Stairs Ltd", "Pre-contract services, architectural design, contract management and procurement, project management and interiors from Crystal Stairs Ltd, Abuja.", "/services");

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro eyebrow="Services" title="Architecture, procurement and project management." copy="Our services cover the full life of a building project — from the first brief and economic survey to contract award, site meetings and handover." />
      <section className="bg-accl-paper px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.slug} id={service.slug} className="border border-accl-line bg-white p-8 md:p-10">
              <span className="text-xs font-semibold uppercase tabular-nums tracking-[0.2em] text-accl-brick">{service.number}</span>
              <h2 className="mt-10 font-display text-3xl leading-tight md:text-4xl">{service.title}</h2>
              <p className="mt-6 leading-8 text-accl-muted">{service.copy}</p>
              <ul className="mt-8 grid gap-3 border-t border-accl-line pt-6 text-sm leading-6 text-accl-ink">
                {service.points.map((point) => <li key={point} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-accl-brick" />{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.32fr_1fr]">
          <p className="section-label">How we work</p>
          <ol className="grid gap-0 border-t border-accl-line">
            {processSteps.map((step, index) => (
              <li key={step.title} className="grid gap-5 border-b border-accl-line py-8 md:grid-cols-[90px_0.45fr_1fr]">
                <span className="font-sans text-3xl font-light tabular-nums text-accl-brick">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="text-xl font-semibold">{step.title}</h2>
                <p className="leading-8 text-accl-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto mt-16 flex max-w-[1480px] flex-wrap items-center justify-between gap-8 border-t border-accl-line pt-10"><p className="max-w-2xl font-display text-3xl md:text-4xl">Need design, procurement or project-management support?</p><Link href="/contact" className="inline-flex min-h-11 items-center border-b border-accl-brick text-accl-brick">Contact us</Link></div>
      </section>
    </main>
  );
}
