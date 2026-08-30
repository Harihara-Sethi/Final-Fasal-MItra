import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { A as Megaphone, nt as CircleCheck, v as Send } from "../_libs/lucide-react.mjs";
import { n as OfficerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/advisories-BZK0WQ83.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OfficerAdvisoriesPage() {
	const { officer, advisoriesList, sendBroadcastAdvisory } = useOfficer();
	const [title, setTitle] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [block, setBlock] = (0, import_react.useState)("All Blocks");
	const [crop, setCrop] = (0, import_react.useState)("All Crops");
	const [priority, setPriority] = (0, import_react.useState)("urgent");
	const [successNotice, setSuccessNotice] = (0, import_react.useState)(false);
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!title || !message) return;
		sendBroadcastAdvisory({
			title,
			message,
			targetBlock: block,
			targetCrop: crop,
			recipientCount: block === "All Blocks" ? 12480 : 3200,
			priority
		});
		setTitle("");
		setMessage("");
		setSuccessNotice(true);
		setTimeout(() => setSuccessNotice(false), 4e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: "Broadcast Advisories & Early Warnings",
		subtitle: "DIRECT SMS & VOICE DISPATCH TO FARMERS",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [successNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), "Advisory dispatched successfully! Pushed to registered farmers in target blocks."]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6 lg:col-span-1 border-gold/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 border-b border-border pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-5 w-5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-base font-bold text-foreground",
							children: "Compose New Advisory"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSubmit,
						className: "mt-4 space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Title / Subject"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: title,
								onChange: (e) => setTitle(e.target.value),
								placeholder: "e.g. Stem borer outbreak alert",
								className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Target Block"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: block,
								onChange: (e) => setBlock(e.target.value),
								className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: "All Blocks",
										children: [
											"All Blocks (",
											officer.district,
											")"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Shirol",
										children: "Shirol"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Hatkanangale",
										children: "Hatkanangale"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Karveer",
										children: "Karveer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Panhala",
										children: "Panhala"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Target Crop"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: crop,
								onChange: (e) => setCrop(e.target.value),
								className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "All Crops",
										children: "All Crops"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Paddy",
										children: "Paddy"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Sugarcane",
										children: "Sugarcane"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Soybean",
										children: "Soybean"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Action Advisory Message"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 4,
								value: message,
								onChange: (e) => setMessage(e.target.value),
								placeholder: "Clear instructions for the farmer...",
								className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								type: "submit",
								className: "w-full bg-gold-grad text-accent-foreground font-bold py-2.5 shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Push Advisory Now"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6 lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-base font-bold text-foreground border-b border-border pb-3",
						children: [
							"Broadcast Log (",
							advisoriesList.length,
							" Dispatched)"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3.5",
						children: advisoriesList.map((adv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-card p-4 hover:border-border/80 transition-all",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-sm font-bold text-foreground",
											children: adv.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded bg-gold/20 px-2 py-0.5 font-mono text-[10px] font-bold text-gold",
											children: adv.id
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: adv.sentAt
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs text-foreground/90 leading-relaxed",
									children: adv.message
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"🎯 Jurisdiction: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: adv.targetBlock }),
										" · Crop:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: adv.targetCrop })
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-leaf",
										children: [
											"✓ ",
											adv.recipientCount,
											" Farmers Delivered"
										]
									})]
								})
							]
						}, adv.id))
					})]
				})]
			})]
		})
	});
}
//#endregion
export { OfficerAdvisoriesPage as component };
