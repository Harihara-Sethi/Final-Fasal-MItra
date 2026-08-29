import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { OfficerShell } from "@/components/AppShell";
import { Card, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import {
  User,
  Building2,
  BadgeCheck,
  MapPin,
  Phone,
  Mail,
  Shield,
  LogOut,
  Radio,
  FileCheck,
} from "lucide-react";

export const Route = createFileRoute("/officer/profile")({
  head: () => ({
    meta: [{ title: "Officer Profile & Credentials · Fasal Mitra" }],
  }),
  component: OfficerProfilePage,
});

export function OfficerProfilePage() {
  const { officer, logoutOfficer } = useOfficer();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutOfficer();
    navigate({ to: "/officer/login" });
  };

  return (
    <OfficerShell
      title="Officer Identity & Credentials"
      subtitle="DEPARTMENT OF AGRICULTURE & FARMERS WELFARE"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        {/* OFFICIAL ID CARD */}
        <Card className="p-6 border-gold/40 bg-gradient-to-br from-card via-card to-gold/10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-grad text-accent-foreground font-display text-2xl font-bold shadow-md">
                {officer.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {officer.name}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-leaf/20 px-2 py-0.5 text-[10px] font-bold text-leaf">
                    <BadgeCheck className="h-3 w-3" /> Verified Officer
                  </span>
                </div>
                <p className="text-sm font-semibold text-gold">
                  {officer.designation}
                </p>
                <p className="text-xs text-muted-foreground">
                  {officer.department}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="font-mono text-xs font-bold text-muted-foreground block">
                Govt ID
              </span>
              <span className="font-mono text-sm font-bold text-foreground">
                {officer.officerId}
              </span>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-xs">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 text-leaf shrink-0" />
              <span>
                Jurisdiction: <strong>{officer.district}, {officer.state}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <span>Official Phone: <strong>{officer.phone}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4 text-gold shrink-0" />
              <span>Official Email: <strong>{officer.email}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Security Clearance: <strong>Level 3 (District Dispatch)</strong></span>
            </div>
          </div>
        </Card>

        {/* JURISDICTION BLOCKS */}
        <Card className="p-6">
          <h3 className="font-display text-sm font-bold text-foreground border-b border-border pb-3">
            Assigned Talukas & Surveillance Blocks
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {officer.assignedBlocks.map((block) => (
              <span
                key={block}
                className="rounded-xl border border-border bg-secondary/50 px-3.5 py-1.5 text-xs font-semibold text-foreground"
              >
                📍 {block} Block
              </span>
            ))}
          </div>
        </Card>

        {/* LOGOUT & SWITCH PORTAL */}
        <Card className="p-6 border-urgent/30">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-sm font-bold text-foreground">
                Sign Out / Switch Account
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                End active officer command session on this device
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl bg-urgent px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110"
            >
              <LogOut className="h-4 w-4" /> Sign Out Officer
            </button>
          </div>
        </Card>
      </div>
    </OfficerShell>
  );
}
