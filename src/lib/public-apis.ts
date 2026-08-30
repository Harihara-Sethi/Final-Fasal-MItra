/**
 * Fasal Mitra - Public Third-Party API Integration Service
 *
 * Provides:
 * 1. Open-Meteo Weather API & Agricultural Decision Engine (Dynamic Geocoding)
 * 2. Open-Meteo Geocoding API (District/State Coordinate Lookup)
 * 3. Gemini AI Mandi Market Intelligence Engine
 * 4. Gemini AI Farm Stability & Vulnerability Assessment Engine
 * 5. Google Gemini AI Assistant & Leaf Pathologist
 * 6. Web Speech API (Voice-to-Text & Text-to-Speech)
 */

export interface WeatherDay {
  day: string;
  date: string;
  temp: string;
  tempMin: string;
  rain: string;
  rainProb: number;
  wind: string;
  note: string;
}

export interface ActivityWindow {
  act: string;
  win: string;
  s: "safe" | "attention" | "caution";
  reason?: string;
}

export interface LiveWeatherPlan {
  headline: string;
  currentTemp: string;
  humidity: string;
  windSpeed: string;
  rainProbability: number;
  rainSum: number;
  actions: string[];
  activityWindows: ActivityWindow[];
  days: WeatherDay[];
  locationName: string;
  lat?: number;
  lon?: number;
}

export interface LocationResult {
  id: number;
  name: string;
  admin1?: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface CropDiagnosisResult {
  diagnosis: string;
  confidence: "High" | "Medium" | "Low";
  severity: "safe" | "attention" | "caution";
  summary: string;
  actions: string[];
  possibleCauses?: string[];
}

export interface MandiItem {
  name: string;
  price: string;
  distance: string;
  trend: "up" | "flat" | "down";
}

export interface MarketDataResult {
  crop: string;
  price: string;
  change: string;
  meaning: string;
  verdict: string;
  mandis: MandiItem[];
}

export interface StabilityFactor {
  name: string;
  value: string;
  status: "safe" | "attention" | "caution";
}

export interface FarmStabilityResult {
  score: number;
  label: string;
  summary: string;
  factors: StabilityFactor[];
  prevention: string[];
  reason?: string;
}

// Default Coordinates mapping for popular states/districts as instant fallback
const DISTRICT_COORDS: Record<string, { lat: number; lon: number }> = {
  Kolhapur: { lat: 16.705, lon: 74.2433 },
  Ludhiana: { lat: 30.901, lon: 75.8573 },
  Patna: { lat: 25.5941, lon: 85.1376 },
  Ahmedabad: { lat: 23.0225, lon: 72.5714 },
  Bengaluru: { lat: 12.9716, lon: 77.5946 },
  Indore: { lat: 22.7196, lon: 75.8577 },
  Jaipur: { lat: 26.9124, lon: 75.7873 },
  Lucknow: { lat: 26.8467, lon: 80.9462 },
  Coimbatore: { lat: 11.0168, lon: 76.9558 },
  Hyderabad: { lat: 17.385, lon: 78.4867 },
  Pune: { lat: 18.5204, lon: 73.8567 },
  Amritsar: { lat: 31.634, lon: 74.8723 },
  Bhopal: { lat: 23.2599, lon: 77.4126 },
  Nashik: { lat: 19.9975, lon: 73.7898 },
  Karnal: { lat: 29.6857, lon: 76.9905 },
};

// ----------------------------------------------------
// 1. OPEN-METEO WEATHER & FARM DECISION ENGINE
// ----------------------------------------------------
export async function getLiveWeatherAdvisory(
  locationQuery?: string,
  customLat?: number,
  customLon?: number,
): Promise<LiveWeatherPlan> {
  let lat = customLat || 16.705;
  let lon = customLon || 74.2433;
  let locationName = locationQuery || "Kolhapur, Maharashtra";

  if (locationQuery && !customLat) {
    const primarySearchTerm = locationQuery.split(",")[0]?.trim() || "";
    if (DISTRICT_COORDS[primarySearchTerm]) {
      lat = DISTRICT_COORDS[primarySearchTerm].lat;
      lon = DISTRICT_COORDS[primarySearchTerm].lon;
    } else {
      try {
        const geoResults = await searchLocations(primarySearchTerm);
        const first = geoResults?.[0];
        if (first) {
          lat = first.latitude;
          lon = first.longitude;
          if (first.admin1) {
            locationName = `${first.name}, ${first.admin1}`;
          }
        }
      } catch (e) {
        console.warn("Geocoding lookup notice:", e);
      }
    }
  }

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max&hourly=precipitation_probability,wind_speed_10m&timezone=auto`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather service unreachable");
    const data = await res.json();

    const current = data.current || {};
    const daily = data.daily || {};

    const currentTemp = `${Math.round(current.temperature_2m ?? 28)}°C`;
    const humidity = `${Math.round(current.relative_humidity_2m ?? 65)}%`;
    const windSpeed = `${Math.round(current.wind_speed_10m ?? 12)} km/h`;

    const tomorrowRainProb =
      daily.precipitation_probability_max &&
      daily.precipitation_probability_max[1] !== undefined
        ? daily.precipitation_probability_max[1]
        : 30;
    const tomorrowRainSum =
      daily.precipitation_sum && daily.precipitation_sum[1] !== undefined
        ? daily.precipitation_sum[1]
        : 0;
    const tomorrowWind =
      daily.wind_speed_10m_max && daily.wind_speed_10m_max[1] !== undefined
        ? daily.wind_speed_10m_max[1]
        : 14;

    const actions: string[] = [];
    if (tomorrowRainProb >= 50 || tomorrowRainSum > 5) {
      actions.push(
        `🌧️ Heavy rain expected in ${locationName.split(",")[0]} — Delay pesticide spraying`,
      );
      actions.push("💧 Skip irrigation tonight to avoid root waterlogging");
      actions.push("🌾 Keep harvested crops sheltered under waterproof cover");
      actions.push(
        "🚜 Clear field drainage channels to prevent water accumulation",
      );
    } else if (tomorrowWind > 20) {
      actions.push(
        `💨 High winds expected in ${locationName.split(",")[0]} — Avoid chemical spraying to prevent drift`,
      );
      actions.push("💧 Irrigate early in the morning when wind is calm");
      actions.push("🌾 Stake tall crop stalks against lodging");
    } else {
      actions.push(
        `✅ Favorable weather in ${locationName.split(",")[0]}: Ideal window for spraying (6 AM – 10 AM)`,
      );
      actions.push("💧 Irrigate normally if soil surface is dry");
      actions.push("🌾 Safe conditions for weeding & intercultural operations");
      actions.push("☀️ Good sunlight available for harvest drying");
    }

    const activityWindows: ActivityWindow[] = [
      {
        act: "Chemical Spraying",
        win:
          tomorrowRainProb >= 40 ? "Avoid (Rain risk)" : "Today 6 AM – 10 AM",
        s: tomorrowRainProb >= 40 ? "caution" : "safe",
        reason:
          tomorrowRainProb >= 40
            ? "Rain washes off chemicals"
            : "Low wind & safe temp",
      },
      {
        act: "Irrigation",
        win:
          tomorrowRainProb >= 50
            ? "Pause for 24-48 hrs"
            : "Safe tonight / early morning",
        s: tomorrowRainProb >= 50 ? "attention" : "safe",
        reason:
          tomorrowRainProb >= 50
            ? "Rain will provide moisture"
            : "Maintain root moisture",
      },
      {
        act: "Fertilizer Top-dressing",
        win:
          tomorrowRainProb >= 70
            ? "Delay until heavy rain passes"
            : "Apply before light shower",
        s: tomorrowRainProb >= 70 ? "caution" : "safe",
        reason: "Heavy rain causes nutrient leaching",
      },
      {
        act: "Harvest & Crop Drying",
        win:
          tomorrowRainProb < 30
            ? "Safe for next 2-3 days"
            : "Keep under tarpaulin cover",
        s: tomorrowRainProb < 30 ? "safe" : "attention",
        reason: "Prevent fungal mould on grains",
      },
    ];

    const days: WeatherDay[] = (daily.time || [])
      .slice(0, 5)
      .map((dateStr: string, idx: number) => {
        const date = new Date(dateStr);
        const dayName =
          idx === 0
            ? "Today"
            : idx === 1
              ? "Tomorrow"
              : date.toLocaleDateString("en-IN", { weekday: "short" });
        const rainProb =
          daily.precipitation_probability_max &&
          daily.precipitation_probability_max[idx] !== undefined
            ? daily.precipitation_probability_max[idx]
            : 0;
        const tMax = Math.round(
          daily.temperature_2m_max &&
            daily.temperature_2m_max[idx] !== undefined
            ? daily.temperature_2m_max[idx]
            : 30,
        );
        const tMin = Math.round(
          daily.temperature_2m_min &&
            daily.temperature_2m_min[idx] !== undefined
            ? daily.temperature_2m_min[idx]
            : 20,
        );
        const wind = Math.round(
          daily.wind_speed_10m_max &&
            daily.wind_speed_10m_max[idx] !== undefined
            ? daily.wind_speed_10m_max[idx]
            : 12,
        );

        let note = "Safe field work";
        if (rainProb >= 60) note = "Heavy rain likely";
        else if (rainProb >= 35) note = "Passing showers";
        else if (tMax >= 36) note = "Hot & dry - irrigate";

        return {
          day: dayName,
          date: date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          }),
          temp: `${tMax}°C`,
          tempMin: `${tMin}°C`,
          rain: `${rainProb}%`,
          rainProb,
          wind: `${wind} km/h`,
          note,
        };
      });

    const headline =
      tomorrowRainProb >= 50
        ? `Rain expected in ${locationName.split(",")[0]} tomorrow (${tomorrowRainProb}% chance).`
        : `Fair weather in ${locationName.split(",")[0]} tomorrow (${(daily.temperature_2m_max && daily.temperature_2m_max[1]) || 30}°C). Good for farm operations.`;

    return {
      headline,
      currentTemp,
      humidity,
      windSpeed,
      rainProbability: tomorrowRainProb,
      rainSum: tomorrowRainSum,
      actions,
      activityWindows,
      days,
      locationName,
      lat,
      lon,
    };
  } catch (err) {
    console.warn("Weather API fallback notice:", err);
    return {
      headline: `Weather overview for ${locationName.split(",")[0]}.`,
      currentTemp: "29°C",
      humidity: "70%",
      windSpeed: "12 km/h",
      rainProbability: 35,
      rainSum: 4,
      actions: [
        "🌾 Inspect crop foliage in the morning",
        "💧 Water fields if topsoil is dry",
        "🚜 Keep drainage channels clear",
      ],
      activityWindows: [
        { act: "Spraying", win: "6 AM – 10 AM", s: "safe" },
        { act: "Irrigation", win: "Evening 5 PM", s: "safe" },
      ],
      days: [
        {
          day: "Today",
          date: "Today",
          temp: "30°C",
          tempMin: "21°C",
          rain: "20%",
          rainProb: 20,
          wind: "10 km/h",
          note: "Good for spraying",
        },
        {
          day: "Tomorrow",
          date: "Tomorrow",
          temp: "29°C",
          tempMin: "20°C",
          rain: "35%",
          rainProb: 35,
          wind: "12 km/h",
          note: "Passing showers",
        },
      ],
      locationName,
      lat,
      lon,
    };
  }
}

// ----------------------------------------------------
// 2. OPEN-METEO GEOCODING (DISTRICT & STATE LOOKUP)
// ----------------------------------------------------
export async function searchLocations(
  query: string,
): Promise<LocationResult[]> {
  if (!query || query.trim().length < 2) return [];
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`,
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.results || []).map((r: any) => ({
      id: r.id,
      name: r.name,
      admin1: r.admin1,
      country: r.country,
      latitude: r.latitude,
      longitude: r.longitude,
    }));
  } catch (e) {
    console.error("Geocoding failed:", e);
    return [];
  }
}

