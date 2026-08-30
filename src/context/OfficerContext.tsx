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
const LOCAL_STORAGE_INCIDENTS_KEY = "fasal_mitra_officer_real_incidents";
const LOCAL_STORAGE_ADVISORIES_KEY = "fasal_mitra_officer_real_advisories";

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
  const [incidents, setIncidents] = useState<DistressIncident[]>([]);
  const [liveFarmersFromStorage, setLiveFarmersFromStorage] = useState<FarmerProfile[]>([]);
  const [advisoriesList, setAdvisoriesList] = useState<BroadcastAdvisory[]>([]);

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
        const parsed: DistressIncident[] = JSON.parse(savedIncidents);
        const cleanParsed = parsed.filter((inc) => 
          !["INC-901", "INC-902", "INC-903", "INC-904", "INC-2041", "INC-900"].includes(inc.id) &&
          !["dattatraya shinde", "ramesh jadhav", "anita kamble", "vijay more", "ananda patil"].includes(inc.farmerName?.toLowerCase())
        );
        setIncidents(cleanParsed);
      }
      const savedAdvisories = localStorage.getItem(LOCAL_STORAGE_ADVISORIES_KEY);
      if (savedAdvisories) {
        const parsedAdv: BroadcastAdvisory[] = JSON.parse(savedAdvisories);
        const cleanAdv = parsedAdv.filter((adv) => 
          !["ADV-01", "ADV-02", "ADV-03", "ADV-04"].includes(adv.id)
        );
        setAdvisoriesList(cleanAdv);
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
      }, (error) => {
        console.warn("Firestore snapshot listener failed for 'farmers' collection (using Local Storage fallback):", error.message);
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
        const list: DistressIncident[] = [];
        snapshot.forEach((doc) => {
          list.push(doc.data() as DistressIncident);
        });
        
        // Filter out mock incidents
        const cleanList = list.filter((inc) => 
          !["INC-901", "INC-902", "INC-903", "INC-904", "INC-2041", "INC-900"].includes(inc.id) &&
          !["dattatraya shinde", "ramesh jadhav", "anita kamble", "vijay more", "ananda patil"].includes(inc.farmerName?.toLowerCase())
        );

        // Sort by id descending so newest incidents are first
        setIncidents(cleanList.sort((a, b) => b.id.localeCompare(a.id)));
      }, (error) => {
        console.warn("Firestore snapshot listener failed for 'incidents' collection (using Local Storage fallback):", error.message);
      });

      // Listen to advisories collection
      const unsubAdvisories = onSnapshot(collection(db, "advisories"), (snapshot) => {
        const list: BroadcastAdvisory[] = [];
        snapshot.forEach((doc) => {
          list.push(doc.data() as BroadcastAdvisory);
        });

        // Filter out mock advisories
        const cleanAdv = list.filter((adv) => 
          !["ADV-01", "ADV-02", "ADV-03", "ADV-04"].includes(adv.id)
        );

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

    // 3. (REMOVED baseline mock farmers)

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
      totalMonitored: realtimeFarmers.length,
      urgentCount: urgent,
      cautionCount: caution,
      safeCount: safe,
      topCrops,
    };
  })();

  // Dynamic District Stats
  const dynamicDistrictStats = (() => {
    const activeIncidentsCount = incidents.filter((i) => i.status !== "resolved").length;
    const urgentCount = incidents.filter((i) => i.status === "urgent" && i.status !== "resolved").length;
    
    // Compute unique villages with active threats
    const activeVillages = new Set(
      incidents.filter((i) => i.status !== "resolved").map((i) => i.village)
    );

    return [
      {
        label: "Farmers covered",
        value: String(liveFarmerStats.totalMonitored),
        hint: `${liveFarmersFromStorage.length} live database records`,
      },
      {
        label: "Active alerts",
        value: String(activeIncidentsCount),
        hint: `${urgentCount} marked urgent priority`,
      },
      {
        label: "High-risk clusters",
        value: String(activeVillages.size),
        hint: Array.from(activeVillages).slice(0, 2).join(", ") || "None currently",
      },
      {
        label: "Advisories sent",
        value: String(advisoriesList.length),
        hint: "Broadcasted to district",
      },
    ];
  })();

  // Dynamic Risk Clusters derived from active Ground Incidents
  const dynamicRiskClusters = (() => {
    const clustersMap: Record<string, { area: string; driver: string; status: "urgent" | "caution" | "safe"; farmers: number }> = {};

    incidents.filter((inc) => inc.status !== "resolved").forEach((inc) => {
      const location = inc.block || inc.village || "Unknown Block";
      if (!clustersMap[location]) {
        clustersMap[location] = {
          area: `${location} Outbreak`,
          driver: `${inc.issue.slice(0, 32)}... (${inc.crop})`,
          status: inc.severity || "caution",
          farmers: 1,
        };
      } else {
        clustersMap[location].farmers++;
        if (inc.severity === "urgent") {
          clustersMap[location].status = "urgent";
        }
      }
    });

    return Object.values(clustersMap);
  })();

  const getOfficerAuthEmail = (identifier: string) => {
    if (identifier.includes("@")) return identifier;
    
    const digits = identifier.replace(/\D/g, "");
    let clean = "";
    if (digits.length === 10) {
      clean = digits;
    } else if (digits.length === 12 && digits.startsWith("91")) {
      clean = digits.slice(2);
    } else {
      clean = identifier.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    }
    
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
      
      // Save to all officers registry for offline/local verification
      const raw = localStorage.getItem("fasal_officers_registry");
      const list = raw ? JSON.parse(raw) : [];
      if (!list.find((o: any) => o.email === newProfile.email || o.officerId === newProfile.officerId)) {
        list.push(newProfile);
        localStorage.setItem("fasal_officers_registry", JSON.stringify(list));
      }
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

    // Try Local Registry Fallback for registered accounts
    try {
      const raw = localStorage.getItem("fasal_officers_registry");
      const list = raw ? JSON.parse(raw) : [];
      const match = list.find(
        (o: any) =>
          o.officerId?.toLowerCase() === trimmed.toLowerCase() ||
          o.email?.toLowerCase() === email.toLowerCase() ||
          o.phone?.replace(/\D/g, "") === trimmed.replace(/\D/g, "")
      );
      if (match) {
        setOfficer(match);
        setIsAuthenticated(true);
        localStorage.setItem(LOCAL_STORAGE_OFFICER_KEY, JSON.stringify(match));
        return true;
      }
    } catch (e) {
      console.warn("Local officers registry lookup failed:", e);
    }

    // Reject unknown accounts - no fallback sign-in allowed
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
        riskClusters: dynamicRiskClusters,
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
