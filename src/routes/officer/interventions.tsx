import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { OfficerShell } from "@/components/AppShell";
import { Card, Btn } from "@/components/kit";
import { useOfficer } from "@/context/OfficerContext";
import { interventions as initialInterventions } from "@/lib/mock";
import {
  ClipboardList,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  Plus,
} from "lucide-react";

export const Route = createFileRoute("/officer/interventions")({
  head: () => ({
    meta: [{ title: "Field Interventions · Officer Command" }],
  }),
  component: OfficerInterventionsPage,
});

export function OfficerInterventionsPage() {
  const { officer } = useOfficer();
  const [interventionsList, setInterventionsList] = useState(initialInterventions);
  const [newTitle, setNewTitle] = useState("");
  const [newOwner, setNewOwner] = useState("Field team A");
  const [newDue, setNewDue] = useState("Tomorrow");
  const [showAdd, setShowAdd] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    setInterventionsList([
      {
        title: newTitle,
        owner: newOwner,
        due: newDue,
        state: "Planned",
      },
      ...interventionsList,
    ]);
    setNewTitle("");
    setShowAdd(false);
  };

  return (
    <OfficerShell
      title="Field Team Deployments & Ground Interventions"
      subtitle={`${officer.district} DISTRICT ACTION PLAN`}
    >
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            Coordinating on-ground field extension supervisors, soil testing vans, and subsidy camps
          </p>
          <Btn
            onClick={() => setShowAdd(!showAdd)}
            className="bg-primary text-primary-foreground text-xs"
          >
            <Plus className="h-4 w-4" /> Schedule Intervention
          </Btn>
        </div>

        {showAdd && (
          <Card className="p-4 border-primary/40 animate-in fade-in">
            <form onSubmit={handleAdd} className="space-y-3">
              <h3 className="font-display text-sm font-bold text-foreground">
                New Ground Task / Intervention
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Task title (e.g. Soil sampling in Shirol)"
                  className="rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  required
                />
                <input
                  type="text"
                  value={newOwner}
                  onChange={(e) => setNewOwner(e.target.value)}
                  placeholder="Assignee (e.g. Taluka Office)"
                  className="rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  required
                />
                <input
                  type="text"
                  value={newDue}
                  onChange={(e) => setNewDue(e.target.value)}
                  placeholder="Schedule (e.g. 29 Aug)"
                  className="rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground focus:outline-none"
                  required
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="rounded-xl border border-border px-3 py-1.5 text-xs text-muted-foreground"
                >
                  Cancel
                </button>
                <Btn type="submit" className="text-xs py-1.5 px-4">
                  Confirm Schedule
                </Btn>
              </div>
            </form>
          </Card>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interventionsList.map((item, idx) => (
            <Card key={idx} className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                    {item.state}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {item.due}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Assigned to: <strong>{item.owner}</strong>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border flex justify-between items-center text-xs">
                <span className="text-leaf font-bold">● Active Protocol</span>
                <button className="font-semibold text-primary hover:underline">
                  Update Status →
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </OfficerShell>
  );
}
