import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, n as QueryClientProvider, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as FarmerProvider } from "./FarmerContext-8vVIR9Kd.mjs";
import { t as OfficerProvider } from "./OfficerContext-BH9o9uFc.mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-bNjXmRxG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CZbd6TL-.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$25 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Fasal Mitra | Har Kisan Ka Saath" },
			{
				name: "description",
				content: "Fasal Mitra - Smart Farming & Weather Insights for Farmers"
			},
			{
				property: "og:title",
				content: "Fasal Mitra"
			},
			{
				property: "og:description",
				content: "Har Kisan Ka Saath"
			},
			{
				property: "og:type",
				content: "website"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/Final_logo.png",
				type: "image/png"
			},
			{
				rel: "shortcut icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/Final_logo.png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$25.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) })
	});
}
var $$splitComponentImporter$24 = () => import("./routes-B8_hc2Fi.mjs");
var Route$24 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Fasal Mitra — Smart Crop Advisory & Farmer Early Warning" },
		{
			name: "description",
			content: "Fasal Mitra turns weather, crop, market and risk signals into simple next best actions for Indian farmers — in their own language."
		},
		{
			property: "og:title",
			content: "Fasal Mitra — Har Kisan Ka Saath"
		},
		{
			property: "og:description",
			content: "From information to action. From warning to prevention. Crop advisory and distress early-warning for Indian farmers."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./assistant-1eeto-NX.mjs");
var Route$23 = createFileRoute("/farmer/assistant")({
	head: () => ({ meta: [
		{ title: "Krishi Mitra Assistant | Fasal Mitra" },
		{
			name: "description",
			content: "Ask about spraying, irrigation, crop problems or prices by voice or text, and get short answers you can act on."
		},
		{
			property: "og:title",
			content: "Krishi Mitra Assistant | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Your voice-first farm assistant in your own language."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./crop-health-xMJhvz3V.mjs");
var Route$22 = createFileRoute("/farmer/crop-health")({
	head: () => ({ meta: [
		{ title: "Crop Health Check | Fasal Mitra" },
		{
			name: "description",
			content: "Photograph or describe a crop problem and get a plain-language diagnosis with prevention steps and nearby alerts."
		},
		{
			property: "og:title",
			content: "AI Crop Health Check | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Photo or voice based crop problem checks for farmers powered by AI."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./farm-DPC5uBBo.mjs");
var Route$21 = createFileRoute("/farmer/farm")({
	head: () => ({ meta: [
		{ title: "My Farm | Fasal Mitra" },
		{
			name: "description",
			content: "All your crops, stages, sowing dates and health checks in one place, with the next action for each plot."
		},
		{
			property: "og:title",
			content: "My Farm | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Crop cards, stages and next checks for your land."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./help-DT2m-gVR.mjs");
var Route$20 = createFileRoute("/farmer/help")({
	head: () => ({ meta: [{ title: "Government Schemes & Subsidies | Fasal Mitra" }, {
		name: "description",
		content: "Personalized government agricultural subsidies and PM-KISAN, PMFBY schemes."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./home-GKWGKOMO.mjs");
var Route$19 = createFileRoute("/farmer/home")({
	head: () => ({ meta: [
		{ title: "Today on Your Farm | Fasal Mitra" },
		{
			name: "description",
			content: "Your next best action, tomorrow's weather advice, crop status and market update in one farmer-friendly screen."
		},
		{
			property: "og:title",
			content: "Today on Your Farm | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Personalized daily farm actions from Fasal Mitra."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./loan-CgUFIX2Z.mjs");
var Route$18 = createFileRoute("/farmer/loan")({
	head: () => ({ meta: [
		{ title: "Loan Tracker & Planner | Fasal Mitra" },
		{
			name: "description",
			content: "Track your crop loans, calculate monthly EMIs, list payment due dates, and assess repayment feasibility."
		},
		{
			property: "og:title",
			content: "Loan Tracker & Planner | Fasal Mitra"
		},
		{
			property: "og:type",
			content: "website"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./login-BwjL2-EJ.mjs");
var Route$17 = createFileRoute("/farmer/login")({
	head: () => ({ meta: [
		{ title: "Farmer Portal | Fasal Mitra" },
		{
			name: "description",
			content: "Log in or register as a farmer to get personalized crop advice, weather alerts and market trends."
		},
		{
			property: "og:title",
			content: "Farmer Portal | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Firebase authentication portal for farmers."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./market-VJow3F0v.mjs");
var Route$16 = createFileRoute("/farmer/market")({
	head: () => ({ meta: [
		{ title: "Market Intelligence | Fasal Mitra" },
		{
			name: "description",
			content: "Mandi prices, price direction and a clear sell-now-or-wait recommendation explained in simple words."
		},
		{
			property: "og:title",
			content: "Market Intelligence | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Should you sell now or wait? Fasal Mitra explains why."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./notifications-C0LVXoOc.mjs");
var Route$15 = createFileRoute("/farmer/notifications")({
	head: () => ({ meta: [
		{ title: "Notifications | Fasal Mitra" },
		{
			name: "description",
			content: "Urgent warnings, crop updates, market moves and support news, grouped so nothing important is missed."
		},
		{
			property: "og:title",
			content: "Notifications | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Grouped alerts: urgent, crop, market and support."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./onboarding-Cn3QSxHH.mjs");
var Route$14 = createFileRoute("/farmer/onboarding")({
	head: () => ({ meta: [
		{ title: "Set Up Your Farm | Fasal Mitra" },
		{
			name: "description",
			content: "Register or log in to get personalized crop advice, weather alerts and market trends for your farm."
		},
		{
			property: "og:title",
			content: "Set Up Your Farm | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "A short, friendly registration & login portal for farmers."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./profile-fnX-L5Ua.mjs");
var Route$13 = createFileRoute("/farmer/profile")({
	head: () => ({ meta: [
		{ title: "Farmer Profile | Fasal Mitra" },
		{
			name: "description",
			content: "Your language, village, land details and accessibility settings."
		},
		{
			property: "og:title",
			content: "Farmer Profile | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Language, land and accessibility preferences."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./schemes-Dkg7sqvC.mjs");
var Route$12 = createFileRoute("/farmer/schemes")({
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
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./stability-D8I0UgnA.mjs");
var Route$11 = createFileRoute("/farmer/stability")({
	head: () => ({ meta: [
		{ title: "Farm Distress Level | Fasal Mitra" },
		{
			name: "description",
			content: "AI-driven Farm Distress Level evaluation, risk factors analysis, and preventive action planning."
		},
		{
			property: "og:title",
			content: "Farm Distress Level | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Early distress detection with practical prevention plans."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./support-BoULSH4B.mjs");
var Route$10 = createFileRoute("/farmer/support")({
	head: () => ({ meta: [
		{ title: "Local Support | Fasal Mitra" },
		{
			name: "description",
			content: "People and places near you that can help — agriculture officers, taluka offices and farmer support centres."
		},
		{
			property: "og:title",
			content: "Local Support | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Real people near your village who can help today."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./weather-BEHtmywZ.mjs");
var Route$9 = createFileRoute("/farmer/weather")({
	head: () => ({ meta: [
		{ title: "Weather to Action | Fasal Mitra" },
		{
			name: "description",
			content: "Live weather forecast translated into immediate farm decisions: safe spraying windows, irrigation advice and 5-day outlook."
		},
		{
			property: "og:title",
			content: "Live Weather to Action | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Forecast translated into farm decisions, not just numbers."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./advisories-BZK0WQ83.mjs");
var Route$8 = createFileRoute("/officer/advisories")({
	head: () => ({ meta: [{ title: "Broadcast Advisories · Officer Command" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./alerts-H4EGV3Cs.mjs");
var Route$7 = createFileRoute("/officer/alerts")({
	head: () => ({ meta: [{ title: "Risk Clusters & Early Warnings · Officer Command" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./analytics-BcSJHEk6.mjs");
var Route$6 = createFileRoute("/officer/analytics")({
	head: () => ({ meta: [{ title: "District Agriculture Analytics · Officer Command" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./dashboard-aiaOSBtl.mjs");
var Route$5 = createFileRoute("/officer/dashboard")({
	head: () => ({ meta: [{ title: "Officer Command Center · Fasal Mitra" }, {
		name: "description",
		content: "Real-time district crop surveillance, risk cluster early warnings, and farmer distress response."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./farmers-hdOOvcOn.mjs");
var Route$4 = createFileRoute("/officer/farmers")({
	head: () => ({ meta: [{ title: "District Farmer Directory · Officer Command" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./interventions-D1-Bx2GQ.mjs");
var Route$3 = createFileRoute("/officer/interventions")({
	head: () => ({ meta: [{ title: "Field Interventions · Officer Command" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./login-DmMdG672.mjs");
var Route$2 = createFileRoute("/officer/login")({
	head: () => ({ meta: [
		{ title: "Agriculture Officer Portal | Fasal Mitra" },
		{
			name: "description",
			content: "Department of Agriculture portal for District Officers, Block Specialists and Extension Staff."
		},
		{
			property: "og:title",
			content: "Agriculture Officer Command Portal"
		},
		{
			property: "og:description",
			content: "Secure officer authentication for real-time district crop surveillance and farmer distress mitigation."
		},
		{
			property: "og:type",
			content: "website"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./map-BsVNOHhj.mjs");
var Route$1 = createFileRoute("/officer/map")({
	head: () => ({ meta: [{ title: "District Risk Map · Officer Command" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./profile-DUJj2__W.mjs");
var Route = createFileRoute("/officer/profile")({
	head: () => ({ meta: [{ title: "Officer Profile & Credentials · Fasal Mitra" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$24.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$25
	}),
	FarmerAssistantRoute: Route$23.update({
		id: "/farmer/assistant",
		path: "/farmer/assistant",
		getParentRoute: () => Route$25
	}),
	FarmerCropHealthRoute: Route$22.update({
		id: "/farmer/crop-health",
		path: "/farmer/crop-health",
		getParentRoute: () => Route$25
	}),
	FarmerFarmRoute: Route$21.update({
		id: "/farmer/farm",
		path: "/farmer/farm",
		getParentRoute: () => Route$25
	}),
	FarmerHelpRoute: Route$20.update({
		id: "/farmer/help",
		path: "/farmer/help",
		getParentRoute: () => Route$25
	}),
	FarmerHomeRoute: Route$19.update({
		id: "/farmer/home",
		path: "/farmer/home",
		getParentRoute: () => Route$25
	}),
	FarmerLoanRoute: Route$18.update({
		id: "/farmer/loan",
		path: "/farmer/loan",
		getParentRoute: () => Route$25
	}),
	FarmerLoginRoute: Route$17.update({
		id: "/farmer/login",
		path: "/farmer/login",
		getParentRoute: () => Route$25
	}),
	FarmerMarketRoute: Route$16.update({
		id: "/farmer/market",
		path: "/farmer/market",
		getParentRoute: () => Route$25
	}),
	FarmerNotificationsRoute: Route$15.update({
		id: "/farmer/notifications",
		path: "/farmer/notifications",
		getParentRoute: () => Route$25
	}),
	FarmerOnboardingRoute: Route$14.update({
		id: "/farmer/onboarding",
		path: "/farmer/onboarding",
		getParentRoute: () => Route$25
	}),
	FarmerProfileRoute: Route$13.update({
		id: "/farmer/profile",
		path: "/farmer/profile",
		getParentRoute: () => Route$25
	}),
	FarmerSchemesRoute: Route$12.update({
		id: "/farmer/schemes",
		path: "/farmer/schemes",
		getParentRoute: () => Route$25
	}),
	FarmerStabilityRoute: Route$11.update({
		id: "/farmer/stability",
		path: "/farmer/stability",
		getParentRoute: () => Route$25
	}),
	FarmerSupportRoute: Route$10.update({
		id: "/farmer/support",
		path: "/farmer/support",
		getParentRoute: () => Route$25
	}),
	FarmerWeatherRoute: Route$9.update({
		id: "/farmer/weather",
		path: "/farmer/weather",
		getParentRoute: () => Route$25
	}),
	OfficerAdvisoriesRoute: Route$8.update({
		id: "/officer/advisories",
		path: "/officer/advisories",
		getParentRoute: () => Route$25
	}),
	OfficerAlertsRoute: Route$7.update({
		id: "/officer/alerts",
		path: "/officer/alerts",
		getParentRoute: () => Route$25
	}),
	OfficerAnalyticsRoute: Route$6.update({
		id: "/officer/analytics",
		path: "/officer/analytics",
		getParentRoute: () => Route$25
	}),
	OfficerDashboardRoute: Route$5.update({
		id: "/officer/dashboard",
		path: "/officer/dashboard",
		getParentRoute: () => Route$25
	}),
	OfficerFarmersRoute: Route$4.update({
		id: "/officer/farmers",
		path: "/officer/farmers",
		getParentRoute: () => Route$25
	}),
	OfficerInterventionsRoute: Route$3.update({
		id: "/officer/interventions",
		path: "/officer/interventions",
		getParentRoute: () => Route$25
	}),
	OfficerLoginRoute: Route$2.update({
		id: "/officer/login",
		path: "/officer/login",
		getParentRoute: () => Route$25
	}),
	OfficerMapRoute: Route$1.update({
		id: "/officer/map",
		path: "/officer/map",
		getParentRoute: () => Route$25
	}),
	OfficerProfileRoute: Route.update({
		id: "/officer/profile",
		path: "/officer/profile",
		getParentRoute: () => Route$25
	})
};
var routeTree = Route$25._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
