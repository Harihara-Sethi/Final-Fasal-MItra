import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OfficerShell } from "@/components/AppShell";
import { Card, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import {
  Megaphone,
  Send,
  CheckCircle2,
  Users,
  Radio,
  Clock,
  Filter,
} from "lucide-react";

export const Route = createFileRoute("/officer/advisories")({
  head: () => ({
    meta: [{ title: "Broadcast Advisories · Officer Command" }],
  }),
  component: OfficerAdvisoriesPage,
});

export function OfficerAdvisoriesPage() {
  const { officer, advisoriesList, sendBroadcastAdvisory } = useOfficer();

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [block, setBlock] = useState("All Blocks");
  const [crop, setCrop] = useState("All Crops");
  const [priority, setPriority] = useState<"normal" | "urgent" | "critical">("urgent");
  const [successNotice, setSuccessNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    sendBroadcastAdvisory({
      title,
      message,
      targetBlock: block,
      targetCrop: crop,
      recipientCount: block === "All Blocks" ? 12480 : 3200,
      priority,
    });

    setTitle("");
    setMessage("");
    setSuccessNotice(true);
    setTimeout(() => setSuccessNotice(false), 4000);
  };

  return (
    <OfficerShell
      title="Broadcast Advisories & Early Warnings"
      subtitle="DIRECT SMS & VOICE DISPATCH TO FARMERS"
    >
      <div className="space-y-6">
        {successNotice && (
          <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4" />
            Advisory dispatched successfully! Pushed to registered farmers in target blocks.
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* ADVISORY COMPOSER */}
          <Card className="p-6 lg:col-span-1 border-gold/40">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <Megaphone className="h-5 w-5 text-gold" />
              <h2 className="font-display text-base font-bold text-foreground">
                Compose New Advisory
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Title / Subject
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Stem borer outbreak alert"
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Target Block
                </label>
                <select
                  value={block}
                  onChange={(e) => setBlock(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                >
                  <option value="All Blocks">All Blocks ({officer.district})</option>
                  <option value="Shirol">Shirol</option>
                  <option value="Hatkanangale">Hatkanangale</option>
                  <option value="Karveer">Karveer</option>
                  <option value="Panhala">Panhala</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Target Crop
                </label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                >
                  <option value="All Crops">All Crops</option>
                  <option value="Paddy">Paddy</option>
                  <option value="Sugarcane">Sugarcane</option>
                  <option value="Soybean">Soybean</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Action Advisory Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Clear instructions for the farmer..."
                  className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
                  required
                />
              </div>

              <Btn
                type="submit"
                className="w-full bg-gold-grad text-accent-foreground font-bold py-2.5 shadow-md"
              >
                <Send className="h-4 w-4" /> Push Advisory Now
              </Btn>
            </form>
          </Card>

          {/* ADVISORIES LOG & REACH METRICS */}
          <Card className="p-6 lg:col-span-2">
            <h2 className="font-display text-base font-bold text-foreground border-b border-border pb-3">
              Broadcast Log ({advisoriesList.length} Dispatched)
            </h2>

            <div className="mt-4 space-y-3.5">
              {advisoriesList.map((adv) => (
                <div
                  key={adv.id}
                  className="rounded-2xl border border-border bg-card p-4 hover:border-border/80 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-bold text-foreground">
                        {adv.title}
                      </span>
                      <span className="rounded bg-gold/20 px-2 py-0.5 font-mono text-[10px] font-bold text-gold">
                        {adv.id}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {adv.sentAt}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-foreground/90 leading-relaxed">
                    {adv.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2 text-xs text-muted-foreground">
                    <span>
                      🎯 Jurisdiction: <strong>{adv.targetBlock}</strong> · Crop:{" "}
                      <strong>{adv.targetCrop}</strong>
                    </span>
                    <span className="font-bold text-leaf">
                      ✓ {adv.recipientCount} Farmers Delivered
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </OfficerShell>
  );
}
