import { Link } from "@tanstack/react-router";
import logoImg from "@/assets/fasal-mitra-logo.png";

export function Logo({
  size = 44,
  withWordmark = true,
  to = "/",
  inverted = false,
}: {
  size?: number;
  withWordmark?: boolean;
  to?: string;
  inverted?: boolean;
}) {
  return (
    <Link to={to} className="flex items-center gap-3">
      <img
        src={logoImg}
        alt="Fasal Mitra logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-xl object-cover ring-1 ring-border/60 shadow-sm"
      />
      {withWordmark && (
        <span className="leading-tight">
          <span
            className={
              inverted
                ? "block font-display text-lg font-bold text-primary-foreground"
                : "block font-display text-lg font-bold text-foreground"
            }
          >
            Fasal Mitra
          </span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            Har Kisan Ka Saath
          </span>
        </span>
      )}
    </Link>
  );
}
