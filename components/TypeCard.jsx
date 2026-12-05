// Typographic stand-in for projects without publishable imagery. Intentional, not a placeholder.
export default function TypeCard({ project, large = false }) {
  return (
    <div className={`relative flex h-full w-full flex-col justify-end overflow-hidden bg-accl-slate p-6 text-white md:p-8 ${large ? "min-h-[320px]" : "min-h-[240px]"}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "linear-gradient(#c6a978 1px, transparent 1px), linear-gradient(90deg, #c6a978 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
      <div className="relative">
        <p className="mb-4 text-[11px] uppercase tracking-[0.24em] text-accl-warm">{project.type || project.sector}</p>
        <p className={`font-display leading-[1.02] ${large ? "text-5xl md:text-6xl" : "text-4xl"}`}>{project.title}</p>
        <p className="mt-4 text-sm text-white/75">{[project.location, project.year].filter(Boolean).join(" · ")}</p>
      </div>
    </div>
  );
}