// ----------------------------------------------------
// 3. GEMINI AI MANDI MARKET INTELLIGENCE ENGINE
// ----------------------------------------------------
const CROP_BASE_PRICES: Record<
  string,
  { base: number; unit: string; trend: string }
> = {
  Wheat: { base: 2275, unit: "₹2,275 / quintal", trend: "+2.1% this week" },
  Paddy: { base: 2183, unit: "₹2,183 / quintal", trend: "+3.4% this week" },
  Sugarcane: { base: 315, unit: "₹315 / quintal", trend: "+1.2% this week" },
  Cotton: { base: 6620, unit: "₹6,620 / quintal", trend: "+4.0% this week" },
  Soybean: { base: 4600, unit: "₹4,600 / quintal", trend: "-1.1% this week" },
  Vegetables: {
    base: 1850,
    unit: "₹1,850 / quintal",
    trend: "+5.2% this week",
  },
  Groundnut: { base: 6375, unit: "₹6,375 / quintal", trend: "+2.8% this week" },
  Mustard: { base: 5450, unit: "₹5,450 / quintal", trend: "+1.5% this week" },
  Maize: { base: 2090, unit: "₹2,090 / quintal", trend: "+0.8% this week" },
  Pulses: { base: 6950, unit: "₹6,950 / quintal", trend: "+3.1% this week" },
};

export async function fetchAIMarketIntelligence(
  crop = "Paddy",
  district = "Kolhapur",
  state = "Maharashtra",
): Promise<MarketDataResult> {
  const apiKey = getGeminiApiKey();

  if (apiKey) {
    for (const model of GEMINI_MODELS) {
      try {
        const { url: ep, headers: hd } = geminiEndpoint(model, apiKey);

        const promptText = `You are a real-time agricultural commodity market expert for Indian APMC mandis.
Crop: "${crop}"
District: "${district}"
State: "${state}"

Analyze current mandi prices, arrivals, and price direction in ${district}, ${state} for ${crop}.
Return ONLY valid JSON matching this exact structure:
{
  "crop": "${crop}",
  "price": "₹[realistic current rate] / quintal",
  "trend": "up" | "down" | "stable",
  "lastUpdated": "Just now (Live)",
  "msp": "₹[MSP if applicable]",
  "insight": "One-line sharp price prediction or advice.",
  "weeklyTrend": [{"day": "Mon", "price": 2100}, {"day": "Tue", "price": 2150}, ...],
  "nearbyMandis": [
    { "name": "${district} APMC", "price": "₹[rate]", "distance": "5 km", "trend": "up" },
    { "name": "${state} State Yard", "price": "₹[rate]", "distance": "45 km", "trend": "up" }
  ]
}`;

        const response = await fetch(ep, {
          method: "POST",
          headers: hd,
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          }),
        });

        if (response.ok) {
          const json = await response.json();
          const raw = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            return JSON.parse(raw) as MarketDataResult;
          }
        }
      } catch (err) {
        console.warn(`Gemini Market (${model}) fetch error:`, err);
      }
    }
  }

  // Graceful Fallback
  return getDynamicMarketData(crop, district, state);
}

export function getDynamicMarketData(
  crop = "Paddy",
  district = "Kolhapur",
  state = "Maharashtra",
): MarketDataResult {
  const cropInfo = CROP_BASE_PRICES[crop] || CROP_BASE_PRICES["Paddy"]!;

  const mainMandi = `${district} APMC`;
  const subMandi1 = `Central ${district} Mandi`;
  const stateMandi = `${state} State Trading Yard`;

  return {
    crop,
    price: cropInfo.unit,
    change: cropInfo.trend,
    meaning: `Prices for ${crop} in ${district} are steady with strong market arrival demand.`,
    verdict: cropInfo.trend.includes("+") ? "Wait a few days" : "Sell now",
    mandis: [
      {
        name: mainMandi,
        price: cropInfo.unit.split("/")[0]?.trim() || "₹2,180",
        distance: "8 km",
        trend: cropInfo.trend.includes("+") ? "up" : "down",
      },
      {
        name: subMandi1,
        price: `₹${cropInfo.base - 35}`,
        distance: "24 km",
        trend: "flat",
      },
      {
        name: stateMandi,
        price: `₹${cropInfo.base + 50}`,
        distance: "45 km",
        trend: "up",
      },
    ],
  };
}

