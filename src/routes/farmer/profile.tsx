import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FarmerShell } from "@/components/AppShell";
import { Card, Stat, Btn } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import { FarmerForm } from "@/components/FarmerForm";
import { User, Edit3, X, Languages } from "lucide-react";
import { translate } from "@/lib/i18n";

export const Route = createFileRoute("/farmer/profile")({
  head: () => ({
    meta: [
      { title: "Farmer Profile | Fasal Mitra" },
      {
        name: "description",
        content:
          "Your language, village, land details and accessibility settings.",
      },
      { property: "og:title", content: "Farmer Profile | Fasal Mitra" },
      {
        property: "og:description",
        content: "Language, land and accessibility preferences.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profile,
});

function Toggle({ label, hint }: { label: string; hint: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className="flex w-full items-center justify-between gap-4 rounded-xl bg-secondary/60 px-4 py-3 text-left transition hover:bg-secondary"
    >
      <span>
        <span className="block font-semibold text-foreground">{label}</span>
        <span className="block text-xs text-muted-foreground">{hint}</span>
      </span>
      <span
        className={`h-6 w-11 rounded-full p-0.5 transition-colors ${on ? "bg-primary" : "bg-muted"}`}
      >
        <span
          className={`block h-5 w-5 rounded-full bg-card transition-transform ${on ? "translate-x-5" : ""}`}
        />
      </span>
    </button>
  );
}

const SUPPORTED_LANGUAGES = [
  "मराठी / Marathi",
  "हिन्दी / Hindi",
  "ਪੰਜਾਬੀ / Punjabi",
  "తెలుగు / Telugu",
  "தமிழ் / Tamil",
  "ଓଡ଼ିଆ / Odia",
  "English",
];

function Profile() {
  const { farmer, updateFarmerProfile } = useFarmer();
  const lang = farmer.language;
  const [editing, setEditing] = useState(false);

  const handleQuickLanguageSwitch = async (newLang: string) => {
    await updateFarmerProfile({ language: newLang });
  };

  return (
    <FarmerShell
      title={farmer.name || translate("Profile", lang)}
      subtitle={farmer.village || "Fasal Mitra"}
    >
      {/* Quick Language Switch Bar */}
      <Card className="mb-6 border-primary/20 bg-gradient-to-r from-primary/5 via-gold/5 to-primary/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-leaf">
            <Languages className="h-4 w-4" /> {translate("Language", lang)}:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SUPPORTED_LANGUAGES.map((l) => {
              const active = farmer.language === l;
              return (
                <button
                  key={l}
                  onClick={() => handleQuickLanguageSwitch(l)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm font-bold"
                      : "bg-card text-foreground hover:bg-secondary border border-border"
                  }`}
                >
                  {l}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Top Banner with Edit Action */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card/60 p-4 sm:p-5 backdrop-blur-sm shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">
              {farmer.name}
            </h2>
            <p className="text-xs text-muted-foreground">
              {farmer.village} • {farmer.phone}
            </p>
          </div>
        </div>

        <Btn
          variant={editing ? "outline" : "primary"}
          onClick={() => setEditing((prev) => !prev)}
          className="text-xs py-2 px-4"
        >
          {editing ? (
            <>
              <X className="h-4 w-4" /> {translate("Cancel Editing", lang)}
            </>
          ) : (
            <>
              <Edit3 className="h-4 w-4" />{" "}
              {translate("Edit Profile Details", lang)}
            </>
          )}
        </Btn>
      </div>

      {/* Edit Form Panel (if toggled) */}
      {editing ? (
        <Card className="mb-6 border-2 border-primary/30 animate-in fade-in zoom-in-95 duration-200">
          <div className="mb-4 border-b border-border pb-3">
            <h3 className="font-display text-lg font-bold text-foreground">
              {translate("Edit Profile Details", lang)}
            </h3>
          </div>
          <FarmerForm
            onSuccess={() => setEditing(false)}
            submitButtonText="Save Updated Details"
          />
        </Card>
      ) : null}

      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label={translate("Language", lang)} value={farmer.language} />
        <Stat
          label={translate("Land Size", lang)}
          value={farmer.farmSize || "2.4 acres"}
        />
        <Stat label={translate("Phone Number", lang)} value={farmer.phone} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Stat
          label={translate("Primary Crops", lang)}
          value={farmer.crops ? farmer.crops.join(", ") : "Paddy"}
        />
        <Stat
          label={translate("Crop Stage", lang)}
          value={farmer.cropStage || "Tillering"}
        />
      </div>

      {/* Accessibility Settings Card */}
      <Card className="mt-5">
        <h3 className="font-display text-lg font-bold text-foreground">
          {translate("Accessibility settings", lang)}
        </h3>
        <div className="mt-4 space-y-3">
          <Toggle
            label="Simple explanation mode"
            hint="Shorter sentences, bigger text, more icons"
          />
          <Toggle
            label="Voice first"
            hint="Read every advice out loud automatically"
          />
          <Toggle
            label="Low network mode"
            hint="Load text only and keep the last advice offline"
          />
        </div>
      </Card>
    </FarmerShell>
  );
}
