import { r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { c as StatusPill, r as Card, s as Stat } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { b as RefreshCw, m as Sparkles } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { i as fetchAIMarketIntelligence } from "./public-apis-BljKSBHi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/market-VJow3F0v.js
var import_jsx_runtime = require_jsx_runtime();
function Market() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const crop = farmer.crops && farmer.crops.length > 0 ? farmer.crops[0] : "Paddy";
	const district = farmer.district || "Kolhapur";
	const state = farmer.state || "Maharashtra";
	const { data: market, isLoading, isFetching, refetch } = useQuery({
		queryKey: [
			"aiMarketData",
			crop,
			district,
			state
		],
		queryFn: () => fetchAIMarketIntelligence(crop, district, state),
		staleTime: 12e5
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: translate("Market", lang),
		subtitle: `${crop} · ${district}, ${state}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5 text-xs font-semibold text-primary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Powered by Gemini Market AI"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => refetch(),
				disabled: isFetching,
				className: "inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground active:scale-95 disabled:opacity-50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${isFetching ? "animate-spin text-primary" : ""}` }), "Refresh Mandi Rates"]
			})]
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "flex items-center justify-center p-12 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-8 w-8 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-3 font-semibold text-foreground",
				children: "Analyzing Mandi Prices with Gemini AI..."
			})]
		}) : market ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Current price",
						value: market.price,
						hint: `${district} APMC`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Weekly trend",
						value: market.change,
						hint: "Market arrival momentum"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "District Belt",
						value: district,
						hint: state
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5 border-primary/25 bg-gradient-to-br from-primary/8 to-gold/10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-leaf",
						children: "Sell now or wait?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-3xl font-bold text-foreground",
						children: market.verdict
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: market.meaning
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 rounded-xl bg-card px-4 py-3 text-sm text-foreground",
						children: [
							"Why: Arrivals at ",
							district,
							" APMC for ",
							crop,
							" and buyer volume in",
							" ",
							state,
							" indicate stable trade with favorable holding margins."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-foreground",
					children: "Nearby Mandi Yard Rates"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-3",
					children: market.mandis.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-foreground",
							children: m.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: m.distance
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg font-bold text-foreground",
								children: m.price
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
								status: m.trend === "up" ? "safe" : m.trend === "flat" ? "attention" : "caution",
								children: m.trend === "up" ? "Rising" : m.trend === "flat" ? "Steady" : "Falling"
							})]
						})]
					}, m.name))
				})]
			})
		] }) : null]
	});
}
//#endregion
export { Market as component };