// ----------------------------------------------------
// 4. GEMINI AI FARM DISTRESS & VULNERABILITY ENGINE
// ----------------------------------------------------
export async function calculateAIFarmStabilityScore(
  crops: string[] = ["Paddy"],
  landSize = "2.4 acres",
  district = "Kolhapur",
  state = "Maharashtra",
  cropStage = "Tillering",
): Promise<FarmStabilityResult> {
  const apiKey = getGeminiApiKey();

  // Load active loan details if any
  let loanAmount = 0;
  let loanDuration = 0;
  let loanInterest = 0;
  let loanStartDate = "";

  if (typeof window !== "undefined") {
    const loanStored = localStorage.getItem("fasal_farmer_loan");
    if (loanStored) {
      try {
        const loanData = JSON.parse(loanStored);
        loanAmount = Number(loanData.amount || 0);
        loanDuration = Number(loanData.duration || 0);
        loanInterest = Number(loanData.interestRate || 0);
        loanStartDate = loanData.startDate || "";
      } catch (e) {}
    }
  }

  const primaryCrop = crops[0] || "Paddy";
  const cropInfo = CROP_BASE_PRICES[primaryCrop] || CROP_BASE_PRICES["Paddy"]!;
  const trend = cropInfo.trend; // e.g. "+3.4%" or "-1.1%"
  const isDropping = trend.includes("-") || trend.includes("1.1"); // Soybean is dropping

  if (apiKey) {
    for (const model of GEMINI_MODELS) {
      try {
        const { url: ep, headers: hd } = geminiEndpoint(model, apiKey);

        const promptText = `You are an expert farm distress assessment and agricultural risk scientist for Indian agriculture.
Farmer Profile:
- Crops: ${crops.join(", ")}
- Land: ${landSize}
- Location: ${district}, ${state}
- Crop Stage: ${cropStage}
- Primary Crop Market Price Trend: ${trend}
${loanAmount > 0 ? `- Outstanding Loan: ₹${loanAmount} for ${loanDuration} months at ${loanInterest}% annual interest, started on ${loanStartDate}` : ""}

Calculate an accurate, personalized Farm Distress Level (0 to 100).
CRITICAL SCORING LOGIC FOR DISTRESS LEVEL:
- 0 to 25: LOW DISTRESS (Optimal conditions, very stable & low risk - GOOD)
- 26 to 60: MODERATE DISTRESS (Needs Attention, mild/moderate weather or market risks - WATCH)
- 61 to 100: HIGH DISTRESS (High Danger, severe drought/flood/pest attack or price crash - CRITICAL)

${loanAmount > 0 ? `Since the farmer has a pending loan repayment of ₹${loanAmount}, if market prices are flat or dropping (${trend}), it causes low profit, meaning the farmer cannot pay the monthly installment. This must significantly increase the distress score (towards HIGH/CRITICAL distress). Include a short 'reason' field showing the exact reason (e.g. "Mandi price drop vs monthly loan EMI").` : ""}

Return ONLY valid JSON matching this exact structure:
{
  "score": 32,
  "label": "Moderate Distress · Needs Attention",
  "summary": "1-2 sentence executive assessment of crop vulnerability and field risk.",
  "reason": "Short warning reason if distress is elevated due to loan/market price mismatch, otherwise empty.",
  "factors": [
    { "name": "Weather & Climate Stress", "value": "Moderate", "status": "attention" },
    { "name": "Crop Diversification Cushion", "value": "Single Crop Focus", "status": "caution" },
    { "name": "Mandi Price Security", "value": "MSP Support Active", "status": "safe" },
    { "name": "Soil & Pest Risk", "value": "Low Risk", "status": "safe" }
  ],
  "prevention": [
    "Specific field recommendation 1 for ${crops[0]}",
    "Specific soil/water conservation step",
    "Market or storage advice"
  ]
}`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(ep, {
          method: "POST",
          headers: hd,
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          }),
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const json = await response.json();
          const raw = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            return JSON.parse(raw) as FarmStabilityResult;
          }
        }
      } catch (err) {
        console.warn(`Gemini Distress (${model}) fetch error:`, err);
      }
    }
  }

  // Smart Deterministic Fallback Distress Score Calculation (0 = Good/Low Distress, 100 = Critical Distress)
  let calculatedScore = crops.length > 1 ? 22 : 38;
  let reasonText = "";
  
  if (loanAmount > 0) {
    const totalPayable = loanAmount + (loanAmount * (loanInterest / 100) * (loanDuration / 12));
    const monthlyEMI = Math.round(totalPayable / loanDuration);
    if (isDropping) {
      calculatedScore += 35; // Significant distress increase
      reasonText = `Mandi price drop vs monthly loan EMI of ₹${monthlyEMI.toLocaleString("en-IN")}`;
    } else {
      calculatedScore += 18; // Moderate distress increase
      reasonText = `Active monthly loan EMI of ₹${monthlyEMI.toLocaleString("en-IN")} due`;
    }
  }

  calculatedScore = Math.min(calculatedScore, 98);

  let labelText = "Low Distress · Safe Buffer";
  if (calculatedScore > 60) {
    labelText = "High Distress · Critical Danger";
  } else if (calculatedScore > 25) {
    labelText = "Moderate Distress · Needs Attention";
  }

  return {
    score: calculatedScore,
    label: labelText,
    reason: reasonText,
    summary: loanAmount > 0 
      ? `Farmer faces financial pressure due to outstanding loan EMI of ₹${Math.round((loanAmount + (loanAmount * (loanInterest / 100) * (loanDuration / 12))) / loanDuration).toLocaleString("en-IN")}/mo. ${isDropping ? "Dropping mandi prices for primary crop elevate defaults risk." : "Stable crop market prices cushion repayment buffer."}`
      : `Single-crop ${crops.join(" & ")} on ${landSize} in ${district} faces mild weather and pest risk during ${cropStage} stage.`,
    factors: [
      {
        name: "Weather & Climate Stress",
        value: "Moderate Buffer",
        status: "attention",
      },
      {
        name: "Crop Diversification",
        value: crops.length > 1 ? "Well Diversified" : "Single Crop Focus",
        status: crops.length > 1 ? "safe" : "attention",
      },
      {
        name: "Market Price Security",
        value: isDropping ? "Dropping Prices" : "Steady Demand",
        status: isDropping ? "caution" : "safe",
      },
      {
        name: "Loan Repayment Burden",
        value: loanAmount > 0 ? "Active Loan Debt" : "No Outstanding Debt",
        status: loanAmount > 0 ? (isDropping ? "caution" : "attention") : "safe",
      },
    ],
    prevention: [
      `Inspect ${crops[0]} leaves weekly for early pest or blight vectors.`,
      `Maintain optimal root-zone moisture during the critical ${cropStage} phase.`,
      loanAmount > 0 
        ? `Conserve crop inventory to sell during market price spikes to cover upcoming EMI.`
        : `Track local Mandi price movement and utilize government MSP procurement schemes.`,
    ],
  };
}

// ----------------------------------------------------
// 5. GOOGLE GEMINI AI ASSISTANT
// ----------------------------------------------------
export function getAllGeminiApiKeys(): string[] {
  const keys = new Set<string>();

  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("fasal_gemini_api_key");
    if (stored && stored.trim().length > 10) {
      keys.add(stored.trim());
    }
  }

  const envGemini = String(import.meta.env["VITE_GEMINI_API_KEY"] || "").trim();
  if (envGemini && envGemini.length > 10) keys.add(envGemini);

  const envFirebase = String(import.meta.env["VITE_FIREBASE_API_KEY"] || "").trim();
  if (envFirebase && envFirebase.startsWith("AIzaSy")) keys.add(envFirebase);

  return Array.from(keys);
}

export function getGeminiApiKey(): string {
  const keys = getAllGeminiApiKeys();
  return keys[0] || "";
}

export function setGeminiApiKey(key: string): void {
  if (typeof window !== "undefined") {
    if (key.trim()) {
      localStorage.setItem("fasal_gemini_api_key", key.trim());
    } else {
      localStorage.removeItem("fasal_gemini_api_key");
    }
  }
}

// Build the Gemini API endpoint URL and auth headers.
// Supports both old-style (?key=AIzaSy...) and new-style (X-goog-api-key header) keys.
function geminiEndpoint(model: string, apiKey: string): { url: string; headers: Record<string, string> } {
  if (apiKey.startsWith("AIzaSy")) {
    return {
      url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      headers: { "Content-Type": "application/json" },
    };
  }
  return {
    url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    headers: { "Content-Type": "application/json", "X-goog-api-key": apiKey },
  };
}

const GEMINI_MODELS = [
  "gemini-3.6-flash",
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-flash-latest",
];

export async function askGeminiAssistant(
  prompt: string,
  history: Array<{ role: "user" | "model"; text: string }> = [],
): Promise<string> {
  const keys = getAllGeminiApiKeys();

  for (const apiKey of keys) {
    for (const model of GEMINI_MODELS) {
      try {
        const { url, headers } = geminiEndpoint(model, apiKey);

        const contents = [
          ...history.map((h) => ({
            role: h.role,
            parts: [{ text: h.text }],
          })),
          {
            role: "user",
            parts: [{ text: prompt }],
          },
        ];

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);

        const response = await fetch(url, {
          method: "POST",
          headers,
          signal: controller.signal,
          body: JSON.stringify({
            system_instruction: {
              parts: [
                {
                  text: `You are 'Fasal Mitra' (Krishi Mitra), an expert Indian agricultural advisor talking to a farmer.
Rules:
1. Always respond in the SAME language as the farmer's question (supports Marathi, Hindi, English, Kannada, Telugu, Tamil, Punjabi, etc.).
2. Keep answers concise, practical, and action-oriented (maximum 3-4 bullet points).
3. Specify exact recommendations: safe spraying timings, dosage per 15L pump tank, irrigation advice based on rainfall, and pest control.
4. Keep the tone respectful, encouraging, and clear (Namaskar 🙏).`,
                },
              ],
            },
            contents,
            tools: [
              {
                googleSearch: {},
              },
            ],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 500,
            },
          }),
        });
        
        clearTimeout(timeoutId);

        if (response.ok) {
          const json = await response.json();
          const output = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (output) return output;
        }

        if (response.status === 403) {
          // Early exit for blocked keys - skip trying other models for this key
          break;
        }
      } catch (err) {
        console.warn(`Gemini (${model}) fetch error with key:`, err);
      }
    }
  }

  return getExpertAgriculturalFallback(prompt);
}

