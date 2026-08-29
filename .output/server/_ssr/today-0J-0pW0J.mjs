import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as Card, n as ActionList, x as todayPlan } from "./kit-6TvFeKKM.mjs";
import { t as FarmerShell } from "./AppShell-Qpk3DmYV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/today-0J-0pW0J.js
var import_jsx_runtime = require_jsx_runtime();
function Today() {
	const blocks = [
		{
			label: "🌅 Morning",
			items: todayPlan.morning
		},
		{
			label: "☀️ Afternoon",
			items: todayPlan.afternoon
		},
		{
			label: "🌇 Evening",
			items: todayPlan.evening
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerShell, {
		title: "Today's Plan",
		subtitle: "Ordered by what matters most",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 lg:grid-cols-3",
			children: blocks.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg font-bold text-foreground",
				children: b.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionList, { items: b.items })
			})] }, b.label))
		})
	});
}
//#endregion
export { Today as component };
