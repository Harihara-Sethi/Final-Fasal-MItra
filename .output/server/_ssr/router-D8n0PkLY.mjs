import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, n as QueryClientProvider, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as FarmerProvider, i as Card, o as Logo, r as Btn, s as MapBackground, u as StatusPill } from "./kit-6TvFeKKM.mjs";
import { A as MapPin, C as Phone, K as Eye, L as Layers, M as LogOut, N as LogIn, P as Lock, Q as CloudRain, S as Plus, X as Compass, _ as ShieldAlert, a as Users, ft as BadgeCheck, h as Shield, it as Check, j as Mail, k as Megaphone, lt as Building2, m as Sparkles, mt as ArrowLeft, p as Sprout, pt as ArrowRight, q as EyeOff, s as UserPlus, st as Calendar, tt as CircleCheck, u as TriangleAlert, ut as Bug, v as Send, w as PhoneCall, y as Search } from "../_libs/lucide-react.mjs";
import { i as useOfficer, n as OfficerProvider, r as OfficerShell } from "./AppShell-Qpk3DmYV.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as Route$24 } from "./schemes-DpxAsAzl.mjs";
import { r as INDIAN_STATES, t as DISTRICTS_BY_STATE } from "./FarmerForm-CyEyjg3K.mjs";
import { n as Route$25 } from "./login-C6XlU-q5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-D8n0PkLY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-LMJEYzrt.css";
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
var Route$23 = createRootRouteWithContext()({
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
	const { queryClient } = Route$23.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) })
	});
}
var $$splitComponentImporter$13 = () => import("./routes-DjwTXQH0.mjs");
var Route$22 = createFileRoute("/")({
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
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./assistant-DLoc9Umj.mjs");
var Route$21 = createFileRoute("/farmer/assistant")({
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
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./crop-health-C9KJhAoa.mjs");
var Route$20 = createFileRoute("/farmer/crop-health")({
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
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./farm-CG2hWCAd.mjs");
var Route$19 = createFileRoute("/farmer/farm")({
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
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./help-CmHgTa01.mjs");
var Route$18 = createFileRoute("/farmer/help")({
	head: () => ({ meta: [{ title: "Government Schemes & Subsidies | Fasal Mitra" }, {
		name: "description",
		content: "Personalized government agricultural subsidies and PM-KISAN, PMFBY schemes."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./home-D8RNpEj_.mjs");
var Route$17 = createFileRoute("/farmer/home")({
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
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./market-BP1gXavd.mjs");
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
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./notifications-DudCmvLr.mjs");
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
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./onboarding-CGsXqbrT.mjs");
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
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./profile-MQOgeQHC.mjs");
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
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./stability-zKbAHGrM.mjs");
var Route$12 = createFileRoute("/farmer/stability")({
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
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./support-CGrCPznR.mjs");
var Route$11 = createFileRoute("/farmer/support")({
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
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./today-0J-0pW0J.mjs");
var Route$10 = createFileRoute("/farmer/today")({
	head: () => ({ meta: [
		{ title: "Today's Plan | Fasal Mitra" },
		{
			name: "description",
			content: "A simple morning, afternoon and evening plan for your farm, built from weather, crop stage and local signals."
		},
		{
			property: "og:title",
			content: "Today's Plan | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Morning to evening farm actions, ordered by priority."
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
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./weather-BAxQLO5R.mjs");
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
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route$8 = createFileRoute("/officer/advisories")({
	head: () => ({ meta: [{ title: "Broadcast Advisories · Officer Command" }] }),
	component: OfficerAdvisoriesPage
});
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
var Route$7 = createFileRoute("/officer/alerts")({
	head: () => ({ meta: [{ title: "Risk Clusters & Early Warnings · Officer Command" }] }),
	component: OfficerAlertsPage
});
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
var Route$6 = createFileRoute("/officer/analytics")({
	head: () => ({ meta: [{ title: "District Agriculture Analytics · Officer Command" }] }),
	component: OfficerAnalyticsPage
});
function OfficerAnalyticsPage() {
	const { officer } = useOfficer();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: "District Agriculture Analytics",
		subtitle: `${officer.district} DISTRICT PERFORMANCE & CROP VIGOR`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Overall Crop Health Index"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl font-bold text-leaf",
								children: "82.4%"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "+4.1% compared to last season"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Advisory Adoption Rate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl font-bold text-primary",
								children: "74.8%"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Across 12,480 registered farmers"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Crop Loss Prevented (Est.)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl font-bold text-gold",
								children: "₹3.84 Cr"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Via early blight & pest warnings"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Rainfall vs Normal"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl font-bold text-foreground",
								children: "+12%"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "640mm seasonal cumulative"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-foreground border-b border-border pb-3",
						children: "Major Crop Acreage & Vulnerability"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs font-bold text-foreground mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sugarcane (45,000 Ha)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-leaf",
									children: "88% Healthy (Low Risk)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 w-full rounded-full bg-secondary overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-leaf rounded-full",
									style: { width: "88%" }
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs font-bold text-foreground mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Soybean (28,000 Ha)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-urgent",
									children: "62% Healthy (High Pest Pressure)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 w-full rounded-full bg-secondary overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-urgent rounded-full",
									style: { width: "62%" }
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between text-xs font-bold text-foreground mb-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Paddy (22,000 Ha)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-caution",
									children: "76% Healthy (Moisture Watch)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 w-full rounded-full bg-secondary overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-caution rounded-full",
									style: { width: "76%" }
								})
							})] })
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-bold text-foreground border-b border-border pb-3",
						children: "Distress Mitigation Effectiveness"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Average Response Time to Critical Alerts"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-leaf",
									children: "38 Minutes"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Field Team Interventions Completed"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-primary",
									children: "48 / 52 Planned"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-3 rounded-xl border border-border bg-secondary/30",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Subsidized Bio-Pesticides Dispatched"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-gold",
									children: "1,420 Litres"
								})]
							})
						]
					})]
				})]
			})]
		})
	});
}
var Route$5 = createFileRoute("/officer/dashboard")({
	head: () => ({ meta: [{ title: "Officer Command Center · Fasal Mitra" }, {
		name: "description",
		content: "Real-time district crop surveillance, risk cluster early warnings, and farmer distress response."
	}] }),
	component: OfficerDashboardPage
});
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
var Route$4 = createFileRoute("/officer/farmers")({
	head: () => ({ meta: [{ title: "District Farmer Directory · Officer Command" }] }),
	component: OfficerFarmersPage
});
function OfficerFarmersPage() {
	const { officer, realtimeFarmers } = useOfficer();
	const [search, setSearch] = (0, import_react.useState)("");
	const [selectedCrop, setSelectedCrop] = (0, import_react.useState)("all");
	const filteredFarmers = realtimeFarmers.filter((f) => {
		const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.village.toLowerCase().includes(search.toLowerCase()) || f.id.toLowerCase().includes(search.toLowerCase()) || f.phone.includes(search);
		const matchCrop = selectedCrop === "all" || f.crop.toLowerCase() === selectedCrop.toLowerCase();
		return matchSearch && matchCrop;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: `${officer.district} Farmer Registry`,
		subtitle: "REAL-TIME MONITORING & EXTENSION CONNECT",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 min-w-[260px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							placeholder: "Search farmer name, ID, or village...",
							className: "w-full rounded-xl border border-input bg-background pl-10 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold text-muted-foreground",
							children: "Crop:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: selectedCrop,
							onChange: (e) => setSelectedCrop(e.target.value),
							className: "rounded-xl border border-input bg-background px-3 py-2 text-xs font-semibold text-foreground focus:outline-none",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Crops"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "paddy",
									children: "Paddy"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "sugarcane",
									children: "Sugarcane"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "soybean",
									children: "Soybean"
								})
							]
						})]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "p-0 overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-4 border-b border-border bg-secondary/30 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-sm font-bold text-foreground",
						children: [
							"Monitored Farmers (",
							filteredFarmers.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: "Synced with DBT Agriculture Portal"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "divide-y divide-border",
					children: filteredFarmers.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-secondary/20 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-xs",
								children: f.name.slice(0, 2).toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-sm font-bold text-foreground",
									children: f.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground",
									children: f.id
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-center gap-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3 text-leaf" }),
										" ",
										f.village,
										", ",
										officer.district
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "h-3 w-3 text-primary" }),
										" ",
										f.crop
									]
								})]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: f.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${f.phone}`,
								className: "inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-3 w-3 text-leaf" }),
									" Call (",
									f.phone,
									")"
								]
							})]
						})]
					}, f.id))
				})]
			})]
		})
	});
}
var Route$3 = createFileRoute("/officer/interventions")({
	head: () => ({ meta: [{ title: "Field Interventions · Officer Command" }] }),
	component: OfficerInterventionsPage
});
function OfficerInterventionsPage() {
	const { officer } = useOfficer();
	const [interventionsList, setInterventionsList] = (0, import_react.useState)([]);
	const [newTitle, setNewTitle] = (0, import_react.useState)("");
	const [newOwner, setNewOwner] = (0, import_react.useState)("Field team A");
	const [newDue, setNewDue] = (0, import_react.useState)("Tomorrow");
	const [showAdd, setShowAdd] = (0, import_react.useState)(false);
	const handleAdd = (e) => {
		e.preventDefault();
		if (!newTitle) return;
		setInterventionsList([{
			title: newTitle,
			owner: newOwner,
			due: newDue,
			state: "Planned"
		}, ...interventionsList]);
		setNewTitle("");
		setShowAdd(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: "Field Team Deployments & Ground Interventions",
		subtitle: `${officer.district} DISTRICT ACTION PLAN`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Coordinating on-ground field extension supervisors, soil testing vans, and subsidy camps"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						onClick: () => setShowAdd(!showAdd),
						className: "bg-primary text-primary-foreground text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Schedule Intervention"]
					})]
				}),
				showAdd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "p-4 border-primary/40 animate-in fade-in",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleAdd,
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold text-foreground",
								children: "New Ground Task / Intervention"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newTitle,
										onChange: (e) => setNewTitle(e.target.value),
										placeholder: "Task title (e.g. Soil sampling in Shirol)",
										className: "rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newOwner,
										onChange: (e) => setNewOwner(e.target.value),
										placeholder: "Assignee (e.g. Taluka Office)",
										className: "rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none",
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: newDue,
										onChange: (e) => setNewDue(e.target.value),
										placeholder: "Schedule (e.g. 29 Aug)",
										className: "rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none",
										required: true
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowAdd(false),
									className: "rounded-xl border border-border px-3 py-1.5 text-xs text-muted-foreground",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									type: "submit",
									className: "text-xs py-1.5 px-4",
									children: "Confirm Schedule"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: interventionsList.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
						className: "p-5 flex flex-col justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary",
									children: item.state
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted-foreground flex items-center gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3 w-3" }),
										" ",
										item.due
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 font-display text-base font-bold text-foreground",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: ["Assigned to: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.owner })]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 pt-3 border-t border-border flex justify-between items-center text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-leaf font-bold",
								children: "● Active Protocol"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "font-semibold text-primary hover:underline",
								children: "Update Status →"
							})]
						})]
					}, idx))
				})
			]
		})
	});
}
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
	component: OfficerLoginPortal
});
function OfficerLoginPortal() {
	const [mode, setMode] = (0, import_react.useState)("choice");
	const [officerId, setOfficerId] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [name, setName] = (0, import_react.useState)("");
	const [signupOfficerId, setSignupOfficerId] = (0, import_react.useState)("");
	const [designation, setDesignation] = (0, import_react.useState)("District Agriculture Officer");
	const [department, setDepartment] = (0, import_react.useState)("Department of Agriculture & Farmers Welfare");
	const [state, setState] = (0, import_react.useState)("Maharashtra");
	const [district, setDistrict] = (0, import_react.useState)("Kolhapur");
	const [blocks, setBlocks] = (0, import_react.useState)("Shirol, Hatkanangale, Karveer, Panhala");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [signupPassword, setSignupPassword] = (0, import_react.useState)("");
	const availableDistricts = DISTRICTS_BY_STATE[state] || [
		"Kolhapur",
		"Sangli",
		"Satara",
		"Pune"
	];
	const handleStateChange = (newState) => {
		setState(newState);
		const firstDistrict = (DISTRICTS_BY_STATE[newState] || [])[0] || "";
		setDistrict(firstDistrict);
		setBlocks(`${firstDistrict} Central, ${firstDistrict} North, ${firstDistrict} South`);
	};
	const handleDistrictChange = (newDistrict) => {
		setDistrict(newDistrict);
		if (newDistrict === "Kolhapur") setBlocks("Shirol, Hatkanangale, Karveer, Panhala");
		else setBlocks(`${newDistrict} Block 1, ${newDistrict} Block 2, ${newDistrict} East`);
	};
	const { loginOfficer, registerOfficer, quickDemoLogin } = useOfficer();
	const navigate = useNavigate();
	const handleLoginSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		if (!officerId.trim()) {
			setError("Please enter your Official Officer ID or Email.");
			return;
		}
		if (!password) {
			setError("Please enter your password.");
			return;
		}
		setLoading(true);
		try {
			if (await loginOfficer(officerId, password)) navigate({ to: "/officer/dashboard" }).catch(() => {
				window.location.href = "/officer/dashboard";
			});
			else setError("Invalid officer credentials. Please check your Officer ID and password.");
		} catch (err) {
			console.error("Officer login error:", err);
			setError("Unable to authenticate officer. Please try again.");
		} finally {
			setLoading(false);
		}
	};
	const handleSignupSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		if (!name.trim()) {
			setError("Please enter your Full Name.");
			return;
		}
		if (!signupOfficerId.trim()) {
			setError("Please enter your Official Govt / Employee ID.");
			return;
		}
		let cleanPhone = phone.replace(/\D/g, "");
		if (cleanPhone.length > 10 && cleanPhone.startsWith("91")) cleanPhone = cleanPhone.slice(2);
		else if (cleanPhone.length > 10 && cleanPhone.startsWith("0")) cleanPhone = cleanPhone.slice(1);
		if (cleanPhone.length !== 10) {
			setError("Please enter a valid 10-digit Mobile Number.");
			return;
		}
		if (!email.trim() || !email.includes("@")) {
			setError("Please enter a valid official Email address.");
			return;
		}
		if (signupPassword.length < 6) {
			setError("Password must be at least 6 characters long.");
			return;
		}
		setLoading(true);
		try {
			const assignedBlocksList = blocks.split(",").map((b) => b.trim()).filter(Boolean);
			await registerOfficer({
				name: name.trim(),
				officerId: signupOfficerId.trim().toUpperCase(),
				designation,
				department,
				state,
				district,
				assignedBlocks: assignedBlocksList.length > 0 ? assignedBlocksList : [district],
				phone: `+91 ${cleanPhone}`,
				email: email.trim(),
				badgeNumber: `AGRI-${signupOfficerId.trim().slice(-4).toUpperCase()}`
			}, signupPassword);
			navigate({ to: "/officer/dashboard" }).catch(() => {
				window.location.href = "/officer/dashboard";
			});
		} catch (err) {
			console.error("Officer registration error:", err);
			setError(err?.message || "Failed to register officer profile.");
		} finally {
			setLoading(false);
		}
	};
	const handleQuickDemo = () => {
		quickDemoLogin();
		navigate({ to: "/officer/dashboard" }).catch(() => {
			window.location.href = "/officer/dashboard";
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen items-center justify-center px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapBackground, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full max-w-xl shadow-2xl border-border/80 bg-card/95 backdrop-blur-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center pb-4 border-b border-border text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 42 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-3.5 w-3.5" }), " Department of Agriculture · Official Portal"]
					})]
				}),
				mode === "choice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold text-foreground",
							children: "Agriculture Officer Portal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground",
							children: "Surveillance, risk cluster detection, and real-time advisory dispatch"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setMode("login");
									setError(null);
								},
								className: "group flex items-center justify-between rounded-2xl border-2 border-gold/40 bg-card p-5 text-left transition-all duration-300 hover:border-gold hover:bg-gold/5 hover:shadow-lg active:scale-[0.99]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-12 w-12 items-center justify-center rounded-xl bg-gold-grad text-accent-foreground shadow-md transition-transform group-hover:scale-110",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "h-6 w-6" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-display text-base font-bold text-foreground",
										children: "Sign In as Existing Officer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted-foreground mt-0.5",
										children: "Use Official Officer ID / Email & password"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl text-gold font-bold transition-transform group-hover:translate-x-1",
									children: "→"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setMode("signup");
									setError(null);
								},
								className: "group flex items-center justify-between rounded-2xl border-2 border-primary/30 bg-card p-5 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg active:scale-[0.99]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-110",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "h-6 w-6" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-display text-base font-bold text-foreground",
										children: "Register as New Agriculture Officer"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-xs text-muted-foreground mt-0.5",
										children: "Register official credentials, designation & jurisdiction blocks"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl text-primary font-bold transition-transform group-hover:translate-x-1",
									children: "→"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-dashed border-border bg-secondary/50 p-4 text-left",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-gold" }), " Demo Access (1-Click)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground mt-0.5",
									children: [
										"Sign in immediately as ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Dr. S. Kulkarni" }),
										" (District Agriculture Officer, Kolhapur)"
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleQuickDemo,
									className: "rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105 transition-all shrink-0",
									children: "Quick Demo Login"
								})]
							})
						})
					]
				}),
				mode === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 animate-in fade-in slide-in-from-right-4 duration-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMode("choice");
							setError(null);
						},
						className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to choices"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleLoginSubmit,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold text-foreground",
									children: "Officer Sign In"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-1",
									children: "Enter your official Govt ID or email and credentials"
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4 text-gold" }), " Officer ID / Official Email"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: officerId,
								onChange: (e) => setOfficerId(e.target.value),
								placeholder: "e.g. DAO-MH-KLP-204 or s.kulkarni@krishi.gov.in",
								className: "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold",
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 text-gold" }), " Password"]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPassword ? "text" : "password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "Enter your password",
									className: "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold pr-10",
									required: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowPassword(!showPassword),
									className: "absolute right-3 top-3 text-muted-foreground hover:text-foreground",
									children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
								})]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									type: "submit",
									disabled: loading,
									className: "w-full bg-gold-grad text-accent-foreground font-bold py-3.5 shadow-md hover:brightness-105",
									children: loading ? "Authenticating Officer..." : "Sign In to Officer Command Center"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-3 text-xs text-muted-foreground border-t border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Need an officer account?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setMode("signup");
										setError(null);
									},
									className: "font-bold text-gold hover:underline",
									children: "Register as New Officer"
								})]
							})
						]
					})]
				}),
				mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 animate-in fade-in slide-in-from-right-4 duration-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setMode("choice");
							setError(null);
						},
						className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground mb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to choices"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSignupSubmit,
						className: "space-y-3.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center mb-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-xl font-bold text-foreground",
									children: "Officer Registration"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-0.5",
									children: "Set up your Agriculture Department surveillance credentials"
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Full Name & Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: "e.g. Dr. Rajesh Shinde",
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									required: true
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Officer / Employee ID"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: signupOfficerId,
									onChange: (e) => setSignupOfficerId(e.target.value),
									placeholder: "e.g. DAO-MH-KLP-501",
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary uppercase",
									required: true
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Designation / Role"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: designation,
									onChange: (e) => setDesignation(e.target.value),
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "District Agriculture Officer",
											children: "District Agriculture Officer (DAO)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Sub-Divisional Agriculture Officer",
											children: "Sub-Divisional Agriculture Officer (SDAO)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Taluka Agriculture Officer",
											children: "Taluka Agriculture Officer (TAO)"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "KVK Agronomist / Plant Pathologist",
											children: "KVK Agronomist / Plant Pathologist"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "Agriculture Assistant / Field Extension",
											children: "Agriculture Assistant / Field Extension"
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Department"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: department,
									onChange: (e) => setDepartment(e.target.value),
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									required: true
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "State (Select State / UT)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: state,
									onChange: (e) => handleStateChange(e.target.value),
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									required: true,
									children: INDIAN_STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s,
										children: s
									}, s))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Assigned District"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: district,
									onChange: (e) => handleDistrictChange(e.target.value),
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									required: true,
									children: availableDistricts.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: d,
										children: d
									}, d))
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Jurisdiction Blocks (Comma separated)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: blocks,
								onChange: (e) => setBlocks(e.target.value),
								placeholder: "e.g. Shirol, Hatkanangale, Karveer, Panhala",
								className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Official Mobile No."
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									value: phone,
									onChange: (e) => setPhone(e.target.value),
									placeholder: "10-digit number",
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									required: true
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Official Email ID"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "name@krishi.gov.in",
									className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
									required: true
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: "Create Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								value: signupPassword,
								onChange: (e) => setSignupPassword(e.target.value),
								placeholder: "Minimum 6 characters",
								className: "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
								required: true
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
									type: "submit",
									disabled: loading,
									className: "w-full bg-primary text-primary-foreground font-bold py-3.5 shadow-md hover:brightness-110",
									children: loading ? "Creating Officer Profile..." : "Register & Open Officer Dashboard"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between pt-2 text-xs text-muted-foreground border-t border-border",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Already have an officer ID?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setMode("login");
										setError(null);
									},
									className: "font-bold text-primary hover:underline",
									children: "Sign In"
								})]
							})
						]
					})]
				})
			]
		})]
	});
}
var Route$1 = createFileRoute("/officer/map")({
	head: () => ({ meta: [{ title: "District Risk Map · Officer Command" }] }),
	component: OfficerDistrictMapPage
});
var blockNodes = [
	{
		name: "Shirol Block",
		risk: "urgent",
		farmers: 420,
		mainCrop: "Soybean & Paddy",
		threat: "Stem Fly & Yellow Mosaic Virus",
		x: 72,
		y: 35
	},
	{
		name: "Hatkanangale Block",
		risk: "caution",
		farmers: 310,
		mainCrop: "Sugarcane",
		threat: "Early Shoot Borer + Water Deficit",
		x: 55,
		y: 40
	},
	{
		name: "Karveer Block",
		risk: "attention",
		farmers: 268,
		mainCrop: "Paddy & Vegetables",
		threat: "Delayed sowing & river rise",
		x: 42,
		y: 55
	},
	{
		name: "Panhala Block",
		risk: "safe",
		farmers: 190,
		mainCrop: "Millets & Paddy",
		threat: "Normal weather conditions",
		x: 25,
		y: 30
	},
	{
		name: "Kagal Block",
		risk: "safe",
		farmers: 215,
		mainCrop: "Sugarcane & Groundnut",
		threat: "Optimal soil conditions",
		x: 52,
		y: 75
	},
	{
		name: "Radhanagari Block",
		risk: "attention",
		farmers: 180,
		mainCrop: "Paddy",
		threat: "Heavy slope runoff alert",
		x: 20,
		y: 80
	}
];
function OfficerDistrictMapPage() {
	const { officer } = useOfficer();
	const [selectedBlock, setSelectedBlock] = (0, import_react.useState)(blockNodes[0]);
	const [activeLayer, setActiveLayer] = (0, import_react.useState)("all");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: `${officer.district} Geospatial Surveillance Map`,
		subtitle: "REALTIME SATELLITE & GROUND TELEMETRY",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/80 p-4 backdrop-blur",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Map Telemetry Layers:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: [
								{
									id: "all",
									label: "All Threat Vectors"
								},
								{
									id: "pest",
									label: "Pest Epidemics"
								},
								{
									id: "weather",
									label: "Rain / Moisture Stress"
								},
								{
									id: "prices",
									label: "APMC Price Shocks"
								}
							].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setActiveLayer(l.id),
								className: `rounded-lg px-2.5 py-1 text-xs font-bold transition-all ${activeLayer === l.id ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`,
								children: l.label
							}, l.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 text-xs font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-urgent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-urgent" }), " Urgent Risk"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-caution",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-caution" }), " Caution"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1 text-leaf",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-leaf" }), " Stable"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-0 overflow-hidden lg:col-span-2 relative min-h-[480px] bg-gradient-to-br from-secondary/80 via-card to-background flex flex-col justify-between border-border/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-15 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center justify-between p-4 bg-card/60 backdrop-blur-sm border-b border-border/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-4 w-4 text-leaf animate-spin-slow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-foreground",
									children: "Kolhapur District Boundary (Zone 4) · Real-time Ground Sensors"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-mono text-muted-foreground",
								children: "Lat: 16.7050° N, Lon: 74.2433° E"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative flex-1 min-h-[380px] w-full p-6",
							children: blockNodes.map((block) => {
								const isSelected = selectedBlock.name === block.name;
								const isUrgent = block.risk === "urgent";
								const isCaution = block.risk === "caution";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => setSelectedBlock(block),
									style: {
										left: `${block.x}%`,
										top: `${block.y}%`
									},
									className: `absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-all duration-300 ${isSelected ? "scale-125 z-20" : "hover:scale-110 z-10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative flex items-center justify-center",
										children: [(isUrgent || isCaution) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute h-10 w-10 rounded-full animate-ping opacity-60 ${isUrgent ? "bg-red-500" : "bg-amber-500"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg ${block.risk === "urgent" ? "border-white bg-urgent text-white" : block.risk === "caution" ? "border-white bg-caution text-white" : block.risk === "attention" ? "border-white bg-amber-600 text-white" : "border-white bg-leaf text-white"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `mt-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold shadow-md whitespace-nowrap transition-colors ${isSelected ? "bg-foreground text-background" : "bg-card/90 text-foreground border border-border"}`,
										children: block.name
									})]
								}, block.name);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-10 flex items-center justify-between p-3 text-xs text-muted-foreground bg-card/60 border-t border-border/60",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Click on any block node to inspect threat vectors and farmer clusters" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "🛰️ Sentinel-2 NDVI + IMD Radar Live" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6 flex flex-col justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: selectedBlock.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: ["Primary Crop: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: selectedBlock.mainCrop })]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { status: selectedBlock.risk })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border bg-secondary/30 p-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: "Active Threat Diagnosis"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm font-semibold text-foreground",
									children: ["⚠️ ", selectedBlock.threat]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-muted-foreground",
										children: "Registered Farmers"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-xl font-bold text-foreground mt-0.5",
										children: selectedBlock.farmers
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[11px] font-bold text-muted-foreground",
										children: "Distress Index"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `font-display text-xl font-bold mt-0.5 ${selectedBlock.risk === "urgent" ? "text-urgent" : selectedBlock.risk === "caution" ? "text-caution" : "text-leaf"}`,
										children: selectedBlock.risk === "urgent" ? "84 / 100" : selectedBlock.risk === "caution" ? "62 / 100" : "21 / 100"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-border/60 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Ground Extension Staff:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: "3 Assigned"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-b border-border/60 py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Soil Health Index:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: "Moderate N-P-K"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between py-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "Last Field Audit:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: "Yesterday, 5 PM"
										})]
									})
								]
							})
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 space-y-2 pt-4 border-t border-border",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
							className: "w-full bg-gold-grad text-accent-foreground font-bold py-2.5",
							children: [
								"Send Block Advisory to ",
								selectedBlock.farmers,
								" Farmers"
							]
						})
					})]
				})]
			})]
		})
	});
}
var Route = createFileRoute("/officer/profile")({
	head: () => ({ meta: [{ title: "Officer Profile & Credentials · Fasal Mitra" }] }),
	component: OfficerProfilePage
});
function OfficerProfilePage() {
	const { officer, logoutOfficer } = useOfficer();
	const navigate = useNavigate();
	const handleLogout = () => {
		logoutOfficer();
		navigate({ to: "/officer/login" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerShell, {
		title: "Officer Identity & Credentials",
		subtitle: "DEPARTMENT OF AGRICULTURE & FARMERS WELFARE",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6 border-gold/40 bg-gradient-to-br from-card via-card to-gold/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-grad text-accent-foreground font-display text-2xl font-bold shadow-md",
								children: officer.name.slice(0, 2).toUpperCase()
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-xl font-bold text-foreground",
										children: officer.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 rounded-full bg-leaf/20 px-2 py-0.5 text-[10px] font-bold text-leaf",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "h-3 w-3" }), " Verified Officer"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-gold",
									children: officer.designation
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: officer.department
								})
							] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs font-bold text-muted-foreground block",
								children: "Govt ID"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-sm font-bold text-foreground",
								children: officer.officerId
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid gap-4 sm:grid-cols-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-leaf shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Jurisdiction: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									officer.district,
									", ",
									officer.state
								] })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-primary shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Official Phone: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: officer.phone })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-4 w-4 text-gold shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Official Email: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: officer.email })] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-4 w-4 text-emerald-500 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Security Clearance: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Level 3 (District Dispatch)" })] })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-bold text-foreground border-b border-border pb-3",
						children: "Assigned Talukas & Surveillance Blocks"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: officer.assignedBlocks.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-xl border border-border bg-secondary/50 px-3.5 py-1.5 text-xs font-semibold text-foreground",
							children: [
								"📍 ",
								block,
								" Block"
							]
						}, block))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "p-6 border-urgent/30",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-sm font-bold text-foreground",
							children: "Sign Out / Switch Account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground mt-0.5",
							children: "End active officer command session on this device"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: handleLogout,
							className: "flex items-center gap-2 rounded-xl bg-urgent px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), " Sign Out Officer"]
						})]
					})
				})
			]
		})
	});
}
var rootRouteChildren = {
	IndexRoute: Route$22.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$23
	}),
	FarmerAssistantRoute: Route$21.update({
		id: "/farmer/assistant",
		path: "/farmer/assistant",
		getParentRoute: () => Route$23
	}),
	FarmerCropHealthRoute: Route$20.update({
		id: "/farmer/crop-health",
		path: "/farmer/crop-health",
		getParentRoute: () => Route$23
	}),
	FarmerFarmRoute: Route$19.update({
		id: "/farmer/farm",
		path: "/farmer/farm",
		getParentRoute: () => Route$23
	}),
	FarmerHelpRoute: Route$18.update({
		id: "/farmer/help",
		path: "/farmer/help",
		getParentRoute: () => Route$23
	}),
	FarmerHomeRoute: Route$17.update({
		id: "/farmer/home",
		path: "/farmer/home",
		getParentRoute: () => Route$23
	}),
	FarmerLoginRoute: Route$25.update({
		id: "/farmer/login",
		path: "/farmer/login",
		getParentRoute: () => Route$23
	}),
	FarmerMarketRoute: Route$16.update({
		id: "/farmer/market",
		path: "/farmer/market",
		getParentRoute: () => Route$23
	}),
	FarmerNotificationsRoute: Route$15.update({
		id: "/farmer/notifications",
		path: "/farmer/notifications",
		getParentRoute: () => Route$23
	}),
	FarmerOnboardingRoute: Route$14.update({
		id: "/farmer/onboarding",
		path: "/farmer/onboarding",
		getParentRoute: () => Route$23
	}),
	FarmerProfileRoute: Route$13.update({
		id: "/farmer/profile",
		path: "/farmer/profile",
		getParentRoute: () => Route$23
	}),
	FarmerSchemesRoute: Route$24.update({
		id: "/farmer/schemes",
		path: "/farmer/schemes",
		getParentRoute: () => Route$23
	}),
	FarmerStabilityRoute: Route$12.update({
		id: "/farmer/stability",
		path: "/farmer/stability",
		getParentRoute: () => Route$23
	}),
	FarmerSupportRoute: Route$11.update({
		id: "/farmer/support",
		path: "/farmer/support",
		getParentRoute: () => Route$23
	}),
	FarmerTodayRoute: Route$10.update({
		id: "/farmer/today",
		path: "/farmer/today",
		getParentRoute: () => Route$23
	}),
	FarmerWeatherRoute: Route$9.update({
		id: "/farmer/weather",
		path: "/farmer/weather",
		getParentRoute: () => Route$23
	}),
	OfficerAdvisoriesRoute: Route$8.update({
		id: "/officer/advisories",
		path: "/officer/advisories",
		getParentRoute: () => Route$23
	}),
	OfficerAlertsRoute: Route$7.update({
		id: "/officer/alerts",
		path: "/officer/alerts",
		getParentRoute: () => Route$23
	}),
	OfficerAnalyticsRoute: Route$6.update({
		id: "/officer/analytics",
		path: "/officer/analytics",
		getParentRoute: () => Route$23
	}),
	OfficerDashboardRoute: Route$5.update({
		id: "/officer/dashboard",
		path: "/officer/dashboard",
		getParentRoute: () => Route$23
	}),
	OfficerFarmersRoute: Route$4.update({
		id: "/officer/farmers",
		path: "/officer/farmers",
		getParentRoute: () => Route$23
	}),
	OfficerInterventionsRoute: Route$3.update({
		id: "/officer/interventions",
		path: "/officer/interventions",
		getParentRoute: () => Route$23
	}),
	OfficerLoginRoute: Route$2.update({
		id: "/officer/login",
		path: "/officer/login",
		getParentRoute: () => Route$23
	}),
	OfficerMapRoute: Route$1.update({
		id: "/officer/map",
		path: "/officer/map",
		getParentRoute: () => Route$23
	}),
	OfficerProfileRoute: Route.update({
		id: "/officer/profile",
		path: "/officer/profile",
		getParentRoute: () => Route$23
	})
};
var routeTree = Route$23._addFileChildren(rootRouteChildren)._addFileTypes();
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