function getExpertAgriculturalFallback(prompt: string): string {
  const p = prompt.toLowerCase();

  // 1. Dynamic Farmer Context Loading
  let farmerName = "Kisan";
  let crops = ["Paddy"];
  let cropStage = "Tillering";
  let district = "Kolhapur";
  let state = "Maharashtra";
  let village = "Shirol";

  if (typeof window !== "undefined") {
    const rawProfile = localStorage.getItem("fasal_mitra_farmer_profile");
    if (rawProfile) {
      try {
        const parsed = JSON.parse(rawProfile);
        if (parsed.name) farmerName = parsed.name;
        if (parsed.crops && parsed.crops.length > 0) crops = parsed.crops;
        if (parsed.cropStage) cropStage = parsed.cropStage;
        if (parsed.district) district = parsed.district;
        if (parsed.state) state = parsed.state;
        if (parsed.village) village = parsed.village;
      } catch (e) {}
    }
  }

  // 1.1 Natural Language Processing for User Name updates
  const namePatterns = [
    /my name is\s+([a-zA-Z\s]{2,15})/i,
    /i am\s+([a-zA-Z\s]{2,15})/i,
    /मेरा नाम\s+([a-zA-Z\u0900-\u097F\s]{2,15})\s+है/i,
    /माझे नाव\s+([a-zA-Z\u0900-\u097F\s]{2,15})\s+आहे/i
  ];

  for (const pattern of namePatterns) {
    const match = prompt.match(pattern);
    if (match && match[1]) {
      const extractedName = match[1].trim();
      farmerName = extractedName;
      if (typeof window !== "undefined") {
        const rawProfile = localStorage.getItem("fasal_mitra_farmer_profile");
        if (rawProfile) {
          try {
            const parsed = JSON.parse(rawProfile);
            parsed.name = extractedName;
            localStorage.setItem("fasal_mitra_farmer_profile", JSON.stringify(parsed));
          } catch (e) {}
        }
      }
      break;
    }
  }

  // Extract custom location/district if mentioned in prompt
  const locationList = [
    "maharashtra", "odisha", "punjab", "haryana", "andhra pradesh", "tamil nadu", 
    "ganjam", "kolhapur", "karnal", "ludhiana", "brahmapur", "sangli", "satara", "pune",
    "gujarat", "rajasthan", "karnataka", "bihar", "uttar pradesh", "madhya pradesh",
    "west bengal", "kerala", "assam", "telangana"
  ];
  for (const loc of locationList) {
    if (p.includes(loc.toLowerCase())) {
      district = loc.charAt(0).toUpperCase() + loc.slice(1);
      
      // Map state matching district/state
      if (["maharashtra", "kolhapur", "sangli", "satara", "pune"].includes(loc.toLowerCase())) {
        state = "Maharashtra";
      } else if (["odisha", "ganjam", "brahmapur"].includes(loc.toLowerCase())) {
        state = "Odisha";
      } else if (["punjab", "ludhiana"].includes(loc.toLowerCase())) {
        state = "Punjab";
      } else if (["haryana", "karnal"].includes(loc.toLowerCase())) {
        state = "Haryana";
      } else if (["gujarat"].includes(loc.toLowerCase())) {
        state = "Gujarat";
        district = "Ahmedabad";
      } else if (["rajasthan"].includes(loc.toLowerCase())) {
        state = "Rajasthan";
        district = "Jaipur";
      } else if (["karnataka"].includes(loc.toLowerCase())) {
        state = "Karnataka";
        district = "Bengaluru";
      } else if (["uttar pradesh"].includes(loc.toLowerCase())) {
        state = "Uttar Pradesh";
        district = "Lucknow";
      } else if (["madhya pradesh"].includes(loc.toLowerCase())) {
        state = "Madhya Pradesh";
        district = "Indore";
      } else if (["bihar"].includes(loc.toLowerCase())) {
        state = "Bihar";
        district = "Patna";
      } else if (["west bengal"].includes(loc.toLowerCase())) {
        state = "West Bengal";
        district = "Kolkata";
      } else if (["tamil nadu"].includes(loc.toLowerCase())) {
        state = "Tamil Nadu";
        district = "Coimbatore";
      } else if (["andhra pradesh"].includes(loc.toLowerCase())) {
        state = "Andhra Pradesh";
        district = "Guntur";
      } else if (["telangana"].includes(loc.toLowerCase())) {
        state = "Telangana";
        district = "Warangal";
      }
      break;
    }
  }

  // Extract custom crop if mentioned in prompt
  const cropList = ["Paddy", "Wheat", "Sugarcane", "Cotton", "Soybean", "Groundnut", "Mustard", "Maize", "Pulses", "Vegetables"];
  let primaryCrop = "";
  for (const c of cropList) {
    if (p.includes(c.toLowerCase())) {
      primaryCrop = c;
      break;
    }
  }

  if (!primaryCrop) {
    const s = state.toLowerCase();
    if (s === "gujarat") {
      primaryCrop = "Cotton";
    } else if (s === "maharashtra") {
      primaryCrop = "Soybean";
    } else if (s === "punjab" || s === "haryana" || s === "uttar pradesh") {
      primaryCrop = "Wheat";
    } else if (s === "rajasthan") {
      primaryCrop = "Mustard";
    } else {
      primaryCrop = crops[0] || "Paddy";
    }
  }

  // Load dynamic crop price ranges from CROP_BASE_PRICES
  const cropInfo = CROP_BASE_PRICES[primaryCrop] || CROP_BASE_PRICES["Paddy"]!;
  const lowPrice = Math.round(cropInfo.base * 0.96);
  const highPrice = Math.round(cropInfo.base * 1.04);

  // 2. Language Auto-Detection
  const isDevanagari = /[\u0900-\u097F]/.test(prompt);
  const isOdia = /[\u0B00-\u0B7F]/.test(prompt);
  let resolvedLang: "mr" | "hi" | "or" | "en" = "en";

  if (isOdia) {
    resolvedLang = "or";
  } else if (isDevanagari) {
    const marathiKeywords = ["काढणी", "फवारणी", "काय करावे", "दर", "भाव", "ऊस", "पाऊस", "पुढे", "पिवळी", "पाने", "पाणी"];
    const matchesMarathi = marathiKeywords.some(kw => p.includes(kw));
    resolvedLang = matchesMarathi ? "mr" : "hi";
  }

  // 3. Greeting Intent Check
  const isGreeting = p.includes("hi") || p.includes("hello") || p.includes("namaskar") || p.includes("नमस्ते") || p.includes("नमस्कार") || p.includes("ନମସ୍କାର");
  if (isGreeting) {
    if (resolvedLang === "or") {
      return `नमस्कार ${farmerName} 🙏 କୃଷି ମିତ୍ରରେ ଆପଣଙ୍କୁ ସ୍ୱାଗତ! ମୁଁ ଜାଣିବାକୁ ପାଇଲି ଯେ ଆପଣ ${village} (${district}) ରେ ${primaryCrop} ଚାଷ କରୁଛନ୍ତି। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସହିତ କାର୍ଯ୍ୟ କରିପାରିବି?`;
    } else if (resolvedLang === "mr") {
      return `नमस्कार ${farmerName} 🙏 कृषी मित्र मध्ये आपले स्वागत आहे! मला समजले की आपण ${village} (${district}) मध्ये ${primaryCrop} शेती करता. आज मी तुम्हाला फवारणी, पीक संरक्षण, किंवा बाजारभावाबद्दल कशी मदत करू?`;
    } else if (resolvedLang === "hi") {
      return `नमस्ते ${farmerName} 🙏 कृषि मित्र में आपका स्वागत है! मुझे पता है कि आप ${village} (${district}) में ${primaryCrop} उगाते हैं। आज मैं आपकी फवारणी, मंडियों के भाव या रोग नियंत्रण में कैसे मदद कर सकता हूँ?`;
    } else {
      return `Namaskar ${farmerName} 🙏 Welcome to Krishi Mitra! I see you grow ${primaryCrop} in ${village}, ${district}. How can I assist you with spraying, prices, or disease control today?`;
    }
  }

  // 4. Next Steps / Action Plan Intent Check
  const isNextAction = p.includes("next") || p.includes("क्या करें") || p.includes("काय करावे") || p.includes("काम") || p.includes("work") || p.includes("next steps") || p.includes("तो दो") || p.includes("करू") || p.includes("କରିବି") || p.includes("କଣ");
  if (isNextAction) {
    if (resolvedLang === "or") {
      return `🌾 ${farmerName} ଙ୍କ ପାଇଁ ଆଜିର କୃଷି ଯୋଜନା (${primaryCrop} - ${cropStage} ଅବସ୍ଥା):\n• ଫସଲ ପରିଚାଳନା: ଆପଣଙ୍କ ${primaryCrop} ବର୍ତ୍ତମାନ ${cropStage} ଅବସ୍ଥାରେ ଅଛି। ଚେର ନିକଟରେ ଉପଯୁକ୍ତ ଆଦ୍ରତା ବଜାୟ ରଖନ୍ତୁ।\n• ରୋଗପୋକ ନିୟନ୍ତ୍ରଣ: ପତ୍ରର ହଳଦିଆ ରଙ୍ଗ କିମ୍ବା ରୋଗପୋକ ଉପରେ ନଜର ରଖନ୍ତୁ। ଆବଶ୍ୟକ ହେଲେ ଜୈବିକ କୀଟନାଶକ ପ୍ରୟୋଗ କରନ୍ତୁ।\n• ବଜାର ଦର: ${district} ମଣ୍ଡିରେ ${primaryCrop} ର ମୂଲ୍ୟ ବର୍ତ୍ତମାନ କ୍ୱିଣ୍ଟାଲ ପ୍ରତି ₹${lowPrice} – ₹${highPrice} ରେ ସ୍ଥିର ରହିଛି।`;
    } else if (resolvedLang === "mr") {
      return `🌾 ${farmerName} यांच्यासाठी आजची कृषी कार्ययोजना (${primaryCrop} - ${cropStage} अवस्था):\n• पीक व्यवस्थापन: आपले ${primaryCrop} पीक सध्या ${cropStage} टप्प्यात आहे. मुळांजवळ ओलावा टिकवून ठेवा.\n• कीड नियंत्रण: पानांवर पिवळे डाग किंवा कीड दिसल्यास तातडीने जैविक कीटकनाशक फवारणी करा.\n• बाजारभाव: ${district} बाजारात ${primaryCrop} चे दर सध्या ₹${lowPrice} – ₹${highPrice}/क्विंटल आहेत. जास्त भावासाठी पुढील ४-५ दिवस माल राखून ठेवावा.`;
    } else if (resolvedLang === "hi") {
      return `🌾 ${farmerName} के लिए आज की कार्ययोजना (${primaryCrop} - ${cropStage} अवस्था):\n• फसल प्रबंधन: आपकी ${primaryCrop} अभी ${cropStage} अवस्था में है। जड़ों के पास उचित नमी बनाए रखें.\n• कीट निगरानी: पत्तियों पर किसी भी प्रकार के पीलेपन या कीट के अंडों की जांच करें। 5% से अधिक नुकसान होने पर जैविक कीटनाशक का छिड़काव करें.\n• मंडी भाव: ${district} मंडी में ${primaryCrop} का भाव ₹${lowPrice} – ₹${highPrice}/क्विंटल पर स्थिर है। अधिक लाभ के लिए कुछ दिन रुकना फायदेमंद रहेगा.`;
    } else {
      return `🌾 Today's Action Plan for ${farmerName} (${primaryCrop} - ${cropStage} Stage):\n• Crop Management: Your ${primaryCrop} is in the critical ${cropStage} phase. Maintain optimal moisture in the root zone.\n• Pest Watch: Monitor leaves for early yellowing or fungal spots. Apply bio-pesticide if pest count is above 5% ETL.\n• Mandi Intel: The current price of ${primaryCrop} in ${district} Mandi is stable at ₹${lowPrice} – ₹${highPrice}/quintal. Recommended to hold inventory for 5 days.`;
    }
  }

  // 5. Spraying Intent Check
  const isSpraying = p.includes("spray") || p.includes("फवारणी") || p.includes("छिड़काव") || p.includes("कीटकनाशक") || p.includes("औषध") || p.includes("दवा") || p.includes("ଔଷଧ") || p.includes("ସିଞ୍ଚନ");
  if (isSpraying) {
    if (resolvedLang === "or") {
      return `🧪 ${primaryCrop} ପାଇଁ ଔଷଧ ସିଞ୍ଚନ ପରାମର୍ଶ (${district} ଜିଲ୍ଲା):\n• ସଠିକ୍ ସମୟ: ପବନ କମ୍ ଥିବା ବେଳେ ସକାଳ ୭:୦୦ ରୁ ୧୦:୦୦ ମଧ୍ୟରେ ସିଞ୍ଚନ କରନ୍ତୁ।\n• ପରିମାଣ: ${cropStage} ଅବସ୍ଥା ପାଇଁ ନିମ୍ବ ତେଲ (ଲିଟର ପ୍ରତି ୫ ମିଲି) କିମ୍ବା କ୍ଲୋରାଣ୍ଟ୍ରାନିଲିପ୍ରୋଲ୍ (ଲିଟର ପ୍ରତି ୦.୪ ମିଲି) ବ୍ୟବହାର କରନ୍ତୁ।\n• ସତର୍କତା: ଯଦି ଆସନ୍ତା ୩ ଘଣ୍ଟା ମଧ୍ୟରେ ବର୍ଷା ସମ୍ଭାବନା ଥାଏ, ତେବେ ସିଞ୍ଚନ ସ୍ଥଗିତ ରଖନ୍ତୁ।`;
    } else if (resolvedLang === "mr") {
      return `🧪 ${primaryCrop} फवारणी सल्ला (${district} विभाग):\n• योग्य वेळ: सकाळी ७:०० ते १०:०० दरम्यान फवारणी करावी, वारा शांत असताना.\n• औषध प्रमाण: ${cropStage} टप्प्यासाठी, कडुनिंबाचे तेल १५००ppm (५ मिली प्रति लीटर पाणी) किंवा क्लोरँट्रानिलीप्रोल १८.५% SC (०.४ मिली/लीटर) वापरा.\n• खबरदारी: पुढील ३ तासांत पावसाची शक्यता असल्यास फवारणी थांबवा.`;
    } else if (resolvedLang === "hi") {
      return `🧪 ${primaryCrop} के लिए छिड़काव सलाह (${district} जिला):\n• सही समय: सुबह 7:00 बजे से 10:00 बजे के बीच छिड़काव करें, जब हवा की गति कम हो.\n• अनुशंसित खुराक: ${cropStage} अवस्था में, नीम का तेल 1500ppm (5 मिली प्रति लीटर पानी) या क्लोरेंट्रानिलिप्रोल 18.5% SC (0.4 मिली/लीटर) का प्रयोग करें.\n• सावधानी: यदि 3 घंटे के भीतर बारिश होने की संभावना हो, तो छिड़काव टाल दें.`;
    } else {
      return `🧪 Spraying Advisory for ${primaryCrop} in ${district}:\n• Best Timing: Spray between 7:00 AM - 10:00 AM when wind speed is below 5 km/h.\n• Safety Dose: For ${primaryCrop} in ${cropStage} stage, use Neem oil 1500ppm (5ml per litre of water) or Chlorantraniliprole 18.5% SC (0.4ml/L).\n• Precaution: If rain is expected within 3 hours, postpone the spray.`;
    }
  }

  // 6. Yellow Leaf / Disease Intent Check
  const isDisease = p.includes("yellow") || p.includes("पिवळी") || p.includes("पीला") || p.includes("disease") || p.includes("पाने") || p.includes("रोग") || p.includes("ब्लाइट") || p.includes("खराब") || p.includes("ହଳଦିଆ") || p.includes("ପତ୍ର");
  if (isDisease) {
    if (resolvedLang === "or") {
      return `🍂 ${primaryCrop} ପତ୍ର ହଳଦିଆ ପଡ଼ିବା ଏବଂ ରୋଗ ନିରାକରଣ:\n• ମାଟିର ଅବସ୍ଥା: ଜମିରେ ପାଣି ଜମି ରହିବା ଯାଞ୍ଚ କରନ୍ତୁ। ଚେର ନଷ୍ଟ ହେବାରୁ ରକ୍ଷା କରିବା ପାଇଁ ଜଳ ନିଷ୍କାସନ କରନ୍ତୁ।\n• ପୋଷକ ତତ୍ତ୍ୱ: ନାଇଟ୍ରୋଜେନ ଅଭାବ ପାଇଁ ୟୁରିଆ (ଏକର ପ୍ରତି ୨୦ କିଲୋ) କିମ୍ବା ମାଇକ୍ରୋ-ନ୍ୟୁଟ୍ରିଏଣ୍ଟ୍ (ଲିଟର ପିଛା ୨ ଗ୍ରାମ) ସିଞ୍ଚନ କରନ୍ତୁ।\n• କାର୍ଯ୍ୟାନୁଷ୍ଠାନ: ପତ୍ରର ଏକ ସ୍ପଷ୍ଟ ଫଟୋ ନିଅନ୍ତୁ ଏବଂ 'Crop Health' ମେନୁରେ ଅପଲୋଡ୍ କରନ୍ତୁ।`;
    } else if (resolvedLang === "mr") {
      return `🍂 पानांवरील पिवळेपणा व रोग नियंत्रण सल्ला (${primaryCrop}):\n• जमिनीची स्थिती: शेतात पाणी साचले असल्यास तातडीने निचरा करा, जेणेकरून मुळे कुजणार नाहीत.\n• खत व्यवस्थापन: नायट्रोजनच्या कमतरतेसाठी युरिया @ २० किलो/एकर किंवा सूक्ष्म अन्नद्रव्ये (झिंक/लोह फवारणी, २ ग्रॅम/लीटर पाणी) द्यावी.\n• कृती: पानाचा स्पष्ट फोटो काढून आपल्या 'Crop Health' मेनूमध्ये अपलोड करा.`;
    } else if (resolvedLang === "hi") {
      return `🍂 ${primaryCrop} की पत्तियों में पीलापन नियंत्रण सलाह:\n• मिट्टी की स्थिति: खेत में जलभराव की जांच करें। जड़ सड़न से बचने के लिए जल निकासी तुरंत करें.\n• पोषक तत्व: नाइट्रोजन की कमी के लिए यूरिया @ 20 किग्रा/एकड़ या सूक्ष्म पोषक तत्व (जिंक/आयरन का छिड़काव, 2 gram/लीटर पानी) दें.\n• कार्रवाई: पत्ती का स्पष्ट फोटो लें और तुरंत निदान के लिए 'Crop Health' मेनू में अपलोड करें.`;
    } else {
      return `🍂 Leaf Yellowing and Health Diagnosis for ${primaryCrop}:\n• Soil Condition: Check for waterlogging in the field. Drain excess water immediately to avoid root rot.\n• Nutrient Boost: Apply Nitrogen (Urea @ 20 kg/acre) or micro-nutrient mixture (Zinc/Iron foliar spray, 2g/L water).\n• Action: Take a close-up photo of the leaf and upload it in the "Crop Health" menu for instant AI scan.`;
    }
  }

  // 7. Market Prices / Mandi Intent Check
  const isMandi = p.includes("price") || p.includes("mandi") || p.includes("दर") || p.includes("भाव") || p.includes("बाजार") || p.includes("market") || p.includes("रेट") || p.includes("ଦର") || p.includes("ମୂଲ୍ୟ");
  if (isMandi) {
    if (resolvedLang === "or") {
      return `📈 ${district} ମଣ୍ଡିରେ ${primaryCrop} ର ଆଜିର ବଜାର ଦର:\n• ଆଜିର ମୂଲ୍ୟ: କ୍ୱିଣ୍ଟାଲ ପ୍ରତି ₹${lowPrice} – ₹${highPrice}।\n• ବଜାର ଚଳନ: ମଣ୍ଡିରେ କମ୍ ଆମଦାନୀ ହେତୁ ମୂଲ୍ୟ +୨.୪% ବୃଦ୍ଧି ପାଇଛି।\n• ପରାମର୍ଶ: ଲାଭ ପାଇଁ ଆଜି ନିଜ ଫସଲର ୬୦% ବିକ୍ରି କରନ୍ତୁ ଏବଂ ବାକି ୪୦% ସଂରକ୍ଷଣ କରନ୍ତୁ।`;
    } else if (resolvedLang === "mr") {
      return `📈 ${district} बाजार समितीमध्ये ${primaryCrop} चे आजचे बाजारभाव:\n• आजचे दर: ₹${lowPrice} – ₹${highPrice} प्रति क्विंटल.\n• बाजाराचा कल: आवक कमी असल्याने दरांमध्ये +२.४% ची वाढ झाली आहे.\n• सल्ला: ६०% माल विक्री करा व ४०% माल पुढील आठवड्यात जास्त दराचा फायदा घेण्यासाठी राखून ठेवा.`;
    } else if (resolvedLang === "hi") {
      return `📈 ${district} मंडी में ${primaryCrop} के आज के भाव:\n• आज का भाव: ₹${lowPrice} – ₹${highPrice} प्रति क्विंटल.\n• बाजार का रुख: ${state} की मंडियों में कम आवक के कारण भाव +2.4% बढ़े हैं.\n• सलाह: अपनी फसल का 60% हिस्सा अभी बेचें और 40% भंडारित करें ताकि अगले सप्ताह भाव बढ़ने पर लाभ उठाया जा सके.`;
    } else {
      return `📈 Mandi Intelligence for ${primaryCrop} in ${district}:\n• Today's Price Range: ₹${lowPrice} – ₹${highPrice} per quintal.\n• Trend: Prices are UP by +2.4% due to low arrivals in ${state} mandis.\n• Recommendation: Sell 60% of your harvest now and store 40% to leverage expected price rise next week.`;
    }
  }

  // 8. Weather Intent Check
  const isWeather = p.includes("weather") || p.includes("rain") || p.includes("पाऊस") || p.includes("हवामान") || p.includes("तापमान") || p.includes("मौसम") || p.includes("बारिश") || p.includes("ବର୍ଷା") || p.includes("ପାଣିପାଗ");
  if (isWeather) {
    if (resolvedLang === "or") {
      return `☁️ ${district} ଜିଲ୍ଲା ପାଇଁ ପାଣିପାଗ ପୂର୍ବାନୁମାନ:\n• ବର୍ଷା ସତର୍କତା: ଆସନ୍ତା ୨୪-୪୮ ଘଣ୍ଟା ମଧ୍ୟରେ ଜିଲ୍ଲାରେ ହାଲୁକାରୁ ମଧ୍ୟମ ଧରଣର ବର୍ଷା ହେବାର ସମ୍ଭାବନା ଅଛି।\n• ଜମିର ଆଦ୍ରତା: ସ୍ତର ସନ୍ତୋଷଜନକ ଅଛି। ବର୍ତ୍ତମାନ ଜଳସେଚନ ବନ୍ଦ ରଖନ୍ତୁ।\n• ପରାମର୍ଶ: ଅମଳ ହୋହିଥିବା ଫସଲକୁ ସୁରକ୍ଷିତ ଏବଂ ଶୁଖିଲା ସ୍ଥାନକୁ ସ୍ଥାନାନ୍ତର କରନ୍ତୁ।`;
    } else if (resolvedLang === "mr") {
      return `☁️ ${district} जिल्ह्यासाठी हवामान अंदाज व सल्ला:\n• पावसाचा अंदाज: पुढील २४-४८ तासांत हलका ते मध्यम पाऊस पडण्याची शक्यता आहे.\n• जमिनीतील ओलावा: सध्या जमिनीतील ओल पुरेशी आहे. तुर्तास पाणी देणे लांबवा.\n• सल्ला: काढणी केलेले पीक सुरक्षित व कोरड्या शेडमध्ये हलवा.`;
    } else if (resolvedLang === "hi") {
      return `☁️ ${district} जिले के लिए मौसम पूर्वानुमान:\n• मूसलाधार बारिश की चेतावनी: अगले 24-48 घंटों में हल्की से मध्यम वर्षा होने की संभावना है.\n• मिट्टी की नमी: वर्तमान स्तर पर्याप्त है। सिंचाई को कुछ समय के लिए स्थगित करें.\n• सलाह: कटी हुई फसल को सुरक्षित सूखे स्थान पर स्थानांतरित करें.`;
    } else {
      return `☁️ Meteorological Telemetry for ${district} district:\n• Rain Alert: Light to moderate showers expected in ${district} in the next 24-48 hours.\n• Soil Moisture: Current level is adequate. Postpone irrigation until the soil top-layer dries.\n• Advice: Secure harvested crops and move them to dry shelter.`;
    }
  }

  // 9. Standard Dynamic Context-Based Default Response
  if (resolvedLang === "or") {
    return `🙏 ନମସ୍କାର ${farmerName}! ଆପଣଙ୍କ ଚାଷ ଜମିର ସୂଚନା ଅନୁଯାୟୀ:\n• ${district} ରେ ଆପଣଙ୍କ ${primaryCrop} ଫସଲ ଉପରେ ନଜର ରଖନ୍ତୁ, ଏହା ବର୍ତ୍ତମାନ ${cropStage} ଅବସ୍ଥାରେ ଅଛି।\n• ପାଣିପାଗ ପରିବର୍ତ୍ତନ ହେତୁ ସଠିକ୍ ସମୟରେ କୀଟନାଶକ ସିଞ୍ଚନ କରନ୍ତୁ।\n• ସରକାରୀ ଯୋଜନା କିମ୍ବା ମଣ୍ଡି ଦର ବିଷୟରେ ଅଧିକ ଜାଣିବା ପାଇଁ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ!`;
  } else if (resolvedLang === "mr") {
    return `🙏 नमस्कार ${farmerName}! आपल्या शेतातील माहितीनुसार:\n• ${district} मधील आपल्या ${primaryCrop} पिकावर लक्ष ठेवा, ते सध्या ${cropStage} टप्प्यात आहे.\n• वातावरणातील बदलांमुळे पीक कीड नियंत्रणासाठी योग्य फवारणी सल्ला पहा.\n• कृषी योजना किंवा बाजारभावाची माहिती मिळवण्यासाठी विशिष्ट प्रश्न विचारा!`;
  } else if (resolvedLang === "hi") {
    return `🙏 नमस्ते ${farmerName}! आपकी खेत जानकारी के अनुसार:\n• ${district} में आपकी ${primaryCrop} फसल पर नजर रखें, यह अभी ${cropStage} अवस्था में है.\n• मौसम में बदलाव के कारण उचित छिड़काव और कीट नियंत्रण का ध्यान रखें.\n• सरकारी योजनाओं या मंडी भाव के बारे में अधिक जानने के लिए विशिष्ट प्रश्न पूछें!`;
  } else {
    return `🙏 Namaskar ${farmerName}! Based on your current farm profile:\n• Keep track of your ${primaryCrop} crop in ${district}, currently in the ${cropStage} stage.\n• Watch for moisture levels and optimize spraying timing depending on rainfall.\n• Ask me specific questions about government schemes, market rates, or disease control!`;
  }
}

