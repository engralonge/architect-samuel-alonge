import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import TeamGrid from "@/components/TeamGrid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Team | Crystal Stairs Ltd", "Meet the architects and project professionals of Crystal Stairs Ltd, led by Practice Lead Arc. Samuel Akins Alonge.", "/people");

export default function PeoplePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro eyebrow="Team" title="Architects and project professionals." copy="A multidisciplinary team with specialties in design, construction management, procurement and practice management." />
      <section className="bg-accl-paper px-5 py-20 md:px-8 lg:py-28">
        <div className="mx-auto max-w-[1480px]">
          <TeamGrid />
          <div className="mt-16 flex flex-wrap items-center justify-between gap-8 border-t border-accl-line pt-10"><p className="max-w-2xl font-display text-3xl md:text-4xl">Work with our team.</p><Link href="/contact" className="inline-flex min-h-11 items-center border-b border-accl-brick text-accl-brick">Contact us</Link></div>
        </div>
      </section>
    </main>
  );
}
