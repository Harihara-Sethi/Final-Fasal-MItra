import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { db, auth, isFirebaseConfigured } from "@/lib/firebase";
import { farmer as defaultMockFarmer } from "@/lib/mock";

export interface FarmerProfile {
  id?: string;
  name: string;
  phone: string;
  state: string;
  district: string;
  village: string;
  farmSize: string;
  crops: string[];
  cropStage: string;
  language: string;
  password?: string;
  status?: "safe" | "attention" | "caution" | "urgent";
  statusLabel?: string;
  updatedAt?: string;
}

const LOCAL_STORAGE_KEY = "fasal_mitra_farmer_profile";
export const ALL_FARMERS_REGISTRY_KEY = "fasal_mitra_all_registered_farmers";

export function saveToAllFarmersRegistry(profile: FarmerProfile) {
  try {
    const raw = localStorage.getItem(ALL_FARMERS_REGISTRY_KEY);
    let list: FarmerProfile[] = raw ? JSON.parse(raw) : [];
    const cleanPhone = profile.phone.replace(/\D/g, "");
    const idx = list.findIndex(
      (f) => f.phone && f.phone.replace(/\D/g, "") === cleanPhone
    );
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...profile };
    } else {
      list = [profile, ...list];
    }
    localStorage.setItem(ALL_FARMERS_REGISTRY_KEY, JSON.stringify(list));
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("farmer-data-updated", { detail: profile })
      );
    }
  } catch (e) {
    console.error("Error updating all farmers registry:", e);
  }
}

const defaultFarmerState: FarmerProfile = {
  id: "farmer_demo",
  name: defaultMockFarmer.name,
  phone: defaultMockFarmer.phone,
  state: "Maharashtra",
  district: "Kolhapur",
  village: defaultMockFarmer.village,
  farmSize: defaultMockFarmer.farmSize,
  crops: ["Paddy", "Sugarcane"],
  cropStage: "Tillering",
  language: defaultMockFarmer.language,
  status: defaultMockFarmer.status,
  statusLabel: defaultMockFarmer.statusLabel,
};

interface FarmerContextType {
  farmer: FarmerProfile;
  isAuthenticated: boolean;
  loading: boolean;
  isFirebaseConnected: boolean;
  registerFarmer: (
    profileData: FarmerProfile,
    password?: string,
  ) => Promise<void>;
  loginFarmer: (phone: string, password?: string) => Promise<boolean>;
  updateFarmerProfile: (profile: Partial<FarmerProfile>) => Promise<void>;
  logoutFarmer: () => void;
  resetToDefault: () => void;
}

const FarmerContext = createContext<FarmerContextType | undefined>(undefined);

