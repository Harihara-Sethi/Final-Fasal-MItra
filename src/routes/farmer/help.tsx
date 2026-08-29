import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { GovtSchemesPage } from "./schemes";

export const Route = createFileRoute("/farmer/help")({
  head: () => ({
    meta: [
      { title: "Government Schemes & Subsidies | Fasal Mitra" },
      {
        name: "description",
        content: "Personalized government agricultural subsidies and PM-KISAN, PMFBY schemes.",
      },
    ],
  }),
  component: HelpRedirect,
});

function HelpRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/farmer/schemes" }).catch(() => {});
  }, [navigate]);

  return <GovtSchemesPage />;
}
