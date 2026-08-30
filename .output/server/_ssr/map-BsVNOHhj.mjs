import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { c as StatusPill, n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { R as Layers, X as Compass, j as MapPin } from "../_libs/lucide-react.mjs";
import { n as OfficerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/map-BsVNOHhj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var blockNodes = [
	{
		name: "Shirol Block",
		risk: "urgent",
		farmers: 420,
		mainCrop: "Soybean & Paddy",
		threat: "Stem Fly & Yellow Mosaic Virus",
		x: 72,
		y: 35
	},
	{
		name: "Hatkanangale Block",
		risk: "caution",
		farmers: 310,
		mainCrop: "Sugarcane",
		threat: "Early Shoot Borer + Water Deficit",
		x: 55,
		y: 40
	},
	{
		name: "Karveer Block",
		risk: "attention",
		farmers: 268,
		mainCrop: "Paddy & Vegetables",
		threat: "Delayed sowing & river rise",
		x: 42,
		y: 55
	},
	{
		name: "Panhala Block",
		risk: "safe",
		farmers: 190,
		mainCrop: "Millets & Paddy",
		threat: "Normal weather conditions",
		x: 25,
		y: 30
	},
	{
		name: "Kagal Block",
		risk: "safe",
		farmers: 215,
		mainCrop: "Sugarcane & Groundnut",
		threat: "Optimal soil conditions",
		x: 52,
		y: 75
	},
	{
		name: "Radhanagari Block",
		risk: "attention",
		farmers: 180,
		mainCrop: "Paddy",
		threat: "Heavy slope runoff alert",
		x: 20,
		y: 80
	}
];
function OfficerDistrictMapPage() {
	const { officer } = useOfficer();
	const [selectedBlock, setSelectedBlock] = (0, import_react.useState)(blockNodes[0]);
	const [activeLayer, setActiveLayer] = (0, import_react.useState)("all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: `${officer.district} Geospatial Surveillance Map`,
		subtitle: "REALTIME SATELLITE & GROUND TELEMETRY",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/80 p-4 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Map Telemetry Layers:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: [
								{
									id: "all",
									label: "All Threat Vectors"
								},
								{
									id: "pest",
									label: "Pest Epidemics"
								},
								{
									id: "weather",
									label: "Rain / Moisture Stress"
								},
								{
									id: "prices",
									label: "APMC Price Shocks"
								}
							].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveLayer(l.id),
								className: `rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${activeLayer === l.id ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`,
								children: l.label
							}, l.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-xs font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-urgent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-urgent" }), " Urgent Risk"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-caution",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-caution" }), " Caution"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-leaf",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-leaf" }), " Stable"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-0 overflow-hidden lg:col-span-2 relative min-h-[480px] bg-gradient-to-br from-secondary/80 via-card to-background flex flex-col justify-between border-border/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-15 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center justify-between p-4 bg-card/60 backdrop-blur-sm border-b border-border/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-4 w-4 text-leaf animate-spin-slow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-foreground",
									children: "Kolhapur District Boundary (Zone 4) · Real-time Ground Sensors"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-mono text-muted-foreground",
								children: "Lat: 16.7050° N, Lon: 74.2433° E"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative flex-1 min-h-[380px] w-full p-6",
							children: blockNodes.map((block) => {
								const isSelected = selectedBlock.name === block.name;
								const isUrgent = block.risk === "urgent";
								const isCaution = block.risk === "caution";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setSelectedBlock(block),
									style: {
										left: `${block.x}%`,
										top: `${block.y}%`
									},
									className: `absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all duration-300 ${isSelected ? "scale-125 z-20" : "hover:scale-110 z-10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex items-center justify-center",
										children: [(isUrgent || isCaution) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute h-10 w-10 rounded-full animate-ping opacity-60 ${isUrgent ? "bg-red-500" : "bg-amber-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg ${block.risk === "urgent" ? "border-white bg-urgent text-white" : block.risk === "caution" ? "border-white bg-caution text-white" : block.risk === "attention" ? "border-white bg-amber-600 text-white" : "border-white bg-leaf text-white"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `mt-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold shadow-md whitespace-nowrap transition-colors ${isSelected ? "bg-foreground text-background" : "bg-card/90 text-foreground border border-border"}`,
										children: block.name
									})]
								}, block.name);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center justify-between p-3 text-xs text-muted-foreground bg-card/60 border-t border-border/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Click on any block node to inspect threat vectors and farmer clusters" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🛰️ Sentinel-2 NDVI + IMD Radar Live" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6 flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: selectedBlock.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Primary Crop: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedBlock.mainCrop })]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: selectedBlock.risk })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border bg-secondary/30 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Active Threat Diagnosis"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm font-semibold text-foreground",
									children: ["⚠️ ", selectedBlock.threat]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-muted-foreground",
										children: "Registered Farmers"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xl font-bold text-foreground mt-0.5",
										children: selectedBlock.farmers
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-muted-foreground",
										children: "Distress Index"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `font-display text-xl font-bold mt-0.5 ${selectedBlock.risk === "urgent" ? "text-urgent" : selectedBlock.risk === "caution" ? "text-caution" : "text-leaf"}`,
										children: selectedBlock.risk === "urgent" ? "84 / 100" : selectedBlock.risk === "caution" ? "62 / 100" : "21 / 100"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-border/60 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Ground Extension Staff:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: "3 Assigned"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-border/60 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Soil Health Index:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: "Moderate N-P-K"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Last Field Audit:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: "Yesterday, 5 PM"
										})]
									})
								]
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 space-y-2 pt-4 border-t border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							className: "w-full bg-gold-grad text-accent-foreground font-bold py-2.5",
							children: [
								"Send Block Advisory to ",
								selectedBlock.farmers,
								" Farmers"
							]
						})
					})]
				})]
			})]
		})
	});
}
//#endregion
export { OfficerDistrictMapPage as component };
