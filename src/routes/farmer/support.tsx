import { createFileRoute } from "@tanstack/react-router";
import { FarmerShell } from "@/components/AppShell";
import { Btn, Card } from "@/components/kit";
import { supportContacts } from "@/lib/mock";

export const Route = createFileRoute("/farmer/support")({
  head: () => ({
    meta: [
      { title: "Local Support | Fasal Mitra" },
      {
        name: "description",
        content:
          "People and places near you that can help — agriculture officers, taluka offices and farmer support centres.",
      },
      { property: "og:title", content: "Local Support | Fasal Mitra" },
      {
        property: "og:description",
        content: "Real people near your village who can help today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Support,
});

function Support() {
  return (
    <FarmerShell
      title="🏢 People and Places That Can Help"
      subtitle="Support near your village"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {supportContacts.map((c) => (
          <Card key={c.name} interactive>
            <h3 className="font-display text-lg font-bold text-foreground">
              {c.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-leaf">{c.person}</p>
            <p className="mt-2 text-sm text-muted-foreground">{c.detail}</p>
            <Btn className="mt-4">{c.action}</Btn>
          </Card>
        ))}
      </div>

      <Card className="mt-5">
        <h3 className="font-display text-lg font-bold text-foreground">
          Schemes you may qualify for
        </h3>
        <div className="mt-4 space-y-3 text-sm">
          {[
            "PM-KISAN income support — next instalment in September",
            "Crop insurance (PMFBY) — registration closes 30th",
            "Drip irrigation subsidy — 55% for small farmers",
          ].map((s) => (
            <p
              key={s}
              className="rounded-xl bg-secondary/60 px-4 py-3 font-medium text-foreground"
            >
              📜 {s}
            </p>
          ))}
        </div>
      </Card>
    </FarmerShell>
  );
}
