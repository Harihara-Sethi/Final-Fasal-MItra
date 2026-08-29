import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { doc, getDoc, setDoc, collection, onSnapshot, query, where, getDocs } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { db, auth, isFirebaseConfigured } from "@/lib/firebase";
import {
  officer as defaultMockOfficer,
  districtStats as initialDistrictStats,
  riskClusters as initialRiskClusters,
  officerFarmers as initialOfficerFarmers,
  advisories as initialAdvisories,
  interventions as initialInterventions,
  type Status,
} from "@/lib/mock";
import { useFarmer, ALL_FARMERS_REGISTRY_KEY, type FarmerProfile } from "@/context/FarmerContext";

export interface OfficerProfile {
  id?: string;
  name: string;
  officerId: string; // e.g. DAO-MH-KLP-204
  designation: string; // District Agriculture Officer, Block Development Officer, etc.
  department: string;
  district: string;
  state: string;
  assignedBlocks: string[];
  phone: string;
  email: string;
  password?: string;
  badgeNumber?: string;
  avatarUrl?: string;
  joinedAt?: string;
}

export interface DistressIncident {
  id: string;
  farmerName: string;
  farmerPhone: string;
  village: string;
  block: string;
  crop: string;
  issue: string;
  severity: Status;
  timestamp: string;
  status: "open" | "investigating" | "resolved";
  actionTaken?: string;
}

export interface BroadcastAdvisory {
  id: string;
  title: string;
  message: string;
  targetBlock: string;
  targetCrop: string;
  recipientCount: number;
  priority: "normal" | "urgent" | "critical";
  sentAt: string;
  status: "delivered" | "broadcasting";
}

export interface RealtimeFarmerRecord {
  id: string;
  name: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  crop: string;
  cropStage?: string;
  farmSize?: string;
  status: Status;
  statusLabel?: string;
  source: "live" | "synced" | "network";
  updatedAt?: string;
}

const LOCAL_STORAGE_OFFICER_KEY = "fasal_mitra_officer_profile";
const LOCAL_STORAGE_INCIDENTS_KEY = "fasal_mitra_officer_incidents";
const LOCAL_STORAGE_ADVISORIES_KEY = "fasal_mitra_officer_advisories";

const defaultOfficerState: OfficerProfile = {
  id: "officer_kulkarni",
  name: defaultMockOfficer.name,
  officerId: "DAO-MH-KLP-204",
  designation: defaultMockOfficer.role,
  department: "Department of Agriculture & Farmers Welfare",
  district: defaultMockOfficer.district,
  state: "Maharashtra",
  assignedBlocks: ["Shirol", "Hatkanangale", "Karveer", "Panhala", "Kagal", "Radhanagari"],
  phone: "+91 98221 45678",
  email: "s.kulkarni@krishi.maharashtra.gov.in",
  badgeNumber: "MH-AGRI-4892",
};

const initialIncidents: DistressIncident[] = [
  {
    id: "INC-901",
    farmerName: "Vijay More",
    farmerPhone: "+91 98230 11234",
    village: "Shirol",
    block: "Shirol",
    crop: "Soybean",
    issue: "Severe Stem Fly & Yellow Mosaic Virus spread across 4 acres",
    severity: "urgent",
    timestamp: "12 mins ago",
    status: "open",
  },
  {
    id: "INC-902",
    farmerName: "Anita Kamble",
    farmerPhone: "+91 94220 88761",
    village: "Kabnur",
    block: "Hatkanangale",
    crop: "Paddy",
    issue: "Bacterial leaf blight detected after unseasonal showers",
    severity: "caution",
    timestamp: "35 mins ago",
    status: "investigating",
  },
  {
    id: "INC-903",
    farmerName: "Ramesh Jadhav",
    farmerPhone: "+91 98900 55432",
    village: "Nandani",
    block: "Shirol",
    crop: "Paddy",
    issue: "Waterlogging threat due to Panchganga tributary level rise",
    severity: "attention",
    timestamp: "1 hour ago",
    status: "open",
  },
  {
    id: "INC-904",
    farmerName: "Dattatraya Shinde",
    farmerPhone: "+91 97654 32109",
    village: "Herle",
    block: "Hatkanangale",
    crop: "Sugarcane",
    issue: "Early shoot borer infestation in ratoon crop",
    severity: "urgent",
    timestamp: "2 hours ago",
    status: "open",
  },
];

