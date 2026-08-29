import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as useFarmer, d as assistantSuggestions, i as Card, n as ActionList, r as Btn, u as StatusPill, v as nextBestAction } from "./kit-DWPr2JHv.mjs";
import { t as translate } from "./i18n-CLQMdeDW.mjs";
import { i as Volume2, pt as ArrowRight, r as VolumeX } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-hr-zPxtt.mjs";
import { c as getLiveWeatherAdvisory, d as speakText, o as getDynamicMarketData, p as stopSpeaking } from "./public-apis-B_kfObsY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/home-CBkLXj89.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FarmerHome() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const farmerLocation = farmer.district && farmer.state ? `${farmer.district}, ${farmer.state}` : farmer.village || "Kolhapur, Maharashtra";
	const primaryCrop = farmer.crops && farmer.crops.length > 0 ? farmer.crops[0] : "Paddy";
	const [showWhy, setShowWhy] = (0, import_react.useState)(false);
	const [isSpeaking, setIsSpeaking] = (0, import_react.useState)(false);
	const { data: weather } = useQuery({
		queryKey: ["liveWeatherAdvisoryHome", farmerLocation],
		queryFn: () => getLiveWeatherAdvisory(farmerLocation),
		staleTime: 9e5
	});
	const market = getDynamicMarketData(primaryCrop, farmer.district || "Kolhapur", farmer.state || "Maharashtra");
	const weatherHeadline = weather?.headline || `Rain forecast update for ${farmerLocation.split(",")[0]}.`;
	const weatherActions = weather?.actions || [
		"🌾 Walk your fields in the morning and inspect crop leaves",
		"💧 Check soil moisture before irrigating",
		"🚜 Ensure field drainage channels are open"
	];
	const handleListenAdvice = () => {
		if (isSpeaking) {
			stopSpeaking();
			setIsSpeaking(false);
			return;
		}
		setIsSpeaking(true);
		const textToSpeak = `${translate("Namaskar", lang)} ${farmer.name || "Kisan"}. ${nextBestAction.title}. ${nextBestAction.why}. Weather for ${farmerLocation.split(",")[0]}: ${weatherHeadline}`;
		speakText(textToSpeak, "hi-IN", () => {
			setIsSpeaking(false);
		});
	};
	(0, import_react.useEffect)(() => {
		return () => {
			stopSpeaking();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: "Today on Your Farm",
		subtitle: `👋 ${translate("Namaskar", lang)}, ${farmer.name || "Kisan"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StatusPill, {
					status: farmer.status || "attention",
					children: ["🟡 ", farmer.statusLabel || "Attention Needed"]
				}), weather && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-semibold text-muted-foreground",
					children: [
						"🌦️ ",
						weather.locationName.split(",")[0],
						": ",
						weather.currentTemp
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "border-primary/25 bg-gradient-to-br from-primary/8 to-gold/10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-leaf",
						children: translate("Your Next Best Action", lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-display text-2xl font-bold leading-snug text-foreground sm:text-3xl",
						children: [
							nextBestAction.icon,
							" ",
							nextBestAction.title
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm font-semibold text-muted-foreground",
						children: nextBestAction.window
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							onClick: () => setShowWhy((v) => !v),
							children: showWhy ? translate("Hide explanation", lang) : translate("Why this recommendation?", lang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: isSpeaking ? "gold" : "outline",
							onClick: handleListenAdvice,
							className: isSpeaking ? "animate-pulse" : "",
							children: isSpeaking ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-4 w-4 text-earth" }),
								" ",
								translate("Stop Audio", lang)
							] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4 text-primary" }),
								" ",
								translate("Listen to Advice", lang)
							] })
						})]
					}),
					showWhy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 rounded-xl bg-card px-4 py-3 text-sm text-foreground",
						children: nextBestAction.why
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-5 lg:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-lg font-bold text-foreground",
								children: ["🌦️ ", translate("Tomorrow's Farm Advice", lang)]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-semibold text-primary",
								children: "Live API"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: weatherHeadline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, { items: weatherActions })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/farmer/weather",
							className: "mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary",
							children: [
								translate("View Weather Plan", lang),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: [
								"🌱 ",
								translate("Crop Status", lang),
								" (",
								farmer.farmSize || "Registered Land",
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 space-y-3",
							children: (farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy"]).map((cropName) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-secondary/60 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-foreground",
										children: cropName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
										status: "safe",
										children: "Good Health"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: [
										"Stage: ",
										farmer.cropStage || "Tillering",
										" · Location:",
										" ",
										farmer.district || "Local Farm"
									]
								})]
							}, cropName))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/farmer/farm",
							className: "mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary",
							children: [
								translate("Open My Farm", lang),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: [
								"💰 ",
								translate("Market Update", lang),
								" (",
								primaryCrop,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-display text-2xl font-bold text-foreground",
							children: market.price
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-safe",
							children: market.change
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: market.meaning
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/farmer/market",
							className: "mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary",
							children: [
								translate("Should I Sell Now?", lang),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
							]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "border-gold/30 bg-gradient-to-br from-gold/10 via-card to-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "font-display text-lg font-bold text-foreground",
									children: ["🏛️ ", translate("Govt. Schemes & Subsidies", lang)]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-gold",
									children: "✨ Gemini AI Matched"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: translate("Eligible for PM-KISAN, PMFBY Crop Insurance & Drip Subsidies tailored for your land size.", lang)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⏰ Next Deadline: 30 Sept 2026" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Est. ₹68,000+ / yr" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/farmer/schemes",
								className: "mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold hover:underline",
								children: [
									translate("Explore Eligible Schemes & Deadlines", lang),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "bg-hero text-primary-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-lg font-bold",
								children: ["🎙️ ", translate("Ask Your Farm Assistant", lang)]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-primary-foreground/80",
								children: "Speak or type in your language. Krishi Mitra answers in simple words."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: assistantSuggestions.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/farmer/assistant",
									className: "rounded-full bg-primary-foreground/12 px-3 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-foreground/20",
									children: q
								}, q))
							})
						]
					})
				]
			})
		]
	});
}
//#endregion
export { FarmerHome as component };
