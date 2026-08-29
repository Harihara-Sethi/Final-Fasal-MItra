import { createFileRoute } from "@tanstack/react-router";
import { FarmerShell } from "@/components/AppShell";
import { Btn, Card, Stat, StatusPill } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import { translate } from "@/lib/i18n";

export const Route = createFileRoute("/farmer/farm")({
  head: () => ({
    meta: [
      { title: "My Farm | Fasal Mitra" },
      {
        name: "description",
        content:
          "All your crops, stages, sowing dates and health checks in one place, with the next action for each plot.",
      },
      { property: "og:title", content: "My Farm | Fasal Mitra" },
      {
        property: "og:description",
        content: "Crop cards, stages and next checks for your land.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyFarm,
});

function MyFarm() {
  const { farmer } = useFarmer();
  const lang = farmer.language;

  const cropsList =
    farmer.crops && farmer.crops.length > 0 ? farmer.crops : ["Paddy"];
  const locationLabel =
    farmer.district && farmer.state
      ? `${farmer.district}, ${farmer.state}`
      : farmer.village || "Fasal Mitra Farm";

  return (
    <FarmerShell title={translate("My Farm", lang)} subtitle={locationLabel}>
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label={translate("Land Size", lang)}
          value={farmer.farmSize || "2.4 acres"}
          hint="Registered Land"
        />
        <Stat
          label={translate("Primary Crops", lang)}
          value={String(cropsList.length)}
          hint={cropsList.join(", ")}
        />
        <Stat
          label="Current Season"
          value="Kharif"
          hint="Active Growing Season"
        />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {cropsList.map((cropName) => (
          <Card key={cropName} interactive>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {cropName}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {farmer.farmSize || "2.4 acres"} plot ·{" "}
                  {farmer.district || "Main Farm"}
                </p>
              </div>
              <StatusPill status="safe">Good Health</StatusPill>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-secondary/60 p-3">
                <dt className="text-xs text-muted-foreground">
                  {translate("Crop Stage", lang)}
                </dt>
                <dd className="font-semibold text-foreground">
                  {farmer.cropStage || "Tillering"}
                </dd>
              </div>
              <div className="rounded-xl bg-secondary/60 p-3">
                <dt className="text-xs text-muted-foreground">Next Check</dt>
                <dd className="font-semibold text-foreground">Tomorrow 8 AM</dd>
              </div>
            </dl>
            <div className="mt-4 flex gap-3">
              <Btn>Update stage</Btn>
              <Btn variant="outline">Check health</Btn>
            </div>
          </Card>
        ))}
      </div>
    </FarmerShell>
  );
}
