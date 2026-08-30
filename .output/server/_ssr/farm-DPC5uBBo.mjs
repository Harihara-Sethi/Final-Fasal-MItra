import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { c as StatusPill, n as Btn, r as Card, s as Stat } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/farm-DPC5uBBo.js
var import_jsx_runtime = require_jsx_runtime();
function MyFarm() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const cropsList = farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy"];
	const locationLabel = farmer.district && farmer.state ? `${farmer.district}, ${farmer.state}` : farmer.village || "Fasal Mitra Farm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FarmerShell, {
		title: translate("My Farm", lang),
		subtitle: locationLabel,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: translate("Land Size", lang),
					value: farmer.farmSize || "2.4 acres",
					hint: "Registered Land"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: translate("Primary Crops", lang),
					value: String(cropsList.length),
					hint: cropsList.join(", ")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
					label: "Current Season",
					value: "Kharif",
					hint: "Active Growing Season"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5 grid gap-5 lg:grid-cols-2",
			children: cropsList.map((cropName) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				interactive: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-bold text-foreground",
							children: cropName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								farmer.farmSize || "2.4 acres",
								" plot ·",
								" ",
								farmer.district || "Main Farm"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, {
							status: "safe",
							children: "Good Health"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-4 grid grid-cols-2 gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-secondary/60 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: translate("Crop Stage", lang)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-semibold text-foreground",
								children: farmer.cropStage || "Tillering"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl bg-secondary/60 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Next Check"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-semibold text-foreground",
								children: "Tomorrow 8 AM"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, { children: "Update stage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
							variant: "outline",
							children: "Check health"
						})]
					})
				]
			}, cropName))
		})]
	});
}
//#endregion
export { MyFarm as component };
