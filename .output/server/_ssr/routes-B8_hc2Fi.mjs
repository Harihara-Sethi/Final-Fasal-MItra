import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MapBackground, i as Logo, o as SectionTitle, r as Card } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { W as HeartHandshake, p as Sprout, pt as ArrowRight, u as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B8_hc2Fi.js
var import_jsx_runtime = require_jsx_runtime();
var pillars = [
	{
		icon: Sprout,
		title: "Smart Advice",
		body: "Personalized recommendations built from your crop, stage, soil and weather — not generic tips."
	},
	{
		icon: TriangleAlert,
		title: "Early Warning",
		body: "Detect pest, weather and price risks early, while there is still time to prevent the loss."
	},
	{
		icon: HeartHandshake,
		title: "Timely Support",
		body: "Connect farmers to officers, schemes and help centres the moment distress signals appear."
	}
];
var steps = [
	"Tell us about your farm",
	"We understand your crop and conditions",
	"Receive personalized advice",
	"Get early warnings before problems become severe"
];
function Landing() {
	const { farmer, updateFarmerProfile } = useFarmer();
	const lang = farmer.language || "English";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 lg:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: lang,
							onChange: (e) => updateFarmerProfile({ language: e.target.value }),
							className: "rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "English",
									children: "English"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "मराठी / Marathi",
									children: "मराठी / Marathi"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "हिन्दी / Hindi",
									children: "हिन्दी / Hindi"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ਪੰਜਾਬੀ / Punjabi",
									children: "ਪੰਜਾਬੀ / Punjabi"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "తెలుగు / Telugu",
									children: "తెలుగు / Telugu"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "தமிழ் / Tamil",
									children: "தமிழ் / Tamil"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "ଓଡ଼ିଆ / Odia",
									children: "ଓଡ଼ିଆ / Odia"
								})
							]
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto flex flex-col items-center text-center max-w-4xl px-4 pb-16 pt-8 lg:px-8 lg:pt-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-flex items-center rounded-full border border-leaf/30 bg-leaf/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-leaf",
						children: translate("From information to action", lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-6 font-display text-4xl leading-[1.12] font-bold text-foreground sm:text-5xl lg:text-6xl max-w-3xl",
						children: [
							translate("Your Farm. Your Language.", lang),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient-leaf",
								children: translate("The Right Decision", lang)
							}),
							" ",
							translate("at the Right Time.", lang)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed",
						children: translate("Fasal Mitra combines crop intelligence, weather insights, market trends and early-risk detection to help farmers take the right action before problems become losses.", lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap justify-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/farmer/onboarding",
							className: "inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:brightness-110 active:scale-95",
							children: [
								translate("Continue as Farmer", lang),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/officer/login",
							className: "inline-flex items-center gap-2 rounded-xl bg-gold-grad px-8 py-4 text-sm font-bold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:brightness-105 active:scale-95",
							children: translate("Continue as Agriculture Officer", lang)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm font-medium text-muted-foreground",
						children: translate("🎙️ Voice support · 🌐 Regional languages · 📶 Works on low network", lang)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto w-full max-w-6xl px-4 py-14 lg:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
					eyebrow: translate("Three pillars", lang),
					title: translate("Advise. Alert. Support.", lang),
					subtitle: translate("Every signal is translated into a next best action a farmer can actually take today.", lang)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-5 md:grid-cols-3",
					children: pillars.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						interactive: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-bold text-foreground",
								children: translate(p.title, lang)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: translate(p.body, lang)
							})
						]
					}, p.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto w-full max-w-6xl px-4 pb-20 lg:px-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "surface overflow-hidden p-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-hero px-6 py-10 sm:px-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold text-primary-foreground sm:text-3xl",
							children: translate("How it works", lang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xl text-sm text-primary-foreground/80",
							children: translate("Four simple steps, then Fasal Mitra keeps watching your farm for you.", lang)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4",
						children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-3xl font-bold text-gold",
								children: String(i + 1).padStart(2, "0")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm font-semibold text-foreground",
								children: translate(step, lang)
							})]
						}, step))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border/70 bg-card/60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 lg:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 38 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: translate("From Warning to Prevention · Prototype experience", lang)
					})]
				})
			})
		]
	});
}
//#endregion
export { Landing as component };
