import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OfficerShell } from "@/components/AppShell";
import { Card, StatusPill, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import { officerFarmers as initialOfficerFarmers, type Status } from "@/lib/mock";
import {
  Users,
  Search,
  Filter,
  PhoneCall,
  MapPin,
  Sprout,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export const Route = createFileRoute("/officer/farmers")({
  head: () => ({
    meta: [{ title: "District Farmer Directory · Officer Command" }],
  }),
  component: OfficerFarmersPage,
});

export function OfficerFarmersPage() {
  const { officer, realtimeFarmers } = useOfficer();
  const [search, setSearch] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("all");

  const filteredFarmers = realtimeFarmers.filter((f) => {
    const matchSearch =
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.village.toLowerCase().includes(search.toLowerCase()) ||
      f.id.toLowerCase().includes(search.toLowerCase()) ||
      f.phone.includes(search);
    const matchCrop =
      selectedCrop === "all" ||
      f.crop.toLowerCase() === selectedCrop.toLowerCase();
    return matchSearch && matchCrop;
  });

  return (
    <OfficerShell
      title={`${officer.district} Farmer Registry`}
      subtitle="REAL-TIME MONITORING & EXTENSION CONNECT"
    >
      <div className="space-y-6">
        {/* SEARCH & FILTERS */}
        <Card className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search farmer name, ID, or village..."
                className="w-full rounded-xl border border-input bg-background pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">Crop:</span>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="rounded-xl border border-input bg-background px-3 py-2 text-xs font-semibold text-foreground focus:outline-none"
              >
                <option value="all">All Crops</option>
                <option value="paddy">Paddy</option>
                <option value="sugarcane">Sugarcane</option>
                <option value="soybean">Soybean</option>
              </select>
            </div>
          </div>
        </Card>

        {/* FARMER DIRECTORY LIST */}
        <Card className="p-0 overflow-hidden">
          <div className="p-4 border-b border-border bg-secondary/30 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-foreground">
              Monitored Farmers ({filteredFarmers.length})
            </h2>
            <span className="text-xs text-muted-foreground">
              Synced with DBT Agriculture Portal
            </span>
          </div>

          <div className="divide-y divide-border">
            {filteredFarmers.map((f) => (
              <div
                key={f.id}
                className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-secondary/20 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-xs">
                    {f.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-display text-sm font-bold text-foreground">
                        {f.name}
                      </p>
                      <span className="rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {f.id}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-leaf" /> {f.village}, {officer.district}
                      </span>
                      <span className="flex items-center gap-1">
                        <Sprout className="h-3 w-3 text-primary" /> {f.crop}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <StatusPill status={f.status} />
                  <a
                    href={`tel:${f.phone}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
                  >
                    <PhoneCall className="h-3 w-3 text-leaf" /> Call ({f.phone})
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </OfficerShell>
  );
}
