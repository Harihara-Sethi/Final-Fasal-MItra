import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Volume2, VolumeX, ArrowRight } from "lucide-react";
import { FarmerShell } from "@/components/AppShell";
import { ActionList, Btn, Card, StatusPill } from "@/components/kit";
import { assistantSuggestions, nextBestAction } from "@/lib/mock";
import {
  getLiveWeatherAdvisory,
  getDynamicMarketData,
  speakText,
  stopSpeaking,
  type LiveWeatherPlan,
} from "@/lib/public-apis";
import { useFarmer } from "@/context/FarmerContext";
import { translate, translateDynamicSentence, getLanguageCode } from "@/lib/i18n";

export const Route = createFileRoute("/farmer/home")({
  head: () => ({
    meta: [
      { title: "Today on Your Farm | Fasal Mitra" },
      {
        name: "description",
        content:
          "Your next best action, tomorrow's weather advice, crop status and market update in one farmer-friendly screen.",
      },
      { property: "og:title", content: "Today on Your Farm | Fasal Mitra" },
      {
        property: "og:description",
        content: "Personalized daily farm actions from Fasal Mitra.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FarmerHome,
});

function FarmerHome() {
  const { farmer } = useFarmer();
  const lang = farmer.language;
  const farmerLocation =
    farmer.district && farmer.state
      ? `${farmer.district}, ${farmer.state}`
      : farmer.village || "Kolhapur, Maharashtra";

  const primaryCrop =
    farmer.crops && farmer.crops.length > 0 ? farmer.crops[0] : "Paddy";

  const [showWhy, setShowWhy] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Dynamic Weather Advisory Query based on Farmer's Registered Address
  const { data: weather } = useQuery<LiveWeatherPlan>({
    queryKey: ["liveWeatherAdvisoryHome", farmerLocation],
    queryFn: () => getLiveWeatherAdvisory(farmerLocation),
    staleTime: 1000 * 60 * 15,
  });

  // Dynamic Mandi Market Data based on Farmer's Registered Crops & Location
  const market = getDynamicMarketData(
    primaryCrop,
    farmer.district || "Kolhapur",
    farmer.state || "Maharashtra",
  );

  const weatherHeadline = translateDynamicSentence(
    weather?.headline ||
      `Rain forecast update for ${farmerLocation.split(",")[0]}.`,
    lang,
  );

  const weatherActions = (
    weather?.actions || [
      "🌾 Walk your fields in the morning and inspect crop leaves",
      "💧 Check soil moisture before irrigating",
      "🚜 Ensure field drainage channels are open",
    ]
  ).map((action) => translateDynamicSentence(action, lang));

  const handleListenAdvice = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    setIsSpeaking(true);
    const greetingWord = translate("Namaskar", lang);
    const nextActionTitle = translateDynamicSentence(nextBestAction.title, lang);
    const nextActionWhy = translateDynamicSentence(nextBestAction.why, lang);
    const weatherPrefix = translate("Weather", lang);
    const locationPart = farmerLocation.split(",")[0];
    const textToSpeak = `${greetingWord} ${farmer.name || "Kisan"}. ${nextActionTitle}. ${nextActionWhy}. ${weatherPrefix} ${locationPart}: ${weatherHeadline}`;

    const speakLang = getLanguageCode(lang);
    speakText(textToSpeak, speakLang, () => {
      setIsSpeaking(false);
    });
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  return (
    <FarmerShell
      title="Today on Your Farm"
      subtitle={`👋 ${translate("Namaskar", lang)}, ${farmer.name || "Kisan"}`}
    >
      <div className="mb-6 flex items-center justify-between">
        <StatusPill status={farmer.status || "attention"}>
          🟡 {farmer.statusLabel || "Attention Needed"}
        </StatusPill>
        {weather && (
          <span className="text-xs font-semibold text-muted-foreground">
            🌦️ {weather.locationName.split(",")[0]}: {weather.currentTemp}
          </span>
        )}
      </div>

      <Card className="border-primary/25 bg-gradient-to-br from-primary/8 to-gold/10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf">
          {translate("Your Next Best Action", lang)}
        </p>
        <p className="mt-3 font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl">
          {nextBestAction.icon} {translateDynamicSentence(nextBestAction.title, lang)}
        </p>
        <p className="mt-3 text-sm font-semibold text-muted-foreground">
          {translateDynamicSentence(nextBestAction.window, lang)}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Btn onClick={() => setShowWhy((v) => !v)}>
            {showWhy
              ? translate("Hide explanation", lang)
              : translate("Why this recommendation?", lang)}
          </Btn>
          <Btn
            variant={isSpeaking ? "gold" : "outline"}
            onClick={handleListenAdvice}
            className={isSpeaking ? "animate-pulse" : ""}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="h-4 w-4 text-earth" />{" "}
                {translate("Stop Audio", lang)}
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-primary" />{" "}
                {translate("Listen to Advice", lang)}
              </>
            )}
          </Btn>
        </div>
        {showWhy && (
          <p className="mt-4 rounded-xl bg-card px-4 py-3 text-sm text-foreground">
            {translateDynamicSentence(nextBestAction.why, lang)}
          </p>
        )}
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-foreground">
              🌦️ {translate("Tomorrow's Farm Advice", lang)}
            </h3>
            <span className="text-[11px] font-semibold text-primary">
              Live API
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {weatherHeadline}
          </p>
          <div className="mt-4">
            <ActionList items={weatherActions} />
          </div>
          <Link
            to="/farmer/weather"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            {translate("View Weather Plan", lang)}{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>

        {/* Dynamic Registered Crops Card */}
        <Card>
          <h3 className="font-display text-lg font-bold text-foreground">
            🌱 {translate("Crop Status", lang)} (
            {farmer.farmSize || "Registered Land"})
          </h3>
          <div className="mt-4 space-y-3">
            {(farmer.crops && farmer.crops.length > 0
              ? farmer.crops
              : ["Paddy"]
            ).map((cropName) => (
              <div key={cropName} className="rounded-xl bg-secondary/60 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-foreground">{translate(cropName, lang)}</p>
                  <StatusPill status="safe">{translate("Good Health", lang)}</StatusPill>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {translateDynamicSentence(`Stage: ${farmer.cropStage || "Tillering"} · Location: ${farmer.district || "Local Farm"}`, lang)}
                </p>
              </div>
            ))}
          </div>
          <Link
            to="/farmer/farm"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            {translate("Open My Farm", lang)} <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>

        {/* Dynamic Mandi Prices Card */}
        <Card>
          <h3 className="font-display text-lg font-bold text-foreground">
            💰 {translate("Market Update", lang)} ({translate(primaryCrop, lang)})
          </h3>
          <p className="mt-3 font-display text-2xl font-bold text-foreground">
            {translateDynamicSentence(market.price, lang)}
          </p>
          <p className="text-sm font-semibold text-safe">{translateDynamicSentence(market.change, lang)}</p>
          <p className="mt-2 text-sm text-muted-foreground">{translateDynamicSentence(market.meaning, lang)}</p>
          <Link
            to="/farmer/market"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            {translate("Should I Sell Now?", lang)}{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>

        {/* Govt. Schemes & Subsidies Card (Replaces old help section) */}
        <Card className="border-gold/30 bg-gradient-to-br from-gold/10 via-card to-card">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-foreground">
              🏛️ {translate("Govt. Schemes & Subsidies", lang)}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-gold">
              ✨ Gemini AI Matched
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {translate(
              "Eligible for PM-KISAN, PMFBY Crop Insurance & Drip Subsidies tailored for your land size.",
              lang
            )}
          </p>
          <div className="mt-3 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <span>⏰ Next Deadline: 30 Sept 2026</span>
            <span>Est. ₹68,000+ / yr</span>
          </div>
          <Link
            to="/farmer/schemes"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold hover:underline"
          >
            {translate("Explore Eligible Schemes & Deadlines", lang)}{" "}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>

        <Card className="bg-hero text-primary-foreground">
          <h3 className="font-display text-lg font-bold">
            🎙️ {translate("Ask Your Farm Assistant", lang)}
          </h3>
          <p className="mt-2 text-sm text-primary-foreground/80">
            {translate("Speak or type in your language. Krishi Mitra answers in simple words.", lang)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {assistantSuggestions.map((q) => (
              <Link
                key={q}
                to="/farmer/assistant"
                className="rounded-full bg-primary-foreground/12 px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-foreground/20"
              >
                {q}
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </FarmerShell>
  );
}
