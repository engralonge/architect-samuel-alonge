import { credentials } from "@/data/site";

export default function CredentialsStrip({ dark = false }) {
  return (
    <dl className={`grid gap-px md:grid-cols-2 lg:grid-cols-4 ${dark ? "bg-white/15" : "bg-accl-line"}`}>
      {credentials.map((item) => (
        <div key={item.label} className={`p-6 ${dark ? "bg-accl-ink" : "bg-white"}`}>
          <dt className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${dark ? "text-accl-warm" : "text-accl-brick"}`}>{item.label}</dt>
          <dd className="mt-4 font-display text-3xl tabular-nums lining-nums">{item.value}</dd>
          <dd className={`mt-2 text-sm leading-6 ${dark ? "text-white/70" : "text-accl-muted"}`}>{item.note}</dd>
        </div>
      ))}
    </dl>
  );
}
