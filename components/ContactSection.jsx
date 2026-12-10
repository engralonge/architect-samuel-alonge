import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import ContactDetails from "@/components/ContactDetails";
import { contactDetails } from "@/data/site";

export default function ContactSection({ id = "contact", headingLevel = 2, title = "Tell us about your project." }) {
  const Heading = `h${headingLevel}`;
  return (
    <section id={id} className="bg-white px-5 py-20 md:px-8 lg:py-28">
      <div className="mx-auto grid max-w-[1480px] gap-12 lg:grid-cols-[0.86fr_1fr]">
        <div>
          <p className="section-label">Contact</p>
          <Heading className="mt-5 font-display text-4xl leading-tight md:text-6xl">{title}</Heading>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-accl-muted">Call our office, send an email to {contactDetails.email}, or continue the conversation on WhatsApp. The form prepares a ready-to-send brief addressed to that same address.</p>
          <div className="mt-8"><ContactDetails /></div>
        </div>
        <Suspense fallback={<div className="min-h-[560px]" aria-hidden="true" />}><ContactForm /></Suspense>
      </div>
    </section>
  );
}