export function FarmerProvider({ children }: { children: ReactNode }) {
  const [farmer, setFarmer] = useState<FarmerProfile>(defaultFarmerState);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  // Helper to format phone into email format required for Firebase Auth
  const getAuthEmail = (phone: string) => {
    const clean = phone.replace(/\D/g, "");
    return `${clean || "farmer"}@fasalmitra.app`;
  };

  // Load initial active session on mount
  useEffect(() => {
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

  // Register new farmer with Mobile + Password + Profile Details
  const registerFarmer = async (
    profileData: FarmerProfile,
    password?: string,
  ): Promise<void> => {
    const cleanPhone = profileData.phone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length !== 10) {
      throw new Error("Mobile number must be exactly 10 digits.");
    }

    const email = getAuthEmail(cleanPhone);
    const pass = password || profileData.password || "Farmer123!";

    const fullVillageString =
      profileData.district && profileData.state
        ? `${profileData.district}, ${profileData.state}`
        : profileData.village || "Kolhapur, Maharashtra";

    const newProfile: FarmerProfile = {
      ...profileData,
      phone: cleanPhone,
      village: fullVillageString,
      password: pass,
      updatedAt: new Date().toISOString(),
    };

    let authSuccess = false;

    // 1. Firebase Auth Signup (if Firebase connected)
    if (isFirebaseConfigured && auth) {
      try {
        await createUserWithEmailAndPassword(auth, email, pass);
        console.log("✅ Created user account in Firebase Auth:", email);
        authSuccess = true;
      } catch (authErr: any) {
        if (authErr.code === "auth/email-already-in-use") {
          try {
            await signInWithEmailAndPassword(auth, email, pass);
            authSuccess = true;
          } catch (e) {
            console.warn(
              "User exists in auth; proceeding with Firestore document update.",
            );
          }
        } else if (authErr.code === "auth/operation-not-allowed") {
          console.warn(
            "⚠️ Email/Password Auth is disabled in Firebase Console. Please enable it in Authentication -> Sign-in method.",
          );
        } else {
          console.warn("Firebase Auth notice:", authErr.message);
        }
      }
    }

    // 2. Save document to Firestore database collection "farmers"
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, "farmers", cleanPhone);
        await setDoc(docRef, newProfile, { merge: true });
        console.log(
          "✅ Saved farmer profile to Firebase Firestore collection 'farmers'!",
        );
      } catch (dbErr: any) {
        console.error("Firestore database write error:", dbErr);
      }
    }

    // 3. Update React context & local storage & registry
    setFarmer(newProfile);
    setIsAuthenticated(true);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newProfile));
    saveToAllFarmersRegistry(newProfile);
  };

  // Login existing farmer with Mobile Number + Password
  const loginFarmer = async (
    phone: string,
    password?: string,
  ): Promise<boolean> => {
    const cleanPhone = phone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length !== 10) return false;

    const email = getAuthEmail(cleanPhone);
    const pass = password || "Farmer123!";

    let authenticatedInAuth = false;

    // 1. Try Firebase Auth
    if (isFirebaseConfigured && auth) {
      try {
        await signInWithEmailAndPassword(auth, email, pass);
        console.log("✅ Successfully authenticated in Firebase Auth!");
        authenticatedInAuth = true;
      } catch (authErr: any) {
        console.warn("Firebase Auth login attempt:", authErr.message);
      }
    }

    // 2. Fetch Profile from Firestore database
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, "farmers", cleanPhone);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const profile = docSnap.data() as FarmerProfile;

          // Verify password if set
          if (
            password &&
            profile.password &&
            profile.password !== password &&
            !authenticatedInAuth
          ) {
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
    }

    // 3. Check LocalStorage fallback
    const savedLocal = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedLocal) {
      const parsed = JSON.parse(savedLocal) as FarmerProfile;
      if (parsed.phone.replace(/\D/g, "") === cleanPhone) {
        if (password && parsed.password && parsed.password !== password) {
          return false;
        }
        setFarmer(parsed);
        setIsAuthenticated(true);
        saveToAllFarmersRegistry(parsed);
        return true;
      }
    }

    // If Firebase Auth succeeded but no Firestore doc, create active profile
    if (authenticatedInAuth) {
      const authProfile: FarmerProfile = {
        ...defaultFarmerState,
        phone: cleanPhone,
        password: pass,
      };
      setFarmer(authProfile);
      setIsAuthenticated(true);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(authProfile));
      saveToAllFarmersRegistry(authProfile);
      return true;
    }

    return false;
  };

  const updateFarmerProfile = async (
    updates: Partial<FarmerProfile>,
  ): Promise<void> => {
    const updatedFarmer: FarmerProfile = {
      ...farmer,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    setFarmer(updatedFarmer);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedFarmer));
    saveToAllFarmersRegistry(updatedFarmer);

    if (isFirebaseConfigured && db) {
      try {
        const docId = updatedFarmer.phone.replace(/\D/g, "") || "farmer_doc";
        const docRef = doc(db, "farmers", docId);
        await setDoc(docRef, updatedFarmer, { merge: true });
      } catch (error) {
        console.error("Error updating Firestore:", error);
      }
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

  return (
    <FarmerContext.Provider
      value={{
        farmer,
        isAuthenticated,
        loading,
        isFirebaseConnected: isFirebaseConfigured,
        registerFarmer,
        loginFarmer,
        updateFarmerProfile,
        logoutFarmer,
        resetToDefault,
      }}
    >
      {children}
    </FarmerContext.Provider>
  );
}

export function useFarmer() {
  const context = useContext(FarmerContext);
  if (!context) {
    throw new Error("useFarmer must be used within a FarmerProvider");
  }
  return context;
}
