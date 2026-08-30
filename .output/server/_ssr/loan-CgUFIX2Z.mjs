import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { n as Btn, r as Card, s as Stat } from "./kit-B05MI05i.mjs";
import { n as translate } from "./i18n-DNPb21w9.mjs";
import { B as Landmark, T as Percent, Z as Coins, ct as Calendar, nt as CircleCheck } from "../_libs/lucide-react.mjs";
import { t as FarmerShell } from "./AppShell-WzmiNezm.mjs";
import { t as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/loan-CgUFIX2Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoanPlanner() {
	const { farmer } = useFarmer();
	const lang = farmer.language;
	const [amount, setAmount] = (0, import_react.useState)(5e4);
	const [duration, setDuration] = (0, import_react.useState)(12);
	const [interestRate, setInterestRate] = (0, import_react.useState)(4);
	const [startDate, setStartDate] = (0, import_react.useState)(() => {
		return (/* @__PURE__ */ new Date()).toISOString().split("T")[0] || "";
	});
	const [activeLoan, setActiveLoan] = (0, import_react.useState)(null);
	const [dueDates, setDueDates] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const stored = localStorage.getItem("fasal_farmer_loan");
		if (stored) try {
			const parsed = JSON.parse(stored);
			setActiveLoan(parsed);
			setAmount(parsed.amount);
			setDuration(parsed.duration);
			setInterestRate(parsed.interestRate);
			setStartDate(parsed.startDate);
			const dates = calculateDueDatesList(parsed.startDate, parsed.duration, parsed.monthlyEMI);
			setDueDates(dates);
		} catch (e) {
			console.error("Error reading saved loan:", e);
		}
	}, []);
	const calculateDueDatesList = (start, months, emi) => {
		const list = [];
		const baseDate = new Date(start);
		if (isNaN(baseDate.getTime())) return [];
		for (let i = 1; i <= months; i++) {
			const dueDate = new Date(baseDate);
			dueDate.setMonth(baseDate.getMonth() + i);
			list.push({
				installment: i,
				date: dueDate.toLocaleDateString("en-IN", {
					day: "2-digit",
					month: "short",
					year: "numeric"
				}),
				amount: Math.round(emi)
			});
		}
		return list;
	};
	const handleCalculateAndSave = (e) => {
		e.preventDefault();
		if (amount <= 0 || duration <= 0 || interestRate < 0 || !startDate) {
			toast.error("Please enter valid loan details.");
			return;
		}
		const r = interestRate / 12 / 100;
		let emi = 0;
		if (r === 0) emi = amount / duration;
		else emi = amount * r * Math.pow(1 + r, duration) / (Math.pow(1 + r, duration) - 1);
		const totalPayable = emi * duration;
		const totalInterest = totalPayable - amount;
		const loanDetails = {
			amount,
			duration,
			interestRate,
			startDate,
			monthlyEMI: Math.round(emi),
			totalInterest: Math.round(totalInterest),
			totalPayable: Math.round(totalPayable)
		};
		localStorage.setItem("fasal_farmer_loan", JSON.stringify(loanDetails));
		setActiveLoan(loanDetails);
		const dates = calculateDueDatesList(startDate, duration, emi);
		setDueDates(dates);
		toast.success("Loan details calculated and saved successfully!");
	};
	const handleClearLoan = () => {
		localStorage.removeItem("fasal_farmer_loan");
		setActiveLoan(null);
		setDueDates([]);
		setAmount(5e4);
		setDuration(12);
		setInterestRate(4);
		toast.success("Loan details cleared.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerShell, {
		title: translate("Loan Management", lang),
		subtitle: translate("Track crop credit, interest, and monthly installments", lang),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-[1.1fr_1.9fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "h-fit",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 mb-4 border-b border-border pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "h-5 w-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-bold text-foreground",
						children: translate("Loan Inputs", lang)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCalculateAndSave,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5",
							children: translate("Total Loan Amount (₹)", lang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground text-sm font-semibold",
								children: "₹"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								required: true,
								min: "1000",
								max: "10000000",
								value: amount,
								onChange: (e) => setAmount(Number(e.target.value)),
								className: "h-11 w-full rounded-xl border border-input bg-background pl-7 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring",
								placeholder: "e.g. 50000"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5",
								children: translate("Duration (months)", lang)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									required: true,
									min: "1",
									max: "120",
									value: duration,
									onChange: (e) => setDuration(Number(e.target.value)),
									className: "h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring",
									placeholder: "e.g. 12"
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5",
								children: translate("Interest Rate (% p.a.)", lang)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "number",
									required: true,
									step: "0.1",
									min: "0",
									max: "50",
									value: interestRate,
									onChange: (e) => setInterestRate(Number(e.target.value)),
									className: "h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring",
									placeholder: "e.g. 4.0"
								})]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5",
							children: translate("Loan Starting Date", lang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							required: true,
							value: startDate,
							onChange: (e) => setStartDate(e.target.value),
							className: "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
								type: "submit",
								className: "flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "h-4 w-4" }),
									" ",
									translate("Calculate & Save", lang)
								]
							}), activeLoan && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleClearLoan,
								className: "rounded-xl border border-destructive/20 bg-destructive/5 hover:bg-destructive/10 text-destructive text-xs px-3 font-semibold transition-all",
								children: translate("Clear", lang)
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-5",
				children: activeLoan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: translate("Monthly EMI", lang),
							value: `₹${activeLoan.monthlyEMI.toLocaleString("en-IN")}`,
							hint: translate("Per month installment", lang)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: translate("Total Interest", lang),
							value: `₹${activeLoan.totalInterest.toLocaleString("en-IN")}`,
							hint: `${activeLoan.interestRate}% interest p.a.`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: translate("Total Repayable", lang),
							value: `₹${activeLoan.totalPayable.toLocaleString("en-IN")}`,
							hint: translate("Principal + Interest", lang)
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between mb-4 border-b border-border pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg font-bold text-foreground flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-5 w-5 text-primary" }), translate("Repayment Due Dates", lang)]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), translate("Active Plan", lang)]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-[300px] overflow-y-auto pr-1 space-y-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left border-collapse text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b border-border text-muted-foreground uppercase font-bold tracking-wider",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 pl-2",
										children: translate("Installment", lang)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5",
										children: translate("Due Date", lang)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "py-2.5 pr-2 text-right",
										children: translate("Due Amount", lang)
									})
								]
							}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-border/60",
								children: dueDates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "hover:bg-secondary/30 transition-colors",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 pl-2 font-semibold text-foreground",
											children: ["#", item.installment]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-3 font-medium text-muted-foreground",
											children: item.date
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-3 pr-2 text-right font-bold text-foreground",
											children: ["₹", item.amount.toLocaleString("en-IN")]
										})
									]
								}, item.installment))
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed text-muted-foreground flex items-start gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: "💡"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [translate("Distress Impact", lang), ":"] }),
							" ",
							translate("This loan will be evaluated in your Distress Level score. If local mandi prices drop, the difficulty in paying monthly EMI will elevate your distress indicator to ensure timely intervention alerts.", lang)
						] })]
					})
				] })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex flex-col items-center justify-center text-center py-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "h-12 w-12 text-muted-foreground/40 mb-3 animate-pulse" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-bold text-foreground",
							children: translate("No Active Loan Recorded", lang)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground max-w-sm",
							children: "Enter your total borrowing details on the left form to calculate your monthly due dates and save your active loan profile."
						})
					]
				})
			})]
		})
	});
}
//#endregion
export { LoanPlanner as component };
