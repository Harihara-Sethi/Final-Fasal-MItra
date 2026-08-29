import type { Status } from "@/components/kit";

export const farmer = {
  name: "Ramesh",
  village: "Kolhapur, Maharashtra",
  language: "मराठी / Marathi",
  farmSize: "2.4 acres",
  phone: "+91 98xxx xx210",
  status: "attention" as Status,
  statusLabel: "Attention Needed",
};

export const nextBestAction = {
  icon: "💧",
  title: "Check soil moisture tomorrow morning before irrigating.",
  why: "Rainfall has been lower than expected in the last few days, so your crop may need water. Soil moisture in your area has dropped by 18% this week.",
  window: "Best done between 6 AM and 9 AM",
};

export const weatherPlan = {
  headline: "Rain is expected in your area tomorrow.",
  actions: [
    "❌ Do not spray after 3 PM",
    "💧 Skip irrigation tonight",
    "🌾 Keep harvested crops protected",
  ],
  days: [
    { day: "Today", temp: "31°C", rain: "20%", note: "Good for spraying" },
    { day: "Tomorrow", temp: "28°C", rain: "70%", note: "Rain likely" },
    { day: "Wed", temp: "27°C", rain: "60%", note: "Stay indoors midday" },
    { day: "Thu", temp: "30°C", rain: "15%", note: "Safe field work" },
    { day: "Fri", temp: "32°C", rain: "10%", note: "Irrigate if dry" },
  ],
};

export const crops = [
  {
    name: "Paddy",
    stage: "Tillering",
    health: "Good",
    status: "safe" as Status,
    nextCheck: "In 3 days",
    area: "1.4 acres",
    sown: "12 June",
  },
  {
    name: "Sugarcane",
    stage: "Grand growth",
    health: "Watch leaves",
    status: "attention" as Status,
    nextCheck: "Tomorrow",
    area: "1.0 acre",
    sown: "02 March",
  },
];

export const market = {
  crop: "Paddy",
  price: "₹2,180 / quintal",
  change: "+3.4% this week",
  meaning: "Prices are rising slowly. Holding for 5-7 days may earn more.",
  verdict: "Wait a few days",
  mandis: [
    { name: "Kolhapur APMC", price: "₹2,180", distance: "8 km", trend: "up" },
    { name: "Sangli Mandi", price: "₹2,145", distance: "42 km", trend: "flat" },
    { name: "Satara Mandi", price: "₹2,090", distance: "61 km", trend: "down" },
  ],
};

export const todayPlan = {
  morning: [
    "🌾 Walk the paddy field and check for yellow leaf tips",
    "💧 Check soil moisture near the north bund",
  ],
  afternoon: [
    "🚫 Avoid spraying — wind and heat are high",
    "📞 Call the agriculture officer about seed subsidy",
  ],
  evening: [
    "🌧️ Cover harvested sugarcane before night rain",
    "🔌 Switch off the pump by 7 PM",
  ],
};

export const nearbyAlerts = [
  {
    title: "Leaf folder reported in 4 nearby farms",
    distance: "2 km away",
    status: "caution" as Status,
    action: "Inspect your paddy leaves this evening.",
  },
  {
    title: "Heavy rain warning for Kolhapur block",
    distance: "District level",
    status: "attention" as Status,
    action: "Delay any spraying planned for tomorrow.",
  },
];

export const stability = {
  score: 72,
  label: "Stable, with one area to watch",
  factors: [
    { name: "Weather risk", value: "Moderate", status: "attention" as Status },
    { name: "Crop health", value: "Good", status: "safe" as Status },
    { name: "Market price", value: "Improving", status: "safe" as Status },
    { name: "Input cost", value: "Rising", status: "caution" as Status },
  ],
  prevention: [
    "Keep 10 days of irrigation water in reserve",
    "Register for the crop insurance window closing on 30th",
    "Avoid buying pesticide in bulk this month",
  ],
};