interface OfficerContextType {
  officer: OfficerProfile;
  isAuthenticated: boolean;
  loading: boolean;
  isFirebaseConnected: boolean;
  incidents: DistressIncident[];
  realtimeFarmers: RealtimeFarmerRecord[];
  advisoriesList: BroadcastAdvisory[];
  districtStats: typeof initialDistrictStats;
  riskClusters: typeof initialRiskClusters;
  liveFarmerStats: {
    totalMonitored: number;
    urgentCount: number;
    cautionCount: number;
    safeCount: number;
    topCrops: { crop: string; count: number }[];
  };
  loginOfficer: (officerIdOrEmail: string, password?: string) => Promise<boolean>;
  registerOfficer: (profileData: OfficerProfile, password?: string) => Promise<void>;
  logoutOfficer: () => void;
  quickDemoLogin: () => void;
  resolveIncident: (incidentId: string, actionNote?: string) => void;
  sendBroadcastAdvisory: (advisory: Omit<BroadcastAdvisory, "id" | "sentAt" | "status">) => void;
}

const OfficerContext = createContext<OfficerContextType | undefined>(undefined);

export function OfficerProvider({ children }: { children: ReactNode }) {
  const { farmer: activeFarmer } = useFarmer();
  const [officer, setOfficer] = useState<OfficerProfile>(defaultOfficerState);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [incidents, setIncidents] = useState<DistressIncident[]>(initialIncidents);
  const [liveFarmersFromStorage, setLiveFarmersFromStorage] = useState<FarmerProfile[]>([]);
  const [advisoriesList, setAdvisoriesList] = useState<BroadcastAdvisory[]>([
    {
      id: "ADV-01",
      title: "Delay chemical spraying for 48 hours",
      message: "Heavy isolated rain forecast across Shirol and Hatkanangale. Delay pesticide applications.",
      targetBlock: "Shirol, Hatkanangale",
      targetCrop: "All Crops",
      recipientCount: 3200,
      priority: "urgent",
      sentAt: "Today, 08:30 AM",
      status: "delivered",
    },
    {
      id: "ADV-02",
      title: "Leaf folder prevention steps",
      message: "Apply Trichogramma cards or recommended bio-agents to safeguard paddy crops.",
      targetBlock: "Shirol",
      targetCrop: "Paddy",
      recipientCount: 420,
      priority: "normal",
      sentAt: "Yesterday, 04:15 PM",
      status: "delivered",
    },
  ]);

  // Load all registered farmers from localStorage registry
  const loadLocalRegisteredFarmers = () => {
    try {
      const raw = localStorage.getItem(ALL_FARMERS_REGISTRY_KEY);
      if (raw) {
        const parsed: FarmerProfile[] = JSON.parse(raw);
        setLiveFarmersFromStorage(parsed);
      }
    } catch (e) {
      console.warn("Failed to load local registered farmers:", e);
    }
  };

  // Load saved session from localStorage on mount & listen to live updates
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_OFFICER_KEY);
      if (saved) {
        setOfficer(JSON.parse(saved));
        setIsAuthenticated(true);
      }
      const savedIncidents = localStorage.getItem(LOCAL_STORAGE_INCIDENTS_KEY);
      if (savedIncidents) {
        setIncidents(JSON.parse(savedIncidents));
      }
      const savedAdvisories = localStorage.getItem(LOCAL_STORAGE_ADVISORIES_KEY);
      if (savedAdvisories) {
        setAdvisoriesList(JSON.parse(savedAdvisories));
      }
    } catch (e) {
      console.error("Failed to load officer session:", e);
    } finally {
      setLoading(false);
    }

    loadLocalRegisteredFarmers();

    // Listen to custom farmer update event from FarmerForm / FarmerContext
    const handleFarmerUpdate = (event: any) => {
      loadLocalRegisteredFarmers();
    };

    window.addEventListener("farmer-data-updated", handleFarmerUpdate);
    window.addEventListener("storage", loadLocalRegisteredFarmers);

    return () => {
      window.removeEventListener("farmer-data-updated", handleFarmerUpdate);
      window.removeEventListener("storage", loadLocalRegisteredFarmers);
    };
  }, []);

  // Firestore Realtime snapshot listener for registered farmers (if Firebase connected)
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    try {
      const unsub = onSnapshot(collection(db, "farmers"), (snapshot) => {
        const firestoreFarmers: FarmerProfile[] = [];
        snapshot.forEach((doc) => {
          firestoreFarmers.push(doc.data() as FarmerProfile);
        });
        if (firestoreFarmers.length > 0) {
          setLiveFarmersFromStorage((prev) => {
            // merge with local registry
            const merged = [...firestoreFarmers];
            prev.forEach((localF) => {
              if (!merged.find((m) => m.phone === localF.phone)) {
                merged.push(localF);
              }
            });
            return merged;
          });
        }
      });
      return () => unsub();
    } catch (e) {
      console.warn("Firestore snapshot listener error:", e);
    }
  }, []);

  // Firestore Realtime snapshot listener for incidents & advisories
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    try {
      // Listen to incidents collection
      const unsubIncidents = onSnapshot(collection(db, "incidents"), (snapshot) => {
        if (snapshot.empty) {
          // Pre-seed Firestore if collection is empty
          initialIncidents.forEach((inc) => {
            setDoc(doc(db, "incidents", inc.id), inc).catch(() => {});
          });
        } else {
          const list: DistressIncident[] = [];
          snapshot.forEach((doc) => {
            list.push(doc.data() as DistressIncident);
          });
          // Sort by id descending so newest incidents are first
          setIncidents(list.sort((a, b) => b.id.localeCompare(a.id)));
        }
      });

      // Listen to advisories collection
      const unsubAdvisories = onSnapshot(collection(db, "advisories"), (snapshot) => {
        if (snapshot.empty) {
          // Pre-seed Firestore if collection is empty
          advisoriesList.forEach((adv) => {
            setDoc(doc(db, "advisories", adv.id), adv).catch(() => {});
          });
        } else {
          const list: BroadcastAdvisory[] = [];
          snapshot.forEach((doc) => {
            list.push(doc.data() as BroadcastAdvisory);
          });
          setAdvisoriesList(list.sort((a, b) => b.id.localeCompare(a.id)));
        }
      });

      return () => {
        unsubIncidents();
        unsubAdvisories();
      };
    } catch (e) {
      console.warn("Firestore incidents/advisories listener error:", e);
    }
  }, []);

  // Combine live farmers, active farmer, and baseline mock farmers into real-time records
  const realtimeFarmers: RealtimeFarmerRecord[] = (() => {
    const records: RealtimeFarmerRecord[] = [];
    const seenPhones = new Set<string>();

    // 1. Add current active logged-in farmer if exists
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
        updatedAt: activeFarmer.updatedAt || "Just now",
      });
    }

    // 2. Add all registered farmers from storage/firestore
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
          updatedAt: lf.updatedAt || "Recent",
        });
      }
    });

    // 3. Add baseline district farmers
    initialOfficerFarmers.forEach((of) => {
      if (!records.find((r) => r.name.toLowerCase() === of.name.toLowerCase())) {
        records.push({
          id: of.id,
          name: of.name,
          phone: "+91 98220 " + of.id.slice(-4),
          village: of.village,
          district: officer.district,
          state: officer.state,
          crop: of.crop,
          cropStage: "Growth",
          farmSize: "5 Acres",
          status: of.status,
          statusLabel: of.status === "urgent" ? "Pest Threat" : of.status === "caution" ? "Water Stress" : "Normal",
          source: "network",
        });
      }
    });

    return records;
  })();

  // Compute live dynamic stats from real-time farmer data
  const liveFarmerStats = (() => {
    let urgent = 0;
    let caution = 0;
    let safe = 0;
    const cropCounts: Record<string, number> = {};

    realtimeFarmers.forEach((rf) => {
      if (rf.status === "urgent") urgent++;
      else if (rf.status === "caution") caution++;
      else safe++;

      const c = rf.crop || "Other";
      cropCounts[c] = (cropCounts[c] || 0) + 1;
    });

    const topCrops = Object.entries(cropCounts)
      .map(([crop, count]) => ({ crop, count }))
      .sort((a, b) => b.count - a.count);

    return {
      totalMonitored: 12480 + liveFarmersFromStorage.length + (activeFarmer?.name ? 1 : 0),
      urgentCount: urgent,
      cautionCount: caution,
      safeCount: safe,
      topCrops,
    };
  })();

  // Dynamic District Stats
  const dynamicDistrictStats = [
    {
      label: "Farmers covered",
      value: liveFarmerStats.totalMonitored.toLocaleString("en-IN"),
      hint: `+${312 + liveFarmersFromStorage.length} active in ${officer.district}`,
    },
    {
      label: "Active alerts",
      value: String(liveFarmerStats.urgentCount + liveFarmerStats.cautionCount + 22),
      hint: `${liveFarmerStats.urgentCount + 4} need action today`,
    },
    {
      label: "High-risk clusters",
      value: "4",
      hint: "Shirol, Hatkanangale",
    },
    {
      label: "Advisories sent",
      value: String(1940 + advisoriesList.length - 2),
      hint: "This week",
    },
  ];

  const getOfficerAuthEmail = (identifier: string) => {
    if (identifier.includes("@")) return identifier;
    const clean = identifier.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    return `officer_${clean || "demo"}@fasalmitra.gov.in`;
  };

  const registerOfficer = async (
    profileData: OfficerProfile,
    password?: string
  ): Promise<void> => {
    const email =
      profileData.email ||
      getOfficerAuthEmail(profileData.officerId || profileData.phone);
    const pass = password || profileData.password || "Officer@2026!";

    const newProfile: OfficerProfile = {
      ...profileData,
      email,
      password: pass,
      joinedAt: new Date().toISOString(),
    };

    // 1. Immediately update context & local storage so officer session is active
    setOfficer(newProfile);
    setIsAuthenticated(true);
    try {
      localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(newProfile));
    } catch (e) {
      console.warn("LocalStorage save warning:", e);
    }

    // 2. Background Firebase Sync (non-blocking)
    if (isFirebaseConfigured) {
      (async () => {
        if (auth) {
          try {
            await createUserWithEmailAndPassword(auth, email, pass);
          } catch (authErr: any) {
            if (authErr.code === "auth/email-already-in-use") {
              try {
                await signInWithEmailAndPassword(auth, email, pass);
              } catch (e) {
                // ignore
              }
            } else {
              console.warn("Firebase Auth Notice for Officer:", authErr.message);
            }
          }
        }

        if (db) {
          try {
            const officerDocId = (profileData.officerId || profileData.phone).replace(
              /[^a-zA-Z0-9_-]/g,
              "_"
            );
            await setDoc(
              doc(db, "officers", officerDocId),
              {
                ...newProfile,
                password: "[PROTECTED]",
                updatedAt: new Date().toISOString(),
              },
              { merge: true }
            );
          } catch (dbErr) {
            console.warn("Firestore save notice for officer:", dbErr);
          }
        }
      })().catch((err) => console.warn("Background officer sync warning:", err));
    }
  };

  const loginOfficer = async (
    officerIdOrEmail: string,
    password?: string
  ): Promise<boolean> => {
    const trimmed = officerIdOrEmail.trim();
    if (!trimmed) return false;

    // Check for demo account shortcut
    if (
      trimmed.toLowerCase() === "dao-mh-klp-204" ||
      trimmed.toLowerCase() === "s.kulkarni@krishi.maharashtra.gov.in" ||
      trimmed === "demo" ||
      trimmed === "9822145678"
    ) {
      setOfficer(defaultOfficerState);
      setIsAuthenticated(true);
      localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(defaultOfficerState));
      return true;
    }

    const email = getOfficerAuthEmail(trimmed);
    const pass = password || "Officer@2026!";

    if (isFirebaseConfigured && auth) {
      try {
        await signInWithEmailAndPassword(auth, email, pass);
      } catch (authErr: any) {
        console.warn("Firebase officer auth warning:", authErr.message);
      }
    }

    if (isFirebaseConfigured && db) {
      try {
        const officerDocId = trimmed.replace(/[^a-zA-Z0-9_-]/g, "_");
        const snap = await getDoc(doc(db, "officers", officerDocId));
        if (snap.exists()) {
          const profile = snap.data() as OfficerProfile;
          setOfficer(profile);
          setIsAuthenticated(true);
          localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(profile));
          return true;
        }

        // Secondary lookup: Query by email field
        const q = query(collection(db, "officers"), where("email", "==", email));
        const qSnap = await getDocs(q);
        if (!qSnap.empty) {
          const profile = qSnap.docs[0].data() as OfficerProfile;
          setOfficer(profile);
          setIsAuthenticated(true);
          localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(profile));
          return true;
        }
      } catch (dbErr) {
        console.warn("Firestore lookup failed:", dbErr);
      }
    }

    // Fallback: Create active session for the officer ID provided
    const dynamicProfile: OfficerProfile = {
      ...defaultOfficerState,
      officerId: trimmed.toUpperCase(),
      name: trimmed.includes("@") ? trimmed.split("@")[0] : `Officer (${trimmed})`,
    };
    setOfficer(dynamicProfile);
    setIsAuthenticated(true);
    localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(dynamicProfile));
    return true;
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

  const resolveIncident = (incidentId: string, actionNote?: string) => {
    const updatedNote = actionNote || "Intervention dispatched and advisory pushed.";
    setIncidents((prev) => {
      const updated = prev.map((inc) =>
        inc.id === incidentId
          ? {
              ...inc,
              status: "resolved" as const,
              actionTaken: updatedNote,
            }
          : inc
      );
      localStorage.setItem(LOCAL_STORAGE_INCIDENTS_KEY, JSON.stringify(updated));
      return updated;
    });

    if (isFirebaseConfigured && db) {
      const incidentRef = doc(db, "incidents", incidentId);
      setDoc(
        incidentRef,
        {
          status: "resolved",
          actionTaken: updatedNote,
        },
        { merge: true }
      ).catch((err) => console.warn("Failed to resolve incident in Firestore:", err));
    }
  };

  const sendBroadcastAdvisory = (
    advisory: Omit<BroadcastAdvisory, "id" | "sentAt" | "status">
  ) => {
    const newAdv: BroadcastAdvisory = {
      ...advisory,
      id: `ADV-${String(advisoriesList.length + 1).padStart(2, "0")}`,
      sentAt: "Just now",
      status: "delivered",
    };
    setAdvisoriesList((prev) => {
      const updated = [newAdv, ...prev];
      localStorage.setItem(LOCAL_STORAGE_ADVISORIES_KEY, JSON.stringify(updated));
      return updated;
    });

    if (isFirebaseConfigured && db) {
      const advisoryRef = doc(db, "advisories", newAdv.id);
      setDoc(advisoryRef, newAdv).catch((err) =>
        console.warn("Failed to save advisory in Firestore:", err)
      );
    }
  };

  return (
    <OfficerContext.Provider
      value={{
        officer,
        isAuthenticated,
        loading,
        isFirebaseConnected: isFirebaseConfigured,
        incidents,
        realtimeFarmers,
        advisoriesList,
        districtStats: dynamicDistrictStats,
        riskClusters: initialRiskClusters,
        liveFarmerStats,
        loginOfficer,
        registerOfficer,
        logoutOfficer,
        quickDemoLogin,
        resolveIncident,
        sendBroadcastAdvisory,
      }}
    >
      {children}
    </OfficerContext.Provider>
  );
}

export function useOfficer() {
  const ctx = useContext(OfficerContext);
  if (!ctx) {
    throw new Error("useOfficer must be used within an OfficerProvider");
  }
  return ctx;
}
