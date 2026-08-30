import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { RefreshCw, ShieldCheck, AlertTriangle, ShieldAlert, Sparkles } from "lucide-react";
import { FarmerShell } from "@/components/AppShell";
import { ActionList, Card, StatusPill } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import {
  calculateAIFarmStabilityScore,
  type FarmStabilityResult,
} from "@/lib/public-apis";
import { translate } from "@/lib/i18n";

export const Route = createFileRoute("/farmer/stability")({
  head: () => ({
    meta: [
      { title: "Farm Distress Level | Fasal Mitra" },
      {
        name: "description",
        content:
          "AI-driven Farm Distress Level evaluation, risk factors analysis, and preventive action planning.",
      },
      { property: "og:title", content: "Farm Distress Level | Fasal Mitra" },
      {
        property: "og:description",
        content: "Early distress detection with practical prevention plans.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Stability,
});

function Stability() {
  const { farmer } = useFarmer();
  const lang = farmer.language;

  const crops =
    farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy"];
  const landSize = farmer.farmSize || "2.4 acres";
  const district = farmer.district || "Kolhapur";
  const state = farmer.state || "Maharashtra";
  const cropStage = farmer.cropStage || "Tillering";

  // Build instant fallback so the page never shows a blank loading spinner
  const placeholderResult: FarmStabilityResult = {
    score: crops.length > 1 ? 22 : 38,
    label: crops.length > 1 ? "Low Distress · Safe Buffer" : "Moderate Distress · Needs Attention",
    summary: `${crops.join(" & ")} on ${landSize} in ${district} — calculating precise AI distress assessment...`,
    factors: [
      { name: "Weather & Climate Stress", value: "Evaluating...", status: "attention" as const },
      { name: "Crop Diversification", value: crops.length > 1 ? "Diversified" : "Single Crop", status: crops.length > 1 ? "safe" as const : "attention" as const },
      { name: "Market Price Security", value: "Checking MSP...", status: "safe" as const },
      { name: "Soil & Pest Risk", value: "Analyzing...", status: "safe" as const },
    ],
    prevention: [
      `Inspect ${crops[0]} leaves weekly for early pest or blight signs.`,
      `Maintain root-zone moisture during the ${cropStage} stage.`,
      `Track local Mandi prices and utilize MSP procurement.`,
    ],
  };

  const {
    data: stability,
    isLoading,
    isFetching,
    refetch,
  } = useQuery<FarmStabilityResult>({
    queryKey: ["aiFarmStability", crops, landSize, district, state, cropStage],
    queryFn: () =>
      calculateAIFarmStabilityScore(
        crops,
        landSize,
        district,
        state,
        cropStage,
      ),
    staleTime: 1000 * 60 * 20,
    placeholderData: placeholderResult,
  });

  const distressScore = stability ? stability.score : 0;
  const isLowDistress = distressScore <= 25;
  const isModerateDistress = distressScore > 25 && distressScore <= 60;
  const isHighDistress = distressScore > 60;

  return (
    <FarmerShell
      title={`🌱 ${translate("Farm Distress Level", lang)}`}
      subtitle={`${district}, ${state} · ${crops.join(", ")}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Powered by Gemini AI Analysis
        </span>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground active:scale-95 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isFetching ? "animate-spin text-primary" : ""}`}
          />
          Recalculate Level
        </button>
      </div>

      {stability ? (
        <>
          {isFetching && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-semibold text-primary">
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              Refining with Gemini AI — results will update automatically...
            </div>
          )}
          <div className="grid gap-5 lg:grid-cols-[0.93fr_1.07fr]">
            <Card className="bg-hero text-primary-foreground relative overflow-hidden">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/75">
                  AI DISTRESS LEVEL
                </p>
                {isLowDistress ? (
                  <ShieldCheck className="h-6 w-6 text-emerald-400" />
                ) : isModerateDistress ? (
                  <AlertTriangle className="h-6 w-6 text-amber-400" />
                ) : (
                  <ShieldAlert className="h-6 w-6 text-rose-400 animate-pulse" />
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="font-display text-6xl font-bold">
                  {stability.score}/100
                </span>
                <div className="flex flex-col gap-1.5">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold w-fit ${
                      isLowDistress
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : isModerateDistress
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    }`}
                  >
                    {isLowDistress
                      ? "Low Risk (Good)"
                      : isModerateDistress
                      ? "Needs Attention"
                      : "High Danger"}
                  </span>
                  {stability.reason && (
                    <span className="inline-flex text-[11px] font-semibold text-rose-300 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-500/20 max-w-[220px] leading-tight">
                      ⚠️ {stability.reason}
                    </span>
                  )}
                </div>
              </div>

              <p className="mt-2 text-sm font-semibold text-primary-foreground/90">
                {stability.label}
              </p>
              <p className="mt-2 text-xs text-primary-foreground/75 leading-relaxed">
                {stability.summary}
              </p>

              <div className="mt-5">
                <div className="h-3 w-full overflow-hidden rounded-full bg-primary-foreground/20">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      isLowDistress
                        ? "bg-gradient-to-r from-emerald-500 to-green-400"
                        : isModerateDistress
                        ? "bg-gradient-to-r from-amber-500 to-yellow-400"
                        : "bg-gradient-to-r from-red-600 via-rose-500 to-orange-500"
                    }`}
                    style={{ width: `${Math.max(stability.score, 5)}%` }}
                  />
                </div>
                <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-primary-foreground/60">
                  <span>0 (Safe / Low Distress)</span>
                  <span>100 (Critical Danger)</span>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-foreground">
                Key Distress Risk Drivers
              </h3>
              <div className="mt-4 space-y-3">
                {stability.factors.map((f) => (
                  <div
                    key={f.name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3"
                  >
                    <p className="font-semibold text-foreground">{f.name}</p>
                    <StatusPill status={f.status}>{f.value}</StatusPill>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="mt-5">
            <h3 className="font-display text-lg font-bold text-foreground">
              Prevention & Risk Relief Plan
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Targeted protective actions for your {crops.join(", ")} crop in{" "}
              {district}.
            </p>
            <div className="mt-4">
              <ActionList items={stability.prevention.map((p) => `✅ ${p}`)} />
            </div>
          </Card>
        </>
      ) : null}
    </FarmerShell>
  );
}
