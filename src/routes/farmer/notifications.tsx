import { createFileRoute } from "@tanstack/react-router";
import { FarmerShell } from "@/components/AppShell";
import { Card } from "@/components/kit";
import { notifications } from "@/lib/mock";

export const Route = createFileRoute("/farmer/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications | Fasal Mitra" },
      {
        name: "description",
        content:
          "Urgent warnings, crop updates, market moves and support news, grouped so nothing important is missed.",
      },
      { property: "og:title", content: "Notifications | Fasal Mitra" },
      {
        property: "og:description",
        content: "Grouped alerts: urgent, crop, market and support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Notifications,
});

function Notifications() {
  return (
    <FarmerShell
      title="Notifications"
      subtitle="Only what matters to your farm"
    >
      <div className="space-y-4">
        {notifications.map((n) => (
          <Card
            key={n.text}
            className="flex flex-wrap items-start justify-between gap-3"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                {n.group}
              </p>
              <p className="mt-2 font-semibold text-foreground">{n.text}</p>
            </div>
            <span className="text-xs text-muted-foreground">{n.time}</span>
          </Card>
        ))}
      </div>
    </FarmerShell>
  );
}
