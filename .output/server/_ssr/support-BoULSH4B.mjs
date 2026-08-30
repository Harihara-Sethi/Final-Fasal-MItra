import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { d as supportContacts } from "./FarmerContext-8vVIR9Kd.mjs";
import { n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/support-BoULSH4B.js
var import_jsx_runtime = require_jsx_runtime();
function Support() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: "🏢 People and Places That Can Help",
		subtitle: "Support near your village",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 lg:grid-cols-3",
			children: supportContacts.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				interactive: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: c.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm font-semibold text-leaf",
						children: c.person
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: c.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						className: "mt-4",
						children: c.action
					})
				]
			}, c.name))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg font-bold text-foreground",
				children: "Schemes you may qualify for"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-3 text-sm",
				children: [
					"PM-KISAN income support — next instalment in September",
					"Crop insurance (PMFBY) — registration closes 30th",
					"Drip irrigation subsidy — 55% for small farmers"
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-xl bg-secondary/60 px-4 py-3 font-medium text-foreground",
					children: ["📜 ", s]
				}, s))
			})]
		})]
	});
}
//#endregion
export { Support as component };
