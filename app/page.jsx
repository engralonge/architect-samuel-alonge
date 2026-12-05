import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroSlideshow from "@/components/HeroSlideshow";
import ProjectCard from "@/components/ProjectCard";
import CredentialsStrip from "@/components/CredentialsStrip";
import ClientsStrip from "@/components/ClientsStrip";
import ContactSection from "@/components/ContactSection";
import { company, featuredProjects, partners, processSteps, projects, services } from "@/data/site";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSlideshow />

      <section id="about" className="bg-white px-5 pb-20 pt-16 md:px-8 lg:pb-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <p className="section-label">About Crystal Stairs</p>
          <div>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">Design, procurement and project management under one practice.</h2>
            <p className="mt-8 max-w-3xl text-lg leading-8 text-accl-muted">{company.story[0]}</p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-accl-muted">{company.story[1]}</p>
            <Link href="/about-us" className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-accl-brick text-sm text-accl-brick">About the company <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-[1480px]"><CredentialsStrip /></div>
      </section>

      <section id="work" className="bg-accl-paper px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-[1480px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="section-label">Featured Projects</p>
              <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">From a 100,000-seat auditorium to regulatory headquarters.</h2>
            </div>
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 border-b border-accl-brick text-sm text-accl-brick">All {projects.length} projects <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, index) => <div key={project.slug} className={index === 0 ? "lg:col-span-2 lg:row-span-2" : ""}><ProjectCard project={project} featured={index === 0} /></div>)}
          </div>
        </div>
      </section>

      <section id="services" className="bg-accl-ink px-5 py-20 text-white md:px-8 lg:py-28">
        <div className="mx-auto max-w-[1480px]">
          <div className="max-w-3xl">
            <p className="section-label text-accl-warm">Services</p>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">One team from brief to handover.</h2>
          </div>
          <div className="mt-12 grid border border-white/15 md:grid-cols-2 lg:grid-cols-5">
            {services.map((service) => (
              <article key={service.slug} className="border-b border-white/15 p-7 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                <span className="text-xs font-semibold uppercase tabular-nums tracking-[0.2em] text-accl-warm">{service.number}</span>
                <h3 className="mt-10 font-display text-2xl leading-tight">{service.title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/75">{service.copy}</p>
              </article>
            ))}
          </div>
          <Link href="/services" className="mt-10 inline-flex min-h-11 items-center gap-3 border-b border-accl-warm text-sm text-accl-warm hover:text-white">Our services in detail <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.32fr_1fr]">
          <p className="section-label">Clients</p>
          <div>
            <h2 className="max-w-3xl font-display text-4xl leading-tight md:text-5xl">Trusted by public institutions, healthcare providers and faith organisations.</h2>
            <div className="mt-10"><ClientsStrip /></div>
            <p className="mt-8 max-w-3xl text-sm leading-7 text-accl-muted">{partners[0].note}</p>
          </div>
        </div>
      </section>

      <section className="bg-accl-paper px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.32fr_1fr]">
          <p className="section-label">How we work</p>
          <ol className="grid gap-0 border-t border-accl-line">
            {processSteps.map((step, index) => (
              <li key={step.title} className="grid gap-5 border-b border-accl-line py-8 md:grid-cols-[90px_0.45fr_1fr]">
                <span className="font-sans text-3xl font-light tabular-nums text-accl-brick">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="leading-8 text-accl-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactSection />
    </main>
  );
}
