import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OfficerShell } from "@/components/AppShell";
import { Card, StatusPill, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import {
  MapPin,
  Layers,
  ShieldAlert,
  Users,
  Compass,
  Filter,
  Eye,
  Info,
} from "lucide-react";

export const Route = createFileRoute("/officer/map")({
  head: () => ({
    meta: [{ title: "District Risk Map · Officer Command" }],
  }),
  component: OfficerDistrictMapPage,
});

interface BlockMapNode {
  name: string;
  risk: "urgent" | "caution" | "attention" | "safe";
  farmers: number;
  mainCrop: string;
  threat: string;
  x: number; // percentage
  y: number; // percentage
}

const blockNodes: BlockMapNode[] = [
  {
    name: "Shirol Block",
    risk: "urgent",
    farmers: 420,
    mainCrop: "Soybean & Paddy",
    threat: "Stem Fly & Yellow Mosaic Virus",
    x: 72,
    y: 35,
  },
  {
    name: "Hatkanangale Block",
    risk: "caution",
    farmers: 310,
    mainCrop: "Sugarcane",
    threat: "Early Shoot Borer + Water Deficit",
    x: 55,
    y: 40,
  },
  {
    name: "Karveer Block",
    risk: "attention",
    farmers: 268,
    mainCrop: "Paddy & Vegetables",
    threat: "Delayed sowing & river rise",
    x: 42,
    y: 55,
  },
  {
    name: "Panhala Block",
    risk: "safe",
    farmers: 190,
    mainCrop: "Millets & Paddy",
    threat: "Normal weather conditions",
    x: 25,
    y: 30,
  },
  {
    name: "Kagal Block",
    risk: "safe",
    farmers: 215,
    mainCrop: "Sugarcane & Groundnut",
    threat: "Optimal soil conditions",
    x: 52,
    y: 75,
  },
  {
    name: "Radhanagari Block",
    risk: "attention",
    farmers: 180,
    mainCrop: "Paddy",
    threat: "Heavy slope runoff alert",
    x: 20,
    y: 80,
  },
];

export function OfficerDistrictMapPage() {
  const { officer } = useOfficer();
  const [selectedBlock, setSelectedBlock] = useState<BlockMapNode>(blockNodes[0]);
  const [activeLayer, setActiveLayer] = useState<"all" | "pest" | "weather" | "prices">("all");

  return (
    <OfficerShell
      title={`${officer.district} Geospatial Surveillance Map`}
      subtitle="REALTIME SATELLITE & GROUND TELEMETRY"
    >
      <div className="space-y-6">
        {/* TOP CONTROLS */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/80 p-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Map Telemetry Layers:
            </span>
            <div className="flex flex-wrap gap-1">
              {[
                { id: "all", label: "All Threat Vectors" },
                { id: "pest", label: "Pest Epidemics" },
                { id: "weather", label: "Rain / Moisture Stress" },
                { id: "prices", label: "APMC Price Shocks" },
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setActiveLayer(l.id as any)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${
                    activeLayer === l.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="flex items-center gap-1 text-urgent">
              <span className="h-2.5 w-2.5 rounded-full bg-urgent"></span> Urgent Risk
            </span>
            <span className="flex items-center gap-1 text-caution">
              <span className="h-2.5 w-2.5 rounded-full bg-caution"></span> Caution
            </span>
            <span className="flex items-center gap-1 text-leaf">
              <span className="h-2.5 w-2.5 rounded-full bg-leaf"></span> Stable
            </span>
          </div>
        </div>

        {/* MAP & BLOCK DETAILS CONTAINER */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* GEOSPATIAL VISUALIZER */}
          <Card className="p-0 overflow-hidden lg:col-span-2 relative min-h-[480px] bg-gradient-to-br from-secondary/80 via-card to-background flex flex-col justify-between border-border/80">
            {/* Map Grid overlay effect */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

            {/* Map Header Overlay */}
            <div className="relative z-10 flex items-center justify-between p-4 bg-card/60 backdrop-blur-sm border-b border-border/60">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-leaf animate-spin-slow" />
                <span className="text-xs font-bold text-foreground">
                  Kolhapur District Boundary (Zone 4) · Real-time Ground Sensors
                </span>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                Lat: 16.7050° N, Lon: 74.2433° E
              </span>
            </div>

            {/* Interactive Block Nodes positioned over map area */}
            <div className="relative flex-1 min-h-[380px] w-full p-6">
              {blockNodes.map((block) => {
                const isSelected = selectedBlock.name === block.name;
                const isUrgent = block.risk === "urgent";
                const isCaution = block.risk === "caution";

                return (
                  <button
                    key={block.name}
                    onClick={() => setSelectedBlock(block)}
                    style={{
                      left: `${block.x}%`,
                      top: `${block.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all duration-300 ${
                      isSelected ? "scale-125 z-20" : "hover:scale-110 z-10"
                    }`}
                  >
                    <div className="relative flex items-center justify-center">
                      {/* Pulsing ring if urgent/caution */}
                      {(isUrgent || isCaution) && (
                        <span
                          className={`absolute h-10 w-10 rounded-full animate-ping opacity-60 ${
                            isUrgent ? "bg-red-500" : "bg-amber-500"
                          }`}
                        ></span>
                      )}

                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg ${
                          block.risk === "urgent"
                            ? "border-white bg-urgent text-white"
                            : block.risk === "caution"
                              ? "border-white bg-caution text-white"
                              : block.risk === "attention"
                                ? "border-white bg-amber-600 text-white"
                                : "border-white bg-leaf text-white"
                        }`}
                      >
                        <MapPin className="h-4 w-4" />
                      </div>
                    </div>

                    <div
                      className={`mt-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold shadow-md whitespace-nowrap transition-colors ${
                        isSelected
                          ? "bg-foreground text-background"
                          : "bg-card/90 text-foreground border border-border"
                      }`}
                    >
                      {block.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Map Footer status */}
            <div className="relative z-10 flex items-center justify-between p-3 text-xs text-muted-foreground bg-card/60 border-t border-border/60">
              <span>Click on any block node to inspect threat vectors and farmer clusters</span>
              <span>🛰️ Sentinel-2 NDVI + IMD Radar Live</span>
            </div>
          </Card>

          {/* BLOCK INSPECTION PANEL */}
          <Card className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {selectedBlock.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Primary Crop: <strong>{selectedBlock.mainCrop}</strong>
                  </p>
                </div>
                <StatusPill status={selectedBlock.risk} />
              </div>

              <div className="mt-4 space-y-4">
                <div className="rounded-xl border border-border bg-secondary/30 p-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Active Threat Diagnosis
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    ⚠️ {selectedBlock.threat}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border p-3">
                    <span className="text-[11px] font-bold text-muted-foreground">
                      Registered Farmers
                    </span>
                    <p className="font-display text-xl font-bold text-foreground mt-0.5">
                      {selectedBlock.farmers}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border p-3">
                    <span className="text-[11px] font-bold text-muted-foreground">
                      Distress Index
                    </span>
                    <p
                      className={`font-display text-xl font-bold mt-0.5 ${
                        selectedBlock.risk === "urgent"
                          ? "text-urgent"
                          : selectedBlock.risk === "caution"
                            ? "text-caution"
                            : "text-leaf"
                      }`}
                    >
                      {selectedBlock.risk === "urgent"
                        ? "84 / 100"
                        : selectedBlock.risk === "caution"
                          ? "62 / 100"
                          : "21 / 100"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-border/60 py-1.5">
                    <span className="text-muted-foreground">Ground Extension Staff:</span>
                    <span className="font-semibold text-foreground">3 Assigned</span>
                  </div>
                  <div className="flex justify-between border-b border-border/60 py-1.5">
                    <span className="text-muted-foreground">Soil Health Index:</span>
                    <span className="font-semibold text-foreground">Moderate N-P-K</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-muted-foreground">Last Field Audit:</span>
                    <span className="font-semibold text-foreground">Yesterday, 5 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2 pt-4 border-t border-border">
              <Btn className="w-full bg-gold-grad text-accent-foreground font-bold py-2.5">
                Send Block Advisory to {selectedBlock.farmers} Farmers
              </Btn>
            </div>
          </Card>
        </div>
      </div>
    </OfficerShell>
  );
}
