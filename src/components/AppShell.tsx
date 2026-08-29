import type { ReactNode } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Home,
  Sprout,
  CalendarCheck,
  CloudSun,
  Stethoscope,
  IndianRupee,
  ShieldCheck,
  Landmark,
  Mic,
  Users,
  Bell,
  User,
  LayoutDashboard,
  Map,
  TriangleAlert,
  ChartNoAxesColumn,
  Megaphone,
  ClipboardList,
  Radio,
  LogOut,
  ShieldAlert,
} from "lucide-react";
import { MapBackground } from "@/components/MapBackground";
import { Logo } from "@/components/brand";
import { cn } from "@/lib/utils";
import { useFarmer } from "@/context/FarmerContext";
import { useOfficer } from "@/context/OfficerContext";
import { translate } from "@/lib/i18n";

type NavItem = { to: string; label: string; icon: React.ElementType };

const farmerNav: NavItem[] = [
  { to: "/farmer/home", label: "Home", icon: Home },
  { to: "/farmer/today", label: "Today's Plan", icon: CalendarCheck },
  { to: "/farmer/farm", label: "My Farm", icon: Sprout },
  { to: "/farmer/weather", label: "Weather", icon: CloudSun },
  { to: "/farmer/crop-health", label: "Crop Health", icon: Stethoscope },
  { to: "/farmer/market", label: "Market", icon: IndianRupee },
  { to: "/farmer/stability", label: "Distress Level", icon: ShieldAlert },
  { to: "/farmer/assistant", label: "Krishi Mitra", icon: Mic },
  { to: "/farmer/schemes", label: "Govt. Schemes", icon: Landmark },
  { to: "/farmer/support", label: "Local Support", icon: Users },
  { to: "/farmer/notifications", label: "Notifications", icon: Bell },
  { to: "/farmer/profile", label: "Profile", icon: User },
];

const officerNav: NavItem[] = [
  { to: "/officer/dashboard", label: "Live Dashboard", icon: LayoutDashboard },
  { to: "/officer/alerts", label: "Risk Clusters & Alerts", icon: TriangleAlert },
  { to: "/officer/map", label: "District Map", icon: Map },
  { to: "/officer/farmers", label: "Farmer Directory", icon: Users },
  { to: "/officer/advisories", label: "Broadcast Advisories", icon: Megaphone },
  { to: "/officer/interventions", label: "Field Interventions", icon: ClipboardList },
  { to: "/officer/analytics", label: "District Analytics", icon: ChartNoAxesColumn },
  { to: "/officer/profile", label: "Officer Profile", icon: User },
];

function Shell({
  nav,
  title,
  subtitle,
  children,
  isFarmer = false,
}: {
  nav: NavItem[];
  title: string;
  subtitle: string;
  children: ReactNode;
  isFarmer?: boolean;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { farmer } = useFarmer();
  const { officer, logoutOfficer } = useOfficer();
  const lang = isFarmer ? farmer?.language : "English";
  const quick = nav.slice(0, 5);

  const displayTitle = isFarmer ? translate(title, lang) : title;

  return (
    <div className="min-h-screen">
      <MapBackground />
      <div className="mx-auto flex w-full max-w-[1440px] gap-8 px-4 pb-28 pt-5 lg:px-8 lg:pb-10">
        <aside className="sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 flex-col rounded-3xl border border-border bg-card/90 p-4 shadow-sm backdrop-blur-sm lg:flex">
          <div className="px-2 py-2">
            <Logo size={40} />
          </div>

          {!isFarmer && (
            <div className="mx-1 my-3 rounded-2xl border border-gold/30 bg-gold/10 p-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                  </span>
                  Live Command Node
                </span>
                <span className="rounded bg-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-foreground">
                  {officer.district}
                </span>
              </div>
              <p className="mt-1 font-display text-xs font-bold text-foreground truncate">
                {officer.name}
              </p>
              <p className="text-[11px] text-muted-foreground truncate">
                {officer.designation}
              </p>
            </div>
          )}

          <nav className="mt-2 flex-1 space-y-1 overflow-y-auto pr-1">
            {nav.map((item) => {
              const active = pathname === item.to;
              const translatedLabel = isFarmer
                ? translate(item.label, lang)
                : item.label;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <item.icon className="h-4.5 w-4.5 shrink-0" />
                  <span className="truncate">{translatedLabel}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-3 border-t border-border pt-3 space-y-1">
            {!isFarmer ? (
              <button
                onClick={() => {
                  logoutOfficer();
                  navigate({ to: "/officer/login" });
                }}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-urgent hover:bg-urgent/10 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out Officer
              </button>
            ) : null}
            <Link
              to="/"
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              ← Back to Portal Home
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-leaf">{subtitle}</p>
                {!isFarmer && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-leaf/15 px-2.5 py-0.5 text-[11px] font-bold text-leaf">
                    <Radio className="h-3 w-3 animate-pulse text-emerald-500" /> Live Realtime
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                {displayTitle}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {!isFarmer && (
                <Link
                  to="/officer/advisories"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105"
                >
                  <Megaphone className="h-3.5 w-3.5" /> Broadcast Advisory
                </Link>
              )}
              <div className="lg:hidden">
                <Logo size={36} withWordmark={false} />
              </div>
            </div>
          </header>
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-lg items-stretch justify-between px-2 py-1.5">
          {quick.map((item) => {
            const active = pathname === item.to;
            const translatedLabel = isFarmer
              ? translate(item.label, lang)
              : item.label;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] font-semibold",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="truncate">{translatedLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function FarmerShell(props: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return <Shell nav={farmerNav} isFarmer {...props} />;
}

export function OfficerShell(props: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return <Shell nav={officerNav} {...props} />;
}
