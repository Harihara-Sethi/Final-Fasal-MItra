import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as StatusPill, n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { $ as CloudRain, A as Megaphone, _ as ShieldAlert, a as Users, at as Check, nt as CircleCheck, p as Sprout, pt as ArrowRight, u as TriangleAlert, v as Send, w as PhoneCall } from "../_libs/lucide-react.mjs";
import { n as OfficerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-aiaOSBtl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OfficerDashboardPage() {
	const { officer, incidents, advisoriesList, districtStats, riskClusters, realtimeFarmers, liveFarmerStats, isFirebaseConnected, resolveIncident, sendBroadcastAdvisory } = useOfficer();
	const [showBroadcastModal, setShowBroadcastModal] = (0, import_react.useState)(false);
	const [advTitle, setAdvTitle] = (0, import_react.useState)("");
	const [advMessage, setAdvMessage] = (0, import_react.useState)("");
	const [advBlock, setAdvBlock] = (0, import_react.useState)("All Blocks");
	const [advCrop, setAdvCrop] = (0, import_react.useState)("All Crops");
	const [advPriority, setAdvPriority] = (0, import_react.useState)("urgent");
	const [broadcastSentNotification, setBroadcastSentNotification] = (0, import_react.useState)(false);
	const [incidentFilter, setIncidentFilter] = (0, import_react.useState)("all");
	const [lastSyncTime, setLastSyncTime] = (0, import_react.useState)("Just now");
	const [livePulse, setLivePulse] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			setLivePulse((prev) => !prev);
		}, 2e3);
		return () => clearInterval(timer);
	}, []);
	const handleBroadcastSubmit = (e) => {
		e.preventDefault();
		if (!advTitle || !advMessage) return;
		sendBroadcastAdvisory({
			title: advTitle,
			message: advMessage,
			targetBlock: advBlock,
			targetCrop: advCrop,
			recipientCount: advBlock === "All Blocks" ? 12480 : 3200,
			priority: advPriority
		});
		setAdvTitle("");
		setAdvMessage("");
		setShowBroadcastModal(false);
		setBroadcastSentNotification(true);
		setTimeout(() => setBroadcastSentNotification(false), 4e3);
	};
	const filteredIncidents = incidents.filter((inc) => {
		if (incidentFilter === "open") return inc.status === "open";
		if (incidentFilter === "urgent") return inc.severity === "urgent" && inc.status === "open";
		return true;
	});
	const openIncidentsCount = incidents.filter((i) => i.status === "open").length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(OfficerShell, {
		title: `${officer.district} District Command Center`,
		subtitle: `SURVEILLANCE & EARLY WARNING · JURISDICTION: ${officer.assignedBlocks.slice(0, 3).join(", ")} +${Math.max(0, officer.assignedBlocks.length - 3)}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-leaf/30 bg-leaf/10 p-4 backdrop-blur-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "relative flex h-3 w-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-3 w-3 rounded-full bg-emerald-500" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-foreground",
								children: "District Surveillance Network Active"
							}), isFirebaseConnected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400",
								children: "🔥 Database Connected"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded bg-yellow-500/20 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-yellow-600 dark:text-yellow-400",
								children: "⚠️ Local Fallback"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Connected to 6 block weather stations, 12 APMC market feeds & satellite soil telemetry · Last heartbeat: ", lastSyncTime]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setShowBroadcastModal(true),
							className: "flex items-center gap-2 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105 transition-all",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4 w-4" }), " Issue District Advisory"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/officer/alerts",
							className: "flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-secondary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), " Risk Alerts"]
						})]
					})]
				}),
				broadcastSentNotification && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center justify-between animate-in fade-in zoom-in-95",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Broadcast Advisory pushed instantly via SMS & Push notification to targeted farmers!"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-l-4 border-l-primary bg-card/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: "Farmers Monitored"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4.5 w-4.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-3xl font-bold text-foreground",
									children: districtStats[0].value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400",
									children: [
										districtStats[0].hint,
										" across ",
										officer.assignedBlocks.length,
										" talukas"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-l-4 border-l-urgent bg-card/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: "Critical Distress Signals"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-urgent/10 text-urgent",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4.5 w-4.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-3xl font-bold text-urgent",
									children: openIncidentsCount
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-urgent",
									children: "Immediate ground action required"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-l-4 border-l-caution bg-card/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: "High-Risk Clusters"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-caution/10 text-caution",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4.5 w-4.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-3xl font-bold text-foreground",
									children: districtStats[2].value
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-muted-foreground",
									children: districtStats[2].hint
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "p-5 border-l-4 border-l-gold bg-card/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
										children: "Advisories Dispatched"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gold/10 text-gold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4.5 w-4.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-3xl font-bold text-foreground",
									children: advisoriesList.length
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-muted-foreground",
									children: "89.4% farmer open rate"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6 lg:col-span-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative flex h-2.5 w-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-bold text-foreground",
											children: "Live Distress Incident Queue"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5",
										children: "Real-time triggers escalated from farmer voice logs, disease scans & weather spikes"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5 rounded-xl border border-border bg-secondary/50 p-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setIncidentFilter("all"),
												className: `rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${incidentFilter === "all" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
												children: [
													"All (",
													incidents.length,
													")"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setIncidentFilter("open"),
												className: `rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${incidentFilter === "open" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
												children: [
													"Open (",
													openIncidentsCount,
													")"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												onClick: () => setIncidentFilter("urgent"),
												className: `rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${incidentFilter === "urgent" ? "bg-urgent text-white shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
												children: "Urgent"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 space-y-3.5",
									children: filteredIncidents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "py-8 text-center text-sm text-muted-foreground",
										children: "🎉 No active incidents matching filter. All distress signals addressed!"
									}) : filteredIncidents.map((incident) => {
										const isUrgent = incident.severity === "urgent";
										const isResolved = incident.status === "resolved";
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-2xl border p-4 transition-all ${isResolved ? "border-border/50 bg-secondary/20 opacity-70" : isUrgent ? "border-urgent/40 bg-urgent/5 shadow-sm" : "border-border bg-card hover:border-border/80"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: incident.severity }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-mono text-xs font-bold text-muted-foreground",
																children: incident.id
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-xs font-medium text-muted-foreground",
																children: ["· ", incident.timestamp]
															})
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${isResolved ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400" : incident.status === "investigating" ? "bg-caution/20 text-caution" : "bg-urgent/20 text-urgent"}`,
														children: incident.status
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-2.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-baseline gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "font-display text-sm font-bold text-foreground",
																children: incident.farmerName
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-xs text-muted-foreground",
																children: [
																	"📍 ",
																	incident.village,
																	", ",
																	incident.block,
																	" · Crop:",
																	" ",
																	/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																		className: "text-foreground",
																		children: incident.crop
																	})
																]
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "mt-1 text-xs text-foreground/90 font-medium",
															children: ["⚠️ ", incident.issue]
														}),
														incident.actionTaken && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "mt-1.5 rounded-lg bg-emerald-500/10 p-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300",
															children: ["✓ Action Logged: ", incident.actionTaken]
														})
													]
												}),
												!isResolved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
															href: `tel:${incident.farmerPhone}`,
															className: "inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-3.5 w-3.5 text-leaf" }),
																" Call (",
																incident.farmerPhone,
																")"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															onClick: () => {
																setAdvBlock(incident.block);
																setAdvCrop(incident.crop);
																setAdvTitle(`Urgent: ${incident.crop} Advisory for ${incident.block}`);
																setAdvMessage(`Attention farmers in ${incident.block}: Disease signal detected. Follow recommended spraying protocol immediately.`);
																setShowBroadcastModal(true);
															},
															className: "inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-3 py-1.5 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5" }), " Dispatch Block Advisory"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															onClick: () => resolveIncident(incident.id, `Officer contacted ${incident.farmerName}, dispatched field supervisor to ${incident.village}.`),
															className: "inline-flex items-center gap-1.5 rounded-xl border border-leaf/40 bg-leaf/10 px-3 py-1.5 text-xs font-bold text-leaf hover:bg-leaf/20 ml-auto",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " Mark Resolved"]
														})
													]
												})
											]
										}, incident.id);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-border pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold text-foreground",
										children: "Block Vulnerability & Risk Clusters"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5",
										children: "Live cluster analysis combining pest outbreak reports and soil moisture deficits"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/officer/alerts",
										className: "inline-flex items-center gap-1 text-xs font-bold text-leaf hover:underline",
										children: ["View All Alerts ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4",
									children: riskClusters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "py-6 text-center text-xs font-semibold text-muted-foreground bg-secondary/15 rounded-2xl border border-dashed border-border/80",
										children: "👍 No high-risk outbreak clusters detected. All block metrics are normal."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: riskClusters.map((cluster) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col justify-between rounded-2xl border border-border bg-card p-4 hover:border-leaf/50 transition-colors",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-display text-sm font-bold text-foreground",
														children: cluster.area
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: cluster.status })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 text-xs font-semibold text-muted-foreground",
													children: "Primary Risk Driver:"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-foreground font-medium mt-0.5",
													children: cluster.driver
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-4 flex items-center justify-between border-t border-border/70 pt-2.5 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium text-muted-foreground",
													children: ["Impacted: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [cluster.farmers, " farmers"] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/officer/farmers",
													className: "font-bold text-primary hover:underline",
													children: "Inspect →"
												})]
											})]
										}, cluster.area))
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-6 border-primary/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative flex h-2.5 w-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-lg font-bold text-foreground",
											children: "Live District Farmer Feed (Real-Time Synchronized)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-0.5",
										children: "Live farm profiles synced from Farmer Portal onboarding & app telemetry"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/officer/farmers",
										className: "inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground hover:bg-secondary",
										children: [
											"Full Directory (",
											realtimeFarmers.length,
											") ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 divide-y divide-border",
									children: realtimeFarmers.slice(0, 5).map((rf) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-3 flex flex-wrap items-center justify-between gap-3 first:pt-0 last:pb-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary text-xs",
												children: rf.name.slice(0, 2).toUpperCase()
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "font-display text-sm font-bold text-foreground",
														children: rf.name
													}),
													rf.source === "live" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold uppercase text-emerald-600 dark:text-emerald-400",
														children: "Active Now"
													}),
													rf.source === "synced" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-full bg-primary/15 px-2 py-0.5 text-[9px] font-bold text-primary",
														children: "New Onboarding"
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"📍 ",
														rf.village,
														", ",
														rf.district
													] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-foreground font-semibold",
														children: [
															"🌾 ",
															rf.crop,
															" (",
															rf.cropStage || "Stage 2",
															")"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["📏 ", rf.farmSize || "3.5 Acres"] })
												]
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: rf.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `tel:${rf.phone}`,
												className: "inline-flex items-center gap-1 rounded-xl border border-border bg-card px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-secondary",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-3 w-3 text-leaf" }), " Connect"]
											})]
										})]
									}, rf.id + rf.phone))
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-6 bg-gradient-to-br from-gold/15 via-card to-card border-gold/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-gold text-accent-foreground shadow-md",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-6 w-6" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-base font-bold text-foreground",
											children: "Emergency Broadcast"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-muted-foreground",
											children: [
												"Push alerts to ",
												liveFarmerStats.totalMonitored.toLocaleString("en-IN"),
												"+ farmers"
											]
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 text-xs text-foreground/80 leading-relaxed",
										children: "Send real-time SMS alerts and voice notifications to farmers in specific blocks or crop stages to mitigate crop loss."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setShowBroadcastModal(true),
										className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-grad py-3 text-xs font-bold text-accent-foreground shadow-md hover:brightness-105",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Compose District Broadcast"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-border pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "h-4 w-4 text-leaf" }), " Live Crop Distribution"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-leaf/10 px-2 py-0.5 text-[10px] font-bold text-leaf",
										children: "Realtime Registry"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 space-y-2.5",
									children: liveFarmerStats.topCrops.map(({ crop, count }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-foreground font-semibold flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-primary" }),
												" ",
												crop
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-muted-foreground",
											children: [count, " active farms"]
										})]
									}, crop))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-border pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudRain, { className: "h-4 w-4 text-leaf" }), " District Telemetry"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded bg-leaf/10 px-2 py-0.5 text-[10px] font-bold text-leaf",
										children: [officer.district, " IMD Node"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 space-y-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Rain Forecast (Next 48h):"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-foreground",
												children: incidents.filter((i) => i.status !== "resolved").length > 0 ? "14.5mm (Showers)" : "0.0mm (Clear)"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Soil Moisture Level:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-bold ${incidents.filter((i) => i.status !== "resolved").length > 0 ? "text-caution" : "text-emerald-500"}`,
												children: incidents.filter((i) => i.status !== "resolved").length > 0 ? "58% (Moderate)" : "42% (Optimal)"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Relative Humidity:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-foreground",
												children: incidents.filter((i) => i.status !== "resolved").length > 0 ? "76% (Elevated)" : "58% (Normal)"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Pest Infestation Risk:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `font-bold ${incidents.filter((i) => i.status !== "resolved" && i.severity === "urgent").length > 0 ? "text-urgent" : "text-emerald-500"}`,
												children: incidents.filter((i) => i.status !== "resolved" && i.severity === "urgent").length > 0 ? "High Risk" : incidents.filter((i) => i.status !== "resolved").length > 0 ? "Moderate Risk" : "Low / Stable"
											})]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
								className: "p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between border-b border-border pb-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-sm font-bold text-foreground",
										children: "Sent Advisories"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/officer/advisories",
										className: "text-xs font-bold text-primary hover:underline",
										children: "History"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 space-y-3",
									children: advisoriesList.slice(0, 3).map((adv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/70 bg-card p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-display text-xs font-bold text-foreground truncate",
													children: adv.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[10px] text-muted-foreground shrink-0",
													children: adv.sentAt
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-[11px] text-muted-foreground line-clamp-2",
												children: adv.message
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2 flex items-center justify-between text-[10px] font-semibold text-leaf",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"🎯 ",
													adv.targetBlock,
													" (",
													adv.targetCrop,
													")"
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"✓ ",
													adv.recipientCount,
													" reached"
												] })]
											})
										]
									}, adv.id))
								})]
							})
						]
					})]
				})
			]
		}), showBroadcastModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-border pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gold text-accent-foreground font-bold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4.5 w-4.5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: "Compose Broadcast Advisory"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Push immediate notification to farmers in ", officer.district]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowBroadcastModal(false),
						className: "rounded-xl p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground",
						children: "✕"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleBroadcastSubmit,
					className: "mt-4 space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Advisory Title / Subject"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: advTitle,
							onChange: (e) => setAdvTitle(e.target.value),
							placeholder: "e.g. Warning: Heavy rain & blight prevention in Shirol",
							className: "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
							required: true
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Target Block / Taluka"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: advBlock,
								onChange: (e) => setAdvBlock(e.target.value),
								className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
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
										children: "Shirol Block"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Hatkanangale",
										children: "Hatkanangale Block"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Karveer",
										children: "Karveer Block"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Panhala",
										children: "Panhala Block"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Kagal",
										children: "Kagal Block"
									})
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Target Crop"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: advCrop,
								onChange: (e) => setAdvCrop(e.target.value),
								className: "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "All Crops",
										children: "All Crops"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Paddy",
										children: "Paddy / Rice"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Sugarcane",
										children: "Sugarcane"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Soybean",
										children: "Soybean"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Vegetables",
										children: "Vegetables & Pulses"
									})
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Advisory Message (Multilingual Push)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 4,
							value: advMessage,
							onChange: (e) => setAdvMessage(e.target.value),
							placeholder: "Provide precise action guidance (e.g. avoid chemical spray for 48h, check leaf underside for brown planthopper, use neem spray)...",
							className: "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
							required: true
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: ["Estimated Reach: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [advBlock === "All Blocks" ? "12,480" : "3,200", " farmers"] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowBroadcastModal(false),
									className: "rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
									type: "submit",
									className: "bg-gold-grad text-accent-foreground font-bold px-5 py-2 shadow-md hover:brightness-105",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Send Realtime Broadcast"]
								})]
							})]
						})
					]
				})]
			})
		})]
	});
}
//#endregion
export { OfficerDashboardPage as component };
