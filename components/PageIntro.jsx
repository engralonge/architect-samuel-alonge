export default function PageIntro({ eyebrow, title, copy, children }) {
  return (
    <section className="relative overflow-hidden bg-accl-ink px-5 pb-16 pt-36 text-white md:px-8 md:pb-24 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "linear-gradient(#c6a978 1px, transparent 1px), linear-gradient(90deg, #c6a978 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
      <div className="relative mx-auto max-w-[1480px]">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accl-warm">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl font-display text-5xl leading-[1.02] md:text-7xl">{title}</h1>
        {copy ? <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">{copy}</p> : null}
        {children}
      </div>
    </section>
  );
}
