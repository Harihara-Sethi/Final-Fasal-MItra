import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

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

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
        <p className="mt-4 text-sm font-medium text-muted-foreground">Redirecting to government schemes...</p>
      </div>
    </div>
  );
}
