import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, m as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { T as useFarmer, i as Card, o as Logo, r as Btn, s as MapBackground } from "./kit-DWPr2JHv.mjs";
import { C as Phone, K as Eye, N as LogIn, P as Lock, mt as ArrowLeft, p as Sprout, q as EyeOff } from "../_libs/lucide-react.mjs";
import { n as FarmerForm } from "./FarmerForm-BQB3jx4f.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DJ64jLFf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/farmer/login")({
	head: () => ({ meta: [
		{ title: "Farmer Portal | Fasal Mitra" },
		{
			name: "description",
			content: "Log in or register as a farmer to get personalized crop advice, weather alerts and market trends."
		},
		{
			property: "og:title",
			content: "Farmer Portal | Fasal Mitra"
		},
		{
			property: "og:description",
			content: "Firebase authentication portal for farmers."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: FarmerLoginPortal
});
function FarmerLoginPortal() {
	const [mode, setMode] = (0, import_react.useState)("choice");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const { loginFarmer } = useFarmer();
	const navigate = useNavigate();
	const handleLoginSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		if (phone.replace(/\D/g, "").length !== 10) {
			setError("Please enter a valid 10-digit mobile number.");
			return;
		}
		if (!password) {
			setError("Please enter your password.");
			return;
		}
		setLoading(true);
		try {
			if (await loginFarmer(phone, password)) navigate({ to: "/farmer/home" });
			else setError("Invalid credentials. Incorrect phone number or password.");
		} catch (err) {
			console.error("Login error:", err);
			setError("Failed to sign in. Please verify your details.");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen items-center justify-center px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapBackground, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "w-full max-w-lg shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center pb-4 border-b border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 42 })
				}),
				mode === "choice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-bold text-foreground",
						children: "Welcome to Fasal Mitra"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-sm text-muted-foreground",
						children: "Please select how you want to proceed as a farmer"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setMode("login");
								setError(null);
							},
							className: "group flex items-center justify-between rounded-2xl border-2 border-primary/20 bg-card p-5 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg active:scale-[0.99]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-110",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "h-6 w-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-display text-base font-bold text-foreground",
									children: "Log In as Existing Farmer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground mt-0.5",
									children: "Access your farm using 10-digit mobile & password"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl text-primary font-bold transition-transform group-hover:translate-x-1",
								children: "→"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setMode("signup");
								setError(null);
							},
							className: "group flex items-center justify-between rounded-2xl border-2 border-leaf/30 bg-card p-5 text-left transition-all duration-300 hover:border-leaf hover:bg-leaf/5 hover:shadow-lg active:scale-[0.99]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-12 w-12 items-center justify-center rounded-xl bg-leaf text-white shadow-md transition-transform group-hover:scale-110",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, { className: "h-6 w-6" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-display text-base font-bold text-foreground",
									children: "Register as New Farmer (Sign Up)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground mt-0.5",
									children: "Create your profile in 4 quick steps & start receiving advice"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl text-leaf font-bold transition-transform group-hover:translate-x-1",
								children: "→"
							})]
						})]
					})]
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
									children: "Farmer Log In"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground mt-1",
									children: "Enter your registered 10-digit mobile number and password"
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in",
								children: ["⚠️ ", error]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 text-leaf" }), " Mobile Number"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-semibold text-primary",
									children: [phone.replace(/\D/g, "").length, "/10 digits"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								maxLength: 10,
								inputMode: "numeric",
								value: phone,
								onChange: (e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)),
								placeholder: "10-digit mobile number",
								className: "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono tracking-wider"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-4 w-4 text-leaf" }), " Password"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: showPassword ? "text" : "password",
									required: true,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "Enter your password",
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
									type: "submit",
									disabled: loading,
									className: "w-full py-3 text-base",
									children: loading ? "Authenticating..." : "Sign In to My Farm →"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-3 text-center border-t border-border",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMode("signup"),
									className: "text-xs font-semibold text-primary hover:underline",
									children: "Don't have an account? Register as a New Farmer →"
								})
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
						className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground mb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" }), " Back to choices"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerForm, {
						submitButtonText: "Register & Open Farm →",
						onSuccess: () => navigate({ to: "/farmer/home" })
					})]
				})
			]
		})]
	});
}
//#endregion
export { Route as n, FarmerLoginPortal as t };
