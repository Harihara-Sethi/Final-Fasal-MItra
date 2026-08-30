import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Sprout,
  TriangleAlert,
  HeartHandshake,
} from "lucide-react";
import { MapBackground } from "@/components/MapBackground";
import { Logo } from "@/components/brand";
import { Card, SectionTitle } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import { translate } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fasal Mitra — Smart Crop Advisory & Farmer Early Warning" },
      {
        name: "description",
        content:
          "Fasal Mitra turns weather, crop, market and risk signals into simple next best actions for Indian farmers — in their own language.",
      },
      { property: "og:title", content: "Fasal Mitra — Har Kisan Ka Saath" },
      {
        property: "og:description",
        content:
          "From information to action. From warning to prevention. Crop advisory and distress early-warning for Indian farmers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const pillars = [
  {
    icon: Sprout,
    title: "Smart Advice",
    body: "Personalized recommendations built from your crop, stage, soil and weather — not generic tips.",
  },
  {
    icon: TriangleAlert,
    title: "Early Warning",
    body: "Detect pest, weather and price risks early, while there is still time to prevent the loss.",
  },
  {
    icon: HeartHandshake,
    title: "Timely Support",
    body: "Connect farmers to officers, schemes and help centres the moment distress signals appear.",
  },
];

const steps = [
  "Tell us about your farm",
  "We understand your crop and conditions",
  "Receive personalized advice",
  "Get early warnings before problems become severe",
];

function Landing() {
  const { farmer, updateFarmerProfile } = useFarmer();
  const lang = farmer.language || "English";

  return (
    <div className="min-h-screen">
      <MapBackground />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 lg:px-8">
        <div className="flex items-center gap-6">
          <Logo />
          {/* Language selector dropdown */}
          <div className="relative">
            <select
              value={lang}
              onChange={(e) => updateFarmerProfile({ language: e.target.value })}
              className="rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
            >
              <option value="English">English</option>
              <option value="मराठी / Marathi">मराठी / Marathi</option>
              <option value="हिन्दी / Hindi">हिन्दी / Hindi</option>
              <option value="ਪੰਜਾਬੀ / Punjabi">ਪੰਜਾਬੀ / Punjabi</option>
              <option value="తెలుగు / Telugu">తెలుగు / Telugu</option>
              <option value="தமிழ் / Tamil">தமிழ் / Tamil</option>
              <option value="ଓଡ଼ିଆ / Odia">ଓଡ଼ିଆ / Odia</option>
            </select>
          </div>
        </div>
      </header>

      <section className="mx-auto flex flex-col items-center text-center max-w-4xl px-4 pb-16 pt-8 lg:px-8 lg:pt-16">
        <span className="inline-flex items-center rounded-full border border-leaf/30 bg-leaf/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-leaf">
          {translate("From information to action", lang)}
        </span>
        <h1 className="mt-6 font-display text-4xl leading-[1.12] font-bold text-foreground sm:text-5xl lg:text-6xl max-w-3xl">
          {translate("Your Farm. Your Language.", lang)}{" "}
          <span className="text-gradient-leaf">{translate("The Right Decision", lang)}</span> {translate("at the Right Time.", lang)}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          {translate("Fasal Mitra combines crop intelligence, weather insights, market trends and early-risk detection to help farmers take the right action before problems become losses.", lang)}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/farmer/onboarding"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:brightness-110 active:scale-95"
          >
            {translate("Continue as Farmer", lang)} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/officer/login"
            className="inline-flex items-center gap-2 rounded-xl bg-gold-grad px-8 py-4 text-sm font-bold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:brightness-105 active:scale-95"
          >
            {translate("Continue as Agriculture Officer", lang)}
          </Link>
        </div>
        <p className="mt-6 text-sm font-medium text-muted-foreground">
          {translate("🎙️ Voice support · 🌐 Regional languages · 📶 Works on low network", lang)}
        </p>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 lg:px-8">
        <SectionTitle
          eyebrow={translate("Three pillars", lang)}
          title={translate("Advise. Alert. Support.", lang)}
          subtitle={translate("Every signal is translated into a next best action a farmer can actually take today.", lang)}
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <Card key={p.title} interactive>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{translate(p.title, lang)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{translate(p.body, lang)}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-20 lg:px-8">
        <div className="surface overflow-hidden p-0">
          <div className="bg-hero px-6 py-10 sm:px-10">
            <h2 className="font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
              {translate("How it works", lang)}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-primary-foreground/80">
              {translate("Four simple steps, then Fasal Mitra keeps watching your farm for you.", lang)}
            </p>
          </div>
          <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step} className="bg-card p-6">
                <span className="font-display text-3xl font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {translate(step, lang)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer className="border-t border-border/70 bg-card/60">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 lg:px-8">
          <Logo size={38} />
          <p className="text-xs text-muted-foreground">
            {translate("From Warning to Prevention · Prototype experience", lang)}
          </p>
        </div>
      </footer>
    </div>
  );
}
