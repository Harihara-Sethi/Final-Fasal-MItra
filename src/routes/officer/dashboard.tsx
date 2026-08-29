import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { OfficerShell } from "@/components/AppShell";
import { Card, StatusPill, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import {
  Users,
  TriangleAlert,
  Megaphone,
  ClipboardList,
  MapPin,
  Radio,
  Send,
  CheckCircle2,
  PhoneCall,
  Activity,
  ArrowRight,
  Sparkles,
  TrendingDown,
  CloudRain,
  ShieldAlert,
  Flame,
  Filter,
  Check,
  RefreshCw,
  Sprout,
} from "lucide-react";

export const Route = createFileRoute("/officer/dashboard")({
  head: () => ({
    meta: [
      { title: "Officer Command Center · Fasal Mitra" },
      {
        name: "description",
        content: "Real-time district crop surveillance, risk cluster early warnings, and farmer distress response.",
      },
    ],
  }),
  component: OfficerDashboardPage,
});

export function OfficerDashboardPage() {
  const {
    officer,
    incidents,
    advisoriesList,
    districtStats,
    riskClusters,
    realtimeFarmers,
    liveFarmerStats,
    isFirebaseConnected,
    resolveIncident,
    sendBroadcastAdvisory,
  } = useOfficer();

  // Realtime broadcast composer state
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [advTitle, setAdvTitle] = useState("");
  const [advMessage, setAdvMessage] = useState("");
  const [advBlock, setAdvBlock] = useState("All Blocks");
  const [advCrop, setAdvCrop] = useState("All Crops");
  const [advPriority, setAdvPriority] = useState<"normal" | "urgent" | "critical">("urgent");
  const [broadcastSentNotification, setBroadcastSentNotification] = useState(false);

  // Filter state for incidents
  const [incidentFilter, setIncidentFilter] = useState<"all" | "open" | "urgent">("all");

  // Realtime clock & sync simulation
  const [lastSyncTime, setLastSyncTime] = useState("Just now");
  const [livePulse, setLivePulse] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setLivePulse((prev) => !prev);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleBroadcastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advTitle || !advMessage) return;

    sendBroadcastAdvisory({
      title: advTitle,
      message: advMessage,
      targetBlock: advBlock,
      targetCrop: advCrop,
      recipientCount: advBlock === "All Blocks" ? 12480 : 3200,
      priority: advPriority,
    });

    setAdvTitle("");
    setAdvMessage("");
    setShowBroadcastModal(false);
    setBroadcastSentNotification(true);
    setTimeout(() => setBroadcastSentNotification(false), 4000);
  };

  const filteredIncidents = incidents.filter((inc) => {
    if (incidentFilter === "open") return inc.status === "open";
    if (incidentFilter === "urgent") return inc.severity === "urgent" && inc.status === "open";
    return true;
  });

  const openIncidentsCount = incidents.filter((i) => i.status === "open").length;

  return (
    <OfficerShell
      title={`${officer.district} District Command Center`}
      subtitle={`SURVEILLANCE & EARLY WARNING · JURISDICTION: ${officer.assignedBlocks.slice(0, 3).join(", ")} +${Math.max(0, officer.assignedBlocks.length - 3)}`}
    >
      <div className="space-y-6">
        {/* LIVE SYNC & EMERGENCY BANNER */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-leaf/30 bg-leaf/10 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
            </span>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-foreground">
                  District Surveillance Network Active
                </p>
                {isFirebaseConnected ? (
                  <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    🔥 Database Connected
                  </span>
                ) : (
                  <span className="rounded bg-yellow-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-yellow-600 dark:text-yellow-400">
                    ⚠️ Local Fallback
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Connected to 6 block weather stations, 12 APMC market feeds & satellite soil telemetry · Last heartbeat: {lastSyncTime}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowBroadcastModal(true)}
              className="flex items-center gap-2 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105 transition-all"
            >
              <Megaphone className="h-4 w-4" /> Issue District Advisory
            </button>
            <Link
              to="/officer/alerts"
              className="flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
            >
              <TriangleAlert className="h-3.5 w-3.5" /> Risk Alerts
            </Link>
          </div>
        </div>

        {broadcastSentNotification && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center justify-between animate-in fade-in zoom-in-95">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> Broadcast Advisory pushed instantly via SMS & Push notification to targeted farmers!
            </span>
          </div>
        )}

        {/* REALTIME DISTRICT KPI METRIC TILES */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-5 border-l-4 border-l-primary bg-card/90">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Farmers Monitored
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Users className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-foreground">
              {districtStats[0].value}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {districtStats[0].hint} across {officer.assignedBlocks.length} talukas
            </p>
          </Card>

          <Card className="p-5 border-l-4 border-l-urgent bg-card/90">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Critical Distress Signals
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-urgent/10 text-urgent">
                <TriangleAlert className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-urgent">
              {openIncidentsCount}
            </p>
            <p className="mt-1 text-xs font-medium text-urgent">
              Immediate ground action required
            </p>
          </Card>

          <Card className="p-5 border-l-4 border-l-caution bg-card/90">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                High-Risk Clusters
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-caution/10 text-caution">
                <ShieldAlert className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-foreground">
              {districtStats[2].value}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              {districtStats[2].hint}
            </p>
          </Card>

          <Card className="p-5 border-l-4 border-l-gold bg-card/90">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Advisories Dispatched
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/10 text-gold">
                <Megaphone className="h-4.5 w-4.5" />
              </div>
            </div>
            <p className="mt-3 font-display text-3xl font-bold text-foreground">
              {advisoriesList.length}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">
              89.4% farmer open rate
            </p>
          </Card>
        </div>

        {/* MAIN 2-COLUMN SURVEILLANCE GRID */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* COLUMN 1 & 2: LIVE DISTRESS STREAM & RISK CLUSTERS */}
          <div className="space-y-6 lg:col-span-2">
            {/* REALTIME INCIDENT STREAM */}
            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span>
                    </span>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Live Distress Incident Queue
                    </h2>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Real-time triggers escalated from farmer voice logs, disease scans & weather spikes
                  </p>
                </div>

                {/* Filter buttons */}
                <div className="flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 p-1">
                  <button
                    onClick={() => setIncidentFilter("all")}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                      incidentFilter === "all"
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    All ({incidents.length})
                  </button>
                  <button
                    onClick={() => setIncidentFilter("open")}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                      incidentFilter === "open"
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Open ({openIncidentsCount})
                  </button>
                  <button
                    onClick={() => setIncidentFilter("urgent")}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                      incidentFilter === "urgent"
                        ? "bg-urgent text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Urgent
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-3.5">
                {filteredIncidents.length === 0 ? (
                  <div className="py-8 text-center text-sm text-muted-foreground">
                    🎉 No active incidents matching filter. All distress signals addressed!
                  </div>
                ) : (
                  filteredIncidents.map((incident) => {
                    const isUrgent = incident.severity === "urgent";
                    const isResolved = incident.status === "resolved";

                    return (
                      <div
                        key={incident.id}
                        className={`rounded-2xl border p-4 transition-all ${
                          isResolved
                            ? "border-border/50 bg-secondary/20 opacity-70"
                            : isUrgent
                              ? "border-urgent/40 bg-urgent/5 shadow-sm"
                              : "border-border bg-card hover:border-border/80"
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <StatusPill status={incident.severity} />
                            <span className="font-mono text-xs font-bold text-muted-foreground">
                              {incident.id}
                            </span>
                            <span className="text-xs font-medium text-muted-foreground">
                              · {incident.timestamp}
                            </span>
                          </div>

                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                              isResolved
                                ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                                : incident.status === "investigating"
                                  ? "bg-caution/20 text-caution"
                                  : "bg-urgent/20 text-urgent"
                            }`}
                          >
                            {incident.status}
                          </span>
                        </div>

                        <div className="mt-2.5">
                          <div className="flex items-baseline gap-2">
                            <p className="font-display text-sm font-bold text-foreground">
                              {incident.farmerName}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              📍 {incident.village}, {incident.block} · Crop:{" "}
                              <strong className="text-foreground">{incident.crop}</strong>
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-foreground/90 font-medium">
                            ⚠️ {incident.issue}
                          </p>
                          {incident.actionTaken && (
                            <p className="mt-1.5 rounded-lg bg-emerald-500/10 p-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                              ✓ Action Logged: {incident.actionTaken}
                            </p>
                          )}
                        </div>

                        {!isResolved && (
                          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
                            <a
                              href={`tel:${incident.farmerPhone}`}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
                            >
                              <PhoneCall className="h-3.5 w-3.5 text-leaf" /> Call ({incident.farmerPhone})
                            </a>

                            <button
                              onClick={() => {
                                setAdvBlock(incident.block);
                                setAdvCrop(incident.crop);
                                setAdvTitle(`Urgent: ${incident.crop} Advisory for ${incident.block}`);
                                setAdvMessage(`Attention farmers in ${incident.block}: Disease signal detected. Follow recommended spraying protocol immediately.`);
                                setShowBroadcastModal(true);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-3 py-1.5 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105"
                            >
                              <Megaphone className="h-3.5 w-3.5" /> Dispatch Block Advisory
                            </button>

                            <button
                              onClick={() => resolveIncident(incident.id, `Officer contacted ${incident.farmerName}, dispatched field supervisor to ${incident.village}.`)}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-leaf/40 bg-leaf/10 px-3 py-1.5 text-xs font-bold text-leaf hover:bg-leaf/20 ml-auto"
                            >
                              <Check className="h-3.5 w-3.5" /> Mark Resolved
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </Card>

            {/* HIGH-RISK DISTRICT CLUSTERS BREAKDOWN */}
            <Card className="p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-foreground">
                    Block Vulnerability & Risk Clusters
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Live cluster analysis combining pest outbreak reports and soil moisture deficits
                  </p>
                </div>
                <Link
                  to="/officer/alerts"
                  className="inline-flex items-center gap-1 text-xs font-bold text-leaf hover:underline"
                >
                  View All Alerts <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4">
                {riskClusters.length === 0 ? (
                  <div className="py-6 text-center text-xs font-semibold text-muted-foreground bg-secondary/15 rounded-2xl border border-dashed border-border/80">
                    👍 No high-risk outbreak clusters detected. All block metrics are normal.
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {riskClusters.map((cluster) => (
                      <div
                        key={cluster.area}
                        className="flex flex-col justify-between rounded-2xl border border-border bg-card p-4 hover:border-leaf/50 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="font-display text-sm font-bold text-foreground">
                              {cluster.area}
                            </span>
                            <StatusPill status={cluster.status} />
                          </div>
                          <p className="mt-2 text-xs font-semibold text-muted-foreground">
                            Primary Risk Driver:
                          </p>
                          <p className="text-xs text-foreground font-medium mt-0.5">
                            {cluster.driver}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-2.5 text-xs">
                          <span className="font-medium text-muted-foreground">
                            Impacted: <strong>{cluster.farmers} farmers</strong>
                          </span>
                          <Link
                            to="/officer/farmers"
                            className="font-bold text-primary hover:underline"
                          >
                            Inspect →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* REAL-TIME FARMER DATA & TELEMETRY STREAM */}
            <Card className="p-6 border-primary/30">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                    </span>
                    <h2 className="font-display text-lg font-bold text-foreground">
                      Live District Farmer Feed (Real-Time Synchronized)
                    </h2>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Live farm profiles synced from Farmer Portal onboarding & app telemetry
                  </p>
                </div>

                <Link
                  to="/officer/farmers"
                  className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground hover:bg-secondary"
                >
                  Full Directory ({realtimeFarmers.length}) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 divide-y divide-border">
                {realtimeFarmers.slice(0, 5).map((rf) => (
                  <div
                    key={rf.id + rf.phone}
                    className="py-3 flex flex-wrap items-center justify-between gap-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary text-xs">
                        {rf.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-display text-sm font-bold text-foreground">
                            {rf.name}
                          </p>
                          {rf.source === "live" && (
                            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold uppercase text-emerald-600 dark:text-emerald-400">
                              Active Now
                            </span>
                          )}
                          {rf.source === "synced" && (
                            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-bold text-primary">
                              New Onboarding
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span>📍 {rf.village}, {rf.district}</span>
                          <span>·</span>
                          <span className="text-foreground font-semibold">🌾 {rf.crop} ({rf.cropStage || "Stage 2"})</span>
                          <span>·</span>
                          <span>📏 {rf.farmSize || "3.5 Acres"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <StatusPill status={rf.status} />
                      <a
                        href={`tel:${rf.phone}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-secondary"
                      >
                        <PhoneCall className="h-3 w-3 text-leaf" /> Connect
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* COLUMN 3: BROADCAST ADVISORIES & DISTRICT RADAR */}
          <div className="space-y-6">
            {/* QUICK BROADCAST COMPOSER BUTTON CARD */}
            <Card className="p-6 bg-gradient-to-br from-gold/15 via-card to-card border-gold/40">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold text-accent-foreground shadow-md">
                  <Megaphone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    Emergency Broadcast
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Push alerts to {liveFarmerStats.totalMonitored.toLocaleString("en-IN")}+ farmers
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-foreground/80 leading-relaxed">
                Send real-time SMS alerts and voice notifications to farmers in specific blocks or crop stages to mitigate crop loss.
              </p>

              <button
                type="button"
                onClick={() => setShowBroadcastModal(true)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-grad py-3 text-xs font-bold text-accent-foreground shadow-md hover:brightness-105"
              >
                <Send className="h-4 w-4" /> Compose District Broadcast
              </button>
            </Card>

            {/* LIVE CROP DISTRIBUTION CARD */}
            <Card className="p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Sprout className="h-4 w-4 text-leaf" /> Live Crop Distribution
                </span>
                <span className="rounded bg-leaf/10 px-2 py-0.5 text-[10px] font-bold text-leaf">
                  Realtime Registry
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {liveFarmerStats.topCrops.map(({ crop, count }) => (
                  <div key={crop} className="flex items-center justify-between text-xs">
                    <span className="text-foreground font-semibold flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary"></span> {crop}
                    </span>
                    <span className="font-bold text-muted-foreground">
                      {count} active farms
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* LIVE WEATHER RADAR WIDGET */}
            <Card className="p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <CloudRain className="h-4 w-4 text-leaf" /> District Telemetry
                </span>
                <span className="rounded bg-leaf/10 px-2 py-0.5 text-[10px] font-bold text-leaf">
                  {officer.district} IMD Node
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Rain Forecast (Next 48h):</span>
                  <span className="font-bold text-foreground">
                    {incidents.filter(i => i.status !== "resolved").length > 0 ? "14.5mm (Showers)" : "0.0mm (Clear)"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Soil Moisture Level:</span>
                  <span className={`font-bold ${incidents.filter(i => i.status !== "resolved").length > 0 ? "text-caution" : "text-emerald-500"}`}>
                    {incidents.filter(i => i.status !== "resolved").length > 0 ? "58% (Moderate)" : "42% (Optimal)"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Relative Humidity:</span>
                  <span className="font-bold text-foreground">
                    {incidents.filter(i => i.status !== "resolved").length > 0 ? "76% (Elevated)" : "58% (Normal)"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Pest Infestation Risk:</span>
                  <span className={`font-bold ${incidents.filter(i => i.status !== "resolved" && i.severity === "urgent").length > 0 ? "text-urgent" : "text-emerald-500"}`}>
                    {incidents.filter(i => i.status !== "resolved" && i.severity === "urgent").length > 0 
                      ? "High Risk" 
                      : incidents.filter(i => i.status !== "resolved").length > 0 
                        ? "Moderate Risk" 
                        : "Low / Stable"}
                  </span>
                </div>
              </div>
            </Card>

            {/* RECENTLY SENT ADVISORIES */}
            <Card className="p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="font-display text-sm font-bold text-foreground">
                  Sent Advisories
                </h3>
                <Link
                  to="/officer/advisories"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  History
                </Link>
              </div>

              <div className="mt-3 space-y-3">
                {advisoriesList.slice(0, 3).map((adv) => (
                  <div
                    key={adv.id}
                    className="rounded-xl border border-border/70 bg-card p-3"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-display text-xs font-bold text-foreground truncate">
                        {adv.title}
                      </p>
                      <span className="text-[10px] text-muted-foreground shrink-0">
                        {adv.sentAt}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                      {adv.message}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[10px] font-semibold text-leaf">
                      <span>🎯 {adv.targetBlock} ({adv.targetCrop})</span>
                      <span>✓ {adv.recipientCount} reached</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* BROADCAST ADVISORY MODAL */}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold text-accent-foreground font-bold">
                  <Megaphone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Compose Broadcast Advisory
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Push immediate notification to farmers in {officer.district}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowBroadcastModal(false)}
                className="rounded-xl p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleBroadcastSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Advisory Title / Subject
                </label>
                <input
                  type="text"
                  value={advTitle}
                  onChange={(e) => setAdvTitle(e.target.value)}
                  placeholder="e.g. Warning: Heavy rain & blight prevention in Shirol"
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Target Block / Taluka
                  </label>
                  <select
                    value={advBlock}
                    onChange={(e) => setAdvBlock(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option value="All Blocks">All Blocks ({officer.district})</option>
                    <option value="Shirol">Shirol Block</option>
                    <option value="Hatkanangale">Hatkanangale Block</option>
                    <option value="Karveer">Karveer Block</option>
                    <option value="Panhala">Panhala Block</option>
                    <option value="Kagal">Kagal Block</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Target Crop
                  </label>
                  <select
                    value={advCrop}
                    onChange={(e) => setAdvCrop(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    <option value="All Crops">All Crops</option>
                    <option value="Paddy">Paddy / Rice</option>
                    <option value="Sugarcane">Sugarcane</option>
                    <option value="Soybean">Soybean</option>
                    <option value="Vegetables">Vegetables & Pulses</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Advisory Message (Multilingual Push)
                </label>
                <textarea
                  rows={4}
                  value={advMessage}
                  onChange={(e) => setAdvMessage(e.target.value)}
                  placeholder="Provide precise action guidance (e.g. avoid chemical spray for 48h, check leaf underside for brown planthopper, use neem spray)..."
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">
                  Estimated Reach: <strong>{advBlock === "All Blocks" ? "12,480" : "3,200"} farmers</strong>
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowBroadcastModal(false)}
                    className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
                  >
                    Cancel
                  </button>
                  <Btn
                    type="submit"
                    className="bg-gold-grad text-accent-foreground font-bold px-5 py-2 shadow-md hover:brightness-105"
                  >
                    <Send className="h-4 w-4" /> Send Realtime Broadcast
                  </Btn>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </OfficerShell>
  );
}
