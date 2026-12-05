import Link from "next/link";
import { notFound } from "next/navigation";
import NativeImage from "@/components/NativeImage";
import ProjectCard from "@/components/ProjectCard";
import ProjectFacts from "@/components/ProjectFacts";
import ProjectGallery from "@/components/ProjectGallery";
import TypeCard from "@/components/TypeCard";
import { projects } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata(`${project.title} | Crystal Stairs Ltd`, project.summary, `/projects/${project.slug}`);
}
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const [photo, ...rest] = project.images;
  const meta = [["Location", project.location], [project.period ? "Period" : "Year", project.period || project.year], ["Client", project.client], ["Status", project.status]].filter(([, value]) => value);
  const sameSector = projects.filter((item) => item.slug !== slug && item.sector === project.sector);
  const related = [...sameSector, ...projects.filter((item) => item.slug !== slug && item.featured && item.sector !== project.sector)].slice(0, 3);
  const enquiryHref = `/contact?project=${encodeURIComponent(project.slug)}#contact`;
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="bg-accl-ink px-5 pb-12 pt-32 text-white md:px-8">
        <div className="mx-auto max-w-[1480px]">
          <Link href="/projects" className="inline-flex min-h-11 items-center text-sm text-accl-warm hover:text-white">All projects</Link>
          <p className="mt-8 text-xs uppercase tracking-[0.14em] text-accl-warm">{project.concept ? "Design concept" : project.sector}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight md:text-7xl">{project.title}</h1>
          {meta.length ? <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">{meta.map(([label, value]) => <div key={label}><dt className="text-xs uppercase text-white/70">{label}</dt><dd className="mt-2 text-sm">{value}</dd></div>)}</dl> : null}
          <div className="mt-10">
            {photo ? <NativeImage src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={`(max-width: ${photo.width}px) 100vw, ${photo.width}px`} quality={82} priority fetchPriority="high" className="ml-auto" /> : <div className="ml-auto max-w-3xl"><TypeCard project={project} large /></div>}
          </div>
        </div>
      </section>
      <section className="bg-accl-paper px-5 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div className="order-2 pt-12 lg:order-1 lg:pt-16">
            <p className="section-label">Project overview</p>
            <h2 className="mt-5 font-display text-3xl md:text-4xl">{project.concept ? "About this concept" : "About the project"}</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-accl-muted">{project.summary}</p>
            {project.role || project.scope ? <div className="mt-12 border-t border-accl-line pt-8">
              <h2 className="font-display text-3xl">Our role</h2>
              <dl className="mt-6 grid gap-5">
                {project.role ? <div><dt className="text-sm text-accl-muted">Role</dt><dd className="mt-1 text-lg">{project.role}</dd></div> : null}
                {project.scope ? <div><dt className="text-sm text-accl-muted">Scope</dt><dd className="mt-1 max-w-3xl leading-8">{project.scope}</dd></div> : null}
              </dl>
            </div> : null}
            {project.concept ? <p className="mt-10 max-w-3xl text-sm leading-7 text-accl-muted">Design concepts are studio proposals shown to illustrate our design approach.</p> : null}
            <Link href={enquiryHref} className="mt-10 inline-block bg-accl-ink px-6 py-4 text-sm text-white hover:bg-accl-brick">Make an enquiry</Link>
          </div>
          <div className="order-1 -mt-6 self-start lg:order-2"><ProjectFacts project={project} /></div>
        </div>
      </section>
      {rest.length ? <section className="bg-white px-5 py-16 md:px-8 md:py-24"><div className="mx-auto max-w-[1480px]"><h2 className="mb-10 font-display text-4xl">Gallery</h2><ProjectGallery images={project.images} title={project.title} /></div></section> : null}
      {related.length ? <section className="bg-accl-paper px-5 py-16 md:px-8"><div className="mx-auto max-w-[1480px]"><h2 className="mb-10 font-display text-4xl">Related projects</h2><div className="grid gap-6 md:grid-cols-3">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div></div></section> : null}
      <section className="bg-accl-paper px-5 py-16 md:px-8"><div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-8 border-t border-accl-line pt-10"><h2 className="max-w-2xl font-display text-3xl md:text-4xl">Planning a similar project?</h2><Link href={enquiryHref} className="inline-flex min-h-11 items-center border-b border-accl-brick text-accl-brick">Talk to Crystal Stairs</Link></div></section>
    </main>
  );
}
