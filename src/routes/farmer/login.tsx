import { createFileRoute } from "@tanstack/react-router";
import { FarmerLoginPortal } from "@/components/FarmerLoginPortal";

export const Route = createFileRoute("/farmer/login")({
  head: () => ({
    meta: [
      { title: "Farmer Portal | Fasal Mitra" },
      {
        name: "description",
        content:
          "Log in or register as a farmer to get personalized crop advice, weather alerts and market trends.",
      },
      { property: "og:title", content: "Farmer Portal | Fasal Mitra" },
      {
        property: "og:description",
        content: "Firebase authentication portal for farmers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FarmerLoginPortal,
});
