import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kit-B05MI05i.js
var import_jsx_runtime = require_jsx_runtime();
var india_map_default = "/assets/india-map-eYDK-r-R.png";
/**
* Decorative India-map watermark used behind every screen.
* Kept very low opacity so it enriches the surface without fighting content.
*/
function MapBackground({ tone = "light" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: tone === "dark" ? "absolute inset-0 bg-hero" : "absolute inset-0 bg-background" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 animate-float",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: india_map_default,
					alt: "",
					width: 1024,
					height: 1024,
					loading: "lazy",
					className: "h-full w-full object-contain opacity-15"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-32 -top-32 h-[46vmin] w-[46vmin] rounded-full bg-leaf/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-32 -right-24 h-[52vmin] w-[52vmin] rounded-full bg-gold/15 blur-3xl" })
		]
	});
}
var Final_logo_default = "/assets/Final_logo-BFl6VCMl.png";
function Logo({ size = 44, withWordmark = true, to = "/", inverted = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: Final_logo_default,
			alt: "Fasal Mitra logo",
			width: size,
			height: size,
			style: {
				width: size,
				height: size
			},
			className: "rounded-xl object-cover ring-1 ring-border/60 shadow-sm"
		}), withWordmark && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: inverted ? "block font-display text-lg font-bold text-primary-foreground" : "block font-display text-lg font-bold text-foreground",
				children: "Fasal Mitra"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold",
				children: "Har Kisan Ka Saath"
			})]
		})]
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var statusStyles = {
	safe: "bg-safe/12 text-safe border-safe/30",
	attention: "bg-attention/18 text-earth border-attention/40",
	caution: "bg-caution/15 text-caution border-caution/35",
	urgent: "bg-urgent/12 text-urgent border-urgent/30"
};
function StatusPill({ status, children }) {
	const defaultLabel = status.charAt(0).toUpperCase() + status.slice(1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold", statusStyles[status]),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-current" }), children ?? defaultLabel]
	});
}
function Card({ children, className, interactive }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("surface p-5 sm:p-6", interactive && "lift", className),
		children
	});
}
function SectionTitle({ eyebrow, title, subtitle, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("max-w-2xl", className),
		children: [
			eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs font-bold uppercase tracking-[0.22em] text-leaf",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold text-foreground sm:text-3xl",
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted-foreground",
				children: subtitle
			})
		]
	});
}
function Btn({ children, variant = "primary", className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn("inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98]", {
			primary: "bg-primary text-primary-foreground hover:brightness-110 shadow-[var(--shadow-soft)]",
			gold: "bg-gold-grad text-accent-foreground hover:brightness-105 shadow-[var(--shadow-soft)]",
			ghost: "bg-transparent text-foreground hover:bg-secondary",
			outline: "border border-border bg-card text-foreground hover:bg-secondary"
		}[variant], className),
		...props,
		children
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 font-display text-2xl font-bold text-foreground",
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: hint
			})
		]
	});
}
function ActionList({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2.5",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex items-start gap-3 rounded-xl bg-secondary/60 px-4 py-3 text-sm font-medium text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 text-base",
				children: item.slice(0, 2)
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.slice(2).trim() })]
		}, item))
	});
}
//#endregion
export { MapBackground as a, StatusPill as c, Logo as i, cn as l, Btn as n, SectionTitle as o, Card as r, Stat as s, ActionList as t };
