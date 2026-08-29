import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { FarmerShell } from "@/components/AppShell";
import { Card, StatusPill, Btn } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import {
  fetchGeminiGovtSchemes,
  type GovtScheme,
  type SchemesApiResponse,
} from "@/lib/public-apis";
import { translate } from "@/lib/i18n";
import {
  Landmark,
  Sparkles,
  Calendar,
  Clock,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  FileText,
  BadgePercent,
  Sprout,
  Coins,
  RefreshCw,
  Filter,
  AlertCircle,
  HelpCircle,
} from "lucide-react";

export const Route = createFileRoute("/farmer/schemes")({
  head: () => ({
    meta: [
      { title: "Government Schemes & Subsidies | Fasal Mitra" },
      {
        name: "description",
        content:
          "Personalized agricultural subsidies, PM-KISAN, PMFBY crop insurance and state schemes matched with Gemini AI for your farm.",
      },
      { property: "og:title", content: "Govt Schemes & Subsidies | Fasal Mitra" },
    ],
  }),
  component: GovtSchemesPage,
});

export function GovtSchemesPage() {
  const { farmer } = useFarmer();
  const lang = farmer.language;

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedDocScheme, setSelectedDocScheme] = useState<GovtScheme | null>(null);

  const farmerLocationState = farmer.state || "Maharashtra";
  const farmerLocationDistrict = farmer.district || "Kolhapur";
  const farmerCrops =
    farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy", "Sugarcane"];
  const farmSize = farmer.farmSize || "2.5 Acres";
  const farmerName = farmer.name || "Kisan";

  const {
    data: schemesData,
    isLoading,
    isRefetching,
    refetch,
  } = useQuery<SchemesApiResponse>({
    queryKey: [
      "geminiGovtSchemes",
      farmerLocationState,
      farmerLocationDistrict,
      farmerCrops.join(","),
      farmSize,
    ],
    queryFn: () =>
      fetchGeminiGovtSchemes(
        farmerLocationState,
        farmerLocationDistrict,
        farmerCrops,
        farmSize,
        farmerName
      ),
    staleTime: 1000 * 60 * 30, // 30 mins
  });

  const categories = [
    { id: "all", label: "All Schemes" },
    { id: "direct_benefit", label: "Direct Cash (PM-KISAN)" },
    { id: "insurance", label: "Crop Insurance (PMFBY)" },
    { id: "irrigation", label: "Drip & Solar Subsidy" },
    { id: "machinery", label: "Tractor & Implements" },
    { id: "credit", label: "KCC 4% Loan" },
    { id: "state_special", label: `${farmerLocationState} State Bonus` },
  ];

  const filteredSchemes = (schemesData?.schemes || []).filter((scheme) => {
    if (activeCategory === "all") return true;
    return scheme.category === activeCategory;
  });

  return (
    <FarmerShell
      title="Government Schemes & Subsidies"
      subtitle={`🏛️ ${farmerLocationDistrict}, ${farmerLocationState} · ${farmSize} (${farmerCrops.join(", ")})`}
    >
      <div className="space-y-6">
        {/* GEMINI AI PERSONALIZED ELIGIBILITY HERO BANNER */}
        <Card className="border-gold/40 bg-gradient-to-br from-gold/15 via-card to-card p-6 shadow-md">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                <Sparkles className="h-3.5 w-3.5" /> Powered by Gemini AI Scheme Matcher
              </div>
              <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                Personalized Govt Benefits for {farmer.name || "Your Farm"}
              </h2>
              <p className="max-w-2xl text-sm text-foreground/90 leading-relaxed">
                {schemesData?.aiRecommendationSummary ||
                  `Based on your ${farmSize} land in ${farmerLocationDistrict} growing ${farmerCrops.join(" & ")}, we have matched active Central and State subsidies with approaching deadlines.`}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0">
              <div className="rounded-2xl border border-primary/30 bg-primary/10 p-3 text-right">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Total Eligible Subsidy Est.
                </span>
                <span className="font-display text-2xl font-bold text-primary">
                  {schemesData?.totalEligibleBenefitEstimate || "₹68,000+ / yr"}
                </span>
              </div>
              <button
                onClick={() => refetch()}
                disabled={isLoading || isRefetching}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isRefetching ? "animate-spin text-gold" : ""}`}
                />
                Re-calculate with Gemini AI
              </button>
            </div>
          </div>
        </Card>

        {/* CATEGORY FILTER TABS */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "border border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* SCHEMES GRID */}
        {isLoading ? (
          <div className="py-16 text-center space-y-3">
            <Sparkles className="h-8 w-8 animate-spin text-gold mx-auto" />
            <p className="text-sm font-bold text-foreground">
              Matching Government Schemes with Gemini AI...
            </p>
            <p className="text-xs text-muted-foreground">
              Evaluating land holding in {farmerLocationDistrict} ({farmerLocationState}) for {farmerCrops.join(", ")}
            </p>
          </div>
        ) : filteredSchemes.length === 0 ? (
          <Card className="p-8 text-center text-sm text-muted-foreground">
            No schemes found under this filter. Try selecting "All Schemes".
          </Card>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredSchemes.map((scheme) => {
              const isUrgent = scheme.deadlineUrgency === "urgent";
              const isSoon = scheme.deadlineUrgency === "soon";

              return (
                <Card
                  key={scheme.id}
                  className={`flex flex-col justify-between p-6 transition-all hover:shadow-lg border-2 ${
                    isUrgent
                      ? "border-urgent/50 bg-urgent/5"
                      : isSoon
                        ? "border-caution/40 bg-caution/5"
                        : "border-border bg-card"
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* CARD HEADER */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                          🏛️ {scheme.categoryLabel}
                        </span>
                        <h3 className="font-display text-base font-bold text-foreground leading-snug">
                          {scheme.name}
                        </h3>
                      </div>
                      <div className="rounded-xl bg-gold/15 px-2.5 py-1 text-center shrink-0">
                        <span className="block text-[10px] font-bold text-muted-foreground">
                          Match
                        </span>
                        <span className="font-display text-xs font-bold text-gold">
                          {scheme.relevanceScore}%
                        </span>
                      </div>
                    </div>

                    {/* BENEFIT & SUBSIDY HIGHLIGHT */}
                    <div className="rounded-xl border border-border/80 bg-card p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-muted-foreground uppercase tracking-wider text-[10px]">
                          Calculated Benefit
                        </span>
                        <span className="font-display text-sm font-bold text-emerald-600 dark:text-emerald-400">
                          {scheme.subsidyAmount}
                        </span>
                      </div>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        {scheme.benefit}
                      </p>
                    </div>

                    {/* DEADLINE / LAST DATE TO APPLY - PROMINENT DISPLAY */}
                    <div
                      className={`flex items-center gap-2 rounded-xl p-3 text-xs font-bold ${
                        isUrgent
                          ? "bg-urgent/15 text-urgent border border-urgent/30"
                          : isSoon
                            ? "bg-caution/15 text-caution border border-caution/30"
                            : "bg-secondary text-foreground"
                      }`}
                    >
                      <Clock className="h-4 w-4 shrink-0" />
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-muted-foreground">
                          Last Date to Apply
                        </span>
                        <span>{scheme.lastDateToApply}</span>
                      </div>
                    </div>

                    {/* ELIGIBILITY & AI REASONING */}
                    <div className="space-y-1 text-xs">
                      <p className="text-muted-foreground">
                        <strong>Eligibility:</strong> {scheme.eligibility}
                      </p>
                      <p className="text-leaf font-medium flex items-center gap-1 mt-1">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        <span>{scheme.aiReasoning}</span>
                      </p>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedDocScheme(scheme)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground"
                    >
                      <FileText className="h-3.5 w-3.5 text-primary" /> View Required Documents ({scheme.requiredDocuments.length})
                    </button>

                    <a
                      href={scheme.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105 transition-all"
                    >
                      Apply on Govt Portal <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* REQUIRED DOCUMENTS MODAL */}
        {selectedDocScheme && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
            <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary font-bold">
                    <FileText className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      Document Checklist
                    </h3>
                    <p className="text-xs text-muted-foreground truncate max-w-[240px]">
                      {selectedDocScheme.name}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDocScheme(null)}
                  className="rounded-xl p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-3">
                <p className="text-xs text-muted-foreground">
                  Keep these original documents & self-attested photocopies ready before applying:
                </p>
                <div className="space-y-2">
                  {selectedDocScheme.requiredDocuments.map((docName, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary/40 p-3 text-xs font-semibold text-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-leaf shrink-0" />
                      <span>{docName}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-gold/10 p-3 text-xs text-foreground border border-gold/30">
                  <span className="font-bold block">💡 Application Tip:</span>
                  Ensure your mobile number is linked with your Aadhaar and Bank account for instant DBT subsidy transfer.
                </div>
              </div>

              <div className="mt-5 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedDocScheme(null)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary"
                >
                  Close
                </button>
                <a
                  href={selectedDocScheme.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105"
                >
                  Open Official Portal <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </FarmerShell>
  );
}
