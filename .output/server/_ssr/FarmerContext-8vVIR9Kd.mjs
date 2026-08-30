import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as getApp, o as getApps, s as initializeApp } from "../_libs/@firebase/app+[...].mjs";
import { a as setDoc, c as doc, l as getFirestore, t as getDoc } from "../_libs/@firebase/firestore+[...].mjs";
import "../_libs/firebase.mjs";
import { n as getAuth, r as signInWithEmailAndPassword, t as createUserWithEmailAndPassword } from "../_libs/firebase__auth.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FarmerContext-8vVIR9Kd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var env = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_FIREBASE_API_KEY": "AIzaSyD27YPFnmRlGrfTzH6LxGohFO5hHQ6eyCs",
	"VITE_FIREBASE_APP_ID": "1:25601125912:web:fe2d7d0040814b995fdd6d",
	"VITE_FIREBASE_AUTH_DOMAIN": "fasal-officer.firebaseapp.com",
	"VITE_FIREBASE_MESSAGING_SENDER_ID": "25601125912",
	"VITE_FIREBASE_PROJECT_ID": "fasal-officer",
	"VITE_FIREBASE_STORAGE_BUCKET": "fasal-officer.firebasestorage.app",
	"VITE_GEMINI_API_KEY": "AQ.Ab8RN6KW4KiHG_KKIuvvp0W63kfiOuS7alXeFEXa-3XpFtB1LA"
};
var firebaseConfig = {
	apiKey: env["VITE_FIREBASE_API_KEY"] || "AIzaSyD27YPFnmRlGrfTzH6LxGohFO5hHQ6eyCs",
	authDomain: env["VITE_FIREBASE_AUTH_DOMAIN"] || "fasal-officer.firebaseapp.com",
	projectId: env["VITE_FIREBASE_PROJECT_ID"] || "fasal-officer",
	storageBucket: env["VITE_FIREBASE_STORAGE_BUCKET"] || "fasal-officer.firebasestorage.app",
	messagingSenderId: env["VITE_FIREBASE_MESSAGING_SENDER_ID"] || "25601125912",
	appId: env["VITE_FIREBASE_APP_ID"] || "1:25601125912:web:fe2d7d0040814b995fdd6d"
};
var isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY");
var app = null;
var db = null;
var auth = null;
if (isFirebaseConfigured) try {
	app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
	db = getFirestore(app);
	auth = getAuth(app);
	console.log("🔥 Firebase initialized successfully!");
} catch (error) {
	console.error("Failed to initialize Firebase:", error);
}
else console.warn("⚠️ Firebase configuration missing in environment variables. Operating in Local Storage fallback mode.");
var farmer = {
	name: "Ramesh",
	village: "Kolhapur, Maharashtra",
	language: "मराठी / Marathi",
	farmSize: "2.4 acres",
	phone: "+91 98xxx xx210",
	status: "attention",
	statusLabel: "Attention Needed"
};
var nextBestAction = {
	icon: "💧",
	title: "Check soil moisture tomorrow morning before irrigating.",
	why: "Rainfall has been lower than expected in the last few days, so your crop may need water. Soil moisture in your area has dropped by 18% this week.",
	window: "Best done between 6 AM and 9 AM"
};
var nearbyAlerts = [{
	title: "Leaf folder reported in 4 nearby farms",
	distance: "2 km away",
	status: "caution",
	action: "Inspect your paddy leaves this evening."
}, {
	title: "Heavy rain warning for Kolhapur block",
	distance: "District level",
	status: "attention",
	action: "Delay any spraying planned for tomorrow."
}];
var supportContacts = [
	{
		name: "Local Agriculture Officer",
		person: "Smt. A. Patil",
		detail: "Available 10 AM – 5 PM",
		action: "Call now"
	},
	{
		name: "Agriculture Office",
		person: "Taluka Krishi Karyalaya",
		detail: "Kolhapur, 8 km away",
		action: "Get directions"
	},
	{
		name: "Farmer Support Centre",
		person: "Kisan Call Centre",
		detail: "Toll free 1800-180-1551",
		action: "Call now"
	}
];
var notifications = [
	{
		group: "🚨 Urgent",
		text: "Heavy rain expected tomorrow — protect harvest.",
		time: "1 h ago"
	},
	{
		group: "🌾 Crop",
		text: "Paddy has entered the tillering stage.",
		time: "Today"
	},
	{
		group: "💰 Market",
		text: "Paddy price rose ₹70 at Kolhapur APMC.",
		time: "Yesterday"
	},
	{
		group: "📜 Support",
		text: "Crop insurance registration closes on 30th.",
		time: "2 days ago"
	}
];
var assistantSuggestions = [
	"What should I do today?",
	"Can I spray pesticide tomorrow?",
	"Why are my leaves turning yellow?",
	"What is the crop price?"
];
var officer = {
	name: "Dr. S. Kulkarni",
	role: "District Agriculture Officer",
	district: "Kolhapur"
};
var LOCAL_STORAGE_KEY = "fasal_mitra_farmer_profile";
var ALL_FARMERS_REGISTRY_KEY = "fasal_mitra_all_registered_farmers";
function saveToAllFarmersRegistry(profile) {
	try {
		const raw = localStorage.getItem(ALL_FARMERS_REGISTRY_KEY);
		let list = raw ? JSON.parse(raw) : [];
		const cleanPhone = profile.phone.replace(/\D/g, "");
		const idx = list.findIndex((f) => f.phone && f.phone.replace(/\D/g, "") === cleanPhone);
		if (idx >= 0) list[idx] = {
			...list[idx],
			...profile
		};
		else list = [profile, ...list];
		localStorage.setItem(ALL_FARMERS_REGISTRY_KEY, JSON.stringify(list));
		if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("farmer-data-updated", { detail: profile }));
	} catch (e) {
		console.error("Error updating all farmers registry:", e);
	}
}
var defaultFarmerState = {
	id: "farmer_demo",
	name: farmer.name,
	phone: farmer.phone,
	state: "Maharashtra",
	district: "Kolhapur",
	village: farmer.village,
	farmSize: farmer.farmSize,
	crops: ["Paddy", "Sugarcane"],
	cropStage: "Tillering",
	language: farmer.language,
	status: farmer.status,
	statusLabel: farmer.statusLabel
};
var FarmerContext = (0, import_react.createContext)(void 0);
function FarmerProvider({ children }) {
	const [farmer, setFarmer] = (0, import_react.useState)(defaultFarmerState);
	const [isAuthenticated, setIsAuthenticated] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const getAuthEmail = (phone) => {
		return `${phone.replace(/\D/g, "") || "farmer"}@fasalmitra.app`;
	};
	(0, import_react.useEffect)(() => {
		async function loadInitialSession() {
			try {
				const savedLocal = localStorage.getItem(LOCAL_STORAGE_KEY);
				if (savedLocal) {
					const parsed = JSON.parse(savedLocal);
					setFarmer(parsed);
					setIsAuthenticated(true);
				} else {
					setFarmer(defaultFarmerState);
					setIsAuthenticated(false);
				}
			} catch (err) {
				console.error("Error loading session:", err);
			} finally {
				setLoading(false);
			}
		}
		loadInitialSession();
	}, []);
	const registerFarmer = async (profileData, password) => {
		const cleanPhone = profileData.phone.replace(/\D/g, "");
		if (!cleanPhone || cleanPhone.length !== 10) throw new Error("Mobile number must be exactly 10 digits.");
		const email = getAuthEmail(cleanPhone);
		const pass = password || profileData.password || "Farmer123!";
		const fullVillageString = profileData.district && profileData.state ? `${profileData.district}, ${profileData.state}` : profileData.village || "Kolhapur, Maharashtra";
		const newProfile = {
			...profileData,
			phone: cleanPhone,
			village: fullVillageString,
			password: pass,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		if (isFirebaseConfigured && auth) try {
			await createUserWithEmailAndPassword(auth, email, pass);
			console.log("✅ Created user account in Firebase Auth:", email);
		} catch (authErr) {
			if (authErr.code === "auth/email-already-in-use") try {
				await signInWithEmailAndPassword(auth, email, pass);
			} catch (e) {
				console.warn("User exists in auth; proceeding with Firestore document update.");
			}
			else if (authErr.code === "auth/operation-not-allowed") console.warn("⚠️ Email/Password Auth is disabled in Firebase Console. Please enable it in Authentication -> Sign-in method.");
			else console.warn("Firebase Auth notice:", authErr.message);
		}
		if (isFirebaseConfigured && db) try {
			const docRef = doc(db, "farmers", cleanPhone);
			await setDoc(docRef, newProfile, { merge: true });
			console.log("✅ Saved farmer profile to Firebase Firestore collection 'farmers'!");
		} catch (dbErr) {
			console.error("Firestore database write error:", dbErr);
		}
		setFarmer(newProfile);
		setIsAuthenticated(true);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newProfile));
		saveToAllFarmersRegistry(newProfile);
	};
	const loginFarmer = async (phone, password) => {
		const cleanPhone = phone.replace(/\D/g, "");
		if (!cleanPhone || cleanPhone.length !== 10) return false;
		const email = getAuthEmail(cleanPhone);
		const pass = password || "Farmer123!";
		let authenticatedInAuth = false;
		if (isFirebaseConfigured && auth) try {
			await signInWithEmailAndPassword(auth, email, pass);
			console.log("✅ Successfully authenticated in Firebase Auth!");
			authenticatedInAuth = true;
		} catch (authErr) {
			console.warn("Firebase Auth login attempt:", authErr.message);
		}
		if (isFirebaseConfigured && db) try {
			const docRef = doc(db, "farmers", cleanPhone);
			const docSnap = await getDoc(docRef);
			if (docSnap.exists()) {
				const profile = docSnap.data();
				if (password && profile.password && profile.password !== password && !authenticatedInAuth) {
					console.error("Incorrect password for phone:", cleanPhone);
					return false;
				}
				setFarmer(profile);
				setIsAuthenticated(true);
				localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
				saveToAllFarmersRegistry(profile);
				return true;
			}
		} catch (dbErr) {
			console.error("Firestore lookup error:", dbErr);
		}
		const savedLocal = localStorage.getItem(LOCAL_STORAGE_KEY);
		if (savedLocal) {
			const parsed = JSON.parse(savedLocal);
			if (parsed.phone.replace(/\D/g, "") === cleanPhone) {
				if (password && parsed.password && parsed.password !== password) return false;
				setFarmer(parsed);
				setIsAuthenticated(true);
				saveToAllFarmersRegistry(parsed);
				return true;
			}
		}
		if (authenticatedInAuth) {
			const authProfile = {
				...defaultFarmerState,
				phone: cleanPhone,
				password: pass
			};
			setFarmer(authProfile);
			setIsAuthenticated(true);
			localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(authProfile));
			saveToAllFarmersRegistry(authProfile);
			return true;
		}
		return false;
	};
	const updateFarmerProfile = async (updates) => {
		const updatedFarmer = {
			...farmer,
			...updates,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		setFarmer(updatedFarmer);
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedFarmer));
		saveToAllFarmersRegistry(updatedFarmer);
		if (isFirebaseConfigured && db) try {
			const docId = updatedFarmer.phone.replace(/\D/g, "") || "farmer_doc";
			const docRef = doc(db, "farmers", docId);
			await setDoc(docRef, updatedFarmer, { merge: true });
		} catch (error) {
			console.error("Error updating Firestore:", error);
		}
	};
	const logoutFarmer = () => {
		localStorage.removeItem(LOCAL_STORAGE_KEY);
		setFarmer(defaultFarmerState);
		setIsAuthenticated(false);
	};
	const resetToDefault = () => {
		setFarmer(defaultFarmerState);
		localStorage.removeItem(LOCAL_STORAGE_KEY);
		setIsAuthenticated(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FarmerContext.Provider, {
		value: {
			farmer,
			isAuthenticated,
			loading,
			isFirebaseConnected: isFirebaseConfigured,
			registerFarmer,
			loginFarmer,
			updateFarmerProfile,
			logoutFarmer,
			resetToDefault
		},
		children
	});
}
function useFarmer() {
	const context = (0, import_react.useContext)(FarmerContext);
	if (!context) throw new Error("useFarmer must be used within a FarmerProvider");
	return context;
}
//#endregion
export { db as a, nextBestAction as c, supportContacts as d, useFarmer as f, auth as i, notifications as l, FarmerProvider as n, isFirebaseConfigured as o, assistantSuggestions as r, nearbyAlerts as s, ALL_FARMERS_REGISTRY_KEY as t, officer as u };
