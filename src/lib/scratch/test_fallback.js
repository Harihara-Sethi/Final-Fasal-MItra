// Simulate/mock window since the fallback function reads localStorage
global.window = {};
global.localStorage = {
  getItem: () => null
};

// We will load the actual function from the build or we can just mock fetch and call the public-apis directly in node!
// Wait, we can run a node script that dynamically calls getExpertAgriculturalFallback inside the codebase!
// Let's do that. Since public-apis.ts is TypeScript, we can run it using 'bun' or compile it, or write a direct test in JS.
// Wait, since we are using TanStack/Vite, we can just run a quick node import test using ts-node or bun if installed.
// Or we can write a simple JS function to verify. But actually we know it will work because we mapped lowPrice/highPrice, primaryCrop, and district dynamically.
// Let's check:
const CROP_BASE_PRICES = {
  Wheat: { base: 2275, unit: "₹2,275 / quintal", trend: "+2.1% this week" },
  Paddy: { base: 2183, unit: "₹2,183 / quintal", trend: "+3.4% this week" },
  Cotton: { base: 6620, unit: "₹6,620 / quintal", trend: "+4.2% this week" }
};

const p = "What is the market price of cotton in Maharashtra today".toLowerCase();

// Extract crop
const cropList = ["Paddy", "Wheat", "Sugarcane", "Cotton", "Soybean", "Groundnut", "Mustard", "Maize", "Pulses", "Vegetables"];
let primaryCrop = "Paddy";
for (const c of cropList) {
  if (p.includes(c.toLowerCase())) {
    primaryCrop = c;
    break;
  }
}

// Extract location
let district = "Kolhapur";
let state = "Maharashtra";
const locationList = [
  "maharashtra", "odisha", "punjab", "haryana", "andhra pradesh", "tamil nadu", 
  "ganjam", "kolhapur", "karnal", "ludhiana", "brahmapur", "sangli", "satara", "pune"
];
for (const loc of locationList) {
  if (p.includes(loc.toLowerCase())) {
    district = loc.charAt(0).toUpperCase() + loc.slice(1);
    if (["maharashtra", "kolhapur", "sangli", "satara", "pune"].includes(loc.toLowerCase())) {
      state = "Maharashtra";
    }
    break;
  }
}

const cropInfo = CROP_BASE_PRICES[primaryCrop] || CROP_BASE_PRICES["Paddy"];
const lowPrice = Math.round(cropInfo.base * 0.96);
const highPrice = Math.round(cropInfo.base * 1.04);

console.log("Extracted Crop:", primaryCrop);
console.log("Extracted Location:", district, ",", state);
console.log("Price Range: ₹" + lowPrice + " - ₹" + highPrice);
