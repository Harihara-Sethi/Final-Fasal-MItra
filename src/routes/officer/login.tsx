import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MapBackground } from "@/components/MapBackground";
import { Logo } from "@/components/brand";
import { Btn, Card } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import { INDIAN_STATES, DISTRICTS_BY_STATE } from "@/lib/locationData";
import {
  ShieldCheck,
  UserCheck,
  Building2,
  Lock,
  Phone,
  Mail,
  MapPin,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  ArrowLeft,
  Briefcase,
  AlertTriangle,
  BadgeCheck,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/officer/login")({
  head: () => ({
    meta: [
      { title: "Agriculture Officer Portal | Fasal Mitra" },
      {
        name: "description",
        content:
          "Department of Agriculture portal for District Officers, Block Specialists and Extension Staff.",
      },
      { property: "og:title", content: "Agriculture Officer Command Portal" },
      {
        property: "og:description",
        content: "Secure officer authentication for real-time district crop surveillance and farmer distress mitigation.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: OfficerLoginPortal,
});

export function OfficerLoginPortal() {
  const [mode, setMode] = useState<"choice" | "login" | "signup">("choice");

  // Login form state
  const [officerId, setOfficerId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Signup form state
  const [name, setName] = useState("");
  const [signupOfficerId, setSignupOfficerId] = useState("");
  const [designation, setDesignation] = useState("District Agriculture Officer");
  const [department, setDepartment] = useState("Department of Agriculture & Farmers Welfare");
  const [state, setState] = useState("Maharashtra");
  const [district, setDistrict] = useState("Kolhapur");
  const [blocks, setBlocks] = useState("Shirol, Hatkanangale, Karveer, Panhala");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // Available districts based on selected state
  const availableDistricts = DISTRICTS_BY_STATE[state] || [
    "Kolhapur",
    "Sangli",
    "Satara",
    "Pune",
  ];

  const handleStateChange = (newState: string) => {
    setState(newState);
    const districts = DISTRICTS_BY_STATE[newState] || [];
    const firstDistrict = districts[0] || "";
    setDistrict(firstDistrict);
    setBlocks(`${firstDistrict} Central, ${firstDistrict} North, ${firstDistrict} South`);
  };

  const handleDistrictChange = (newDistrict: string) => {
    setDistrict(newDistrict);
    if (newDistrict === "Kolhapur") {
      setBlocks("Shirol, Hatkanangale, Karveer, Panhala");
    } else {
      setBlocks(`${newDistrict} Block 1, ${newDistrict} Block 2, ${newDistrict} East`);
    }
  };

  const { loginOfficer, registerOfficer, quickDemoLogin } = useOfficer();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e: React.FormEvent) => {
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
      const success = await loginOfficer(officerId, password);
      if (success) {
        navigate({ to: "/officer/dashboard" }).catch(() => {
          window.location.href = "/officer/dashboard";
        });
      } else {
        setError(
          "Invalid officer credentials. Please check your Officer ID and password."
        );
      }
    } catch (err) {
      console.error("Officer login error:", err);
      setError("Unable to authenticate officer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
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
    if (cleanPhone.length > 10 && cleanPhone.startsWith("91")) {
      cleanPhone = cleanPhone.slice(2);
    } else if (cleanPhone.length > 10 && cleanPhone.startsWith("0")) {
      cleanPhone = cleanPhone.slice(1);
    }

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
      const assignedBlocksList = blocks
        .split(",")
        .map((b) => b.trim())
        .filter(Boolean);

      await registerOfficer(
        {
          name: name.trim(),
          officerId: signupOfficerId.trim().toUpperCase(),
          designation,
          department,
          state,
          district,
          assignedBlocks:
            assignedBlocksList.length > 0 ? assignedBlocksList : [district],
          phone: `+91 ${cleanPhone}`,
          email: email.trim(),
          badgeNumber: `AGRI-${signupOfficerId.trim().slice(-4).toUpperCase()}`,
        },
        signupPassword
      );

      navigate({ to: "/officer/dashboard" }).catch(() => {
        window.location.href = "/officer/dashboard";
      });
    } catch (err: any) {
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

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <MapBackground />
      <Card className="w-full max-w-xl shadow-2xl border-border/80 bg-card/95 backdrop-blur-md">
        <div className="flex flex-col items-center pb-4 border-b border-border text-center">
          <Logo size={42} />
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
            <Building2 className="h-3.5 w-3.5" /> Department of Agriculture · Official Portal
          </div>
        </div>

        {/* CHOICE SCREEN */}
        {mode === "choice" && (
          <div className="mt-6 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Agriculture Officer Portal
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Surveillance, risk cluster detection, and real-time advisory dispatch
              </p>
            </div>

            <div className="grid gap-4 pt-1">
              {/* CHOICE 1: OFFICER LOGIN */}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                }}
                className="group flex items-center justify-between rounded-2xl border-2 border-gold/40 bg-card p-5 text-left transition-all duration-300 hover:border-gold hover:bg-gold/5 hover:shadow-lg active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-grad text-accent-foreground shadow-md transition-transform group-hover:scale-110">
                    <LogIn className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-foreground">
                      Sign In as Existing Officer
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      Use Official Officer ID / Email & password
                    </span>
                  </div>
                </div>
                <span className="text-xl text-gold font-bold transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

              {/* CHOICE 2: OFFICER SIGNUP */}
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError(null);
                }}
                className="group flex items-center justify-between rounded-2xl border-2 border-primary/30 bg-card p-5 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-110">
                    <UserPlus className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-foreground">
                      Register as New Agriculture Officer
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      Register official credentials, designation & jurisdiction blocks
                    </span>
                  </div>
                </div>
                <span className="text-xl text-primary font-bold transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>

            {/* QUICK DEMO ACCESS FOR REVIEW / JUDGES */}
            <div className="rounded-2xl border border-dashed border-border bg-secondary/50 p-4 text-left">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-gold" /> Demo Access (1-Click)
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Sign in immediately as <strong>Dr. S. Kulkarni</strong> (District Agriculture Officer, Kolhapur)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleQuickDemo}
                  className="rounded-xl bg-gold-grad px-4 py-2 text-xs font-bold text-accent-foreground shadow-sm hover:brightness-105 transition-all shrink-0"
                >
                  Quick Demo Login
                </button>
              </div>
            </div>
          </div>
        )}

        {/* OFFICER LOGIN VIEW */}
        {mode === "login" && (
          <div className="mt-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <button
              type="button"
              onClick={() => {
                setMode("choice");
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to choices
            </button>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="text-center mb-4">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Officer Sign In
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Enter your official Govt ID or email and credentials
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gold" /> Officer ID / Official Email
                  </span>
                </label>
                <input
                  type="text"
                  value={officerId}
                  onChange={(e) => setOfficerId(e.target.value)}
                  placeholder="e.g. DAO-MH-KLP-204 or s.kulkarni@krishi.gov.in"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-gold" /> Password
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <Btn
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold-grad text-accent-foreground font-bold py-3.5 shadow-md hover:brightness-105"
                >
                  {loading ? "Authenticating Officer..." : "Sign In to Officer Command Center"}
                </Btn>
              </div>

              <div className="flex items-center justify-between pt-3 text-xs text-muted-foreground border-t border-border">
                <span>Need an officer account?</span>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setError(null);
                  }}
                  className="font-bold text-gold hover:underline"
                >
                  Register as New Officer
                </button>
              </div>
            </form>
          </div>
        )}

        {/* OFFICER SIGN UP VIEW */}
        {mode === "signup" && (
          <div className="mt-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <button
              type="button"
              onClick={() => {
                setMode("choice");
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to choices
            </button>

            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              <div className="text-center mb-3">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Officer Registration
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Set up your Agriculture Department surveillance credentials
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Full Name & Title
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Rajesh Shinde"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Officer / Employee ID
                  </label>
                  <input
                    type="text"
                    value={signupOfficerId}
                    onChange={(e) => setSignupOfficerId(e.target.value)}
                    placeholder="e.g. DAO-MH-KLP-501"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary uppercase"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Designation / Role
                  </label>
                  <select
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="District Agriculture Officer">District Agriculture Officer (DAO)</option>
                    <option value="Sub-Divisional Agriculture Officer">Sub-Divisional Agriculture Officer (SDAO)</option>
                    <option value="Taluka Agriculture Officer">Taluka Agriculture Officer (TAO)</option>
                    <option value="KVK Agronomist / Plant Pathologist">KVK Agronomist / Plant Pathologist</option>
                    <option value="Agriculture Assistant / Field Extension">Agriculture Assistant / Field Extension</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Department
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    State (Select State / UT)
                  </label>
                  <select
                    value={state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Assigned District
                  </label>
                  <select
                    value={district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    {availableDistricts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Jurisdiction Blocks (Comma separated)
                </label>
                <input
                  type="text"
                  value={blocks}
                  onChange={(e) => setBlocks(e.target.value)}
                  placeholder="e.g. Shirol, Hatkanangale, Karveer, Panhala"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Official Mobile No.
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Official Email ID
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@krishi.gov.in"
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Create Password
                </label>
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div className="pt-2">
                <Btn
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-primary-foreground font-bold py-3.5 shadow-md hover:brightness-110"
                >
                  {loading ? "Creating Officer Profile..." : "Register & Open Officer Dashboard"}
                </Btn>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground border-t border-border">
                <span>Already have an officer ID?</span>
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setError(null);
                  }}
                  className="font-bold text-primary hover:underline"
                >
                  Sign In
                </button>
              </div>
            </form>
          </div>
        )}
      </Card>
    </div>
  );
}
