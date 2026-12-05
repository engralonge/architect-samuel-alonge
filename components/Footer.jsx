import Link from "next/link";
import { company, contactDetails, navItems, socialLinks } from "@/data/site";
import ContactDetails from "@/components/ContactDetails";
import BrandMark from "@/components/BrandMark";
import { ArrowRight, AtSign } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-accl-ink text-white">
      <div className="mx-auto grid max-w-[1480px] gap-12 px-5 py-16 md:grid-cols-[1.2fr_0.7fr_1.1fr] md:px-8 lg:py-24">
        <div>
          <div className="mb-6 flex items-center gap-3 text-accl-warm"><BrandMark /><p className="text-xs uppercase tracking-[0.32em]">Crystal Stairs Ltd</p></div>
          <h2 className="max-w-xl font-display text-4xl leading-tight md:text-5xl">Architecture, project management and procurement — from brief to handover.</h2>
          <Link href="/contact" className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-accl-warm text-sm text-accl-warm hover:text-white">Discuss your project <ArrowRight size={18} aria-hidden="true" /></Link>
          <p className="mt-10 text-xs uppercase leading-6 tracking-[0.16em] text-white/60">{company.rcNumber} · ARCON {company.arcon} · ACAN {company.acan}</p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-white/60">Explore</p>
          <div className="grid gap-1 text-sm text-white/80">
            {navItems.map((item) => <Link key={item.href} href={item.href} className="flex min-h-11 items-center transition hover:text-accl-warm">{item.label}</Link>)}
          </div>
        </nav>

        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.24em] text-white/60">Contact</p>
          <div className="text-white/80"><ContactDetails /></div>
          <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em]">
            {socialLinks.map((item) => <a key={item.label} href={item.href} className="flex min-h-11 items-center gap-3 text-white/80 transition hover:text-accl-warm"><AtSign size={18} aria-hidden="true" />{item.label}</a>)}
            <a href={contactDetails.mapLink} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-white/80 transition hover:text-accl-warm">Directions</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-xs text-white/75 md:px-8">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Crystal Stairs Limited. All rights reserved.</span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
