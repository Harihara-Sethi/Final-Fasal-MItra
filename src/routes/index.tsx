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
  const [showAction, setShowAction] = useState(true);

  return (
    <div className="min-h-screen">
      <MapBackground />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 lg:px-8">
        <Logo />
        <nav className="flex items-center gap-2">
          <Link
            to="/farmer/home"
            className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary sm:inline-flex"
          >
            Farmer app
          </Link>
          <Link
            to="/officer/dashboard"
            className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
          >
            Officer view
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-16">
        <div>
          <span className="inline-flex items-center rounded-full border border-leaf/30 bg-leaf/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-leaf">
            From information to action
          </span>
          <h1 className="mt-5 font-display text-4xl leading-[1.08] font-bold text-foreground sm:text-5xl lg:text-6xl">
            Your Farm. Your Language.{" "}
            <span className="text-gradient-leaf">The Right Decision</span> at
            the Right Time.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Fasal Mitra combines crop intelligence, weather insights, market
            trends and early-risk detection to help farmers take the right
            action before problems become losses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/farmer/onboarding"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:brightness-110"
            >
              Continue as Farmer <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/officer/login"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-grad px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-[var(--shadow-soft)] transition hover:brightness-105"
            >
              Continue as Agriculture Officer
            </Link>
          </div>
          <p className="mt-5 text-sm font-medium text-muted-foreground">
            🎙️ Voice support · 🌐 Regional languages · 📶 Works on low network
          </p>
        </div>

        <Card className="animate-float bg-card/90 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Same data, two worlds
            </p>
            <button
              onClick={() => setShowAction((v) => !v)}
              className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground hover:bg-secondary"
            >
              {showAction ? "See raw data" : "See Fasal Mitra"}
            </button>
          </div>

          {showAction ? (
            <div className="mt-5 space-y-3">
              <p className="font-display text-lg font-bold text-foreground">
                🌧️ Rain is expected tomorrow.
              </p>
              {[
                "❌ Avoid spraying pesticides",
                "💧 Skip unnecessary irrigation",
                "🌾 Protect harvested crops",
              ].map((line) => (
                <p
                  key={line}
                  className="rounded-xl bg-secondary/70 px-4 py-3 text-sm font-semibold text-foreground"
                >
                  {line}
                </p>
              ))}
              <p className="pt-1 text-xs font-semibold text-leaf">
                What is happening → Why it matters → What to do next
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <p className="font-display text-lg font-bold text-muted-foreground">
                Traditional information
              </p>
              <p className="rounded-xl bg-muted px-4 py-3 font-mono text-sm text-muted-foreground">
                Rainfall probability: 70%
              </p>
              <p className="rounded-xl bg-muted px-4 py-3 font-mono text-sm text-muted-foreground">
                Humidity: 85%
              </p>
              <p className="pt-1 text-xs font-semibold text-muted-foreground">
                Numbers alone don't save a harvest.
              </p>
            </div>
          )}
        </Card>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 lg:px-8">
        <SectionTitle
          eyebrow="Three pillars"
          title="Advise. Alert. Support."
          subtitle="Every signal is translated into a next best action a farmer can actually take today."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <Card key={p.title} interactive>
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-20 lg:px-8">
        <div className="surface overflow-hidden p-0">
          <div className="bg-hero px-6 py-10 sm:px-10">
            <h2 className="font-display text-2xl font-bold text-primary-foreground sm:text-3xl">
              How it works
            </h2>
            <p className="mt-2 max-w-xl text-sm text-primary-foreground/80">
              Four simple steps, then Fasal Mitra keeps watching your farm for
              you.
            </p>
          </div>
          <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step} className="bg-card p-6">
                <span className="font-display text-3xl font-bold text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground">
                  {step}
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
            From Warning to Prevention · Prototype experience
          </p>
        </div>
      </footer>
    </div>
  );
}
