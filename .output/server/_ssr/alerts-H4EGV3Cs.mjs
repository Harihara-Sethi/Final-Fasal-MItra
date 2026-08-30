import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { c as StatusPill, n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { $ as CloudRain, A as Megaphone, _ as ShieldAlert, ut as Bug } from "../_libs/lucide-react.mjs";
import { n as OfficerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alerts-H4EGV3Cs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OfficerAlertsPage() {
	const { officer, riskClusters, incidents, resolveIncident } = useOfficer();
	const [selectedSeverity, setSelectedSeverity] = (0, import_react.useState)("all");
	const filteredClusters = riskClusters.filter((c) => {
		if (selectedSeverity === "urgent") return c.status === "urgent";
		if (selectedSeverity === "caution") return c.status === "caution";
		return true;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: "Risk Clusters & Early Distress Warnings",
		subtitle: `${officer.district} DISTRICT SURVEILLANCE MATRIX`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-5 border-l-4 border-l-urgent",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "High Distress Clusters"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bug, { className: "h-5 w-5 text-urgent" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl font-bold text-foreground",
								children: riskClusters.length > 0 ? `${riskClusters[0].area}` : "No Outbreaks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-urgent mt-1 font-semibold",
								children: riskClusters.length > 0 ? `${riskClusters[0].driver}` : "All talukas reporting safe conditions"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-5 border-l-4 border-l-caution",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Elevated Risk Zone"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "h-5 w-5 text-caution" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl font-bold text-foreground",
								children: riskClusters.length > 1 ? `${riskClusters[1].area}` : "All Zones Stable"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-caution mt-1 font-semibold",
								children: riskClusters.length > 1 ? `${riskClusters[1].driver}` : "Telemetry index within safe bounds"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-5 border-l-4 border-l-primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Active Mitigations"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-5 w-5 text-primary" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-display text-2xl font-bold text-foreground",
								children: [incidents.filter((i) => i.status === "resolved").length, " Resolved Tasks"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground mt-1 font-semibold",
								children: [incidents.filter((i) => i.status !== "resolved").length, " pending response queue"]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-bold text-foreground",
						children: "Active Risk Clusters"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Surveillance aggregated from taluka soil sensors, satellite imagery and farmer helpline calls"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-1.5",
						children: [
							"all",
							"urgent",
							"caution"
						].map((sev) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSelectedSeverity(sev),
							className: `rounded-xl px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${selectedSeverity === sev ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`,
							children: sev
						}, sev))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-4",
					children: filteredClusters.map((cluster) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 hover:border-border/80 transition-all",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: cluster.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-base font-bold text-foreground",
										children: cluster.area
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: ["Driver: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-foreground",
										children: cluster.driver
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"Impacted: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [cluster.farmers, " farming families"] }),
										" in jurisdiction"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								className: "bg-gold-grad text-accent-foreground font-bold px-4 py-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5" }), " Broadcast Alert"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
								variant: "outline",
								className: "text-xs",
								children: "Dispatch Team"
							})]
						})]
					}, cluster.area))
				})]
			})]
		})
	});
}
//#endregion
export { OfficerAlertsPage as component };
