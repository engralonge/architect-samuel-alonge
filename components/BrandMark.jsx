import Image from "next/image";

// Full Crystal Stairs Ltd lockup, supplied by the owner Dec 2026 (1048 x 363 original; outer white margin trimmed to 14px around the artwork, 977 x 289).
// The white background is kept on purpose: it acts as a plate on the dark header and footer.
export default function BrandMark({ className = "", priority = false }) {
  return (
    <Image
      src="/images/crystal-stairs-logo.png"
      alt="Crystal Stairs Ltd"
      width={977}
      height={289}
      priority={priority}
      quality={95}
      sizes="(max-width: 640px) 150px, 210px"
      className={`block h-14 w-auto md:h-[4.5rem] ${className}`}
    />
  );
}
