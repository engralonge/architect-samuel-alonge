export default function BrandMark({ className = "" }) {
  return (
    <span aria-hidden="true" className={`grid h-11 w-11 place-items-center border border-current font-display text-lg font-semibold tracking-[0.04em] ${className}`}>CS</span>
  );
}
