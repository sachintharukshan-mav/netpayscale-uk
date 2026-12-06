"use client";

import React, { useState, useMemo } from "react";
import nhsData from "@/data/nhs_afc_2026.json";
import { formatCurrency } from "@/lib/formatters";
import { ShareBreakdownButton } from "@/components/ShareBreakdownButton";
import { Download, Copy, Check, Building2, Calculator, TrendingUp } from "lucide-react";

type NationId = "england" | "wales" | "scotland" | "northern-ireland";
type HcasZoneId = "standard" | "fringe" | "outer-london" | "inner-london";
type PensionBasis = "full-statutory" | "trust-local";

const EMPLOYER_NI_RATE = 0.15; // 2026/27 Class 1 Secondary NIC
const EMPLOYER_NI_SECONDARY_THRESHOLD = 5000; // £5,000/yr (£96/wk / £417/mo)
const APPRENTICESHIP_LEVY_RATE = 0.005; // 0.5% for pay bills > £3M

const NATION_CONFIG: Record<
  NationId,
  {
    label: string;
    fullPensionRate: number;
    localPensionRate: number;
    centralPensionRate: number;
    pensionNote: string;
    fullTimeHours: number;
    supportsHcas: boolean;
  }
> = {
  england: {
    label: "NHS England",
    fullPensionRate: 0.2378,
    localPensionRate: 0.1438,
    centralPensionRate: 0.094,
    pensionNote: "23.7% statutory employer rate + 0.08% admin levy (14.38% local Trust + 9.40% DHSC central)",
    fullTimeHours: 37.5,
    supportsHcas: true,
  },
  wales: {
    label: "NHS Wales (GIG Cymru)",
    fullPensionRate: 0.2378,
    localPensionRate: 0.1438,
    centralPensionRate: 0.094,
    pensionNote: "23.78% statutory scheme rate (14.38% local Health Board + 9.40% central funding)",
    fullTimeHours: 36.5,
    supportsHcas: false,
  },
  scotland: {
    label: "NHS Scotland (SPPA)",
    fullPensionRate: 0.225,
    localPensionRate: 0.225,
    centralPensionRate: 0,
    pensionNote: "22.5% NHS Scotland Superannuation Scheme employer rate (SPPA)",
    fullTimeHours: 35.0,
    supportsHcas: false,
  },
  "northern-ireland": {
    label: "HSC Northern Ireland",
    fullPensionRate: 0.232,
    localPensionRate: 0.232,
    centralPensionRate: 0,
    pensionNote: "23.2% HSC Pension Scheme employer rate",
    fullTimeHours: 37.5,
    supportsHcas: false,
  },
};

function computeHcasAnnual(baseFullTime: number, zoneId: HcasZoneId, wte: number): number {
  if (zoneId === "standard") return 0;
  const rule = nhsData.hcasZones.find((z) => z.id === zoneId);
  if (!rule) return 0;
  const raw = baseFullTime * (rule.percentage / 100);
  const clamped = Math.max(rule.min, Math.min(rule.max, raw));
  return clamped * wte;
}

