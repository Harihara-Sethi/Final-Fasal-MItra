import { r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { c as StatusPill, r as Card, t as ActionList } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { _ as ShieldAlert, b as RefreshCw, g as ShieldCheck, m as Sparkles, u as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { n as calculateAIFarmStabilityScore } from "./public-apis-BljKSBHi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/stability-D8I0UgnA.js
var import_jsx_runtime = require_jsx_runtime();
function Stability() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const crops = farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy"];
	const landSize = farmer.farmSize || "2.4 acres";
	const district = farmer.district || "Kolhapur";
	const state = farmer.state || "Maharashtra";
	const cropStage = farmer.cropStage || "Tillering";
	const placeholderResult = {
		score: crops.length > 1 ? 22 : 38,
		label: crops.length > 1 ? "Low Distress · Safe Buffer" : "Moderate Distress · Needs Attention",
		summary: `${crops.join(" & ")} on ${landSize} in ${district} — calculating precise AI distress assessment...`,
		factors: [
			{
				name: "Weather & Climate Stress",
				value: "Evaluating...",
				status: "attention"
			},
			{
				name: "Crop Diversification",
				value: crops.length > 1 ? "Diversified" : "Single Crop",
				status: crops.length > 1 ? "safe" : "attention"
			},
			{
				name: "Market Price Security",
				value: "Checking MSP...",
				status: "safe"
			},
			{
				name: "Soil & Pest Risk",
				value: "Analyzing...",
				status: "safe"
			}
		],
		prevention: [
			`Inspect ${crops[0]} leaves weekly for early pest or blight signs.`,
			`Maintain root-zone moisture during the ${cropStage} stage.`,
			`Track local Mandi prices and utilize MSP procurement.`
		]
	};
	const { data: stability, isLoading, isFetching, refetch } = useQuery({
		queryKey: [
			"aiFarmStability",
			crops,
			landSize,
			district,
			state,
			cropStage
		],
		queryFn: () => calculateAIFarmStabilityScore(crops, landSize, district, state, cropStage),
		staleTime: 12e5,
		placeholderData: placeholderResult
	});
	const distressScore = stability ? stability.score : 0;
	const isLowDistress = distressScore <= 25;
	const isModerateDistress = distressScore > 25 && distressScore <= 60;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: `🌱 ${translate("Farm Distress Level", lang)}`,
		subtitle: `${district}, ${state} · ${crops.join(", ")}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5 text-xs font-semibold text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Powered by Gemini AI Analysis"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => refetch(),
				disabled: isFetching,
				className: "inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground active:scale-95 disabled:opacity-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${isFetching ? "animate-spin text-primary" : ""}` }), "Recalculate Level"]
			})]
		}), stability ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			isFetching && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-semibold text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5 animate-spin" }), "Refining with Gemini AI — results will update automatically..."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-[0.93fr_1.07fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "bg-hero text-primary-foreground relative overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/75",
								children: "AI DISTRESS LEVEL"
							}), isLowDistress ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 text-emerald-400" }) : isModerateDistress ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6 text-amber-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-6 w-6 text-rose-400 animate-pulse" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-display text-6xl font-bold",
								children: [stability.score, "/100"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold w-fit ${isLowDistress ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : isModerateDistress ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "bg-rose-500/20 text-rose-300 border border-rose-500/40"}`,
									children: isLowDistress ? "Low Risk (Good)" : isModerateDistress ? "Needs Attention" : "High Danger"
								}), stability.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex text-[11px] font-semibold text-rose-300 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-500/20 max-w-[220px] leading-tight",
									children: ["⚠️ ", stability.reason]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-semibold text-primary-foreground/90",
							children: stability.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-primary-foreground/75 leading-relaxed",
							children: stability.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-3 w-full overflow-hidden rounded-full bg-primary-foreground/20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full rounded-full transition-all duration-700 ${isLowDistress ? "bg-gradient-to-r from-emerald-500 to-green-400" : isModerateDistress ? "bg-gradient-to-r from-amber-500 to-yellow-400" : "bg-gradient-to-r from-red-600 via-rose-500 to-orange-500"}`,
									style: { width: `${Math.max(stability.score, 5)}%` }
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex justify-between text-[10px] font-semibold text-primary-foreground/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "0 (Safe / Low Distress)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "100 (Critical Danger)" })]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-foreground",
					children: "Key Distress Risk Drivers"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-3",
					children: stability.factors.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-foreground",
							children: f.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							status: f.status,
							children: f.value
						})]
					}, f.name))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Prevention & Risk Relief Plan"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							"Targeted protective actions for your ",
							crops.join(", "),
							" crop in",
							" ",
							district,
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, { items: stability.prevention.map((p) => `✅ ${p}`) })
					})
				]
			})
		] }) : null]
	});
}
//#endregion
export { Stability as component };
