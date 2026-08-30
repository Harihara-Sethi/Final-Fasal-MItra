import { createFileRoute } from "@tanstack/react-router";
import { FarmerLoginPortal } from "@/components/FarmerLoginPortal";

export const Route = createFileRoute("/farmer/onboarding")({
  head: () => ({
    meta: [
      { title: "Set Up Your Farm | Fasal Mitra" },
      {
        name: "description",
        content:
          "Register or log in to get personalized crop advice, weather alerts and market trends for your farm.",
      },
      { property: "og:title", content: "Set Up Your Farm | Fasal Mitra" },
      {
        property: "og:description",
        content: "A short, friendly registration & login portal for farmers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});

function Onboarding() {
  return <FarmerLoginPortal />;
}
