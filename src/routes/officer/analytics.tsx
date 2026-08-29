import { createFileRoute } from "@tanstack/react-router";
import { OfficerShell } from "@/components/AppShell";
import { Card } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import {
  ChartNoAxesColumn,
  TrendingUp,
  TrendingDown,
  Sprout,
  Droplets,
  ShieldCheck,
  Award,
} from "lucide-react";

export const Route = createFileRoute("/officer/analytics")({
  head: () => ({
    meta: [{ title: "District Agriculture Analytics · Officer Command" }],
  }),
  component: OfficerAnalyticsPage,
});

export function OfficerAnalyticsPage() {
  const { officer } = useOfficer();

  return (
    <OfficerShell
      title="District Agriculture Analytics"
      subtitle={`${officer.district} DISTRICT PERFORMANCE & CROP VIGOR`}
    >
      <div className="space-y-6">
        {/* STATS OVERVIEW */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Overall Crop Health Index
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-leaf">82.4%</p>
            <p className="mt-1 text-xs text-muted-foreground">
              +4.1% compared to last season
            </p>
          </Card>

          <Card className="p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Advisory Adoption Rate
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-primary">74.8%</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Across 12,480 registered farmers
            </p>
          </Card>

          <Card className="p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Crop Loss Prevented (Est.)
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-gold">₹3.84 Cr</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Via early blight & pest warnings
            </p>
          </Card>

          <Card className="p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Rainfall vs Normal
            </span>
            <p className="mt-2 font-display text-2xl font-bold text-foreground">+12%</p>
            <p className="mt-1 text-xs text-muted-foreground">
              640mm seasonal cumulative
            </p>
          </Card>
        </div>

        {/* CROP DISTRIBUTION & HEALTH ANALYSIS */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <h3 className="font-display text-base font-bold text-foreground border-b border-border pb-3">
              Major Crop Acreage & Vulnerability
            </h3>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                  <span>Sugarcane (45,000 Ha)</span>
                  <span className="text-leaf">88% Healthy (Low Risk)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-leaf rounded-full" style={{ width: "88%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                  <span>Soybean (28,000 Ha)</span>
                  <span className="text-urgent">62% Healthy (High Pest Pressure)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-urgent rounded-full" style={{ width: "62%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                  <span>Paddy (22,000 Ha)</span>
                  <span className="text-caution">76% Healthy (Moisture Watch)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-caution rounded-full" style={{ width: "76%" }}></div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-display text-base font-bold text-foreground border-b border-border pb-3">
              Distress Mitigation Effectiveness
            </h3>
            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30">
                <span className="font-semibold text-foreground">Average Response Time to Critical Alerts</span>
                <strong className="text-leaf">38 Minutes</strong>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30">
                <span className="font-semibold text-foreground">Field Team Interventions Completed</span>
                <strong className="text-primary">48 / 52 Planned</strong>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30">
                <span className="font-semibold text-foreground">Subsidized Bio-Pesticides Dispatched</span>
                <strong className="text-gold">1,420 Litres</strong>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </OfficerShell>
  );
}
