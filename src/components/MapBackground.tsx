import indiaMap from "@/assets/india-map.png";

/**
 * Decorative India-map watermark used behind every screen.
 * Kept very low opacity so it enriches the surface without fighting content.
 */
export function MapBackground({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className={
          tone === "dark"
            ? "absolute inset-0 bg-hero"
            : "absolute inset-0 bg-background"
        }
      />
      <div className="absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 animate-float">
        <img
          src={indiaMap}
          alt=""
          width={1024}
          height={1024}
          loading="lazy"
          className="h-full w-full object-contain opacity-15"
        />
      </div>
      <div className="absolute -left-32 -top-32 h-[46vmin] w-[46vmin] rounded-full bg-leaf/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-24 h-[52vmin] w-[52vmin] rounded-full bg-gold/15 blur-3xl" />
    </div>
  );
}
