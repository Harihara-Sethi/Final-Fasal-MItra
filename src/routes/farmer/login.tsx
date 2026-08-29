import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { MapBackground } from "@/components/MapBackground";
import { Logo } from "@/components/brand";
import { Btn, Card } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import { FarmerForm } from "@/components/FarmerForm";
import {
  Lock,
  Phone,
  UserPlus,
  LogIn,
  Eye,
  EyeOff,
  ArrowLeft,
  Sprout,
} from "lucide-react";

export const Route = createFileRoute("/farmer/login")({
  head: () => ({
    meta: [
      { title: "Farmer Portal | Fasal Mitra" },
      {
        name: "description",
        content:
          "Log in or register as a farmer to get personalized crop advice, weather alerts and market trends.",
      },
      { property: "og:title", content: "Farmer Portal | Fasal Mitra" },
      {
        property: "og:description",
        content: "Firebase authentication portal for farmers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FarmerLoginPortal,
});

export function FarmerLoginPortal() {
  // mode can be: 'choice' (initial screen), 'login', or 'signup'
  const [mode, setMode] = useState<"choice" | "login" | "signup">("choice");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { loginFarmer } = useFarmer();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const clean = phone.replace(/\D/g, "");
    if (clean.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const success = await loginFarmer(phone, password);
      if (success) {
        navigate({ to: "/farmer/home" });
      } else {
        setError("Invalid credentials. Incorrect phone number or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Failed to sign in. Please verify your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <MapBackground />
      <Card className="w-full max-w-lg shadow-2xl">
        <div className="flex justify-center pb-4 border-b border-border">
          <Logo size={42} />
        </div>

        {/* INITIAL CHOICE SCREEN */}
        {mode === "choice" && (
          <div className="mt-6 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Welcome to Fasal Mitra
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Please select how you want to proceed as a farmer
              </p>
            </div>

            <div className="grid gap-4 pt-2">
              {/* CHOICE 1: LOGIN */}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                }}
                className="group flex items-center justify-between rounded-2xl border-2 border-primary/20 bg-card p-5 text-left transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-transform group-hover:scale-110">
                    <LogIn className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-foreground">
                      Log In as Existing Farmer
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      Access your farm using 10-digit mobile & password
                    </span>
                  </div>
                </div>
                <span className="text-xl text-primary font-bold transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

              {/* CHOICE 2: SIGN UP */}
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setError(null);
                }}
                className="group flex items-center justify-between rounded-2xl border-2 border-leaf/30 bg-card p-5 text-left transition-all duration-300 hover:border-leaf hover:bg-leaf/5 hover:shadow-lg active:scale-[0.99]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf text-white shadow-md transition-transform group-hover:scale-110">
                    <Sprout className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block font-display text-base font-bold text-foreground">
                      Register as New Farmer (Sign Up)
                    </span>
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      Create your profile in 4 quick steps & start receiving
                      advice
                    </span>
                  </div>
                </div>
                <span className="text-xl text-leaf font-bold transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        )}

        {/* LOG IN VIEW */}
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
                  Farmer Log In
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Enter your registered 10-digit mobile number and password
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in">
                  ⚠️ {error}
                </div>
              )}

              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-leaf" /> Mobile Number
                  </span>
                  <span className="text-[11px] font-semibold text-primary">
                    {phone.replace(/\D/g, "").length}/10 digits
                  </span>
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Lock className="h-4 w-4 text-leaf" /> Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-12 w-full rounded-xl border border-input bg-background px-4 pr-11 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3.5 top-3 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <Btn
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 text-base"
                >
                  {loading ? "Authenticating..." : "Sign In to My Farm →"}
                </Btn>
              </div>

              <div className="pt-3 text-center border-t border-border">
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Don't have an account? Register as a New Farmer →
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SIGN UP VIEW */}
        {mode === "signup" && (
          <div className="mt-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <button
              type="button"
              onClick={() => {
                setMode("choice");
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground mb-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to choices
            </button>

            <FarmerForm
              submitButtonText="Register & Open Farm →"
              onSuccess={() => navigate({ to: "/farmer/home" })}
            />
          </div>
        )}
      </Card>
    </div>
  );
}
