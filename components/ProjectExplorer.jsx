"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, projectSectors } from "@/data/site";
import ProjectCard from "@/components/ProjectCard";

const PAGE_SIZE = 9;
const sectors = projectSectors.filter((sector) => sector === "All" || projects.some((project) => project.sector === sector));

export default function ProjectExplorer() {
  const [sector, setSector] = useState("All");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const filtered = projects.filter((project) => sector === "All" || project.sector === sector);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-accl-line pb-6">
        <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
          {sectors.map((item) => <button key={item} type="button" aria-pressed={sector === item} onClick={() => { setSector(item); setLimit(PAGE_SIZE); }} className={`min-h-11 rounded-full border px-5 py-3 text-sm transition-colors ${sector === item ? "border-accl-ink bg-accl-ink text-white" : "border-accl-line bg-white text-accl-ink hover:border-accl-brick"}`}>{item === "Concepts" ? "Design concepts" : item}</button>)}
        </div>
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-accl-muted">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      </div>
      {sector === "Concepts" ? <p className="mt-8 max-w-3xl leading-7 text-accl-muted">Design concepts are studio proposals shown to illustrate our design approach.</p> : null}
      <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, limit).map((project, index) => <div key={project.slug} className={index === 0 && sector === "All" ? "md:col-span-2" : ""}><ProjectCard project={project} featured={index === 0 && sector === "All"} headingLevel={2} priority={index === 0} /></div>)}
      </div>
      {filtered.length > limit ? <div className="mt-12 text-center"><button type="button" onClick={() => setLimit((value) => value + PAGE_SIZE)} className="border border-accl-ink px-7 py-4 text-sm transition hover:bg-accl-ink hover:text-white">Show more projects</button></div> : null}
      <div className="mt-16 border-t border-accl-line pt-10"><Link href="/contact" className="border-b border-accl-brick pb-2 text-sm text-accl-brick">Discuss a project with us</Link></div>
    </>
  );
}
