import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link, l as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as setDoc, c as doc, i as query, n as getDocs, o as where, r as onSnapshot, s as collection, t as getDoc } from "../_libs/@firebase/firestore+[...].mjs";
import "../_libs/firebase.mjs";
import { r as signInWithEmailAndPassword, t as createUserWithEmailAndPassword } from "../_libs/firebase__auth.mjs";
import { S as useFarmer, f as auth, h as isFirebaseConfigured, m as db, o as Logo, p as cn, s as MapBackground, t as ALL_FARMERS_REGISTRY_KEY, y as officer } from "./kit-6TvFeKKM.mjs";
import { t as translate } from "./i18n-CLQMdeDW.mjs";
import { D as Mic, H as IndianRupee, I as LayoutDashboard, M as LogOut, U as House, Z as CloudSun, _ as ShieldAlert, a as Users, at as ChartNoAxesColumn, ct as CalendarCheck, dt as Bell, et as ClipboardList, f as Stethoscope, k as Megaphone, o as User, p as Sprout, u as TriangleAlert, x as Radio, z as Landmark } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AppShell-Qpk3DmYV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LOCAL_STORAGE_OFFICER_KEY = "fasal_mitra_officer_profile";
var LOCAL_STORAGE_INCIDENTS_KEY = "fasal_mitra_officer_real_incidents";
var LOCAL_STORAGE_ADVISORIES_KEY = "fasal_mitra_officer_real_advisories";
var defaultOfficerState = {
	id: "officer_kulkarni",
	name: officer.name,
	officerId: "DAO-MH-KLP-204",
	designation: officer.role,
	department: "Department of Agriculture & Farmers Welfare",
	district: officer.district,
	state: "Maharashtra",
	assignedBlocks: [
		"Shirol",
		"Hatkanangale",
		"Karveer",
		"Panhala",
		"Kagal",
		"Radhanagari"
	],
	phone: "+91 98221 45678",
	email: "s.kulkarni@krishi.maharashtra.gov.in",
	badgeNumber: "MH-AGRI-4892"
};
var OfficerContext = (0, import_react.createContext)(void 0);
function OfficerProvider({ children }) {
	const { farmer: activeFarmer } = useFarmer();
	const [officer, setOfficer] = (0, import_react.useState)(defaultOfficerState);
	const [isAuthenticated, setIsAuthenticated] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [incidents, setIncidents] = (0, import_react.useState)([]);
	const [liveFarmersFromStorage, setLiveFarmersFromStorage] = (0, import_react.useState)([]);
	const [advisoriesList, setAdvisoriesList] = (0, import_react.useState)([]);
	const loadLocalRegisteredFarmers = () => {
		try {
			const raw = localStorage.getItem(ALL_FARMERS_REGISTRY_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				setLiveFarmersFromStorage(parsed);
			}
		} catch (e) {
			console.warn("Failed to load local registered farmers:", e);
		}
	};
	(0, import_react.useEffect)(() => {
		try {
			const saved = localStorage.getItem(LOCAL_STORAGE_OFFICER_KEY);
			if (saved) {
				setOfficer(JSON.parse(saved));
				setIsAuthenticated(true);
			}
			const savedIncidents = localStorage.getItem(LOCAL_STORAGE_INCIDENTS_KEY);
			if (savedIncidents) {
				const cleanParsed = JSON.parse(savedIncidents).filter((inc) => ![
					"INC-901",
					"INC-902",
					"INC-903",
					"INC-904",
					"INC-2041",
					"INC-900"
				].includes(inc.id) && ![
					"dattatraya shinde",
					"ramesh jadhav",
					"anita kamble",
					"vijay more",
					"ananda patil"
				].includes(inc.farmerName?.toLowerCase()));
				setIncidents(cleanParsed);
			}
			const savedAdvisories = localStorage.getItem(LOCAL_STORAGE_ADVISORIES_KEY);
			if (savedAdvisories) {
				const cleanAdv = JSON.parse(savedAdvisories).filter((adv) => ![
					"ADV-01",
					"ADV-02",
					"ADV-03",
					"ADV-04"
				].includes(adv.id));
				setAdvisoriesList(cleanAdv);
			}
		} catch (e) {
			console.error("Failed to load officer session:", e);
		} finally {
			setLoading(false);
		}
		loadLocalRegisteredFarmers();
		const handleFarmerUpdate = (event) => {
			loadLocalRegisteredFarmers();
		};
		window.addEventListener("farmer-data-updated", handleFarmerUpdate);
		window.addEventListener("storage", loadLocalRegisteredFarmers);
		return () => {
			window.removeEventListener("farmer-data-updated", handleFarmerUpdate);
			window.removeEventListener("storage", loadLocalRegisteredFarmers);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isFirebaseConfigured || !db) return;
		try {
			const unsub = onSnapshot(collection(db, "farmers"), (snapshot) => {
				const firestoreFarmers = [];
				snapshot.forEach((doc) => {
					firestoreFarmers.push(doc.data());
				});
				if (firestoreFarmers.length > 0) setLiveFarmersFromStorage((prev) => {
					const merged = [...firestoreFarmers];
					prev.forEach((localF) => {
						if (!merged.find((m) => m.phone === localF.phone)) merged.push(localF);
					});
					return merged;
				});
			});
			return () => unsub();
		} catch (e) {
			console.warn("Firestore snapshot listener error:", e);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isFirebaseConfigured || !db) return;
		try {
			const unsubIncidents = onSnapshot(collection(db, "incidents"), (snapshot) => {
				const list = [];
				snapshot.forEach((doc) => {
					list.push(doc.data());
				});
				const cleanList = list.filter((inc) => ![
					"INC-901",
					"INC-902",
					"INC-903",
					"INC-904",
					"INC-2041",
					"INC-900"
				].includes(inc.id) && ![
					"dattatraya shinde",
					"ramesh jadhav",
					"anita kamble",
					"vijay more",
					"ananda patil"
				].includes(inc.farmerName?.toLowerCase()));
				setIncidents(cleanList.sort((a, b) => b.id.localeCompare(a.id)));
			});
			const unsubAdvisories = onSnapshot(collection(db, "advisories"), (snapshot) => {
				const list = [];
				snapshot.forEach((doc) => {
					list.push(doc.data());
				});
				const cleanAdv = list.filter((adv) => ![
					"ADV-01",
					"ADV-02",
					"ADV-03",
					"ADV-04"
				].includes(adv.id));
				setAdvisoriesList(cleanAdv.sort((a, b) => b.id.localeCompare(a.id)));
			});
			return () => {
				unsubIncidents();
				unsubAdvisories();
			};
		} catch (e) {
			console.warn("Firestore incidents/advisories listener error:", e);
		}
	}, []);
	const realtimeFarmers = (() => {
		const records = [];
		const seenPhones = /* @__PURE__ */ new Set();
		if (activeFarmer && activeFarmer.name) {
			const cleanP = activeFarmer.phone?.replace(/\D/g, "") || "live_active";
			seenPhones.add(cleanP);
			records.push({
				id: `FM-${cleanP.slice(-4) || "001"}`,
				name: activeFarmer.name,
				phone: activeFarmer.phone || "+91 98221 00000",
				village: activeFarmer.village || `${activeFarmer.district || "Kolhapur"} Village`,
				district: activeFarmer.district || officer.district || "Kolhapur",
				state: activeFarmer.state || officer.state || "Maharashtra",
				crop: activeFarmer.crops?.[0] || "Paddy",
				cropStage: activeFarmer.cropStage || "Vegetative",
				farmSize: activeFarmer.farmSize || "4.5 Acres",
				status: activeFarmer.status || "attention",
				statusLabel: activeFarmer.statusLabel || "Active Monitoring",
				source: "live",
				updatedAt: activeFarmer.updatedAt || "Just now"
			});
		}
		liveFarmersFromStorage.forEach((lf) => {
			const cleanP = lf.phone?.replace(/\D/g, "") || "";
			if (cleanP && !seenPhones.has(cleanP)) {
				seenPhones.add(cleanP);
				records.push({
					id: `FM-${cleanP.slice(-4)}`,
					name: lf.name,
					phone: lf.phone,
					village: lf.village || `${lf.district} Village`,
					district: lf.district || officer.district,
					state: lf.state || officer.state,
					crop: lf.crops?.[0] || "Sugarcane",
					cropStage: lf.cropStage || "Tillering",
					farmSize: lf.farmSize || "3 Acres",
					status: lf.status || (lf.crops?.includes("Soybean") ? "urgent" : "safe"),
					statusLabel: lf.statusLabel || "Registered Farmer",
					source: "synced",
					updatedAt: lf.updatedAt || "Recent"
				});
			}
		});
		return records;
	})();
	const liveFarmerStats = (() => {
		let urgent = 0;
		let caution = 0;
		let safe = 0;
		const cropCounts = {};
		realtimeFarmers.forEach((rf) => {
			if (rf.status === "urgent") urgent++;
			else if (rf.status === "caution") caution++;
			else safe++;
			const c = rf.crop || "Other";
			cropCounts[c] = (cropCounts[c] || 0) + 1;
		});
		const topCrops = Object.entries(cropCounts).map(([crop, count]) => ({
			crop,
			count
		})).sort((a, b) => b.count - a.count);
		return {
			totalMonitored: realtimeFarmers.length,
			urgentCount: urgent,
			cautionCount: caution,
			safeCount: safe,
			topCrops
		};
	})();
	const dynamicDistrictStats = (() => {
		const activeIncidentsCount = incidents.filter((i) => i.status !== "resolved").length;
		const urgentCount = incidents.filter((i) => i.status === "urgent" && i.status !== "resolved").length;
		const activeVillages = new Set(incidents.filter((i) => i.status !== "resolved").map((i) => i.village));
		return [
			{
				label: "Farmers covered",
				value: String(liveFarmerStats.totalMonitored),
				hint: `${liveFarmersFromStorage.length} live database records`
			},
			{
				label: "Active alerts",
				value: String(activeIncidentsCount),
				hint: `${urgentCount} marked urgent priority`
			},
			{
				label: "High-risk clusters",
				value: String(activeVillages.size),
				hint: Array.from(activeVillages).slice(0, 2).join(", ") || "None currently"
			},
			{
				label: "Advisories sent",
				value: String(advisoriesList.length),
				hint: "Broadcasted to district"
			}
		];
	})();
	const dynamicRiskClusters = (() => {
		const clustersMap = {};
		incidents.filter((inc) => inc.status !== "resolved").forEach((inc) => {
			const location = inc.block || inc.village || "Unknown Block";
			if (!clustersMap[location]) clustersMap[location] = {
				area: `${location} Outbreak`,
				driver: `${inc.issue.slice(0, 32)}... (${inc.crop})`,
				status: inc.severity || "caution",
				farmers: 1
			};
			else {
				clustersMap[location].farmers++;
				if (inc.severity === "urgent") clustersMap[location].status = "urgent";
			}
		});
		return Object.values(clustersMap);
	})();
	const getOfficerAuthEmail = (identifier) => {
		if (identifier.includes("@")) return identifier;
		const digits = identifier.replace(/\D/g, "");
		let clean = "";
		if (digits.length === 10) clean = digits;
		else if (digits.length === 12 && digits.startsWith("91")) clean = digits.slice(2);
		else clean = identifier.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
		return `officer_${clean || "demo"}@fasalmitra.gov.in`;
	};
	const registerOfficer = async (profileData, password) => {
		const email = profileData.email || getOfficerAuthEmail(profileData.officerId || profileData.phone);
		const pass = password || profileData.password || "Officer@2026!";
		const newProfile = {
			...profileData,
			email,
			password: pass,
			joinedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		setOfficer(newProfile);
		setIsAuthenticated(true);
		try {
			localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(newProfile));
			const raw = localStorage.getItem("fasal_officers_registry");
			const list = raw ? JSON.parse(raw) : [];
			if (!list.find((o) => o.email === newProfile.email || o.officerId === newProfile.officerId)) {
				list.push(newProfile);
				localStorage.setItem("fasal_officers_registry", JSON.stringify(list));
			}
		} catch (e) {
			console.warn("LocalStorage save warning:", e);
		}
		if (isFirebaseConfigured) (async () => {
			if (auth) try {
				await createUserWithEmailAndPassword(auth, email, pass);
			} catch (authErr) {
				if (authErr.code === "auth/email-already-in-use") try {
					await signInWithEmailAndPassword(auth, email, pass);
				} catch (e) {}
				else console.warn("Firebase Auth Notice for Officer:", authErr.message);
			}
			if (db) try {
				const officerDocId = (profileData.officerId || profileData.phone).replace(/[^a-zA-Z0-9_-]/g, "_");
				await setDoc(doc(db, "officers", officerDocId), {
					...newProfile,
					password: "[PROTECTED]",
					updatedAt: (/* @__PURE__ */ new Date()).toISOString()
				}, { merge: true });
			} catch (dbErr) {
				console.warn("Firestore save notice for officer:", dbErr);
			}
		})().catch((err) => console.warn("Background officer sync warning:", err));
	};
	const loginOfficer = async (officerIdOrEmail, password) => {
		const trimmed = officerIdOrEmail.trim();
		if (!trimmed) return false;
		if (trimmed.toLowerCase() === "dao-mh-klp-204" || trimmed.toLowerCase() === "s.kulkarni@krishi.maharashtra.gov.in" || trimmed === "demo" || trimmed === "9822145678") {
			setOfficer(defaultOfficerState);
			setIsAuthenticated(true);
			localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(defaultOfficerState));
			return true;
		}
		const email = getOfficerAuthEmail(trimmed);
		const pass = password || "Officer@2026!";
		if (isFirebaseConfigured && auth) try {
			await signInWithEmailAndPassword(auth, email, pass);
		} catch (authErr) {
			console.warn("Firebase officer auth warning:", authErr.message);
		}
		if (isFirebaseConfigured && db) try {
			const officerDocId = trimmed.replace(/[^a-zA-Z0-9_-]/g, "_");
			const snap = await getDoc(doc(db, "officers", officerDocId));
			if (snap.exists()) {
				const profile = snap.data();
				setOfficer(profile);
				setIsAuthenticated(true);
				localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(profile));
				return true;
			}
			const q = query(collection(db, "officers"), where("email", "==", email));
			const qSnap = await getDocs(q);
			if (!qSnap.empty) {
				const profile = qSnap.docs[0].data();
				setOfficer(profile);
				setIsAuthenticated(true);
				localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(profile));
				return true;
			}
		} catch (dbErr) {
			console.warn("Firestore lookup failed:", dbErr);
		}
		try {
			const raw = localStorage.getItem("fasal_officers_registry");
			const match = (raw ? JSON.parse(raw) : []).find((o) => o.officerId?.toLowerCase() === trimmed.toLowerCase() || o.email?.toLowerCase() === email.toLowerCase() || o.phone?.replace(/\D/g, "") === trimmed.replace(/\D/g, ""));
			if (match) {
				setOfficer(match);
				setIsAuthenticated(true);
				localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(match));
				return true;
			}
		} catch (e) {
			console.warn("Local officers registry lookup failed:", e);
		}
		return false;
	};
	const logoutOfficer = () => {
		setIsAuthenticated(false);
		localStorage.removeItem(LOCAL_STORAGE_OFFICER_KEY);
		setOfficer(defaultOfficerState);
	};
	const quickDemoLogin = () => {
		setOfficer(defaultOfficerState);
		setIsAuthenticated(true);
		localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(defaultOfficerState));
	};
	const resolveIncident = (incidentId, actionNote) => {
		const updatedNote = actionNote || "Intervention dispatched and advisory pushed.";
		setIncidents((prev) => {
			const updated = prev.map((inc) => inc.id === incidentId ? {
				...inc,
				status: "resolved",
				actionTaken: updatedNote
			} : inc);
			localStorage.setItem(LOCAL_STORAGE_INCIDENTS_KEY, JSON.stringify(updated));
			return updated;
		});
		if (isFirebaseConfigured && db) {
			const incidentRef = doc(db, "incidents", incidentId);
			setDoc(incidentRef, {
				status: "resolved",
				actionTaken: updatedNote
			}, { merge: true }).catch((err) => console.warn("Failed to resolve incident in Firestore:", err));
		}
	};
	const sendBroadcastAdvisory = (advisory) => {
		const newAdv = {
			...advisory,
			id: `ADV-${String(advisoriesList.length + 1).padStart(2, "0")}`,
			sentAt: "Just now",
			status: "delivered"
		};
		setAdvisoriesList((prev) => {
			const updated = [newAdv, ...prev];
			localStorage.setItem(LOCAL_STORAGE_ADVISORIES_KEY, JSON.stringify(updated));
			return updated;
		});
		if (isFirebaseConfigured && db) {
			const advisoryRef = doc(db, "advisories", newAdv.id);
			setDoc(advisoryRef, newAdv).catch((err) => console.warn("Failed to save advisory in Firestore:", err));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfficerContext.Provider, {
		value: {
			officer,
			isAuthenticated,
			loading,
			isFirebaseConnected: isFirebaseConfigured,
			incidents,
			realtimeFarmers,
			advisoriesList,
			districtStats: dynamicDistrictStats,
			riskClusters: dynamicRiskClusters,
			liveFarmerStats,
			loginOfficer,
			registerOfficer,
			logoutOfficer,
			quickDemoLogin,
			resolveIncident,
			sendBroadcastAdvisory
		},
		children
	});
}
function useOfficer() {
	const ctx = (0, import_react.useContext)(OfficerContext);
	if (!ctx) throw new Error("useOfficer must be used within an OfficerProvider");
	return ctx;
}
var farmerNav = [
	{
		to: "/farmer/home",
		label: "Home",
		icon: House
	},
	{
		to: "/farmer/today",
		label: "Today's Plan",
		icon: CalendarCheck
	},
	{
		to: "/farmer/farm",
		label: "My Farm",
		icon: Sprout
	},
	{
		to: "/farmer/weather",
		label: "Weather",
		icon: CloudSun
	},
	{
		to: "/farmer/crop-health",
		label: "Crop Health",
		icon: Stethoscope
	},
	{
		to: "/farmer/market",
		label: "Market",
		icon: IndianRupee
	},
	{
		to: "/farmer/stability",
		label: "Distress Level",
		icon: ShieldAlert
	},
	{
		to: "/farmer/assistant",
		label: "Krishi Mitra",
		icon: Mic
	},
	{
		to: "/farmer/schemes",
		label: "Govt. Schemes",
		icon: Landmark
	},
	{
		to: "/farmer/support",
		label: "Local Support",
		icon: Users
	},
	{
		to: "/farmer/notifications",
		label: "Notifications",
		icon: Bell
	},
	{
		to: "/farmer/profile",
		label: "Profile",
		icon: User
	}
];
var officerNav = [
	{
		to: "/officer/dashboard",
		label: "Live Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/officer/alerts",
		label: "Risk Clusters & Alerts",
		icon: TriangleAlert
	},
	{
		to: "/officer/farmers",
		label: "Farmer Directory",
		icon: Users
	},
	{
		to: "/officer/advisories",
		label: "Broadcast Advisories",
		icon: Megaphone
	},
	{
		to: "/officer/interventions",
		label: "Field Interventions",
		icon: ClipboardList
	},
	{
		to: "/officer/analytics",
		label: "District Analytics",
		icon: ChartNoAxesColumn
	},
	{
		to: "/officer/profile",
		label: "Officer Profile",
		icon: User
	}
];
function Shell({ nav, title, subtitle, children, isFarmer = false }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const navigate = useNavigate();
	const { farmer } = useFarmer();
	const { officer, logoutOfficer } = useOfficer();
	const lang = isFarmer ? farmer?.language : "English";
	const quick = nav.slice(0, 5);
	const displayTitle = isFarmer ? translate(title, lang) : title;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapBackground, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-[1440px] gap-8 px-4 pb-28 pt-5 lg:px-8 lg:pb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 flex-col rounded-3xl border border-border bg-card/90 p-4 shadow-sm backdrop-blur-sm lg:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-2 py-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { size: 40 })
						}),
						!isFarmer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-1 my-3 rounded-2xl border border-gold/30 bg-gold/10 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-gold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative flex h-2 w-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-500" })]
										}), "Live Command Node"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-foreground",
										children: officer.district
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-display text-xs font-bold text-foreground truncate",
									children: officer.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground truncate",
									children: officer.designation
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "mt-2 flex-1 space-y-1 overflow-y-auto pr-1",
							children: nav.map((item) => {
								const active = pathname === item.to;
								const translatedLabel = isFarmer ? translate(item.label, lang) : item.label;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: item.to,
									className: cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all", active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-secondary hover:text-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4.5 w-4.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: translatedLabel
									})]
								}, item.to);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 border-t border-border pt-3 space-y-1",
							children: [!isFarmer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									logoutOfficer();
									navigate({ to: "/officer/login" });
								},
								className: "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-urgent hover:bg-urgent/10 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }), "Sign Out Officer"]
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								className: "flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors",
								children: "← Back to Portal Home"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-6 flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-leaf",
								children: subtitle
							}), !isFarmer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-leaf/15 px-2.5 py-0.5 text-[11px] font-bold text-leaf",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "h-3 w-3 animate-pulse text-emerald-500" }), " Live Realtime"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold text-foreground sm:text-3xl",
							children: displayTitle
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [!isFarmer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/officer/advisories",
								className: "hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-3.5 w-3.5" }), " Broadcast Advisory"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "lg:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {
									size: 36,
									withWordmark: false
								})
							})]
						})]
					}), children]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card/95 backdrop-blur lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto flex max-w-lg items-stretch justify-between px-2 py-1.5",
					children: quick.map((item) => {
						const active = pathname === item.to;
						const translatedLabel = isFarmer ? translate(item.label, lang) : item.label;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: cn("flex flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] font-semibold", active ? "text-primary" : "text-muted-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: translatedLabel
							})]
						}, item.to);
					})
				})
			})
		]
	});
}
function FarmerShell(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: farmerNav,
		isFarmer: true,
		...props
	});
}
function OfficerShell(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: officerNav,
		...props
	});
}
//#endregion
export { useOfficer as i, OfficerProvider as n, OfficerShell as r, FarmerShell as t };
