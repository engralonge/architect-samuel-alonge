import Image from "next/image";
import Link from "next/link";
import TypeCard from "@/components/TypeCard";

export default function ProjectCard({ project, featured = false, headingLevel = 3, priority = false }) {
  const Heading = `h${headingLevel}`;
  const photo = project.images?.[0];
  return (
    <article className="group h-full overflow-hidden bg-white">
      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
        <div className={`relative w-full overflow-hidden bg-accl-paper ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          {photo ? <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            quality={80}
            sizes={featured ? "(max-width: 767px) calc(100vw - 40px), (max-width: 1480px) 64vw, 940px" : "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 50vw, 470px"}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02] group-hover:opacity-90 motion-reduce:transform-none"
          /> : <TypeCard project={project} large={featured} />}
          <span className="absolute left-4 top-4 bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-accl-ink">{project.concept ? "Design concept" : project.sector}</span>
        </div>
        <div className="flex flex-1 flex-col border-x border-b border-accl-line p-5">
          <div className="flex items-start justify-between gap-4">
            <Heading className="font-display text-2xl leading-tight">{project.title}</Heading>
            {project.year ? <span className="text-xs uppercase tracking-[0.18em] text-accl-muted">{project.year}</span> : null}
          </div>
          <p className="mt-3 text-sm text-accl-muted">{project.concept ? project.type : [project.location, project.client].filter(Boolean).join(" · ")}</p>
          {project.role && featured ? <p className="mt-3 text-sm text-accl-ink">{project.role}</p> : null}
        </div>
      </Link>
    </article>
  );
}
