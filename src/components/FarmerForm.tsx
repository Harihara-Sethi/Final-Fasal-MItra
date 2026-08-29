import { useState } from "react";
import { useFarmer, type FarmerProfile } from "@/context/FarmerContext";
import { INDIAN_STATES, DISTRICTS_BY_STATE } from "@/lib/locationData";
import { Btn } from "@/components/kit";
import {
  User,
  Phone,
  Lock,
  MapPin,
  LandPlot,
  Sprout,
  Languages,
  Check,
  ChevronRight,
  ChevronLeft,
  Eye,
  EyeOff,
  UserCheck,
} from "lucide-react";

interface FarmerFormProps {
  onSuccess?: () => void;
  submitButtonText?: string;
  className?: string;
}

const CROP_OPTIONS = [
  "Paddy",
  "Wheat",
  "Sugarcane",
  "Cotton",
  "Soybean",
  "Vegetables",
  "Maize",
  "Pulses",
  "Groundnut",
  "Mustard",
  "Millets",
  "Spices",
];

const LANGUAGE_OPTIONS = [
  "मराठी / Marathi",
  "हिन्दी / Hindi",
  "ਪੰਜਾਬੀ / Punjabi",
  "తెలుగు / Telugu",
  "தமிழ் / Tamil",
  "English",
];

const FORM_STEPS = [
  {
    id: 1,
    title: "Account Creation",
    subtitle: "Name, 10-digit mobile & password",
  },
  { id: 2, title: "Location & Land", subtitle: "State & District dropdowns" },
  {
    id: 3,
    title: "Crops & Language",
    subtitle: "Crops grown & Preferred language",
  },
];

