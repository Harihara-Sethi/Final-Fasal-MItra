import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  MapPin,
  Volume2,
  VolumeX,
  RefreshCw,
  Droplets,
  Wind,
  Thermometer,
  CloudRain,
  Navigation,
} from "lucide-react";
import { FarmerShell } from "@/components/AppShell";
import { ActionList, Btn, Card, StatusPill } from "@/components/kit";
import {
  getLiveWeatherAdvisory,
  speakText,
  stopSpeaking,
  type LiveWeatherPlan,
} from "@/lib/public-apis";
import { useFarmer } from "@/context/FarmerContext";

export const Route = createFileRoute("/farmer/weather")({
  head: () => ({
    meta: [
      { title: "Weather to Action | Fasal Mitra" },
      {
        name: "description",
        content:
          "Live weather forecast translated into immediate farm decisions: safe spraying windows, irrigation advice and 5-day outlook.",
      },
      { property: "og:title", content: "Live Weather to Action | Fasal Mitra" },
      {
        property: "og:description",
        content: "Forecast translated into farm decisions, not just numbers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Weather,
});

function Weather() {
  const { farmer } = useFarmer();
  const defaultLoc =
    farmer.district && farmer.state
      ? `${farmer.district}, ${farmer.state}`
      : "Kolhapur, Maharashtra";

  const [selectedLocName, setSelectedLocName] = useState(defaultLoc);
  const [customCoords, setCustomCoords] = useState<{
    lat?: number;
    lon?: number;
  }>({});
  const [isSpeaking, setIsSpeaking] = useState(false);

  const {
    data: weather,
    isLoading,
    isFetching,
    refetch,
  } = useQuery<LiveWeatherPlan>({
    queryKey: [
      "liveWeather",
      selectedLocName,
      customCoords.lat,
      customCoords.lon,
    ],
    queryFn: () =>
      getLiveWeatherAdvisory(
        selectedLocName,
        customCoords.lat,
        customCoords.lon,
      ),
    staleTime: 1000 * 60 * 15,
  });

  const handleUseGPS = () => {
    if (!navigator.geolocation) {
      alert("GPS location is not supported on this device.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSelectedLocName("My Farm GPS Location");
        setCustomCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      () => {
        alert(
          "Could not fetch GPS location. Showing registered location weather.",
        );
      },
    );
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    if (!weather) return;
    setIsSpeaking(true);

    const speechScript = `Weather update for ${weather.locationName}. ${weather.headline}. Current temperature is ${weather.currentTemp} with humidity ${weather.humidity} and wind speed ${weather.windSpeed}. Recommended actions: ${weather.actions.join(". ")}`;

    speakText(speechScript, "hi-IN", () => {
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
      title="What This Means for Your Farm"
      subtitle="🌦️ Live weather to action"
    >
      {/* Location Selector & Live Controls */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-card border border-border p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Location:
          </span>
          <input
            type="text"
            value={selectedLocName}
            onChange={(e) => {
              setSelectedLocName(e.target.value);
              setCustomCoords({});
            }}
            placeholder="Enter district/city (e.g. Ludhiana, Punjab)"
            className="rounded-xl border border-input bg-background px-3 py-1.5 text-sm font-semibold text-foreground outline-none focus:ring-2 focus:ring-ring min-w-[200px]"
          />
          <button
            onClick={handleUseGPS}
            title="Use current GPS location"
            className="inline-flex items-center gap-1 rounded-xl bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary/80"
          >
            <Navigation className="h-3.5 w-3.5 text-primary" /> GPS
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Btn
            variant={isSpeaking ? "gold" : "outline"}
            onClick={handleSpeak}
            className="py-2 px-3 text-xs"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="h-4 w-4 animate-pulse text-earth" /> Stop
                Audio
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-primary" /> 🎙️ Listen Advisory
              </>
            )}
          </Btn>
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            title="Refresh Live Weather API"
            className="rounded-xl border border-border p-2 text-muted-foreground hover:bg-secondary active:scale-95 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${isFetching ? "animate-spin text-primary" : ""}`}
            />
          </button>
        </div>
      </div>

      {isLoading ? (
        <Card className="flex items-center justify-center p-12 text-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-3 font-semibold text-foreground">
            Fetching live weather data from Open-Meteo API...
          </span>
        </Card>
      ) : weather ? (
        <>
          {/* Main Weather Hero Card */}
          <Card className="bg-hero text-primary-foreground relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
                Live Forecast · {weather.locationName}
              </p>
              <span className="rounded-full bg-primary-foreground/20 px-3 py-0.5 text-xs font-bold text-primary-foreground">
                🟢 Live Open-Meteo Feed
              </span>
            </div>

            <p className="mt-3 font-display text-2xl font-bold sm:text-3xl leading-snug">
              {weather.headline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium text-primary-foreground/90">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1">
                <Thermometer className="h-4 w-4 text-accent" />{" "}
                {weather.currentTemp} now
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1">
                <CloudRain className="h-4 w-4 text-blue-200" />{" "}
                {weather.rainProbability}% rain chance
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1">
                <Droplets className="h-4 w-4 text-cyan-200" />{" "}
                {weather.humidity} humidity
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/15 px-2.5 py-1">
                <Wind className="h-4 w-4 text-emerald-200" />{" "}
                {weather.windSpeed} winds
              </span>
            </div>
          </Card>

          {/* Action List & Best Activity Windows */}
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <Card>
              <h3 className="font-display text-lg font-bold text-foreground">
                🚜 Field Actions for Next 24-48 Hours
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Calculated dynamically from rain probability and wind speeds.
              </p>
              <div className="mt-4">
                <ActionList items={weather.actions} />
              </div>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-foreground">
                🕒 Best Activity Windows
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Optimal times for spraying, irrigation, and field work.
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {weather.activityWindows.map((r) => (
                  <div
                    key={r.act}
                    className="flex items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{r.act}</p>
                      <p className="text-xs text-muted-foreground">{r.win}</p>
                      {r.reason && (
                        <p className="text-[11px] text-muted-foreground/80 italic mt-0.5">
                          {r.reason}
                        </p>
                      )}
                    </div>
                    <StatusPill status={r.s}>
                      {r.s === "safe"
                        ? "Good"
                        : r.s === "attention"
                          ? "Wait"
                          : "Avoid"}
                    </StatusPill>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* 5-Day Extended Outlook */}
          <Card className="mt-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-foreground">
                Next 5 Days Outlook
              </h3>
              <span className="text-xs text-muted-foreground">
                Updated in real-time
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-5">
              {weather.days.map((d) => (
                <div
                  key={d.day}
                  className="rounded-xl bg-secondary/60 p-4 text-center border border-border/40"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {d.day}
                  </p>
                  <p className="text-[11px] text-muted-foreground/70">
                    {d.date}
                  </p>
                  <p className="mt-2 font-display text-xl font-bold text-foreground">
                    {d.temp}
                  </p>
                  <p className="text-xs font-semibold text-primary mt-0.5">
                    🌧️ {d.rain}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground font-medium">
                    {d.note}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </>
      ) : null}
    </FarmerShell>
  );
}
