import { createFileRoute } from "@tanstack/react-router";
import { FarmerShell } from "@/components/AppShell";
import { ActionList, Card } from "@/components/kit";
import { todayPlan } from "@/lib/mock";

export const Route = createFileRoute("/farmer/today")({
  head: () => ({
    meta: [
      { title: "Today's Plan | Fasal Mitra" },
      {
        name: "description",
        content:
          "A simple morning, afternoon and evening plan for your farm, built from weather, crop stage and local signals.",
      },
      { property: "og:title", content: "Today's Plan | Fasal Mitra" },
      {
        property: "og:description",
        content: "Morning to evening farm actions, ordered by priority.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Today,
});

function Today() {
  const blocks = [
    { label: "🌅 Morning", items: todayPlan.morning },
    { label: "☀️ Afternoon", items: todayPlan.afternoon },
    { label: "🌇 Evening", items: todayPlan.evening },
  ];
  return (
    <FarmerShell title="Today's Plan" subtitle="Ordered by what matters most">
      <div className="grid gap-5 lg:grid-cols-3">
        {blocks.map((b) => (
          <Card key={b.label}>
            <h3 className="font-display text-lg font-bold text-foreground">
              {b.label}
            </h3>
            <div className="mt-4">
              <ActionList items={b.items} />
            </div>
          </Card>
        ))}
      </div>
    </FarmerShell>
  );
}
