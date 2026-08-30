import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as useFarmer } from "./FarmerContext-8vVIR9Kd.mjs";
import { n as Btn } from "./kit-B05MI05i.mjs";
import { C as Phone, F as Lock, K as Eye, V as LandPlot, at as Check, c as UserCheck, it as ChevronLeft, j as MapPin, o as User, p as Sprout, q as EyeOff, rt as ChevronRight, z as Languages } from "../_libs/lucide-react.mjs";
import { n as INDIAN_STATES, t as DISTRICTS_BY_STATE } from "./locationData-Wc2GdSk1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FarmerForm-BLm7-5v9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CROP_OPTIONS = [
	"Paddy",
	"Wheat",
	"Sugarcane",
	"Cotton",
	"Soybean",
	"Vegetables",
	"Maize",
	"Pulses",
	"Groundnut",
	"Mustard",
	"Millets",
	"Spices"
];
var LANGUAGE_OPTIONS = [
	"मराठी / Marathi",
	"हिन्दी / Hindi",
	"ਪੰਜਾਬੀ / Punjabi",
	"తెలుగు / Telugu",
	"தமிழ் / Tamil",
	"ଓଡ଼ିଆ / Odia",
	"English"
];
var FORM_STEPS = [
	{
		id: 1,
		title: "Account Creation",
		subtitle: "Name, 10-digit mobile & password"
	},
	{
		id: 2,
		title: "Location & Land",
		subtitle: "State & District dropdowns"
	},
	{
		id: 3,
		title: "Crops & Language",
		subtitle: "Crops grown & Preferred language"
	}
];
function FarmerForm({ onSuccess, submitButtonText = "Complete Setup & Open Dashboard →", className = "" }) {
	const { registerFarmer, updateFarmerProfile } = useFarmer();
	const [currentStep, setCurrentStep] = (0, import_react.useState)(1);
	const [accountCreated, setAccountCreated] = (0, import_react.useState)(false);
	const [formData, setFormData] = (0, import_react.useState)({
		name: "",
		phone: "",
		state: "Maharashtra",
		district: "Kolhapur",
		village: "",
		farmSize: "",
		crops: ["Paddy"],
		cropStage: "Tillering",
		language: "मराठी / Marathi",
		password: ""
	});
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [savedSuccess, setSavedSuccess] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const availableDistricts = DISTRICTS_BY_STATE[formData.state] || [
		"Kolhapur",
		"Sangli",
		"Satara",
		"Pune"
	];
	const handleStateChange = (selectedState) => {
		const districts = DISTRICTS_BY_STATE[selectedState] || [];
		setFormData((prev) => ({
			...prev,
			state: selectedState,
			district: districts[0] || ""
		}));
	};
	const handleCropToggle = (crop) => {
		setFormData((prev) => {
			const updatedCrops = prev.crops.includes(crop) ? prev.crops.filter((c) => c !== crop) : [...prev.crops, crop];
			return {
				...prev,
				crops: updatedCrops.length ? updatedCrops : [crop]
			};
		});
	};
	const handleCreateAccount = async () => {
		setError(null);
		if (!formData.name.trim()) {
			setError("Please enter farmer full name.");
			return;
		}
		if (formData.phone.replace(/\D/g, "").length !== 10) {
			setError("Mobile number must be exactly 10 digits.");
			return;
		}
		if (!formData.password || formData.password.length < 4) {
			setError("Password must be at least 4 characters long.");
			return;
		}
		setSaving(true);
		try {
			await registerFarmer(formData, formData.password);
			setAccountCreated(true);
			setSavedSuccess(true);
			setTimeout(() => setSavedSuccess(false), 3e3);
			setCurrentStep(2);
		} catch (err) {
			console.error("Error creating account:", err);
			setError(err.message || "Failed to register profile. Please try again.");
		} finally {
			setSaving(false);
		}
	};
	const handleNextStep = () => {
		setError(null);
		if (currentStep === 2) {
			if (!formData.state || !formData.district) {
				setError("Please select your state and district.");
				return;
			}
		}
		if (currentStep < FORM_STEPS.length) setCurrentStep((prev) => prev + 1);
	};
	const handlePrevStep = () => {
		setError(null);
		if (currentStep > 1) setCurrentStep((prev) => prev - 1);
	};
	const handleFinalSubmit = async (e) => {
		if (e) e.preventDefault();
		setError(null);
		setSaving(true);
		try {
			if (!accountCreated) await registerFarmer(formData, formData.password);
			else await updateFarmerProfile(formData);
			if (onSuccess) onSuccess();
		} catch (err) {
			console.error("Error finalizing setup:", err);
			setError(err.message || "Failed to save details.");
		} finally {
			setSaving(false);
		}
	};
	const progressPercent = currentStep / FORM_STEPS.length * 100;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `w-full max-w-xl mx-auto ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs font-bold uppercase tracking-wider text-leaf mb-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Step ",
							currentStep,
							" of ",
							FORM_STEPS.length,
							":",
							" ",
							FORM_STEPS[currentStep - 1]?.title
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [Math.round(progressPercent), "%"] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-2 w-full overflow-hidden rounded-full bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gradient-to-r from-leaf via-primary to-gold transition-all duration-500 ease-out",
							style: { width: `${progressPercent}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex justify-between",
						children: FORM_STEPS.map((step) => {
							const active = step.id === currentStep;
							const completed = step.id < currentStep;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (step.id < currentStep && accountCreated) setCurrentStep(step.id);
								},
								className: `flex items-center gap-1.5 transition-all text-xs font-semibold ${active ? "text-primary scale-105 font-bold" : completed ? "text-leaf hover:opacity-80" : "text-muted-foreground/60"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-6 w-6 items-center justify-center rounded-full text-[11px] transition-transform ${active ? "bg-primary text-primary-foreground shadow-md ring-2 ring-primary/30" : completed ? "bg-leaf text-white" : "bg-secondary text-muted-foreground"}`,
									children: completed ? "✓" : step.id
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: step.title
								})]
							}, step.id);
						})
					})
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in zoom-in-95 duration-200",
				children: ["⚠️ ", error]
			}),
			savedSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center gap-2 rounded-xl border border-safe/30 bg-safe/10 p-3 text-xs font-semibold text-safe animate-in fade-in duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), " Account registered successfully!"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleFinalSubmit,
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-[260px] flex flex-col justify-center",
					children: [
						currentStep === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 animate-in fade-in slide-in-from-right-4 duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-4 w-4 text-leaf" }), " Farmer Full Name *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									autoFocus: true,
									value: formData.name,
									onChange: (e) => setFormData({
										...formData,
										name: e.target.value
									}),
									placeholder: "Enter full name (e.g. Ramesh Patil)",
									className: "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-leaf" }), " Mobile Number (10 Digits) *"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-semibold text-primary",
										children: [formData.phone.replace(/\D/g, "").length, "/10 digits"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									required: true,
									maxLength: 10,
									inputMode: "numeric",
									value: formData.phone,
									onChange: (e) => {
										const onlyNums = e.target.value.replace(/\D/g, "").slice(0, 10);
										setFormData({
											...formData,
											phone: onlyNums
										});
									},
									placeholder: "10-digit mobile number (e.g. 9876543210)",
									className: "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono tracking-wider"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 text-leaf" }), " Create Password *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: showPassword ? "text" : "password",
										required: true,
										value: formData.password || "",
										onChange: (e) => setFormData({
											...formData,
											password: e.target.value
										}),
										placeholder: "Set a password for your account",
										className: "h-12 w-full rounded-xl border border-input bg-background px-4 pr-11 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPassword((prev) => !prev),
										className: "absolute right-3.5 top-3 text-muted-foreground hover:text-foreground",
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-5 w-5" })
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
										type: "button",
										disabled: saving,
										onClick: handleCreateAccount,
										className: "w-full py-3 text-base",
										children: saving ? "Registering Account..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4" }), " Sign Up & Register Account →"] })
									})
								})
							]
						}),
						currentStep === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 animate-in fade-in slide-in-from-right-4 duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-safe/10 border border-safe/20 p-3 text-xs text-safe font-semibold flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), " Account created! Now select your farm location:"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-leaf" }), " Select State / UT *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: formData.state,
									onChange: (e) => handleStateChange(e.target.value),
									className: "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20",
									children: INDIAN_STATES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: st,
										children: st
									}, st))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 text-leaf" }), " Select District *"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: formData.district,
									onChange: (e) => setFormData({
										...formData,
										district: e.target.value
									}),
									className: "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20",
									children: availableDistricts.map((dist) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: dist,
										children: dist
									}, dist))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LandPlot, { className: "h-4 w-4 text-leaf" }), " Farm / Land Size (Acres)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: formData.farmSize,
									onChange: (e) => setFormData({
										...formData,
										farmSize: e.target.value
									}),
									placeholder: "e.g. 2.5 acres",
									className: "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
								})] })
							]
						}),
						currentStep === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 animate-in fade-in slide-in-from-right-4 duration-300",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "h-4 w-4 text-leaf" }), " Primary Crops Grown"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [CROP_OPTIONS.map((crop) => {
										const active = formData.crops.includes(crop);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleCropToggle(crop),
											className: `rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${active ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-border bg-card text-foreground hover:bg-secondary"}`,
											children: [
												crop,
												" ",
												active && "✓"
											]
										}, crop);
									}), (() => {
										const hasCustom = formData.crops.some((c) => !CROP_OPTIONS.includes(c));
										const customValue = formData.crops.find((c) => !CROP_OPTIONS.includes(c)) || "";
										const active = hasCustom;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													if (hasCustom) setFormData((prev) => ({
														...prev,
														crops: prev.crops.filter((c) => CROP_OPTIONS.includes(c)).length ? prev.crops.filter((c) => CROP_OPTIONS.includes(c)) : ["Paddy"]
													}));
													else setFormData((prev) => ({
														...prev,
														crops: [...prev.crops, "Other Crop"]
													}));
												},
												className: `rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${active ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-border bg-card text-foreground hover:bg-secondary"}`,
												children: ["Other ", active && "✓"]
											}), active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												placeholder: "Type custom crop...",
												value: customValue === "Other Crop" ? "" : customValue,
												onChange: (e) => {
													const val = e.target.value || "Other Crop";
													setFormData((prev) => {
														const base = prev.crops.filter((c) => CROP_OPTIONS.includes(c));
														return {
															...prev,
															crops: [...base, val]
														};
													});
												},
												className: "h-8 rounded-xl border border-input bg-background px-3 text-xs font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 w-36"
											})]
										});
									})()]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-4 w-4 text-leaf" }), " Preferred Language"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
									children: LANGUAGE_OPTIONS.map((lang) => {
										const active = formData.language === lang;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setFormData({
												...formData,
												language: lang
											}),
											className: `rounded-xl border p-2.5 text-xs font-semibold text-center transition-all duration-200 active:scale-95 ${active ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-border bg-card text-foreground hover:bg-secondary"}`,
											children: lang
										}, lang);
									})
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border bg-secondary/50 p-3 text-xs text-muted-foreground space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-foreground",
											children: "📋 Account Summary:"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"• ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Name:" }),
											" ",
											formData.name || "-"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"• ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Mobile:" }),
											" ",
											formData.phone || "-"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"• ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Location:" }),
											" ",
											formData.district,
											",",
											" ",
											formData.state
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"• ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Language:" }),
											" ",
											formData.language
										] })
									]
								})
							]
						})
					]
				}), currentStep > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 pt-3 border-t border-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						type: "button",
						variant: "ghost",
						onClick: handlePrevStep,
						className: "px-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" }), " Back"]
					}), currentStep < FORM_STEPS.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Btn, {
						type: "button",
						onClick: handleNextStep,
						className: "px-6",
						children: ["Next Step ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						type: "button",
						disabled: saving,
						onClick: handleFinalSubmit,
						className: "px-6 shadow-md",
						children: saving ? "Completing Setup..." : submitButtonText
					})]
				})]
			})
		]
	});
}
//#endregion
export { FarmerForm as t };
