import ProjectExplorer from "@/components/ProjectExplorer";
import PageIntro from "@/components/PageIntro";
import { projects } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Projects | Crystal Stairs Ltd", "Worship, public, healthcare, commercial and residential projects handled by Crystal Stairs Ltd, plus selected design concepts.", "/projects");

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro eyebrow="Projects" title="Projects handled and participated in by our team." copy={`${projects.filter((project) => !project.concept).length} projects across Nigeria — from the Dunamis Glory Dome to regulatory headquarters — and a selection of studio design concepts.`} />
      <section className="bg-white px-5 py-10 md:px-8 lg:py-16" aria-label="Project portfolio">
        <div className="mx-auto max-w-[1480px]"><ProjectExplorer /></div>
      </section>
    </main>
  );
}