export function FarmerForm({
  onSuccess,
  submitButtonText = "Complete Setup & Open Dashboard →",
  className = "",
}: FarmerFormProps) {
  const { registerFarmer, updateFarmerProfile } = useFarmer();
  const [currentStep, setCurrentStep] = useState(1);
  const [accountCreated, setAccountCreated] = useState(false);

  // UN-PREFILLED STARTING VALUES
  const [formData, setFormData] = useState<FarmerProfile>({
    name: "",
    phone: "",
    state: "Maharashtra",
    district: "Kolhapur",
    village: "",
    farmSize: "",
    crops: ["Paddy"],
    cropStage: "Tillering",
    language: "मराठी / Marathi",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Available districts based on selected state
  const availableDistricts = DISTRICTS_BY_STATE[formData.state] || [
    "Kolhapur",
    "Sangli",
    "Satara",
    "Pune",
  ];

  const handleStateChange = (selectedState: string) => {
    const districts = DISTRICTS_BY_STATE[selectedState] || [];
    setFormData((prev) => ({
      ...prev,
      state: selectedState,
      district: districts[0] || "",
    }));
  };

  const handleCropToggle = (crop: string) => {
    setFormData((prev) => {
      const exists = prev.crops.includes(crop);
      const updatedCrops = exists
        ? prev.crops.filter((c) => c !== crop)
        : [...prev.crops, crop];
      return { ...prev, crops: updatedCrops.length ? updatedCrops : [crop] };
    });
  };

  // STEP 1 ACCOUNT CREATION ACTION
  const handleCreateAccount = async () => {
    setError(null);

    if (!formData.name.trim()) {
      setError("Please enter farmer full name.");
      return;
    }
    const rawDigits = formData.phone.replace(/\D/g, "");
    if (rawDigits.length !== 10) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }
    if (!formData.password || formData.password.length < 4) {
      setError("Password must be at least 4 characters long.");
      return;
    }

    setSaving(true);

    try {
      await registerFarmer(formData, formData.password);
      setAccountCreated(true);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);

      // Advance to Step 2
      setCurrentStep(2);
    } catch (err: any) {
      console.error("Error creating account:", err);
      setError(err.message || "Failed to register profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleNextStep = () => {
    setError(null);
    if (currentStep === 2) {
      if (!formData.state || !formData.district) {
        setError("Please select your state and district.");
        return;
      }
    }
    if (currentStep < FORM_STEPS.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setError(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // STEP 3 FINAL SUBMISSION HANDLER
  const handleFinalSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      if (!accountCreated) {
        await registerFarmer(formData, formData.password);
      } else {
        await updateFarmerProfile(formData);
      }
      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      console.error("Error finalizing setup:", err);
      setError(err.message || "Failed to save details.");
    } finally {
      setSaving(false);
    }
  };

  const progressPercent = (currentStep / FORM_STEPS.length) * 100;

  return (
    <div className={`w-full max-w-xl mx-auto ${className}`}>
      {/* Animated Step Header & Progress Bar */}
      <div className="mb-5">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-leaf mb-2">
          <span>
            Step {currentStep} of {FORM_STEPS.length}:{" "}
            {FORM_STEPS[currentStep - 1]?.title}
          </span>
          <span>{Math.round(progressPercent)}%</span>
        </div>

        {/* Progress Bar Track */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-gradient-to-r from-leaf via-primary to-gold transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Step Indicators */}
        <div className="mt-3 flex justify-between">
          {FORM_STEPS.map((step) => {
            const active = step.id === currentStep;
            const completed = step.id < currentStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  if (step.id < currentStep && accountCreated)
                    setCurrentStep(step.id);
                }}
                className={`flex items-center gap-1.5 transition-all text-xs font-semibold ${
                  active
                    ? "text-primary scale-105 font-bold"
                    : completed
                      ? "text-leaf hover:opacity-80"
                      : "text-muted-foreground/60"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] transition-transform ${
                    active
                      ? "bg-primary text-primary-foreground shadow-md ring-2 ring-primary/30"
                      : completed
                        ? "bg-leaf text-white"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {completed ? "✓" : step.id}
                </span>
                <span className="hidden sm:inline">{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-urgent/30 bg-urgent/10 p-3 text-xs font-semibold text-urgent animate-in fade-in zoom-in-95 duration-200">
          ⚠️ {error}
        </div>
      )}

      {savedSuccess && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-safe/30 bg-safe/10 p-3 text-xs font-semibold text-safe animate-in fade-in duration-200">
          <Check className="h-4 w-4" /> Account registered successfully!
        </div>
      )}

      {/* Form Body */}
      <form onSubmit={handleFinalSubmit} className="space-y-4">
        <div className="min-h-[260px] flex flex-col justify-center">
          {/* STEP 1: Account Creation */}
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <User className="h-4 w-4 text-leaf" /> Farmer Full Name *
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter full name (e.g. Ramesh Patil)"
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-leaf" /> Mobile Number (10
                    Digits) *
                  </span>
                  <span className="text-[11px] font-semibold text-primary">
                    {formData.phone.replace(/\D/g, "").length}/10 digits
                  </span>
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={(e) => {
                    const onlyNums = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);
                    setFormData({ ...formData, phone: onlyNums });
                  }}
                  placeholder="10-digit mobile number (e.g. 9876543210)"
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 font-mono tracking-wider"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Lock className="h-4 w-4 text-leaf" /> Create Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="Set a password for your account"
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
                  type="button"
                  disabled={saving}
                  onClick={handleCreateAccount}
                  className="w-full py-3 text-base"
                >
                  {saving ? (
                    "Registering Account..."
                  ) : (
                    <>
                      <UserCheck className="h-4 w-4" /> Sign Up & Register
                      Account →
                    </>
                  )}
                </Btn>
              </div>
            </div>
          )}

          {/* STEP 2: State & District Dropdowns */}
          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div className="rounded-xl bg-safe/10 border border-safe/20 p-3 text-xs text-safe font-semibold flex items-center gap-2">
                <Check className="h-4 w-4" /> Account created! Now select your
                farm location:
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <MapPin className="h-4 w-4 text-leaf" /> Select State / UT *
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <MapPin className="h-4 w-4 text-leaf" /> Select District *
                </label>
                <select
                  value={formData.district}
                  onChange={(e) =>
                    setFormData({ ...formData, district: e.target.value })
                  }
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-semibold text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {availableDistricts.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <LandPlot className="h-4 w-4 text-leaf" /> Farm / Land Size
                  (Acres)
                </label>
                <input
                  type="text"
                  value={formData.farmSize}
                  onChange={(e) =>
                    setFormData({ ...formData, farmSize: e.target.value })
                  }
                  placeholder="e.g. 2.5 acres"
                  className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Crops & Interactive Language Selection */}
          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Sprout className="h-4 w-4 text-leaf" /> Primary Crops Grown
                </label>
                <div className="flex flex-wrap gap-2">
                  {CROP_OPTIONS.map((crop) => {
                    const active = formData.crops.includes(crop);
                    return (
                      <button
                        type="button"
                        key={crop}
                        onClick={() => handleCropToggle(crop)}
                        className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          active
                            ? "border-primary bg-primary text-primary-foreground shadow-md"
                            : "border-border bg-card text-foreground hover:bg-secondary"
                        }`}
                      >
                        {crop} {active && "✓"}
                      </button>
                    );
                  })}
                  {(() => {
                    const hasCustom = formData.crops.some((c) => !CROP_OPTIONS.includes(c));
                    const customValue = formData.crops.find((c) => !CROP_OPTIONS.includes(c)) || "";
                    const active = hasCustom;
                    return (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (hasCustom) {
                              setFormData((prev) => ({
                                ...prev,
                                crops: prev.crops.filter((c) => CROP_OPTIONS.includes(c)).length
                                  ? prev.crops.filter((c) => CROP_OPTIONS.includes(c))
                                  : ["Paddy"],
                              }));
                            } else {
                              setFormData((prev) => ({
                                ...prev,
                                crops: [...prev.crops, "Other Crop"],
                              }));
                            }
                          }}
                          className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                            active
                              ? "border-primary bg-primary text-primary-foreground shadow-md"
                              : "border-border bg-card text-foreground hover:bg-secondary"
                          }`}
                        >
                          Other {active && "✓"}
                        </button>
                        {active && (
                          <input
                            type="text"
                            placeholder="Type custom crop..."
                            value={customValue === "Other Crop" ? "" : customValue}
                            onChange={(e) => {
                              const val = e.target.value || "Other Crop";
                              setFormData((prev) => {
                                const base = prev.crops.filter((c) => CROP_OPTIONS.includes(c));
                                return {
                                  ...prev,
                                  crops: [...base, val],
                                };
                              });
                            }}
                            className="h-8 rounded-xl border border-input bg-background px-3 text-xs font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 w-36"
                          />
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Languages className="h-4 w-4 text-leaf" /> Preferred Language
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {LANGUAGE_OPTIONS.map((lang) => {
                    const active = formData.language === lang;
                    return (
                      <button
                        type="button"
                        key={lang}
                        onClick={() =>
                          setFormData({ ...formData, language: lang })
                        }
                        className={`rounded-xl border p-2.5 text-xs font-semibold text-center transition-all duration-200 active:scale-95 ${
                          active
                            ? "border-primary bg-primary text-primary-foreground shadow-md"
                            : "border-border bg-card text-foreground hover:bg-secondary"
                        }`}
                      >
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-secondary/50 p-3 text-xs text-muted-foreground space-y-1">
                <p className="font-semibold text-foreground">
                  📋 Account Summary:
                </p>
                <p>
                  • <strong>Name:</strong> {formData.name || "-"}
                </p>
                <p>
                  • <strong>Mobile:</strong> {formData.phone || "-"}
                </p>
                <p>
                  • <strong>Location:</strong> {formData.district},{" "}
                  {formData.state}
                </p>
                <p>
                  • <strong>Language:</strong> {formData.language}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons for Step 2 and Step 3 */}
        {currentStep > 1 && (
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-border">
            <Btn
              type="button"
              variant="ghost"
              onClick={handlePrevStep}
              className="px-4"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </Btn>

            {currentStep < FORM_STEPS.length ? (
              <Btn type="button" onClick={handleNextStep} className="px-6">
                Next Step <ChevronRight className="h-4 w-4" />
              </Btn>
            ) : (
              <Btn
                type="button"
                disabled={saving}
                onClick={handleFinalSubmit}
                className="px-6 shadow-md"
              >
                {saving ? "Completing Setup..." : submitButtonText}
              </Btn>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
