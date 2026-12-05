import { people } from "@/data/site";

function initials(name) {
  const parts = name.split(" ");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

export default function TeamGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {people.map((person) => (
        <article key={person.name} className="flex flex-col border border-accl-line bg-white">
          <div aria-hidden="true" className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-accl-slate">
            <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(#c6a978 1px, transparent 1px), linear-gradient(90deg, #c6a978 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
            <span className="relative font-display text-7xl tracking-[0.06em] text-accl-warm">{initials(person.name)}</span>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accl-brick">{person.role}</p>
            <h2 className="mt-3 font-display text-3xl leading-tight">{person.name}</h2>
            <p className="mt-2 text-sm text-accl-muted">{person.profession}</p>
            <ul className="mt-6 grid gap-2 border-t border-accl-line pt-5 text-sm leading-6 text-accl-muted">
              {person.memberships.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