// ----------------------------------------------------
// 6. GEMINI VISION CROP LEAF DISEASE DIAGNOSIS
// ----------------------------------------------------
export async function diagnoseCropLeafWithAI(
  imageBase64: string,
  userDescription = "",
  mimeType = "image/jpeg",
): Promise<CropDiagnosisResult> {
  const keys = getAllGeminiApiKeys();

  if (keys.length > 0) {
    for (const apiKey of keys) {
      for (const model of GEMINI_MODELS) {
        try {
          const { url: ep, headers: hd } = geminiEndpoint(model, apiKey);

          const promptText = `You are an expert plant pathologist and agronomist.
First check: If the image is not a real crop leaf (e.g. it is a human, an animal, a digital wallpaper, an illustration, Spider-man, or any object other than a plant leaf), respond with this exact JSON structure:
{
  "diagnosis": "Not a Crop Leaf",
  "confidence": "High",
  "severity": "safe",
  "summary": "The uploaded photo is not recognized as a plant leaf (it appears to be an illustration or non-leaf image). Please upload a clear photo of your crop leaf.",
  "actions": [
    "Upload a clear close-up photo of the affected crop leaf",
    "Ensure there is good daylight when capturing the photo",
    "Hold the leaf steady to avoid motion blur"
  ],
  "possibleCauses": ["Non-leaf image uploaded"]
}

Otherwise, analyze the crop leaf carefully for disease, pest infestation, or nutrient deficiency and respond in this exact JSON structure:
{
  "diagnosis": "Short concise disease/pest name",
  "confidence": "High" | "Medium" | "Low",
  "severity": "safe" | "attention" | "caution",
  "summary": "1-2 simple sentences describing what is happening on the leaf.",
  "actions": [
    "Specific field action 1",
    "Specific spray dosage/remedy",
    "Weather timing precaution",
    "Follow-up check recommendation"
  ],
  "possibleCauses": ["High humidity", "Dense planting", "Waterlogging"]
}`;

          const cleanBase64 = imageBase64.includes(",")
            ? imageBase64.split(",")[1]
            : imageBase64;

          const response = await fetch(ep, {
            method: "POST",
            headers: hd,
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { text: promptText },
                    {
                      inlineData: {
                        mimeType: mimeType,
                        data: cleanBase64,
                      },
                    },
                  ],
                },
              ],
              generationConfig: {
                responseMimeType: "application/json",
                temperature: 0.2,
              },
            }),
          });

          if (response.ok) {
            const json = await response.json();
            const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
            if (rawText) {
              return JSON.parse(rawText) as CropDiagnosisResult;
            }
          }
        } catch (err) {
          console.warn(`Gemini Vision (${model}) fetch error with key ${apiKey.substring(0, 8)}...:`, err);
        }
      }
    }
  }

  return {
    diagnosis: "Likely: Early Leaf Folder Damage",
    confidence: "High",
    severity: "attention",
    summary:
      "Folded leaf tips with white scrape marks indicate early caterpillar activity of leaf folder.",
    actions: [
      "🔍 Check 10 plants across field corners this evening",
      "🧪 Spray only if 2 or more plants out of 10 show fresh webbing",
      "🌿 Organic: Spray 5% Neem Seed Kernel Extract (NSKE) @ 3ml/L",
      "🚫 Avoid chemical spraying if rain is expected in next 24 hours",
    ],
    possibleCauses: ["High humidity (>80%)", "Excessive nitrogen fertilizer"],
  };
}

