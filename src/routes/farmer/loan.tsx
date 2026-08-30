import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { FarmerShell } from "@/components/AppShell";
import { Btn, Card, Stat } from "@/components/kit";
import { useFarmer } from "@/context/FarmerContext";
import { translate } from "@/lib/i18n";
import { Landmark, Calendar, Percent, Coins, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/farmer/loan")({
  head: () => ({
    meta: [
      { title: "Loan Tracker & Planner | Fasal Mitra" },
      {
        name: "description",
        content: "Track your crop loans, calculate monthly EMIs, list payment due dates, and assess repayment feasibility.",
      },
      { property: "og:title", content: "Loan Tracker & Planner | Fasal Mitra" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LoanPlanner,
});

interface DueDateItem {
  installment: number;
  date: string;
  amount: number;
}

interface LoanDetails {
  amount: number;
  duration: number;
  interestRate: number;
  startDate: string;
  monthlyEMI: number;
  totalInterest: number;
  totalPayable: number;
}

function LoanPlanner() {
  const { farmer } = useFarmer();
  const lang = farmer.language;

  // Initialize from localStorage or default empty values
  const [amount, setAmount] = useState<number>(50000);
  const [duration, setDuration] = useState<number>(12);
  const [interestRate, setInterestRate] = useState<number>(4); // default 4% (e.g. Kisan Credit Card rate)
  const [startDate, setStartDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0] || "";
  });

  const [activeLoan, setActiveLoan] = useState<LoanDetails | null>(null);
  const [dueDates, setDueDates] = useState<DueDateItem[]>([]);

  // Load existing loan from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("fasal_farmer_loan");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setActiveLoan(parsed);
        setAmount(parsed.amount);
        setDuration(parsed.duration);
        setInterestRate(parsed.interestRate);
        setStartDate(parsed.startDate);
        
        // Calculate due dates for the active loan
        const dates = calculateDueDatesList(parsed.startDate, parsed.duration, parsed.monthlyEMI);
        setDueDates(dates);
      } catch (e) {
        console.error("Error reading saved loan:", e);
      }
    }
  }, []);

  const calculateDueDatesList = (start: string, months: number, emi: number): DueDateItem[] => {
    const list: DueDateItem[] = [];
    const baseDate = new Date(start);
    if (isNaN(baseDate.getTime())) return [];

    for (let i = 1; i <= months; i++) {
      const dueDate = new Date(baseDate);
      dueDate.setMonth(baseDate.getMonth() + i);
      list.push({
        installment: i,
        date: dueDate.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        amount: Math.round(emi),
      });
    }
    return list;
  };

  const handleCalculateAndSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (amount <= 0 || duration <= 0 || interestRate < 0 || !startDate) {
      toast.error("Please enter valid loan details.");
      return;
    }

    // Monthly interest rate
    const r = interestRate / 12 / 100;
    let emi = 0;
    
    if (r === 0) {
      emi = amount / duration;
    } else {
      // Standard EMI formula: P * r * (1+r)^n / ((1+r)^n - 1)
      emi = (amount * r * Math.pow(1 + r, duration)) / (Math.pow(1 + r, duration) - 1);
    }

    const totalPayable = emi * duration;
    const totalInterest = totalPayable - amount;

    const loanDetails: LoanDetails = {
      amount,
      duration,
      interestRate,
      startDate,
      monthlyEMI: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable),
    };

    // Save to LocalStorage
    localStorage.setItem("fasal_farmer_loan", JSON.stringify(loanDetails));
    
    // Save state
    setActiveLoan(loanDetails);
    
    // Calculate due dates
    const dates = calculateDueDatesList(startDate, duration, emi);
    setDueDates(dates);

    toast.success("Loan details calculated and saved successfully!");
  };

  const handleClearLoan = () => {
    localStorage.removeItem("fasal_farmer_loan");
    setActiveLoan(null);
    setDueDates([]);
    setAmount(50000);
    setDuration(12);
    setInterestRate(4);
    toast.success("Loan details cleared.");
  };

  return (
    <FarmerShell
      title={translate("Loan Management", lang)}
      subtitle={translate("Track crop credit, interest, and monthly installments", lang)}
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1.9fr]">
        {/* Form panel */}
        <Card className="h-fit">
          <div className="flex items-center gap-2 mb-4 border-b border-border pb-3">
            <Landmark className="h-5 w-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-foreground">
              {translate("Loan Inputs", lang)}
            </h3>
          </div>

          <form onSubmit={handleCalculateAndSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                {translate("Total Loan Amount (₹)", lang)}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground text-sm font-semibold">
                  ₹
                </span>
                <input
                  type="number"
                  required
                  min="1000"
                  max="10000000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="h-11 w-full rounded-xl border border-input bg-background pl-7 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g. 50000"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  {translate("Duration (months)", lang)}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <input
                    type="number"
                    required
                    min="1"
                    max="120"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                    placeholder="e.g. 12"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                  {translate("Interest Rate (% p.a.)", lang)}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-muted-foreground">
                    <Percent className="h-4 w-4" />
                  </span>
                  <input
                    type="number"
                    required
                    step="0.1"
                    min="0"
                    max="50"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                    placeholder="e.g. 4.0"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
                {translate("Loan Starting Date", lang)}
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="pt-2 flex gap-3">
              <Btn type="submit" className="flex-1">
                <Coins className="h-4 w-4" /> {translate("Calculate & Save", lang)}
              </Btn>
              {activeLoan && (
                <button
                  type="button"
                  onClick={handleClearLoan}
                  className="rounded-xl border border-destructive/20 bg-destructive/5 hover:bg-destructive/10 text-destructive text-xs px-3 font-semibold transition-all"
                >
                  {translate("Clear", lang)}
                </button>
              )}
            </div>
          </form>
        </Card>

        {/* Results panel */}
        <div className="space-y-5">
          {activeLoan ? (
            <>
              {/* Summary stat cards */}
              <div className="grid gap-4 sm:grid-cols-3">
                <Stat
                  label={translate("Monthly EMI", lang)}
                  value={`₹${activeLoan.monthlyEMI.toLocaleString("en-IN")}`}
                  hint={translate("Per month installment", lang)}
                />
                <Stat
                  label={translate("Total Interest", lang)}
                  value={`₹${activeLoan.totalInterest.toLocaleString("en-IN")}`}
                  hint={`${activeLoan.interestRate}% interest p.a.`}
                />
                <Stat
                  label={translate("Total Repayable", lang)}
                  value={`₹${activeLoan.totalPayable.toLocaleString("en-IN")}`}
                  hint={translate("Principal + Interest", lang)}
                />
              </div>

              {/* Installment due dates */}
              <Card>
                <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
                  <h3 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    {translate("Repayment Due Dates", lang)}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {translate("Active Plan", lang)}
                  </span>
                </div>

                <div className="max-h-[300px] overflow-y-auto pr-1 space-y-2">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground uppercase font-bold tracking-wider">
                        <th className="py-2.5 pl-2">{translate("Installment", lang)}</th>
                        <th className="py-2.5">{translate("Due Date", lang)}</th>
                        <th className="py-2.5 pr-2 text-right">{translate("Due Amount", lang)}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {dueDates.map((item) => (
                        <tr key={item.installment} className="hover:bg-secondary/30 transition-colors">
                          <td className="py-3 pl-2 font-semibold text-foreground">
                            #{item.installment}
                          </td>
                          <td className="py-3 font-medium text-muted-foreground">
                            {item.date}
                          </td>
                          <td className="py-3 pr-2 text-right font-bold text-foreground">
                            ₹{item.amount.toLocaleString("en-IN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed text-muted-foreground flex items-start gap-2">
                  <span className="text-sm">💡</span>
                  <p>
                    <strong>{translate("Distress Impact", lang)}:</strong> {translate("This loan will be evaluated in your Distress Level score. If local mandi prices drop, the difficulty in paying monthly EMI will elevate your distress indicator to ensure timely intervention alerts.", lang)}
                  </p>
                </div>
              </Card>
            </>
          ) : (
            <Card className="flex flex-col items-center justify-center text-center py-16">
              <Landmark className="h-12 w-12 text-muted-foreground/40 mb-3 animate-pulse" />
              <h3 className="font-display text-lg font-bold text-foreground">
                {translate("No Active Loan Recorded", lang)}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-sm">
                Enter your total borrowing details on the left form to calculate your monthly due dates and save your active loan profile.
              </p>
            </Card>
          )}
        </div>
      </div>
    </FarmerShell>
  );
}
