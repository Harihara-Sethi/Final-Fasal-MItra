import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OfficerShell } from "@/components/AppShell";
import { Card, StatusPill, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import {
  TriangleAlert,
  ShieldAlert,
  Flame,
  Bug,
  CloudRain,
  DollarSign,
  CheckCircle2,
  PhoneCall,
  Megaphone,
} from "lucide-react";

export const Route = createFileRoute("/officer/alerts")({
  head: () => ({
    meta: [{ title: "Risk Clusters & Early Warnings · Officer Command" }],
  }),
  component: OfficerAlertsPage,
});

export function OfficerAlertsPage() {
  const { officer, riskClusters, incidents, resolveIncident } = useOfficer();
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");

  const filteredClusters = riskClusters.filter((c) => {
    if (selectedSeverity === "urgent") return c.status === "urgent";
    if (selectedSeverity === "caution") return c.status === "caution";
    return true;
  });

  return (
    <OfficerShell
      title="Risk Clusters & Early Distress Warnings"
      subtitle={`${officer.district} DISTRICT SURVEILLANCE MATRIX`}
    >
      <div className="space-y-6">
        {/* SUMMARY TILES */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5 border-l-4 border-l-urgent">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                High Distress Clusters
              </span>
              <Bug className="h-5 w-5 text-urgent" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-foreground">
              {riskClusters.length > 0 ? `${riskClusters[0].area}` : "No Outbreaks"}
            </p>
            <p className="text-xs text-urgent mt-1 font-semibold">
              {riskClusters.length > 0 ? `${riskClusters[0].driver}` : "All talukas reporting safe conditions"}
            </p>
          </Card>

          <Card className="p-5 border-l-4 border-l-caution">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Elevated Risk Zone
              </span>
              <CloudRain className="h-5 w-5 text-caution" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-foreground">
              {riskClusters.length > 1 ? `${riskClusters[1].area}` : "All Zones Stable"}
            </p>
            <p className="text-xs text-caution mt-1 font-semibold">
              {riskClusters.length > 1 ? `${riskClusters[1].driver}` : "Telemetry index within safe bounds"}
            </p>
          </Card>

          <Card className="p-5 border-l-4 border-l-primary">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Active Mitigations
              </span>
              <ShieldAlert className="h-5 w-5 text-primary" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-foreground">
              {incidents.filter(i => i.status === "resolved").length} Resolved Tasks
            </p>
            <p className="text-xs text-muted-foreground mt-1 font-semibold">
              {incidents.filter(i => i.status !== "resolved").length} pending response queue
            </p>
          </Card>
        </div>

        {/* CLUSTERS DETAILED TABLE */}
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-foreground">
                Active Risk Clusters
              </h2>
              <p className="text-xs text-muted-foreground">
                Surveillance aggregated from taluka soil sensors, satellite imagery and farmer helpline calls
              </p>
            </div>

            <div className="flex gap-1.5">
              {["all", "urgent", "caution"].map((sev) => (
                <button
                  key={sev}
                  onClick={() => setSelectedSeverity(sev)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedSeverity === sev
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {filteredClusters.map((cluster) => (
              <div
                key={cluster.area}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 hover:border-border/80 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <StatusPill status={cluster.status} />
                    <span className="font-display text-base font-bold text-foreground">
                      {cluster.area}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Driver: <strong className="text-foreground">{cluster.driver}</strong>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Impacted: <strong>{cluster.farmers} farming families</strong> in jurisdiction
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Btn className="bg-gold-grad text-accent-foreground font-bold px-4 py-2 text-xs">
                    <Megaphone className="h-3.5 w-3.5" /> Broadcast Alert
                  </Btn>
                  <Btn variant="outline" className="text-xs">
                    Dispatch Team
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </OfficerShell>
  );
}