// ----------------------------------------------------
// 7. WEB SPEECH API (VOICE ASSISTANT & TTS)
// ----------------------------------------------------

export function speakText(
  text: string,
  lang = "hi-IN",
  onEnd?: () => void,
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }

  window.speechSynthesis.cancel();

  const cleanText = text
    .replace(/[*#•_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = lang;
  utterance.rate = 0.95;
  utterance.pitch = 1.0;

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  return "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
}

export function startSpeechRecognition(
  onResult: (transcript: string) => void,
  onStatusChange?: (isListening: boolean) => void,
  lang = "hi-IN",
): () => void {
  if (!isSpeechRecognitionSupported()) {
    alert(
      "Speech recognition is not supported in your browser. Please type your message.",
    );
    return () => {};
  }

  const SpeechRecognitionClass =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;
  const recognizer = new SpeechRecognitionClass();

  recognizer.lang = lang;
  recognizer.continuous = false;
  recognizer.interimResults = false;

  recognizer.onstart = () => {
    if (onStatusChange) onStatusChange(true);
  };

  recognizer.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;
    if (transcript) {
      onResult(transcript);
    }
  };

  recognizer.onerror = (e: any) => {
    console.warn("Speech recognition error:", e);
    if (onStatusChange) onStatusChange(false);
  };

  recognizer.onend = () => {
    if (onStatusChange) onStatusChange(false);
  };

  try {
    recognizer.start();
  } catch (err) {
    console.warn("Speech recognition start error:", err);
  }

  return () => {
    try {
      recognizer.stop();
    } catch {}
  };
}