export const supportContacts = [
  {
    name: "Local Agriculture Officer",
    person: "Smt. A. Patil",
    detail: "Available 10 AM – 5 PM",
    action: "Call now",
  },
  {
    name: "Agriculture Office",
    person: "Taluka Krishi Karyalaya",
    detail: "Kolhapur, 8 km away",
    action: "Get directions",
  },
  {
    name: "Farmer Support Centre",
    person: "Kisan Call Centre",
    detail: "Toll free 1800-180-1551",
    action: "Call now",
  },
];

export const notifications = [
  {
    group: "🚨 Urgent",
    text: "Heavy rain expected tomorrow — protect harvest.",
    time: "1 h ago",
  },
  {
    group: "🌾 Crop",
    text: "Paddy has entered the tillering stage.",
    time: "Today",
  },
  {
    group: "💰 Market",
    text: "Paddy price rose ₹70 at Kolhapur APMC.",
    time: "Yesterday",
  },
  {
    group: "📜 Support",
    text: "Crop insurance registration closes on 30th.",
    time: "2 days ago",
  },
];

export const assistantSuggestions = [
  "What should I do today?",
  "Can I spray pesticide tomorrow?",
  "Why are my leaves turning yellow?",
  "What is the crop price?",
];

export const officer = {
  name: "Dr. S. Kulkarni",
  role: "District Agriculture Officer",
  district: "Kolhapur",
};

export const districtStats = [
  { label: "Farmers covered", value: "12,480", hint: "+312 this month" },
  { label: "Active alerts", value: "27", hint: "6 need action today" },
  { label: "High-risk clusters", value: "4", hint: "Shirol, Hatkanangale" },
  { label: "Advisories sent", value: "1,940", hint: "This week" },
];

export const riskClusters = [
  {
    area: "Shirol block",
    risk: "High",
    status: "urgent" as Status,
    farmers: 420,
    driver: "Pest spread + falling prices",
  },
  {
    area: "Hatkanangale block",
    risk: "Elevated",
    status: "caution" as Status,
    farmers: 310,
    driver: "Water stress in sugarcane",
  },
  {
    area: "Karveer block",
    risk: "Watch",
    status: "attention" as Status,
    farmers: 268,
    driver: "Delayed sowing",
  },
  {
    area: "Panhala block",
    risk: "Stable",
    status: "safe" as Status,
    farmers: 190,
    driver: "No active signals",
  },
];

export const officerFarmers = [
  {
    id: "F-1024",
    name: "Ramesh Jadhav",
    village: "Nandani",
    crop: "Paddy",
    status: "attention" as Status,
  },
  {
    id: "F-1088",
    name: "Sunita Patil",
    village: "Herle",
    crop: "Sugarcane",
    status: "safe" as Status,
  },
  {
    id: "F-1131",
    name: "Vijay More",
    village: "Shirol",
    crop: "Soybean",
    status: "urgent" as Status,
  },
  {
    id: "F-1190",
    name: "Anita Kamble",
    village: "Kabnur",
    crop: "Paddy",
    status: "caution" as Status,
  },
];

export const advisories = [
  {
    title: "Delay spraying for 48 hours",
    audience: "Kolhapur block · 3,200 farmers",
    sent: "Today",
  },
  {
    title: "Leaf folder prevention steps",
    audience: "Shirol block · 420 farmers",
    sent: "Yesterday",
  },
  {
    title: "Irrigation scheduling for sugarcane",
    audience: "Hatkanangale · 310 farmers",
    sent: "3 days ago",
  },
];

export const interventions = [
  {
    title: "Field visit — Shirol cluster",
    owner: "Field team A",
    due: "Tomorrow",
    state: "Planned",
  },
  {
    title: "Pesticide subsidy camp",
    owner: "Taluka office",
    due: "28 Aug",
    state: "Approved",
  },
  {
    title: "Water tanker support",
    owner: "Block officer",
    due: "In progress",
    state: "Ongoing",
  },
];
