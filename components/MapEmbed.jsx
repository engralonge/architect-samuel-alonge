import { contactDetails } from "@/data/site";

export default function MapEmbed({ className = "" }) {
  return (
    <figure className={className}>
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-accl-line bg-accl-paper md:aspect-[16/10]">
        <iframe
          title="Map showing the Crystal Stairs Ltd office in Jabi District, Abuja"
          src={contactDetails.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-3 text-sm text-accl-muted">
        <span>{contactDetails.address}</span>
        <a className="text-accl-brick underline-offset-4 hover:underline" href={contactDetails.mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </figcaption>
    </figure>
  );
}