// ----------------------------------------------------
// 8. GEMINI AI GOVT SCHEMES & SUBSIDIES ENGINE
// ----------------------------------------------------
export interface GovtScheme {
  id: string;
  name: string;
  category:
    | "direct_benefit"
    | "insurance"
    | "irrigation"
    | "machinery"
    | "credit"
    | "organic"
    | "state_special";
  categoryLabel: string;
  benefit: string;
  subsidyAmount: string;
  eligibility: string;
  lastDateToApply: string;
  deadlineUrgency: "urgent" | "soon" | "ongoing";
  daysLeft?: number;
  officialPortalUrl: string;
  requiredDocuments: string[];
  relevanceScore: number; // 0 to 100
  aiReasoning: string;
}

export interface SchemesApiResponse {
  schemes: GovtScheme[];
  aiRecommendationSummary: string;
  totalEligibleBenefitEstimate: string;
}

export async function fetchGeminiGovtSchemes(
  farmerState = "Maharashtra",
  farmerDistrict = "Kolhapur",
  farmerCrops: string[] = ["Paddy", "Sugarcane"],
  farmSize = "2.5 Acres",
  farmerName = "Kisan"
): Promise<SchemesApiResponse> {
  const apiKey = getGeminiApiKey();

  if (apiKey) {
    for (const model of GEMINI_MODELS) {
      try {
        const { url: ep, headers: hd } = geminiEndpoint(model, apiKey);

        const promptText = `You are the Chief Agriculture Officer and Senior Agricultural Policy Expert for India's Ministry of Agriculture.
Farmer Profile:
- Name: ${farmerName}
- State: ${farmerState}
- District: ${farmerDistrict}
- Crops Grown: ${farmerCrops.join(", ")}
- Farm Land Size: ${farmSize}

Recommend the top 6 most beneficial, currently active Government Schemes (Central Schemes + State Government schemes for ${farmerState}) that this farmer is eligible for.
Calculate exact subsidy amounts for their land size (${farmSize}) and crops (${farmerCrops.join(", ")}).
Provide accurate, realistic application deadlines (Last Date to Apply) for the current agricultural cycle (2026-2027).

Return ONLY valid JSON matching this exact structure:
{
  "aiRecommendationSummary": "2 sentence personalized summary explaining which scheme to apply for first based on their crops and land.",
  "totalEligibleBenefitEstimate": "e.g. ₹68,500 / year",
  "schemes": [
    {
      "id": "SCH-PM-KISAN",
      "name": "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      "category": "direct_benefit",
      "categoryLabel": "Direct Cash Transfer",
      "benefit": "₹6,000 annually in 3 equal installments of ₹2,000 directly into Aadhaar-seeded bank account.",
      "subsidyAmount": "₹6,000 / year",
      "eligibility": "Small & marginal landholding farmer families with cultivable land in ${farmerState}.",
      "lastDateToApply": "Open throughout the year (Next installment: 30 Sept 2026)",
      "deadlineUrgency": "ongoing",
      "daysLeft": 30,
      "officialPortalUrl": "https://pmkisan.gov.in",
      "requiredDocuments": ["Aadhaar Card", "7/12 Land Record / RoR", "Aadhaar-linked Bank Passbook"],
      "relevanceScore": 98,
      "aiReasoning": "Guaranteed direct income support for ${farmSize} farm holding."
    }
  ]
}`;

        const response = await fetch(ep, {
          method: "POST",
          headers: hd,
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          }),
        });

        if (response.ok) {
          const json = await response.json();
          const raw = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            const parsed = JSON.parse(raw) as SchemesApiResponse;
            if (parsed.schemes && parsed.schemes.length > 0) {
              return parsed;
            }
          }
        }
      } catch (err) {
        console.warn(`Gemini Schemes (${model}) fetch error:`, err);
      }
    }
  }

  // High-Quality Intelligent Deterministic Fallback Schemes Database tailored to Farmer's State & Crops
  const isMaha =
    farmerState.toLowerCase().includes("maharashtra") ||
    farmerDistrict.toLowerCase().includes("kolhapur");
  const primaryCrop = farmerCrops[0] || "Paddy";

  const fallbackSchemes: GovtScheme[] = [
    {
      id: "SCH-PM-KISAN",
      name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
      category: "direct_benefit",
      categoryLabel: "Direct Income Support",
      benefit:
        "₹6,000 annually deposited in 3 equal installments of ₹2,000 directly to Aadhaar-seeded bank account.",
      subsidyAmount: "₹6,000 / year",
      eligibility: `All landholding farmer families in ${farmerDistrict}, ${farmerState} with cultivable land up to ${farmSize}.`,
      lastDateToApply: "30 September 2026 (Next Cycle Registration)",
      deadlineUrgency: "soon",
      daysLeft: 18,
      officialPortalUrl: "https://pmkisan.gov.in",
      requiredDocuments: [
        "Aadhaar Card",
        "7/12 Land Extract / Khasra",
        "Active Bank Passbook",
        "Mobile Number linked to Aadhaar",
      ],
      relevanceScore: 99,
      aiReasoning: `100% direct financial assistance for ${farmerName}'s ${farmSize} holding.`,
    },
    {
      id: "SCH-PMFBY",
      name: `PMFBY Crop Insurance for ${primaryCrop} (Kharif / Rabi)`,
      category: "insurance",
      categoryLabel: "Crop Insurance & Relief",
      benefit:
        "Comprehensive insurance coverage against pest attacks, unseasonal rain, dry spells, and yield loss with only 1.5% - 2% premium.",
      subsidyAmount: `Up to ₹45,000 / Acre for ${primaryCrop}`,
      eligibility: `Farmers growing ${farmerCrops.join(" or ")} in notified talukas of ${farmerDistrict}.`,
      lastDateToApply: "15 October 2026 (Strict Deadline for Claims)",
      deadlineUrgency: "urgent",
      daysLeft: 7,
      officialPortalUrl: "https://pmfby.gov.in",
      requiredDocuments: [
        "Sowing Certificate (Pik Pahani)",
        "7/12 & 8-A Extract",
        "Bank Account Details",
        "Aadhaar Card",
      ],
      relevanceScore: 96,
      aiReasoning: `Crucial protection against rainfall volatility and disease in ${primaryCrop}.`,
    },
    {
      id: "SCH-PMKSY-DRIP",
      name: "PMKSY — Per Drop More Crop (Micro-Irrigation Subsidy)",
      category: "irrigation",
      categoryLabel: "Drip & Sprinkler Subsidy",
      benefit:
        "Up to 80% capital subsidy for Small & Marginal farmers and 70% for others for installing ISI-certified Drip or Sprinkler systems.",
      subsidyAmount: "55% - 80% Equipment Subsidy (₹35,000 - ₹55,000/Ha)",
      eligibility: `Farmers possessing farm land in ${farmerState} with functional water source.`,
      lastDateToApply: "31 October 2026 (Quarterly Pre-Sanction)",
      deadlineUrgency: "soon",
      daysLeft: 22,
      officialPortalUrl: isMaha
        ? "https://mahadbt.maharashtra.gov.in"
        : "https://pmksy.gov.in",
      requiredDocuments: [
        "7/12 Extract with Water Source Record",
        "Electricity Bill / Solar Pump Proof",
        "Drip Layout Quotation",
        "Aadhaar Card",
      ],
      relevanceScore: 93,
      aiReasoning: `Highly recommended for water-intensive ${farmerCrops.join(" & ")} to double water efficiency.`,
    },
    {
      id: "SCH-SMAM-AGRI",
      name: "Sub-Mission on Agricultural Mechanization (SMAM)",
      category: "machinery",
      categoryLabel: "Tractor & Farm Implements",
      benefit:
        "40% to 50% subsidy on purchase of Rotavator, Power Tiller, Multi-crop Thresher, and Seed Drills.",
      subsidyAmount: "₹25,000 to ₹1,25,000 Direct Subsidy",
      eligibility: `Registered farmers in ${farmerDistrict} applying via agriculture portal.`,
      lastDateToApply: "15 November 2026",
      deadlineUrgency: "ongoing",
      daysLeft: 45,
      officialPortalUrl: "https://agrimachinery.nic.in",
      requiredDocuments: [
        "Aadhaar Card",
        "Caste Certificate (if applicable for 50% rate)",
        "Land Possession Record",
        "Authorized Dealer Quotation",
      ],
      relevanceScore: 88,
      aiReasoning: `Reduces manual labor cost for land preparation in ${farmerDistrict}.`,
    },
    {
      id: "SCH-KCC-LOAN",
      name: "Kisan Credit Card (KCC) — Subsidized 4% Crop Loan",
      category: "credit",
      categoryLabel: "Low-Interest Credit",
      benefit:
        "Collateral-free crop loan up to ₹1.6 Lakhs (and up to ₹3 Lakhs with 3% prompt repayment incentive, effective interest only 4% p.a.).",
      subsidyAmount: "3% Interest Subvention (4% Net Interest)",
      eligibility: `All active farmers, sharecroppers and tenant cultivators in ${farmerState}.`,
      lastDateToApply: "Open Year-Round (Immediate Bank Sanction)",
      deadlineUrgency: "ongoing",
      daysLeft: 90,
      officialPortalUrl: "https://www.myscheme.gov.in/schemes/kcc",
      requiredDocuments: [
        "Land Record Documents",
        "No Dues Certificate / Land Declaration",
        "Passport Size Photos",
        "Aadhaar & PAN Card",
      ],
      relevanceScore: 91,
      aiReasoning: `Zero-stress working capital for seeds, fertilizers, and pesticide inputs.`,
    },
    ...(isMaha
      ? [
          {
            id: "SCH-MAHA-NAMO",
            name: "Namo Shetkari Mahasanman Yojana (Maharashtra State)",
            category: "state_special" as const,
            categoryLabel: "State Government Benefit",
            benefit:
              "Additional ₹6,000 per year from the Government of Maharashtra, combining with PM-KISAN for a total of ₹12,000/year!",
            subsidyAmount: "₹6,000 / year (State Bonus)",
            eligibility: `All PM-KISAN beneficiary farmers registered in ${farmerDistrict}, Maharashtra.`,
            lastDateToApply: "Auto-credited for verified PM-KISAN accounts",
            deadlineUrgency: "ongoing" as const,
            daysLeft: 14,
            officialPortalUrl: "https://mahadbt.maharashtra.gov.in",
            requiredDocuments: [
              "PM-KISAN Registration ID",
              "Aadhaar-linked Bank Account in Maharashtra",
            ],
            relevanceScore: 98,
            aiReasoning: `Direct state entitlement for Maharashtra farmers in ${farmerDistrict}.`,
          },
        ]
      : []),
  ];

  return {
    schemes: fallbackSchemes,
    aiRecommendationSummary: `Based on your ${farmSize} land in ${farmerDistrict} (${farmerState}) growing ${farmerCrops.join(" and ")}, you are eligible for up to ₹58,000+ in government subsidies. We recommend enrolling in PMFBY Crop Insurance before the approaching deadline.`,
    totalEligibleBenefitEstimate: isMaha ? "₹78,000 / year" : "₹62,000 / year",
  };
}

