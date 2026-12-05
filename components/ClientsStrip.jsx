import { clients } from "@/data/site";

export default function ClientsStrip() {
  return (
    <ul className="grid border-t border-accl-line md:grid-cols-2 lg:grid-cols-3" aria-label="Clients">
      {clients.map((client) => (
        <li key={client} className="flex min-h-24 items-center border-b border-accl-line py-5 pr-6 font-display text-2xl leading-snug md:text-[1.7rem]">{client}</li>
      ))}
    </ul>
  );
}
