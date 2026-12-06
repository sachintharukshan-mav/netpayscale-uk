"use client";

import React, { useState, useMemo } from "react";
import nhsData from "@/data/nhs_afc_2026.json";
import { calculateNHSPay } from "@/lib/calculator";
import { formatCurrency } from "@/lib/formatters";
import { ShareBreakdownButton } from "@/components/ShareBreakdownButton";

const SMP_WEEKLY_RATE_2026 = 194.32; // 2026/27 Statutory Maternity Pay weekly flat rate (£842.05/calendar mo)
const LEL_WEEKLY_2026 = 129; // 2026/27 UK Lower Earnings Limit (£129/wk)

type ContractMode = "single" | "two-employers" | "same-trust-bank";

export default function MaternityCalculatorClient() {
  const [contractMode, setContractMode] = useState<ContractMode>("single");
  const [band, setBand] = useState<string>("Band 5");
  const [stepIndex, setStepIndex] = useState<number>(1);
  const [hcasZone, setHcasZone] = useState<"standard" | "inner-london" | "outer-london" | "fringe">("standard");
  const [contractedHours, setContractedHours] = useState<number>(37.5);
  const [paymentMode, setPaymentMode] = useState<"phased" | "spread-39" | "spread-52">("phased");
  const [qualifiesForOmp, setQualifiesForOmp] = useState<boolean>(true);

  // 2-Jobs / Dual-Contract inputs
  const [job2WeeklyEarnings, setJob2WeeklyEarnings] = useState<number>(240);
  const [job2QualifiesSmp, setJob2QualifiesSmp] = useState<boolean>(true);
  const [job2AlsoNhsOmp, setJob2AlsoNhsOmp] = useState<boolean>(false);
  const [bankWeeklyRelevantPeriod, setBankWeeklyRelevantPeriod] = useState<number>(210);

  const selectedBandObj = useMemo(
    () => nhsData.bands.find((b) => b.band === band) || nhsData.bands[3],
    [band]
  );

  const safeStepIndex = Math.min(stepIndex, selectedBandObj.points.length - 1);

  const baseResult = useMemo(
    () =>
      calculateNHSPay({
        band,
        stepIndex: safeStepIndex,
        hcasZone,
        contractedHours,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      }),
    [band, safeStepIndex, hcasZone, contractedHours]
  );

  const maternityBreakdown = useMemo(() => {
    const baseAwe = baseResult.grossPay.weekly;

    // Mode 3: Same NHS Trust (Substantive + Bank aggregated NI) boosts single-employer AWE
    const effectiveJob1Awe =
      contractMode === "same-trust-bank" ? baseAwe + bankWeeklyRelevantPeriod : baseAwe;

    const job1QualifiesLel = effectiveJob1Awe >= LEL_WEEKLY_2026;
    const job1SmpFlat = job1QualifiesLel ? Math.min(SMP_WEEKLY_RATE_2026, effectiveJob1Awe * 0.9) : 0;

    let j1W1to8 = 0;
    let j1W9to26 = 0;
    let j1W27to39 = 0;

    if (qualifiesForOmp) {
      j1W1to8 = effectiveJob1Awe;
      j1W9to26 = Math.min(effectiveJob1Awe, effectiveJob1Awe * 0.5 + job1SmpFlat);
      j1W27to39 = job1SmpFlat;
    } else if (job1QualifiesLel) {
      j1W1to8 = (6 * (effectiveJob1Awe * 0.9) + 2 * job1SmpFlat) / 8;
      j1W9to26 = job1SmpFlat;
      j1W27to39 = job1SmpFlat;
    }

    // Mode 2: Second Separate Employer (independent Class 1 NI -> independent SMP / OMP!)
    const job2MeetsLel =
      contractMode === "two-employers" && job2QualifiesSmp && job2WeeklyEarnings >= LEL_WEEKLY_2026;
    const job2SmpFlat = job2MeetsLel ? Math.min(SMP_WEEKLY_RATE_2026, job2WeeklyEarnings * 0.9) : 0;

    let j2W1to8 = 0;
    let j2W9to26 = 0;
    let j2W27to39 = 0;
    let job2TotalGross = 0;

    if (contractMode === "two-employers") {
      if (job2AlsoNhsOmp) {
        j2W1to8 = job2WeeklyEarnings;
        j2W9to26 = Math.min(job2WeeklyEarnings, job2WeeklyEarnings * 0.5 + job2SmpFlat);
        j2W27to39 = job2SmpFlat;
      } else if (job2MeetsLel) {
        j2W1to8 = (6 * (job2WeeklyEarnings * 0.9) + 2 * job2SmpFlat) / 8;
        j2W9to26 = job2SmpFlat;
        j2W27to39 = job2SmpFlat;
      }
      job2TotalGross = j2W1to8 * 8 + j2W9to26 * 18 + j2W27to39 * 13;
    }

    // Compare Same-Trust Bank boost vs no-bank baseline
    const baseOnlyW1to8 = qualifiesForOmp ? baseAwe : (6 * baseAwe * 0.9 + 2 * Math.min(SMP_WEEKLY_RATE_2026, baseAwe * 0.9)) / 8;
    const baseOnlyW9to26 = qualifiesForOmp ? Math.min(baseAwe, baseAwe * 0.5 + Math.min(SMP_WEEKLY_RATE_2026, baseAwe * 0.9)) : Math.min(SMP_WEEKLY_RATE_2026, baseAwe * 0.9);
    const baseOnlyW27to39 = Math.min(SMP_WEEKLY_RATE_2026, baseAwe * 0.9);
    const baseOnlyTotalGross = baseOnlyW1to8 * 8 + baseOnlyW9to26 * 18 + baseOnlyW27to39 * 13;

    const weeks1to8Weekly = j1W1to8 + j2W1to8;
    const weeks9to26Weekly = j1W9to26 + j2W9to26;
    const weeks27to39Weekly = j1W27to39 + j2W27to39;
    const weeks40to52Weekly = 0;

    const total52WeekGross =
      weeks1to8Weekly * 8 +
      weeks9to26Weekly * 18 +
      weeks27to39Weekly * 13 +
      weeks40to52Weekly * 13;

    const bankBoostExtraGross =
      contractMode === "same-trust-bank" ? Math.max(0, total52WeekGross - baseOnlyTotalGross) : 0;

    // Estimate annual tax, NI, and pension on the 52-week maternity gross
    const pensionRate = baseResult.pensionContribution.annual / baseResult.grossPay.annual;
    const job1TotalGross = j1W1to8 * 8 + j1W9to26 * 18 + j1W27to39 * 13;
    const pensionableMaternity = job1TotalGross + (job2AlsoNhsOmp ? job2TotalGross : 0);
    const annualPension = pensionableMaternity * pensionRate;
    const taxableMaternity = Math.max(0, total52WeekGross - annualPension - 12570);
    const annualTax =
      taxableMaternity <= 37700
        ? taxableMaternity * 0.2
        : 37700 * 0.2 + (taxableMaternity - 37700) * 0.4;
    const niableMaternity = Math.max(0, total52WeekGross - 12570);
    const annualNi =
      niableMaternity <= 37700
        ? niableMaternity * 0.08
        : 37700 * 0.08 + (niableMaternity - 37700) * 0.02;

    const total52WeekNet = total52WeekGross - annualPension - annualTax - annualNi;
    const netRetentionRatio = total52WeekGross > 0 ? total52WeekNet / total52WeekGross : 0.85;

    return {
      awe: effectiveJob1Awe,
      baseAwe,
      job1SmpFlat,
      job2SmpFlat,
      job2MeetsLel,
      job2TotalGross,
      bankBoostExtraGross,
      combinedWeeklySmp: job1SmpFlat + job2SmpFlat,
      phases: [
        {
          title: qualifiesForOmp
            ? contractMode === "two-employers"
              ? "Weeks 1–8: Job 1 Full Pay + Job 2 Mat Pay"
              : "Weeks 1–8 (8 Weeks): 100% Full NHS Pay"
            : "Weeks 1–6 (6 Weeks): 90% Statutory Pay",
          weeks: qualifiesForOmp ? 8 : 6,
          weeklyGross: weeks1to8Weekly,
          monthlyGross: weeks1to8Weekly * (52 / 12),
          monthlyNet: weeks1to8Weekly * (52 / 12) * netRetentionRatio,
          badge: "Phase 1",
        },
        {
          title: qualifiesForOmp
            ? contractMode === "two-employers"
              ? "Weeks 9–26: Job 1 Half + Dual SMP"
              : "Weeks 9–26 (18 Weeks): 50% Half Pay + SMP (£194.32/wk)"
            : "Weeks 7–26 (20 Weeks): Flat Rate SMP (£194.32/wk)",
          weeks: qualifiesForOmp ? 18 : 20,
          weeklyGross: weeks9to26Weekly,
          monthlyGross: weeks9to26Weekly * (52 / 12),
          monthlyNet: weeks9to26Weekly * (52 / 12) * netRetentionRatio,
          badge: contractMode === "two-employers" && job2MeetsLel ? "Dual SMP" : "Half + SMP",
        },
        {
          title:
            contractMode === "two-employers" && job2MeetsLel
              ? "Weeks 27–39 (13 Weeks): Dual Statutory Maternity Pay (2× SMP)"
              : "Weeks 27–39 (13 Weeks): Statutory Maternity Pay (£194.32/wk)",
          weeks: 13,
          weeklyGross: weeks27to39Weekly,
          monthlyGross: weeks27to39Weekly * (52 / 12),
          monthlyNet: weeks27to39Weekly * (52 / 12) * netRetentionRatio,
          badge: contractMode === "two-employers" && job2MeetsLel ? "2× SMP" : "SMP Only",
        },
        {
          title: "Weeks 40–52 (13 Weeks): Unpaid Additional Maternity Leave",
          weeks: 13,
          weeklyGross: 0,
          monthlyGross: 0,
          monthlyNet: 0,
          badge: "Unpaid",
        },
      ],
      total52WeekGross,
      total52WeekNet,
      spread39MonthlyNet: total52WeekNet / 9,
      spread52MonthlyNet: total52WeekNet / 12,
      spread39MonthlyGross: total52WeekGross / 9,
      spread52MonthlyGross: total52WeekGross / 12,
    };
  }, [
    baseResult,
    qualifiesForOmp,
    contractMode,
    job2WeeklyEarnings,
    job2QualifiesSmp,
    job2AlsoNhsOmp,
    bankWeeklyRelevantPeriod,
  ]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Controls */}
      <div className="lg:col-span-7 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="border-b border-zinc-100 pb-3">
          <h2 className="text-base sm:text-lg font-bold text-zinc-950">
            1. Configure Your NHS Contract &amp; Maternity Schedule
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            2026/27 Agenda for Change Section 15 OMP &amp; Statutory Maternity Pay (£194.32/wk • LEL £129/wk)
          </p>
        </div>

        {/* Single Job vs 2-Jobs Mode Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-800 block">
            Employment Arrangement (1 Job vs. 2 Jobs Mode)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: "single", label: "Single NHS Job", sub: "1 substantive contract" },
              { id: "two-employers", label: "2 Jobs (2 Employers)", sub: "Dual SMP up to £388.64/wk" },
              { id: "same-trust-bank", label: "Substantive + NHS Bank", sub: "Same Trust AWE boost" },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setContractMode(mode.id as ContractMode)}
                className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                  contractMode === mode.id
                    ? "border-[#005EB8] bg-blue-50/70 ring-1 ring-[#005EB8]"
                    : "border-zinc-200 bg-zinc-50/50 hover:bg-zinc-100"
                }`}
              >
                <span className="text-xs font-bold text-zinc-950 block">{mode.label}</span>
                <span className="text-[10px] text-zinc-500 block mt-0.5">{mode.sub}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Band Selector */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-800 block">
            {contractMode === "single" ? "Agenda for Change Pay Band" : "Job 1 (Primary NHS Post) Pay Band"}
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
            {nhsData.bands.map((b) => (
              <button
                key={b.band}
                type="button"
                onClick={() => {
                  setBand(b.band);
                  setStepIndex(0);
                }}
                className={`rounded-lg py-2 text-xs font-mono font-bold transition-all cursor-pointer ${
                  band === b.band
                    ? "bg-[#005EB8] text-white shadow-xs"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {b.band.replace("Band ", "B")}
              </button>
            ))}
          </div>
        </div>

        {/* Experience Step & Region */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="mat-step" className="text-xs font-semibold text-zinc-800 block">
              Pay Step Point
            </label>
            <select
              id="mat-step"
              value={safeStepIndex}
              onChange={(e) => setStepIndex(Number(e.target.value))}
              className="w-full h-10 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-900"
            >
              {selectedBandObj.points.map((pt, idx) => (
                <option key={pt.step} value={idx}>
                  {pt.step} ({formatCurrency(pt.annualSalary)}/yr)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mat-hcas" className="text-xs font-semibold text-zinc-800 block">
              London Weighting (HCAS Zone)
            </label>
            <select
              id="mat-hcas"
              value={hcasZone}
              onChange={(e) => setHcasZone(e.target.value as "standard" | "inner-london" | "outer-london" | "fringe")}
              className="w-full h-10 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-900"
            >
              <option value="standard">National Standard (0% HCAS)</option>
              <option value="inner-london">Inner London (+20% HCAS)</option>
              <option value="outer-london">Outer London (+15% HCAS)</option>
              <option value="fringe">London Fringe (+5% HCAS)</option>
            </select>
          </div>
        </div>

        {/* Hours & Qualification */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-800 block">
              Job 1 Contracted Hours / Week: <span className="font-mono text-[#005EB8]">{contractedHours}h</span>
            </label>
            <div className="flex flex-wrap gap-1.5">
              {[37.5, 34.5, 30, 22.5, 18.75].map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => setContractedHours(h)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-mono font-semibold cursor-pointer ${
                    contractedHours === h
                      ? "bg-zinc-900 text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  }`}
                >
                  {h}h
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mat-qual" className="text-xs font-semibold text-zinc-800 block">
              Job 1 NHS Continuous Service
            </label>
            <select
              id="mat-qual"
              value={qualifiesForOmp ? "omp" : "smp"}
              onChange={(e) => setQualifiesForOmp(e.target.value === "omp")}
              className="w-full h-10 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-900"
            >
              <option value="omp">12+ Months NHS Service (Full OMP + SMP)</option>
              <option value="smp">Under 12 Months NHS Service (SMP Only)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Panel for 2 Separate Employers */}
        {contractMode === "two-employers" && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-amber-950">
                Job 2 Settings (Separate PAYE Employer / Second NHS Trust)
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono font-bold ${
                  maternityBreakdown.job2MeetsLel
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {maternityBreakdown.job2MeetsLel
                  ? "Qualifies for 2nd SMP (£194.32/wk)"
                  : `Below £${LEL_WEEKLY_2026}/wk LEL`}
              </span>
            </div>
            <div>
              <label htmlFor="job2-weekly" className="font-semibold text-zinc-800 block mb-1">
                Job 2 Average Weekly Gross Earnings (Weeks 17–25):{" "}
                <span className="font-mono text-[#005EB8]">£{job2WeeklyEarnings}/wk</span>
              </label>
              <input
                id="job2-weekly"
                type="range"
                min={50}
                max={900}
                step={10}
                value={job2WeeklyEarnings}
                onChange={(e) => setJob2WeeklyEarnings(Number(e.target.value))}
                className="w-full accent-[#005EB8]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-center gap-2 rounded-lg bg-white border border-amber-200/80 px-3 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={job2QualifiesSmp}
                  onChange={(e) => setJob2QualifiesSmp(e.target.checked)}
                  className="accent-[#005EB8] w-4 h-4"
                />
                <span className="font-medium text-zinc-800">26+ wks service at Job 2 by Wk 25</span>
              </label>
              <label className="flex items-center gap-2 rounded-lg bg-white border border-amber-200/80 px-3 py-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={job2AlsoNhsOmp}
                  onChange={(e) => setJob2AlsoNhsOmp(e.target.checked)}
                  className="accent-[#005EB8] w-4 h-4"
                />
                <span className="font-medium text-zinc-800">Job 2 is also substantive NHS (OMP)</span>
              </label>
            </div>
            <p className="text-[11px] text-amber-900 leading-relaxed">
              <strong>Dual MATB1 Rule:</strong> Submit a certified copy of your MATB1 form to BOTH employers by Week 25. Combined flat-rate SMP can reach{" "}
              <strong>{formatCurrency(maternityBreakdown.combinedWeeklySmp, true)}/week</strong> (
              <strong>{formatCurrency((maternityBreakdown.combinedWeeklySmp * 52) / 12, true)}/month</strong>).
            </p>
          </div>
        )}

        {/* Dynamic Panel for Same-Trust Substantive + NHS Staff Bank */}
        {contractMode === "same-trust-bank" && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-blue-950">
                NHS Staff Bank Shifts (Same Trust — Weeks 17 to 25 Relevant Period)
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-800">
                +{formatCurrency(Math.round(maternityBreakdown.bankBoostExtraGross))} Extra Gross
              </span>
            </div>
            <div>
              <label htmlFor="bank-weekly" className="font-semibold text-zinc-800 block mb-1">
                Average Extra Bank Pay Per Week in Weeks 17–25:{" "}
                <span className="font-mono text-[#005EB8]">+£{bankWeeklyRelevantPeriod}/wk</span>
              </label>
              <input
                id="bank-weekly"
                type="range"
                min={0}
                max={600}
                step={15}
                value={bankWeeklyRelevantPeriod}
                onChange={(e) => setBankWeeklyRelevantPeriod(Number(e.target.value))}
                className="w-full accent-[#005EB8]"
              />
            </div>
            <p className="text-[11px] text-zinc-700 leading-relaxed">
              Where the same NHS Trust aggregates Class 1 NI across your substantive and Bank assignments, you receive one SMP entitlement (£194.32/wk), but extra Bank shifts paid during the <strong>8-week calculation window (Weeks 17–25)</strong> lift your Average Weekly Earnings from{" "}
              <strong>{formatCurrency(maternityBreakdown.baseAwe, true)}/wk</strong> to{" "}
              <strong>{formatCurrency(maternityBreakdown.awe, true)}/wk</strong>—boosting Weeks 1–8 and Weeks 9–26 pay by{" "}
              <strong>+{formatCurrency(Math.round(maternityBreakdown.bankBoostExtraGross))} gross</strong>.
            </p>
          </div>
        )}

        {/* Equalised Spread Toggle */}
        <div className="space-y-2 pt-2 border-t border-zinc-100">
          <label className="text-xs font-semibold text-zinc-800 block">
            ESR Payslip Payment Schedule Option
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: "phased", label: "Standard Phased", sub: "8w Full → 18w Half → 13w SMP" },
              { id: "spread-39", label: "Equalised Over 9 Months", sub: "Spread evenly across 39 weeks" },
              { id: "spread-52", label: "Equalised Over 12 Months", sub: "Spread evenly across 52 weeks" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPaymentMode(opt.id as "phased" | "spread-39" | "spread-52")}
                className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  paymentMode === opt.id
                    ? "border-[#005EB8] bg-blue-50/60 ring-1 ring-[#005EB8]"
                    : "border-zinc-200 bg-white hover:bg-zinc-50"
                }`}
              >
                <span className="text-xs font-bold text-zinc-950 block">{opt.label}</span>
                <span className="text-[11px] text-zinc-500 block mt-0.5">{opt.sub}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Sticky Maternity Summary Ledger */}
      <div className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-zinc-300 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#005EB8] block">
              {contractMode === "two-employers"
                ? "2026/27 Dual-Employer Ledger"
                : contractMode === "same-trust-bank"
                ? "2026/27 Substantive + Bank Ledger"
                : "2026/27 Maternity Ledger"}
            </span>
            <h3 className="text-base font-bold text-zinc-950">
              Total 52-Week Net Maternity Pay
            </h3>
          </div>
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-mono font-bold text-emerald-800">
            AWE: {formatCurrency(maternityBreakdown.awe, true)}/wk
          </span>
        </div>

        <div>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-700 tabular-nums">
              {formatCurrency(maternityBreakdown.total52WeekNet)}
            </span>
            <span className="text-xs text-zinc-500 font-medium">
              net total (Gross: {formatCurrency(maternityBreakdown.total52WeekGross)})
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-xl bg-zinc-50 border border-zinc-200/80 p-3">
            <div>
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">
                If Spread Over 9 Months
              </span>
              <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                {formatCurrency(maternityBreakdown.spread39MonthlyNet)}/mo net
              </span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-semibold text-zinc-500 block">
                If Spread Over 12 Months
              </span>
              <span className="font-mono text-sm font-bold text-zinc-950 tabular-nums">
                {formatCurrency(maternityBreakdown.spread52MonthlyNet)}/mo net
              </span>
            </div>
          </div>
        </div>

        {/* Phase Breakdown Cards */}
        <div className="space-y-2.5 pt-2 border-t border-zinc-100">
          <span className="text-xs font-bold text-zinc-900 block">
            Phased Weekly &amp; Monthly Breakdown
          </span>
          {maternityBreakdown.phases.map((ph) => (
            <div
              key={ph.title}
              className="rounded-xl border border-zinc-200/80 bg-zinc-50/60 p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-zinc-900">{ph.title}</span>
                <span className="rounded bg-white border border-zinc-200 px-2 py-0.5 text-[10px] font-mono font-semibold text-zinc-700 shrink-0">
                  {ph.badge}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono pt-1">
                <span className="text-zinc-500">
                  Gross: {formatCurrency(ph.weeklyGross, true)}/wk ({formatCurrency(ph.monthlyGross)}/mo)
                </span>
                <span className="font-bold text-emerald-700">
                  ~{formatCurrency(ph.monthlyNet)}/mo net
                </span>
              </div>
            </div>
          ))}
        </div>

        <ShareBreakdownButton
          variant="light"
          label="Share Maternity Pay Plan"
          url="https://netpayscale.uk/maternity-pay-calculator/"
          shareText={`NHS ${band} Maternity Pay Breakdown (2026/27, SMP £194.32/wk):\n• Total 52-Week Net Pay: ${formatCurrency(maternityBreakdown.total52WeekNet)} (Gross: ${formatCurrency(maternityBreakdown.total52WeekGross)})\n• Equalised Over 9 Months: ${formatCurrency(maternityBreakdown.spread39MonthlyNet)}/mo net\n• Equalised Over 12 Months: ${formatCurrency(maternityBreakdown.spread52MonthlyNet)}/mo net\nCalculated via NetPayScale.uk/maternity-pay-calculator/`}
        />
      </div>
    </div>
  );
}