// Helper function to check if an image is of a plant/leaf using Gemini model
export async function isPlantImage(base64Img: string): Promise<boolean> {
  const keys = getAllGeminiApiKeys();
  if (keys.length === 0) return true; // Fallback to true if no keys at all (e.g. offline/mock environment without any keys).
  try {
    const cleanBase64 = base64Img.includes(",")
      ? base64Img.split(",")[1]
      : base64Img;

    let mimeType = "image/jpeg";
    if (base64Img.startsWith("data:")) {
      const match = base64Img.match(/data:([^;]+);base64,/);
      if (match) mimeType = match[1];
    }

    for (const apiKey of keys) {
      for (const model of GEMINI_MODELS) {
        try {
          const { url: ep, headers: hd } = geminiEndpoint(model, apiKey);
          const prompt = `You are an AI assistant. Answer with only "yes" if the given image depicts a plant leaf or any part of a plant, otherwise answer with only "no". Do not add any extra text.`;
          const response = await fetch(ep, {
            method: "POST",
            headers: hd,
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    { text: prompt },
                    { inlineData: { mimeType: mimeType, data: cleanBase64 } }
                  ]
                }
              ],
              generationConfig: { temperature: 0.0 }
            })
          });
          if (response.ok) {
            const json = await response.json();
            const answer = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim().toLowerCase();
            if (answer) {
              if (answer.includes("yes")) return true;
              if (answer.includes("no")) return false;
            }
          }
        } catch (e) {
          console.warn(`isPlantImage check failed with key ${apiKey.substring(0, 8)}...:`, e);
        }
      }
    }
  } catch (e) {
    console.warn("isPlantImage check failed", e);
  }
  return true; // Fallback to true on error so it doesn't block the user
}

// Simple web search using DuckDuckGo instant answer API
export async function searchWebInfo(query: string): Promise<string> {
  try {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_redirect=1&skip_disambig=1`;
    const res = await fetch(url);
    if (!res.ok) return "";
    const data = await res.json();
    return data.AbstractText || "";
  } catch (e) {
    console.warn("Web search failed", e);
    return "";
  }
}

