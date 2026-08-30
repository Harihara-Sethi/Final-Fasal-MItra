import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { S as Plus, ct as Calendar } from "../_libs/lucide-react.mjs";
import { n as OfficerShell } from "./AppShell-WzmiNezm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/interventions-D1-Bx2GQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
//#endregion
export { OfficerInterventionsPage as component };
