import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { n as Btn, r as Card, s as Stat } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { E as PenLine, o as User, t as X, z as Languages } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { t as FarmerForm } from "./FarmerForm-BLm7-5v9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-fnX-L5Ua.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Toggle({ label, hint }) {
	const [on, setOn] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: () => setOn((v) => !v),
		className: "flex w-full items-center justify-between gap-4 rounded-xl bg-secondary/60 px-4 py-3 text-left transition hover:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block font-semibold text-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-xs text-muted-foreground",
			children: hint
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `h-6 w-11 rounded-full p-0.5 transition-colors ${on ? "bg-primary" : "bg-muted"}`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `block h-5 w-5 rounded-full bg-card transition-transform ${on ? "translate-x-5" : ""}` })
		})]
	});
}
var SUPPORTED_LANGUAGES = [
	"मराठी / Marathi",
	"हिन्दी / Hindi",
	"ਪੰਜਾਬੀ / Punjabi",
	"తెలుగు / Telugu",
	"தமிழ் / Tamil",
	"ଓଡ଼ିଆ / Odia",
	"English"
];
function Profile() {
	const { farmer, updateFarmerProfile } = useFarmer();
	const lang = farmer.language;
	const [editing, setEditing] = (0, import_react.useState)(false);
	const handleQuickLanguageSwitch = async (newLang) => {
		await updateFarmerProfile({ language: newLang });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: farmer.name || translate("Profile", lang),
		subtitle: farmer.village || "Fasal Mitra",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "mb-6 border-primary/20 bg-gradient-to-r from-primary/5 via-gold/5 to-primary/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-leaf",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-4 w-4" }),
							" ",
							translate("Language", lang),
							":"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: SUPPORTED_LANGUAGES.map((l) => {
							const active = farmer.language === l;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleQuickLanguageSwitch(l),
								className: `rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${active ? "bg-primary text-primary-foreground shadow-sm font-bold" : "bg-card text-foreground hover:bg-secondary border border-border"}`,
								children: l
							}, l);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card/60 p-4 sm:p-5 backdrop-blur-sm shadow-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-6 w-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-bold text-foreground",
						children: farmer.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground",
						children: [
							farmer.village,
							" • ",
							farmer.phone
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: editing ? "outline" : "primary",
					onClick: () => setEditing((prev) => !prev),
					className: "text-xs py-2 px-4",
					children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
						" ",
						translate("Cancel Editing", lang)
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-4 w-4" }),
						" ",
						translate("Edit Profile Details", lang)
					] })
				})]
			}),
			editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mb-6 border-2 border-primary/30 animate-in fade-in zoom-in-95 duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-4 border-b border-border pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: translate("Edit Profile Details", lang)
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerForm, {
					onSuccess: () => setEditing(false),
					submitButtonText: "Save Updated Details"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: translate("Language", lang),
						value: farmer.language
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: translate("Land Size", lang),
						value: farmer.farmSize || "2.4 acres"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: translate("Phone Number", lang),
						value: farmer.phone
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: translate("Primary Crops", lang),
					value: farmer.crops ? farmer.crops.join(", ") : "Paddy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: translate("Crop Stage", lang),
					value: farmer.cropStage || "Tillering"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-bold text-foreground",
					children: translate("Accessibility settings", lang)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Simple explanation mode",
							hint: "Shorter sentences, bigger text, more icons"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Voice first",
							hint: "Read every advice out loud automatically"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							label: "Low network mode",
							hint: "Load text only and keep the last advice offline"
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { Profile as component };
