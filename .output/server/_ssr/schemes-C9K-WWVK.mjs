import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime, t as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { m as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Card, x as useFarmer } from "./kit-94zAzW7u.mjs";
import { K as FileText, Y as ExternalLink, b as RefreshCw, m as Sparkles, rt as CircleCheck, tt as Clock } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-Ct0BF7uL.mjs";
import { a as fetchGeminiGovtSchemes } from "./public-apis-BD6BYKu_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schemes-C9K-WWVK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/farmer/schemes")({
	head: () => ({ meta: [
		{ title: "Government Schemes & Subsidies | Fasal Mitra" },
		{
			name: "description",
			content: "Personalized agricultural subsidies, PM-KISAN, PMFBY crop insurance and state schemes matched with Gemini AI for your farm."
		},
		{
			property: "og:title",
			content: "Govt Schemes & Subsidies | Fasal Mitra"
		}
	] }),
	component: GovtSchemesPage
});
function GovtSchemesPage() {
	const { farmer } = useFarmer();
	farmer.language;
	const [activeCategory, setActiveCategory] = (0, import_react.useState)("all");
	const [selectedDocScheme, setSelectedDocScheme] = (0, import_react.useState)(null);
	const farmerLocationState = farmer.state || "Maharashtra";
	const farmerLocationDistrict = farmer.district || "Kolhapur";
	const farmerCrops = farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy", "Sugarcane"];
	const farmSize = farmer.farmSize || "2.5 Acres";
	const farmerName = farmer.name || "Kisan";
	const { data: schemesData, isLoading, isRefetching, refetch } = useQuery({
		queryKey: [
			"geminiGovtSchemes",
			farmerLocationState,
			farmerLocationDistrict,
			farmerCrops.join(","),
			farmSize
		],
		queryFn: () => fetchGeminiGovtSchemes(farmerLocationState, farmerLocationDistrict, farmerCrops, farmSize, farmerName),
		staleTime: 18e5
	});
	const categories = [
		{
			id: "all",
			label: "All Schemes"
		},
		{
			id: "direct_benefit",
			label: "Direct Cash (PM-KISAN)"
		},
		{
			id: "insurance",
			label: "Crop Insurance (PMFBY)"
		},
		{
			id: "irrigation",
			label: "Drip & Solar Subsidy"
		},
		{
			id: "machinery",
			label: "Tractor & Implements"
		},
		{
			id: "credit",
			label: "KCC 4% Loan"
		},
		{
			id: "state_special",
			label: `${farmerLocationState} State Bonus`
		}
	];
	const filteredSchemes = (schemesData?.schemes || []).filter((scheme) => {
		if (activeCategory === "all") return true;
		return scheme.category === activeCategory;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerShell, {
		title: "Government Schemes & Subsidies",
		subtitle: `🏛️ ${farmerLocationDistrict}, ${farmerLocationState} · ${farmSize} (${farmerCrops.join(", ")})`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "border-gold/40 bg-gradient-to-br from-gold/15 via-card to-card p-6 shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Powered by Gemini AI Scheme Matcher"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-display text-xl font-bold text-foreground sm:text-2xl",
									children: ["Personalized Govt Benefits for ", farmer.name || "Your Farm"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "max-w-2xl text-sm text-foreground/90 leading-relaxed",
									children: schemesData?.aiRecommendationSummary || `Based on your ${farmSize} land in ${farmerLocationDistrict} growing ${farmerCrops.join(" & ")}, we have matched active Central and State subsidies with approaching deadlines.`
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-end gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-primary/30 bg-primary/10 p-3 text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground block",
									children: "Total Eligible Subsidy Est."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-2xl font-bold text-primary",
									children: schemesData?.totalEligibleBenefitEstimate || "₹68,000+ / yr"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => refetch(),
								disabled: isLoading || isRefetching,
								className: "inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${isRefetching ? "animate-spin text-gold" : ""}` }), "Re-calculate with Gemini AI"]
							})]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar",
					children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setActiveCategory(cat.id),
						className: `rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${activeCategory === cat.id ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"}`,
						children: cat.label
					}, cat.id))
				}),
				isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "py-16 text-center space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-8 w-8 animate-spin text-gold mx-auto" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold text-foreground",
							children: "Matching Government Schemes with Gemini AI..."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								"Evaluating land holding in ",
								farmerLocationDistrict,
								" (",
								farmerLocationState,
								") for ",
								farmerCrops.join(", ")
							]
						})
					]
				}) : filteredSchemes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "p-8 text-center text-sm text-muted-foreground",
					children: "No schemes found under this filter. Try selecting \"All Schemes\"."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-5 md:grid-cols-2",
					children: filteredSchemes.map((scheme) => {
						const isUrgent = scheme.deadlineUrgency === "urgent";
						const isSoon = scheme.deadlineUrgency === "soon";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: `flex flex-col justify-between p-6 transition-all hover:shadow-lg border-2 ${isUrgent ? "border-urgent/50 bg-urgent/5" : isSoon ? "border-caution/40 bg-caution/5" : "border-border bg-card"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-muted-foreground",
												children: ["🏛️ ", scheme.categoryLabel]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-base font-bold text-foreground leading-snug",
												children: scheme.name
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl bg-gold/15 px-2.5 py-1 text-center shrink-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[10px] font-bold text-muted-foreground",
												children: "Match"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-display text-xs font-bold text-gold",
												children: [scheme.relevanceScore, "%"]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-border/80 bg-card p-3.5 space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-muted-foreground uppercase tracking-wider text-[10px]",
												children: "Calculated Benefit"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-sm font-bold text-emerald-600 dark:text-emerald-400",
												children: scheme.subsidyAmount
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-foreground/90 leading-relaxed",
											children: scheme.benefit
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex items-center gap-2 rounded-xl p-3 text-xs font-bold ${isUrgent ? "bg-urgent/15 text-urgent border border-urgent/30" : isSoon ? "bg-caution/15 text-caution border border-caution/30" : "bg-secondary text-foreground"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-[10px] uppercase font-bold text-muted-foreground",
											children: "Last Date to Apply"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scheme.lastDateToApply })] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-muted-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Eligibility:" }),
												" ",
												scheme.eligibility
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-leaf font-medium flex items-center gap-1 mt-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: scheme.aiReasoning })]
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setSelectedDocScheme(scheme),
									className: "inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 text-primary" }),
										" View Required Documents (",
										scheme.requiredDocuments.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: scheme.officialPortalUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105 transition-all",
									children: ["Apply on Govt Portal ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })]
								})]
							})]
						}, scheme.id);
					})
				}),
				selectedDocScheme && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl animate-in zoom-in-95",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-b border-border pb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary font-bold",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4.5 w-4.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-base font-bold text-foreground",
										children: "Document Checklist"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground truncate max-w-[240px]",
										children: selectedDocScheme.name
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedDocScheme(null),
									className: "rounded-xl p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground",
									children: "✕"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Keep these original documents & self-attested photocopies ready before applying:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: selectedDocScheme.requiredDocuments.map((docName, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2.5 rounded-xl border border-border bg-secondary/40 p-3 text-xs font-semibold text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-leaf shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: docName })]
										}, idx))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-gold/10 p-3 text-xs text-foreground border border-gold/30",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold block",
											children: "💡 Application Tip:"
										}), "Ensure your mobile number is linked with your Aadhaar and Bank account for instant DBT subsidy transfer."]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex gap-2 justify-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedDocScheme(null),
									className: "rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-secondary",
									children: "Close"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: selectedDocScheme.officialPortalUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105",
									children: ["Open Official Portal ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })]
								})]
							})
						]
					})
				})
			]
		})
	});
}
//#endregion
export { Route as n, GovtSchemesPage as t };
