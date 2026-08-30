import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { g as Link, l as useRouterState, v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MapBackground, i as Logo, l as cn } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { A as Megaphone, B as Landmark, H as IndianRupee, L as LayoutDashboard, N as LogOut, O as Mic, Q as CloudSun, U as House, _ as ShieldAlert, a as Users, dt as Bell, f as Stethoscope, o as User, ot as ChartNoAxesColumn, p as Sprout, tt as ClipboardList, u as TriangleAlert, x as Radio } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AppShell-WzmiNezm.js
var import_jsx_runtime = require_jsx_runtime();
var farmerNav = [
	{
		to: "/farmer/home",
		label: "Home",
		icon: House
	},
	{
		to: "/farmer/loan",
		label: "Loan",
		icon: Landmark
	},
	{
		to: "/farmer/farm",
		label: "My Farm",
		icon: Sprout
	},
	{
		to: "/farmer/weather",
		label: "Weather",
		icon: CloudSun
	},
	{
		to: "/farmer/crop-health",
		label: "Crop Health",
		icon: Stethoscope
	},
	{
		to: "/farmer/market",
		label: "Market",
		icon: IndianRupee
	},
	{
		to: "/farmer/stability",
		label: "Distress Level",
		icon: ShieldAlert
	},
	{
		to: "/farmer/assistant",
		label: "Krishi Mitra",
		icon: Mic
	},
	{
		to: "/farmer/schemes",
		label: "Govt. Schemes",
		icon: Landmark
	},
	{
		to: "/farmer/support",
		label: "Local Support",
		icon: Users
	},
	{
		to: "/farmer/notifications",
		label: "Notifications",
		icon: Bell
	},
	{
		to: "/farmer/profile",
		label: "Profile",
		icon: User
	}
];
var officerNav = [
	{
		to: "/officer/dashboard",
		label: "Live Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/officer/alerts",
		label: "Risk Clusters & Alerts",
		icon: TriangleAlert
	},
	{
		to: "/officer/farmers",
		label: "Farmer Directory",
		icon: Users
	},
	{
		to: "/officer/advisories",
		label: "Broadcast Advisories",
		icon: Megaphone
	},
	{
		to: "/officer/interventions",
		label: "Field Interventions",
		icon: ClipboardList
	},
	{
		to: "/officer/analytics",
		label: "District Analytics",
		icon: ChartNoAxesColumn
	},
	{
		to: "/officer/profile",
		label: "Officer Profile",
		icon: User
	}
];
function Shell({ nav, title, subtitle, children, isFarmer = false }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate();
	const { farmer } = useFarmer();
	const { officer, logoutOfficer } = useOfficer();
	const lang = isFarmer ? farmer?.language : "English";
	const quick = nav.slice(0, 5);
	const displayTitle = isFarmer ? translate(title, lang) : title;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-[1440px] gap-8 px-4 pb-28 pt-5 lg:px-8 lg:pb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 flex-col rounded-3xl border border-border bg-card/90 p-4 shadow-sm backdrop-blur-sm lg:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-2 py-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 40 })
						}),
						!isFarmer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-1 my-3 rounded-2xl border border-gold/30 bg-gold/10 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative flex h-2 w-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-500" })]
										}), "Live Command Node"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-foreground",
										children: officer.district
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-display text-xs font-bold text-foreground truncate",
									children: officer.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground truncate",
									children: officer.designation
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "mt-2 flex-1 space-y-1 overflow-y-auto pr-1",
							children: nav.map((item) => {
								const active = pathname === item.to;
								const translatedLabel = isFarmer ? translate(item.label, lang) : item.label;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: item.to,
									className: cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all", active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary hover:text-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4.5 w-4.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: translatedLabel
									})]
								}, item.to);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 border-t border-border pt-3 space-y-1",
							children: [!isFarmer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									logoutOfficer();
									navigate({ to: "/officer/login" });
								},
								className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-urgent hover:bg-urgent/10 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Sign Out Officer"]
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors",
								children: "← Back to Portal Home"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-6 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-leaf",
								children: subtitle
							}), !isFarmer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-leaf/15 px-2.5 py-0.5 text-[11px] font-bold text-leaf",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-3 w-3 animate-pulse text-emerald-500" }), " Live Realtime"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold text-foreground sm:text-3xl",
							children: displayTitle
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [!isFarmer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/officer/advisories",
								className: "hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5" }), " Broadcast Advisory"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {
									size: 36,
									withWordmark: false
								})
							})]
						})]
					}), children]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 backdrop-blur lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto flex max-w-lg items-stretch justify-between px-2 py-1.5",
					children: quick.map((item) => {
						const active = pathname === item.to;
						const translatedLabel = isFarmer ? translate(item.label, lang) : item.label;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: cn("flex flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] font-semibold", active ? "text-primary" : "text-muted-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: translatedLabel
							})]
						}, item.to);
					})
				})
			})
		]
	});
}
function FarmerShell(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: farmerNav,
		isFarmer: true,
		...props
	});
}
function OfficerShell(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: officerNav,
		...props
	});
}
//#endregion
export { OfficerShell as n, FarmerShell as t };
