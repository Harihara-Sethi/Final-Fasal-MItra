import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Sparkles, RefreshCw } from "lucide-react";
import { FarmerShell } from "@/components/AppShell";
import { Card, Stat, StatusPill } from "@/components/kit";
import {
  fetchAIMarketIntelligence,
  type MarketDataResult,
} from "@/lib/public-apis";
import { useFarmer } from "@/context/FarmerContext";
import { translate } from "@/lib/i18n";

export const Route = createFileRoute("/farmer/market")({
  head: () => ({
    meta: [
      { title: "Market Intelligence | Fasal Mitra" },
      {
        name: "description",
        content:
          "Mandi prices, price direction and a clear sell-now-or-wait recommendation explained in simple words.",
      },
      { property: "og:title", content: "Market Intelligence | Fasal Mitra" },
      {
        property: "og:description",
        content: "Should you sell now or wait? Fasal Mitra explains why.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Market,
});

function Market() {
  const { farmer } = useFarmer();
  const lang = farmer.language;

  const crop =
    farmer.crops && farmer.crops.length > 0 ? farmer.crops[0] : "Paddy";
  const district = farmer.district || "Kolhapur";
  const state = farmer.state || "Maharashtra";

  const {
    data: market,
    isLoading,
    isFetching,
    refetch,
  } = useQuery<MarketDataResult>({
    queryKey: ["aiMarketData", crop, district, state],
    queryFn: () => fetchAIMarketIntelligence(crop, district, state),
    staleTime: 1000 * 60 * 20,
  });

  return (
    <FarmerShell
      title={translate("Market", lang)}
      subtitle={`${crop} · ${district}, ${state}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
          <Sparkles className="h-3.5 w-3.5" /> Powered by Gemini Market AI
        </span>
        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground active:scale-95 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isFetching ? "animate-spin text-primary" : ""}`}
          />
          Refresh Mandi Rates
        </button>
      </div>

      {isLoading ? (
        <Card className="flex items-center justify-center p-12 text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-3 font-semibold text-foreground">
            Analyzing Mandi Prices with Gemini AI...
          </span>
        </Card>
      ) : market ? (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <Stat
              label="Current price"
              value={market.price}
              hint={`${district} APMC`}
            />
            <Stat
              label="Weekly trend"
              value={market.change}
              hint="Market arrival momentum"
            />
            <Stat label="District Belt" value={district} hint={state} />
          </div>

          <Card className="mt-5 border-primary/25 bg-gradient-to-br from-primary/8 to-gold/10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
              Sell now or wait?
            </p>
            <p className="mt-3 font-display text-3xl font-bold text-foreground">
              {market.verdict}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {market.meaning}
            </p>
            <p className="mt-4 rounded-xl bg-card px-4 py-3 text-sm text-foreground">
              Why: Arrivals at {district} APMC for {crop} and buyer volume in{" "}
              {state} indicate stable trade with favorable holding margins.
            </p>
          </Card>

          <Card className="mt-5">
            <h3 className="font-display text-lg font-bold text-foreground">
              Nearby Mandi Yard Rates
            </h3>
            <div className="mt-4 space-y-3">
              {market.mandis.map((m) => (
                <div
                  key={m.name}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-foreground">{m.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {m.distance}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-bold text-foreground">
                      {m.price}
                    </span>
                    <StatusPill
                      status={
                        m.trend === "up"
                          ? "safe"
                          : m.trend === "flat"
                            ? "attention"
                            : "caution"
                      }
                    >
                      {m.trend === "up"
                        ? "Rising"
                        : m.trend === "flat"
                          ? "Steady"
                          : "Falling"}
                    </StatusPill>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      ) : null}
    </FarmerShell>
  );
}
