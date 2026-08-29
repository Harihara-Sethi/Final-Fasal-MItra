import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Status = "safe" | "attention" | "caution" | "urgent";

const statusStyles: Record<Status, string> = {
  safe: "bg-safe/12 text-safe border-safe/30",
  attention: "bg-attention/18 text-earth border-attention/40",
  caution: "bg-caution/15 text-caution border-caution/35",
  urgent: "bg-urgent/12 text-urgent border-urgent/30",
};

export function StatusPill({
  status,
  children,
}: {
  status: Status;
  children?: ReactNode;
}) {
  const defaultLabel = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
        statusStyles[status],
      )}
    >
      <span className="h-2 w-2 rounded-full bg-current" />
      {children ?? defaultLabel}
    </span>
  );
}

export function Card({
  children,
  className,
  interactive,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={cn("surface p-5 sm:p-6", interactive && "lift", className)}>
      {children}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function Btn({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "gold" | "ghost" | "outline";
}) {
  const variants = {
    primary:
      "bg-primary text-primary-foreground hover:brightness-110 shadow-[var(--shadow-soft)]",
    gold: "bg-gold-grad text-accent-foreground hover:brightness-105 shadow-[var(--shadow-soft)]",
    ghost: "bg-transparent text-foreground hover:bg-secondary",
    outline: "border border-border bg-card text-foreground hover:bg-secondary",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98]",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="surface p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-bold text-foreground">
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ActionList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 rounded-xl bg-secondary/60 px-4 py-3 text-sm font-medium text-foreground"
        >
          <span className="mt-0.5 text-base">{item.slice(0, 2)}</span>
          <span>{item.slice(2).trim()}</span>
        </li>
      ))}
    </ul>
  );
}
