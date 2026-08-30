import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as setDoc, c as doc, i as query, n as getDocs, o as where, r as onSnapshot, s as collection, t as getDoc } from "../_libs/@firebase/firestore+[...].mjs";
import "../_libs/firebase.mjs";
import { r as signInWithEmailAndPassword, t as createUserWithEmailAndPassword } from "../_libs/firebase__auth.mjs";
import { a as db, f as useFarmer, i as auth, o as isFirebaseConfigured, t as ALL_FARMERS_REGISTRY_KEY, u as officer } from "./FarmerContext-8vVIR9Kd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/OfficerContext-BH9o9uFc.js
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
			}, (error) => {
				console.warn("Firestore snapshot listener failed for 'farmers' collection (using Local Storage fallback):", error.message);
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
			}, (error) => {
				console.warn("Firestore snapshot listener failed for 'incidents' collection (using Local Storage fallback):", error.message);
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
			}, (error) => {
				console.warn("Firestore snapshot listener failed for 'advisories' collection (using Local Storage fallback):", error.message);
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
//#endregion
export { useOfficer as n, OfficerProvider as t };