export function OnCostsCalculatorClient() {
  const [nation, setNation] = useState<NationId>("england");
  const [band, setBand] = useState<string>("Band 6");
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [hcasZone, setHcasZone] = useState<HcasZoneId>("standard");
  const [wte, setWte] = useState<number>(1.0);
  const [postCount, setPostCount] = useState<number>(1);
  const [pensionBasis, setPensionBasis] = useState<PensionBasis>("full-statutory");
  const [includeLevy, setIncludeLevy] = useState<boolean>(true);
  const [employerPensionOptIn, setEmployerPensionOptIn] = useState<boolean>(true);
  const [grantYears, setGrantYears] = useState<number>(3);
  const [annualInflationPct, setAnnualInflationPct] = useState<number>(2.4);
  const [autoIncrement, setAutoIncrement] = useState<boolean>(true);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const nationCfg = NATION_CONFIG[nation];
  const effectiveHcasZone: HcasZoneId = nationCfg.supportsHcas ? hcasZone : "standard";

  const selectedBandObj = useMemo(
    () => nhsData.bands.find((b) => b.band === band) || nhsData.bands[4],
    [band]
  );
  const safeStepIndex = Math.min(stepIndex, selectedBandObj.points.length - 1);

  const activePensionRate = useMemo(() => {
    if (!employerPensionOptIn) return 0;
    if (nationCfg.centralPensionRate > 0 && pensionBasis === "trust-local") {
      return nationCfg.localPensionRate;
    }
    return nationCfg.fullPensionRate;
  }, [employerPensionOptIn, nationCfg, pensionBasis]);

  const yearOne = useMemo(() => {
    const pt = selectedBandObj.points[safeStepIndex];
    const baseFullTime = pt.annualSalary;
    const proRataBasic = baseFullTime * wte;
    const proRataHcas = computeHcasAnnual(baseFullTime, effectiveHcasZone, wte);
    const grossSalaryPerPost = proRataBasic + proRataHcas;

    const employerPensionPerPost = grossSalaryPerPost * activePensionRate;
    const centralFundedPensionPerPost =
      employerPensionOptIn && nationCfg.centralPensionRate > 0 && pensionBasis === "trust-local"
        ? grossSalaryPerPost * nationCfg.centralPensionRate
        : 0;
    const employerNiPerPost =
      Math.max(0, grossSalaryPerPost - EMPLOYER_NI_SECONDARY_THRESHOLD) * EMPLOYER_NI_RATE;
    const levyPerPost = includeLevy ? grossSalaryPerPost * APPRENTICESHIP_LEVY_RATE : 0;

    const onCostsPerPost = employerPensionPerPost + employerNiPerPost + levyPerPost;
    const totalPerPost = grossSalaryPerPost + onCostsPerPost;
    const onCostPct = grossSalaryPerPost > 0 ? (onCostsPerPost / grossSalaryPerPost) * 100 : 0;

    return {
      stepLabel: pt.step,
      baseFullTime,
      proRataBasic,
      proRataHcas,
      grossSalaryPerPost,
      employerPensionPerPost,
      centralFundedPensionPerPost,
      employerNiPerPost,
      levyPerPost,
      onCostsPerPost,
      totalPerPost,
      onCostPct,
      totalAllPosts: totalPerPost * postCount,
      grossAllPosts: grossSalaryPerPost * postCount,
      onCostsAllPosts: onCostsPerPost * postCount,
      monthlyAllPosts: (totalPerPost * postCount) / 12,
      hourlyFullCost:
        grossSalaryPerPost > 0
          ? totalPerPost / (nationCfg.fullTimeHours * 52.142857 * wte)
          : 0,
    };
  }, [
    selectedBandObj,
    safeStepIndex,
    wte,
    effectiveHcasZone,
    activePensionRate,
    employerPensionOptIn,
    nationCfg,
    pensionBasis,
    includeLevy,
    postCount,
  ]);

  // Multi-Year NIHR / Research Grant & Departmental Costing Schedule
  const multiYearSchedule = useMemo(() => {
    const startYearsExp = selectedBandObj.points[safeStepIndex].yearsExperience;
    const rows = [];
    for (let yr = 1; yr <= grantYears; yr++) {
      const inflationMult = Math.pow(1 + annualInflationPct / 100, yr - 1);
      let stepIdxForYear = safeStepIndex;
      if (autoIncrement && selectedBandObj.points.length > 1) {
        const simulatedYearsExp = startYearsExp + (yr - 1);
        for (let i = selectedBandObj.points.length - 1; i >= 0; i--) {
          if (simulatedYearsExp >= selectedBandObj.points[i].yearsExperience) {
            stepIdxForYear = i;
            break;
          }
        }
      }
      const pt = selectedBandObj.points[stepIdxForYear];
      const inflatedFullBase = pt.annualSalary * inflationMult;
      const basic = inflatedFullBase * wte;
      const hcas = computeHcasAnnual(pt.annualSalary, effectiveHcasZone, wte) * inflationMult;
      const gross = basic + hcas;
      const empPen = gross * activePensionRate;
      const empNi = Math.max(0, gross - EMPLOYER_NI_SECONDARY_THRESHOLD) * EMPLOYER_NI_RATE;
      const levy = includeLevy ? gross * APPRENTICESHIP_LEVY_RATE : 0;
      const totalPerPost = gross + empPen + empNi + levy;

      rows.push({
        yearNum: yr,
        taxYearLabel: `${2026 + (yr - 1)}/${String(27 + (yr - 1)).slice(-2)}`,
        stepLabel: pt.step,
        gross: gross * postCount,
        empPen: empPen * postCount,
        empNi: empNi * postCount,
        levy: levy * postCount,
        total: totalPerPost * postCount,
      });
    }
    const cumulativeTotal = rows.reduce((acc, r) => acc + r.total, 0);
    const cumulativeGross = rows.reduce((acc, r) => acc + r.gross, 0);
    const cumulativeOnCosts = cumulativeTotal - cumulativeGross;
    return { rows, cumulativeTotal, cumulativeGross, cumulativeOnCosts };
  }, [
    selectedBandObj,
    safeStepIndex,
    grantYears,
    annualInflationPct,
    autoIncrement,
    wte,
    effectiveHcasZone,
    activePensionRate,
    includeLevy,
    postCount,
  ]);

  const handleDownloadCsv = () => {
    const header = [
      "Year",
      "Tax Year",
      "Band",
      "Spine Step",
      "WTE",
      "Posts",
      "Gross Salary + HCAS (GBP)",
      `Employer NHS Pension (${(activePensionRate * 100).toFixed(2)}%)`,
      "Employer Class 1 NI (15% >£5k)",
      includeLevy ? "Apprenticeship Levy (0.5%)" : "Apprenticeship Levy (Excluded)",
      "Total Employer Cost (GBP)",
    ];
    const dataRows = multiYearSchedule.rows.map((r) => [
      `Year ${r.yearNum}`,
      r.taxYearLabel,
      band,
      r.stepLabel,
      wte.toFixed(2),
      String(postCount),
      Math.round(r.gross),
      Math.round(r.empPen),
      Math.round(r.empNi),
      Math.round(r.levy),
      Math.round(r.total),
    ]);
    dataRows.push([
      `TOTAL (${grantYears} Yrs)`,
      "",
      band,
      "",
      wte.toFixed(2),
      String(postCount),
      Math.round(multiYearSchedule.cumulativeGross),
      Math.round(multiYearSchedule.rows.reduce((a, b) => a + b.empPen, 0)),
      Math.round(multiYearSchedule.rows.reduce((a, b) => a + b.empNi, 0)),
      Math.round(multiYearSchedule.rows.reduce((a, b) => a + b.levy, 0)),
      Math.round(multiYearSchedule.cumulativeTotal),
    ]);
    dataRows.push([
      "Source",
      "Calculated via NetPayScale.uk (https://netpayscale.uk/nhs-on-costs-calculator/) — 2026/27 UK Statutory Rates",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
      "",
    ]);
    const csv = [header, ...dataRows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nhs-on-costs-${band.toLowerCase().replace(/\s+/g, "-")}-${nation}-2026-27.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyBudget = async () => {
    const text = [
      `NHS Salary On-Costs Budget (${nationCfg.label} · 2026/27)`,
      `Role/Grade: ${band} (${yearOne.stepLabel}) × ${postCount} post(s) @ ${wte.toFixed(2)} WTE`,
      `Gross Salary + HCAS: ${formatCurrency(yearOne.grossAllPosts)}/yr`,
      `Employer NHS Pension (${(activePensionRate * 100).toFixed(2)}%): ${formatCurrency(yearOne.employerPensionPerPost * postCount)}/yr`,
      `Employer Class 1 NI (15% >£5,000): ${formatCurrency(yearOne.employerNiPerPost * postCount)}/yr`,
      includeLevy
        ? `Apprenticeship Levy (0.5%): ${formatCurrency(yearOne.levyPerPost * postCount)}/yr`
        : `Apprenticeship Levy: Excluded`,
      `Total Year 1 Employer Cost: ${formatCurrency(yearOne.totalAllPosts)}/yr (${formatCurrency(yearOne.monthlyAllPosts)}/mo | +${yearOne.onCostPct.toFixed(1)}% on-costs)`,
      `${grantYears}-Year Grant Total (${annualInflationPct}%/yr uplift): ${formatCurrency(multiYearSchedule.cumulativeTotal)}`,
      `Calculated via NetPayScale.uk/nhs-on-costs-calculator/`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Controls */}
        <div className="lg:col-span-7 rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#005EB8]">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-zinc-950">
                  1. Configure NHS Post &amp; Employer On-Cost Parameters
                </h2>
                <p className="text-xs text-zinc-500">
                  2026/27 AfC (+3.3%), 15% Employer NI (&gt;£5,000), 4-Nation Employer Pension
                </p>
              </div>
            </div>
          </div>

          {/* Nation Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-800 block">
              UK Nation / NHS Pension Scheme
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(NATION_CONFIG) as NationId[]).map((nId) => (
                <button
                  key={nId}
                  type="button"
                  onClick={() => setNation(nId)}
                  className={`rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
                    nation === nId
                      ? "border-[#005EB8] bg-blue-50/70 ring-1 ring-[#005EB8]"
                      : "border-zinc-200 bg-zinc-50/50 hover:bg-zinc-100"
                  }`}
                >
                  <span className="text-xs font-bold text-zinc-950 block">
                    {NATION_CONFIG[nId].label.replace("NHS ", "").replace("HSC ", "")}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {(NATION_CONFIG[nId].fullPensionRate * 100).toFixed(2)}% Pen
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Band Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-800 block">
              Agenda for Change Pay Band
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

          {/* Step Point & HCAS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="oncost-step" className="text-xs font-semibold text-zinc-800 block">
                Starting Spine Point
              </label>
              <select
                id="oncost-step"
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
              <label htmlFor="oncost-hcas" className="text-xs font-semibold text-zinc-800 block">
                London Weighting (HCAS — England)
              </label>
              <select
                id="oncost-hcas"
                value={effectiveHcasZone}
                disabled={!nationCfg.supportsHcas}
                onChange={(e) => setHcasZone(e.target.value as HcasZoneId)}
                className="w-full h-10 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-900 disabled:opacity-50"
              >
                <option value="standard">National Standard (0% HCAS)</option>
                <option value="fringe">London Fringe (+5%, max £2,270)</option>
                <option value="outer-london">Outer London (+15%, max £6,137)</option>
                <option value="inner-london">Inner London (+20%, max £8,746)</option>
              </select>
            </div>
          </div>

          {/* WTE & Number of Posts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="oncost-wte" className="text-xs font-semibold text-zinc-800 block">
                WTE / FTE Per Post:{" "}
                <span className="font-mono text-[#005EB8]">
                  {wte.toFixed(2)} WTE ({(wte * nationCfg.fullTimeHours).toFixed(1)}h/wk)
                </span>
              </label>
              <input
                id="oncost-wte"
                type="range"
                min={0.2}
                max={1.0}
                step={0.1}
                value={wte}
                onChange={(e) => setWte(Number(e.target.value))}
                className="w-full accent-[#005EB8]"
              />
              <div className="flex flex-wrap gap-1">
                {[0.4, 0.5, 0.6, 0.8, 1.0].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setWte(v)}
                    className={`rounded px-2 py-0.5 text-[11px] font-mono font-semibold cursor-pointer ${
                      wte === v ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                    }`}
                  >
                    {v.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="oncost-posts" className="text-xs font-semibold text-zinc-800 block">
                Number of Posts (Headcount):{" "}
                <span className="font-mono text-[#005EB8]">{postCount}</span>
              </label>
              <input
                id="oncost-posts"
                type="range"
                min={1}
                max={20}
                step={1}
                value={postCount}
                onChange={(e) => setPostCount(Number(e.target.value))}
                className="w-full accent-[#005EB8]"
              />
              <p className="text-[11px] text-zinc-500">
                £5,000 Secondary NI threshold is applied per individual employee post.
              </p>
            </div>
          </div>

          {/* Pension Costing Basis (England & Wales split) */}
          {nationCfg.centralPensionRate > 0 && (
            <div className="space-y-2 pt-2 border-t border-zinc-100">
              <label className="text-xs font-semibold text-zinc-800 block">
                Employer NHS Pension Budget Basis ({nationCfg.label})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPensionBasis("full-statutory")}
                  className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    pensionBasis === "full-statutory"
                      ? "border-[#005EB8] bg-blue-50/60 ring-1 ring-[#005EB8]"
                      : "border-zinc-200 bg-white hover:bg-zinc-50"
                  }`}
                >
                  <span className="text-xs font-bold text-zinc-950 block">
                    Full Statutory / Grant Costing (23.78%)
                  </span>
                  <span className="text-[11px] text-zinc-500 block mt-0.5">
                    Used for NIHR/university research grants, full economic costing &amp; external contracts
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPensionBasis("trust-local")}
                  className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    pensionBasis === "trust-local"
                      ? "border-[#005EB8] bg-blue-50/60 ring-1 ring-[#005EB8]"
                      : "border-zinc-200 bg-white hover:bg-zinc-50"
                  }`}
                >
                  <span className="text-xs font-bold text-zinc-950 block">
                    Local NHS Trust Direct Charge (14.38%)
                  </span>
                  <span className="text-[11px] text-zinc-500 block mt-0.5">
                    Reflects 14.38% local budget charge (9.40% funded centrally by DHSC / NHSE)
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Levy & Grant Costing Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-100 text-xs">
            <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={includeLevy}
                onChange={(e) => setIncludeLevy(e.target.checked)}
                className="accent-[#005EB8] w-4 h-4"
              />
              <span className="font-semibold text-zinc-800">
                Include 0.5% Apprenticeship Levy (&gt;£3M payroll)
              </span>
            </label>
            <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={employerPensionOptIn}
                onChange={(e) => setEmployerPensionOptIn(e.target.checked)}
                className="accent-[#005EB8] w-4 h-4"
              />
              <span className="font-semibold text-zinc-800">
                Staff Member Enrolled in NHS Pension
              </span>
            </label>
          </div>

          {/* Multi-Year Grant Costing Controls */}
          <div className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#005EB8]" />
                Multi-Year NIHR / Departmental Budget Forecast
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                {grantYears} {grantYears === 1 ? "Year" : "Years"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label htmlFor="grant-years" className="font-semibold text-zinc-700 block mb-1">
                  Duration (Years)
                </label>
                <select
                  id="grant-years"
                  value={grantYears}
                  onChange={(e) => setGrantYears(Number(e.target.value))}
                  className="w-full h-9 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-900"
                >
                  {[1, 2, 3, 4, 5].map((y) => (
                    <option key={y} value={y}>
                      {y} {y === 1 ? "Year" : "Years"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="grant-inflation" className="font-semibold text-zinc-700 block mb-1">
                  Annual Pay Uplift: <span className="font-mono text-[#005EB8]">{annualInflationPct.toFixed(1)}%</span>
                </label>
                <input
                  id="grant-inflation"
                  type="range"
                  min={0}
                  max={5}
                  step={0.1}
                  value={annualInflationPct}
                  onChange={(e) => setAnnualInflationPct(Number(e.target.value))}
                  className="w-full accent-[#005EB8] mt-1.5"
                />
              </div>
              <label className="flex items-center gap-2 pt-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoIncrement}
                  onChange={(e) => setAutoIncrement(e.target.checked)}
                  className="accent-[#005EB8] w-4 h-4"
                />
                <span className="font-semibold text-zinc-700 text-[11px]">
                  Auto Spine Step Progression
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Sticky Employer Cost Ledger */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 rounded-2xl border border-zinc-300 bg-white p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#005EB8] block">
                {nationCfg.label} · 2026/27 Costing
              </span>
              <h3 className="text-base font-bold text-zinc-950">
                Total Annual Employer Cost
              </h3>
            </div>
            <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-[11px] font-mono font-bold text-[#005EB8]">
              +{yearOne.onCostPct.toFixed(1)}% On-Costs
            </span>
          </div>

          <div>
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl sm:text-4xl font-extrabold font-mono text-zinc-950 tabular-nums">
                {formatCurrency(Math.round(yearOne.totalAllPosts))}
              </span>
              <span className="text-xs text-zinc-500 font-medium">/ year</span>
            </div>
            <p className="text-xs font-mono text-zinc-600 mt-1">
              {formatCurrency(Math.round(yearOne.monthlyAllPosts))}/month • £{yearOne.hourlyFullCost.toFixed(2)}/hr fully loaded
            </p>
          </div>

          {/* Line-by-Line Breakdown */}
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="font-sans text-zinc-600">
                Basic Salary ({band}, {wte.toFixed(2)} WTE × {postCount})
              </span>
              <strong className="text-zinc-950">{formatCurrency(Math.round(yearOne.proRataBasic * postCount))}</strong>
            </div>
            {yearOne.proRataHcas > 0 && (
              <div className="flex items-center justify-between">
                <span className="font-sans text-zinc-600">HCAS London Weighting</span>
                <strong className="text-zinc-950">+{formatCurrency(Math.round(yearOne.proRataHcas * postCount))}</strong>
              </div>
            )}
            <div className="flex items-center justify-between pt-1.5 border-t border-zinc-200">
              <span className="font-sans text-indigo-800 font-semibold">
                Employer NHS Pension ({(activePensionRate * 100).toFixed(2)}%)
              </span>
              <strong className="text-indigo-700">
                +{formatCurrency(Math.round(yearOne.employerPensionPerPost * postCount))}
              </strong>
            </div>
            {yearOne.centralFundedPensionPerPost > 0 && (
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span className="font-sans italic">↳ Centrally Funded DHSC Pension (9.40%, memo)</span>
                <span>{formatCurrency(Math.round(yearOne.centralFundedPensionPerPost * postCount))}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="font-sans text-rose-800 font-semibold">
                Employer Class 1 NI (15% &gt;£5,000)
              </span>
              <strong className="text-rose-700">
                +{formatCurrency(Math.round(yearOne.employerNiPerPost * postCount))}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-sans text-amber-800 font-semibold">
                Apprenticeship Levy (0.5%)
              </span>
              <strong className="text-amber-700">
                +{formatCurrency(Math.round(yearOne.levyPerPost * postCount))}
              </strong>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-zinc-300 text-sm">
              <span className="font-sans font-bold text-zinc-950">Total Employer On-Costs</span>
              <strong className="text-emerald-700">
                +{formatCurrency(Math.round(yearOne.onCostsAllPosts))}
              </strong>
            </div>
          </div>

          {/* Export Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#005EB8] hover:bg-[#004b93] text-white text-xs font-bold py-2.5 px-3 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV ({grantYears}Y)
            </button>
            <button
              type="button"
              onClick={handleCopyBudget}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-white hover:bg-zinc-50 text-zinc-900 text-xs font-bold py-2.5 px-3 transition-colors cursor-pointer"
            >
              {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSummary ? "Copied!" : "Copy Summary"}
            </button>
          </div>

          <ShareBreakdownButton
            variant="light"
            label="Share On-Costs Breakdown"
            url="https://netpayscale.uk/nhs-on-costs-calculator/"
            shareText={`NHS ${band} (${nationCfg.label}, ${wte.toFixed(2)} WTE) 2026/27 Employer Cost: ${formatCurrency(Math.round(yearOne.totalAllPosts))}/yr (+${yearOne.onCostPct.toFixed(1)}% on-costs: ${(activePensionRate * 100).toFixed(2)}% Pension + 15% Employer NI >£5k). Calculated via NetPayScale.uk`}
          />
        </div>
      </div>

      {/* Multi-Year Grant Costing Schedule Table */}
      <section className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-zinc-950 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#005EB8]" />
              {grantYears}-Year Research Grant &amp; Workforce Costing Projection ({band} × {postCount})
            </h3>
            <p className="text-xs text-zinc-500 mt-0.5">
              Assumes {annualInflationPct.toFixed(1)}%/yr pay award inflation
              {autoIncrement ? " with automatic Agenda for Change step increments" : " (fixed spine point)"}.
            </p>
          </div>
          <div className="text-right font-mono">
            <span className="text-[10px] uppercase text-zinc-500 block">Cumulative {grantYears}-Year Total</span>
            <strong className="text-lg text-[#005EB8]">
              {formatCurrency(Math.round(multiYearSchedule.cumulativeTotal))}
            </strong>
          </div>
        </div>

        <div tabIndex={0} role="region" aria-label="Multi-year NHS on-costs projection" className="overflow-x-auto rounded-lg border border-zinc-200/80">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600 font-sans font-semibold">
                <th scope="col" className="py-2.5 px-3">Year</th>
                <th scope="col" className="py-2.5 px-3">Spine Step</th>
                <th scope="col" className="py-2.5 px-3 text-right">Gross + HCAS</th>
                <th scope="col" className="py-2.5 px-3 text-right">Employer Pension</th>
                <th scope="col" className="py-2.5 px-3 text-right">Employer NI (15%)</th>
                <th scope="col" className="py-2.5 px-3 text-right">Levy (0.5%)</th>
                <th scope="col" className="py-2.5 px-3 text-right">Total Year Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-zinc-800">
              {multiYearSchedule.rows.map((row) => (
                <tr key={row.yearNum} className="hover:bg-zinc-50/70">
                  <td className="py-2.5 px-3 font-sans font-bold text-zinc-950">
                    Year {row.yearNum} <span className="font-mono text-zinc-500 font-normal">({row.taxYearLabel})</span>
                  </td>
                  <td className="py-2.5 px-3 font-sans text-zinc-600">{row.stepLabel}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums">{formatCurrency(Math.round(row.gross))}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-indigo-700">{formatCurrency(Math.round(row.empPen))}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-rose-700">{formatCurrency(Math.round(row.empNi))}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums text-amber-700">{formatCurrency(Math.round(row.levy))}</td>
                  <td className="py-2.5 px-3 text-right tabular-nums font-bold text-zinc-950">{formatCurrency(Math.round(row.total))}</td>
                </tr>
              ))}
              <tr className="bg-blue-50/50 font-bold text-zinc-950 border-t-2 border-zinc-300">
                <td colSpan={2} className="py-3 px-3 font-sans">
                  Cumulative {grantYears}-Year Grant / Budget Total
                </td>
                <td className="py-3 px-3 text-right tabular-nums">{formatCurrency(Math.round(multiYearSchedule.cumulativeGross))}</td>
                <td colSpan={3} className="py-3 px-3 text-right tabular-nums text-[#005EB8]">
                  On-Costs: +{formatCurrency(Math.round(multiYearSchedule.cumulativeOnCosts))}
                </td>
                <td className="py-3 px-3 text-right tabular-nums text-emerald-700">
                  {formatCurrency(Math.round(multiYearSchedule.cumulativeTotal))}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default OnCostsCalculatorClient;
