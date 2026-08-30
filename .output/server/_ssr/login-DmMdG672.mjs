import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { n as useOfficer } from "./OfficerContext-BH9o9uFc.mjs";
import { v as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MapBackground, i as Logo, n as Btn, r as Card } from "./kit-B05MI05i.mjs";
import { F as Lock, K as Eye, P as LogIn, lt as Building2, m as Sparkles, mt as ArrowLeft, q as EyeOff, s as UserPlus, u as TriangleAlert } from "../_libs/lucide-react.mjs";
import { n as INDIAN_STATES, t as DISTRICTS_BY_STATE } from "./locationData-Wc2GdSk1.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DmMdG672.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
//#endregion
export { OfficerLoginPortal as component };
