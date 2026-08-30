import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { l as notifications } from "./FarmerContext-8vVIR9Kd.mjs";
import { r as Card } from "./kit-B05MI05i.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notifications-C0LVXoOc.js
var import_jsx_runtime = require_jsx_runtime();
function Notifications() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerShell, {
		title: "Notifications",
		subtitle: "Only what matters to your farm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-4",
			children: notifications.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground",
					children: n.group
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-semibold text-foreground",
					children: n.text
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: n.time
				})]
			}, n.text))
		})
	});
}
//#endregion
export { Notifications as component };
