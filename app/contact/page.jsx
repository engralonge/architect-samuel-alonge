import PageIntro from "@/components/PageIntro";
import ContactSection from "@/components/ContactSection";
import MapEmbed from "@/components/MapEmbed";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("Contact | Crystal Stairs Ltd", "Contact Crystal Stairs Ltd at 1 Audu Ogbe Street, Off Mike Akhigbe Way, Jabi District, Abuja — +234 905 000 0040.", "/contact");

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro eyebrow="Contact" title="Visit, call or write to us." copy="Our office is in Jabi District, Abuja." />
      <ContactSection title="Start a project enquiry." />
      <section className="bg-accl-paper px-5 py-20 md:px-8 lg:py-28" aria-labelledby="office-title">
        <div className="mx-auto grid max-w-[1480px] gap-10 lg:grid-cols-[0.32fr_1fr]">
          <div><p className="section-label">Office</p><h2 id="office-title" className="mt-5 font-display text-4xl">Jabi District, Abuja</h2></div>
          <MapEmbed />
        </div>
      </section>
    </main>
  );
}
