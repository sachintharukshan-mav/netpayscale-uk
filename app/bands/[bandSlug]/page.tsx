import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import nhsData from "@/data/nhs_afc_2026.json";
import { BAND_INSIGHTS } from "@/data/band_insights";
import { calculateNHSPay } from "@/lib/calculator";
import { formatCurrency, formatHourlyRate } from "@/lib/formatters";
import { getAllRoleHubs } from "@/lib/pseo-matrix";
import Calculator from "@/components/Calculator";
import AdPlaceholder from "@/components/AdPlaceholder";
import { ShareBreakdownButton } from "@/components/ShareBreakdownButton";

interface Props {
  params: Promise<{ bandSlug: string }>;
}

export async function generateStaticParams() {
  return nhsData.bands.map((b) => ({
    bandSlug: b.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { bandSlug } = await params;
  const bandObj = nhsData.bands.find((b) => b.slug === bandSlug);

  if (!bandObj) {
    return { title: "NHS Pay Scale Calculator" };
  }

  const entryCalc = calculateNHSPay({
    band: bandObj.band,
    stepIndex: 0,
    hcasZone: "standard",
    nightHoursPerWeek: 0,
    sundayHoursPerWeek: 0,
    pensionOptedOut: false,
    isScottishTax: false,
    studentLoan: "none",
  });
  const topCalc = calculateNHSPay({
    band: bandObj.band,
    stepIndex: bandObj.points.length - 1,
    hcasZone: "standard",
    nightHoursPerWeek: 0,
    sundayHoursPerWeek: 0,
    pensionOptedOut: false,
    isScottishTax: false,
    studentLoan: "none",
  });

  const netRangeLabel =
    entryCalc.netPay.monthly === topCalc.netPay.monthly
      ? `${formatCurrency(entryCalc.netPay.monthly)}/mo`
      : `${formatCurrency(entryCalc.netPay.monthly)}–${formatCurrency(topCalc.netPay.monthly)}/mo`;
  const grossRangeLabel =
    entryCalc.baseSalary.annual === topCalc.baseSalary.annual
      ? formatCurrency(entryCalc.baseSalary.annual)
      : `${formatCurrency(entryCalc.baseSalary.annual)}–${formatCurrency(topCalc.baseSalary.annual)}`;

  const fullTitle = `NHS ${bandObj.band} Pay Scale 2026/27 (${netRangeLabel} Net)`;
  const description = `2026/27 NHS ${bandObj.band} pay (${grossRangeLabel}, +3.3% AfC uplift). Monthly take-home pay after PAYE tax, NI, ${entryCalc.pensionTierLabel} CARE pension, and London HCAS.`;
  const canonicalUrl = `https://netpayscale.uk/bands/${bandObj.slug}/`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: canonicalUrl,
      types: {
        "text/markdown": `https://netpayscale.uk/bands/${bandSlug}.md`,
      },
    },
    other: {
      "ai-summary": description,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "NetPayScale UK",
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: "https://netpayscale.uk/og-image.png",
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["https://netpayscale.uk/og-image.png"],
    },
  };
}

export default async function BandHubPage({ params }: Props) {
  const { bandSlug } = await params;
  const bandObj = nhsData.bands.find((b) => b.slug === bandSlug);

  if (!bandObj) {
    notFound();
  }

  const insight = BAND_INSIGHTS[bandObj.slug];

  const stepCalculations = bandObj.points.map((pt, idx) => ({
    point: pt,
    stepIndex: idx,
    calc: calculateNHSPay({
      band: bandObj.band,
      stepIndex: idx,
      hcasZone: "standard",
      nightHoursPerWeek: 0,
      sundayHoursPerWeek: 0,
      pensionOptedOut: false,
      isScottishTax: false,
      studentLoan: "none",
    }),
  }));

  const entryCalc = stepCalculations[0].calc;
  const topCalc = stepCalculations[stepCalculations.length - 1].calc;
  const workedCalc = insight ? calculateNHSPay(insight.workedExample.input) : null;

  const regionalComparisons = [
    {
      label: "National Standard (England & Wales)",
      zone: "standard" as const,
      scotland: false,
      note: "0% HCAS",
    },
    {
      label: "London Fringe (+5% HCAS)",
      zone: "fringe" as const,
      scotland: false,
      note: "Min £1,346 / Max £2,270",
    },
    {
      label: "Outer London (+15% HCAS)",
      zone: "outer-london" as const,
      scotland: false,
      note: "Min £4,870 / Max £6,137",
    },
    {
      label: "Inner London (+20% HCAS)",
      zone: "inner-london" as const,
      scotland: false,
      note: "Min £5,794 / Max £8,746",
    },
    {
      label: "NHS Scotland (Devolved Tax Bands)",
      zone: "standard" as const,
      scotland: true,
      note: "19%–48% Scottish PAYE",
    },
  ].map((rc) => ({
    ...rc,
    entry: calculateNHSPay({
      band: bandObj.band,
      stepIndex: 0,
      hcasZone: rc.zone,
      nightHoursPerWeek: 0,
      sundayHoursPerWeek: 0,
      pensionOptedOut: false,
      isScottishTax: rc.scotland,
      studentLoan: "none",
    }),
    top: calculateNHSPay({
      band: bandObj.band,
      stepIndex: bandObj.points.length - 1,
      hcasZone: rc.zone,
      nightHoursPerWeek: 0,
      sundayHoursPerWeek: 0,
      pensionOptedOut: false,
      isScottishTax: rc.scotland,
      studentLoan: "none",
    }),
  }));

  const bandRoleHubs = getAllRoleHubs().filter(
    (r) => r.band === bandObj.band
  );

  const canonicalUrl = `https://netpayscale.uk/bands/${bandObj.slug}/`;

  const bandFaqs = insight?.faqs ?? [
    {
      question: `What is the NHS ${bandObj.band} salary and take-home pay in 2026/27?`,
      answer: `For the 2026/27 Agenda for Change pay year (+3.3% uplift), an NHS ${bandObj.band} starts at ${formatCurrency(entryCalc.baseSalary.annual)}/year (${formatHourlyRate(entryCalc.hourlyRate)}) and rises to ${formatCurrency(topCalc.baseSalary.annual)}/year (${formatHourlyRate(topCalc.hourlyRate)}) at the top step. Monthly net take-home pay is ${formatCurrency(entryCalc.netPay.monthly)}/month at entry and ${formatCurrency(topCalc.netPay.monthly)}/month at the top step.`,
    },
  ];

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://netpayscale.uk/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "NHS Pay Bands",
            item: "https://netpayscale.uk/#bands-overview",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${bandObj.band} Pay Scale (2026/27)`,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "Occupation",
        name: `NHS ${bandObj.band} (${bandObj.typicalRoles.slice(0, 3).join(", ")})`,
        description: `2026/27 NHS Agenda for Change ${bandObj.band} pay scale, hourly rates, and net monthly take-home pay.`,
        estimatedSalary: [
          {
            "@type": "MonetaryAmountDistribution",
            name: "base",
            currency: "GBP",
            duration: "P1Y",
            percentile10: entryCalc.baseSalary.annual,
            percentile90: topCalc.baseSalary.annual,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: bandFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fafafa] py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb + Sibling Band Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <nav className="flex items-center gap-1.5 text-xs text-zinc-500">
            <Link href="/" className="hover:text-zinc-950 transition-colors">
              Home
            </Link>
            <span className="text-zinc-400">/</span>
            <Link href="/#bands-overview" className="hover:text-zinc-950 transition-colors">
              Pay Bands
            </Link>
            <span className="text-zinc-400">/</span>
            <span className="font-semibold text-zinc-900">
              {bandObj.band} Pay Scale (2026/27)
            </span>
          </nav>

          {/* All 11 Band Hub Pills */}
          <div className="flex flex-wrap gap-1">
            {nhsData.bands.map((b) => (
              <Link
                key={b.slug}
                href={`/bands/${b.slug}/`}
                className={`rounded-md px-2 py-1 text-[11px] font-mono font-bold transition-colors ${
                  b.slug === bandObj.slug
                    ? "bg-[#005EB8] text-white shadow-2xs"
                    : "bg-white border border-zinc-200 text-zinc-700 hover:border-[#005EB8] hover:text-[#005EB8]"
                }`}
              >
                {b.band.replace("Band ", "B")}
              </Link>
            ))}
          </div>
        </div>

        <AdPlaceholder slotId="band-hub-top" format="leaderboard" />

        {/* Hero & Step Progression Table */}
        <section className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 border-b border-zinc-100 pb-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-[#005EB8]">
                <span>2026/27 AfC (+3.3%) · {insight?.headlineBadge ?? bandObj.band}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
                NHS {bandObj.band} Pay Scale, Hourly Rate &amp; Take-Home Pay (2026/27)
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {insight?.editorialIntro ??
                  `Typical ${bandObj.band} roles include ${bandObj.typicalRoles.join(", ")}.`}
              </p>
              <p className="text-xs text-zinc-500">
                Typical {bandObj.band} roles:{" "}
                <strong className="text-zinc-800">{bandObj.typicalRoles.join(", ")}</strong>.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-lg bg-zinc-50 border border-zinc-200/80 p-3.5 min-w-[165px]">
                <span className="text-[11px] font-medium text-zinc-500 block">
                  {bandObj.band} Entry Net
                </span>
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-700 font-mono tabular-nums mt-0.5">
                  {formatCurrency(entryCalc.netPay.monthly)}
                  <span className="text-xs font-normal text-zinc-500"> / mo</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500 block mt-0.5">
                  Gross: {formatCurrency(entryCalc.baseSalary.annual)}
                </span>
              </div>
              <div className="rounded-lg bg-zinc-50 border border-zinc-200/80 p-3.5 min-w-[165px]">
                <span className="text-[11px] font-medium text-zinc-500 block">
                  {bandObj.band} Top Step Net
                </span>
                <div className="text-xl sm:text-2xl font-extrabold text-zinc-950 font-mono tabular-nums mt-0.5">
                  {formatCurrency(topCalc.netPay.monthly)}
                  <span className="text-xs font-normal text-zinc-500"> / mo</span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500 block mt-0.5">
                  Gross: {formatCurrency(topCalc.baseSalary.annual)}
                </span>
              </div>
            </div>
          </div>

          {/* AEO Direct Answer Box */}
          <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/90 p-4 text-xs text-emerald-950 leading-relaxed shadow-2xs">
            <div className="flex items-center gap-1.5 font-bold text-emerald-900 mb-1">
              <span className="w-2 h-2 rounded-full bg-cash-emerald pulse-glow-dot shrink-0" />
              <span>2026/27 NHS {bandObj.band} Take-Home Summary</span>
            </div>
            <p>
              For <strong>2026/27</strong>, NHS <strong>{bandObj.band}</strong> basic pay starts at{" "}
              <strong>{formatCurrency(entryCalc.baseSalary.annual)}/yr</strong> ({formatHourlyRate(entryCalc.hourlyRate)})
              {entryCalc.baseSalary.annual !== topCalc.baseSalary.annual && (
                <>
                  {" "}and rises to <strong>{formatCurrency(topCalc.baseSalary.annual)}/yr</strong> ({formatHourlyRate(topCalc.hourlyRate)}) at the top step
                </>
              )}
              . Monthly net pay (37.5h/wk, tax code 1257L, {entryCalc.pensionTierLabel}
              {entryCalc.pensionTierLabel !== topCalc.pensionTierLabel ? `–${topCalc.pensionTierLabel}` : ""} CARE pension) is{" "}
              <strong>{formatCurrency(entryCalc.netPay.monthly)}/mo</strong> at entry
              {entryCalc.netPay.monthly !== topCalc.netPay.monthly && (
                <>
                  {" "}and <strong>{formatCurrency(topCalc.netPay.monthly)}/mo</strong> at top step
                </>
              )}
              .
            </p>
          </div>

          {/* 1-Tap WhatsApp & Colleague Share Widget */}
          <ShareBreakdownButton
            shareText={`NHS ${bandObj.band} Pay Scale 2026/27: Entry take-home is ${formatCurrency(entryCalc.netPay.monthly)}/mo (${formatCurrency(entryCalc.baseSalary.annual)} gross) rising to ${formatCurrency(topCalc.netPay.monthly)}/mo at top of band. Calculated via NetPayScale.uk`}
            url={`https://netpayscale.uk/bands/${bandObj.slug}/`}
            variant="light"
            label={`Share NHS ${bandObj.band} Salary Breakdown with Ward / Team`}
          />

          {/* Complete Experience Step Progression Table */}
          <div className="space-y-2.5">
            <h2 className="text-sm sm:text-base font-bold text-zinc-950">
              1. NHS {bandObj.band} Spine Points &amp; Net Monthly Pay (2026/27)
            </h2>
            <div className="overflow-x-auto rounded-lg border border-zinc-200/80">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600 font-sans font-semibold">
                    <th className="py-2.5 px-3">Step Point</th>
                    <th className="py-2.5 px-3">Service Required</th>
                    <th className="py-2.5 px-3">Annual Gross</th>
                    <th className="py-2.5 px-3">Hourly Rate</th>
                    <th className="py-2.5 px-3">Pension Tier</th>
                    <th className="py-2.5 px-3">PAYE Tax &amp; NI</th>
                    <th className="py-2.5 px-3 text-right">Net Monthly Take-Home</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-800">
                  {stepCalculations.map(({ point, calc }) => (
                    <tr key={point.step} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-sans font-semibold text-zinc-950">
                        {point.step}
                      </td>
                      <td className="py-2.5 px-3 font-sans text-zinc-600">
                        {point.yearsExperience === 0
                          ? "0 years (Starting)"
                          : `${point.yearsExperience}+ years`}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-zinc-950 tabular-nums">
                        {formatCurrency(calc.grossPay.annual)}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums text-zinc-700">
                        {formatHourlyRate(calc.hourlyRate)}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums text-indigo-700">
                        {calc.pensionTierLabel} (−{formatCurrency(calc.pensionContribution.monthly)}/mo)
                      </td>
                      <td className="py-2.5 px-3 tabular-nums text-rose-700">
                        −{formatCurrency(calc.incomeTax.monthly + calc.nationalInsurance.monthly)}/mo
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-emerald-700 tabular-nums">
                        {formatCurrency(calc.netPay.monthly)}/mo ({formatCurrency(calc.netPay.annual)}/yr)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Geographic HCAS & Scotland Comparison Table */}
          <div className="space-y-2.5 pt-2">
            <h2 className="text-sm sm:text-base font-bold text-zinc-950">
              2. {bandObj.band} London HCAS Weighting &amp; Scotland Net Pay Comparison
            </h2>
            {insight?.hcasMechanicNote && (
              <p className="text-xs text-zinc-600 leading-relaxed">
                {insight.hcasMechanicNote}
              </p>
            )}
            <div className="overflow-x-auto rounded-lg border border-zinc-200/80">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600 font-sans font-semibold">
                    <th className="py-2.5 px-3">UK Region / HCAS Zone</th>
                    <th className="py-2.5 px-3">Supplement Rule</th>
                    <th className="py-2.5 px-3">Entry Gross (Inc. HCAS)</th>
                    <th className="py-2.5 px-3">Entry Net Monthly</th>
                    <th className="py-2.5 px-3 text-right">Top Step Net Monthly</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-zinc-800">
                  {regionalComparisons.map((rc) => (
                    <tr key={rc.label} className="hover:bg-zinc-50/70">
                      <td className="py-2.5 px-3 font-sans font-semibold text-zinc-950">
                        {rc.label}
                      </td>
                      <td className="py-2.5 px-3 font-sans text-zinc-500">
                        {rc.note}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums font-semibold">
                        {formatCurrency(rc.entry.grossPay.annual)}
                      </td>
                      <td className="py-2.5 px-3 tabular-nums font-bold text-emerald-700">
                        {formatCurrency(rc.entry.netPay.monthly)}/mo
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums font-bold text-zinc-950">
                        {formatCurrency(rc.top.netPay.monthly)}/mo
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Unique Band-Specific Payroll Traps & Worked Monthly ESR Breakdown */}
        {insight && workedCalc && (
          <section className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-6">
            <div className="border-b border-zinc-100 pb-4">
              <h2 className="text-base sm:text-lg font-bold text-zinc-950">
                3. {bandObj.band} Payroll Traps, Tax Cliffs &amp; Worked ESR Payslip (2026/27)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {insight.payrollAuditNotes.map((note) => (
                <div
                  key={note.title}
                  className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 space-y-1.5"
                >
                  <h3 className="text-xs sm:text-sm font-bold text-zinc-950">
                    {note.title}
                  </h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {note.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Worked ESR Payslip Card */}
            <div className="rounded-xl border border-blue-200/80 bg-blue-50/30 p-5 space-y-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#005EB8]">
                  Live 2026/27 Worked Example · {bandObj.band}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-zinc-950 mt-0.5">
                  {insight.workedExample.title}
                </h3>
                <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                  {insight.workedExample.context}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs font-mono">
                <div className="rounded-lg bg-white border border-zinc-200/80 p-3">
                  <span className="text-[10px] font-sans text-zinc-500 block">Monthly Gross</span>
                  <strong className="text-zinc-950 text-sm">{formatCurrency(workedCalc.grossPay.monthly)}</strong>
                </div>
                <div className="rounded-lg bg-white border border-zinc-200/80 p-3">
                  <span className="text-[10px] font-sans text-zinc-500 block">NHS Pension ({workedCalc.pensionTierLabel})</span>
                  <strong className="text-indigo-700 text-sm">−{formatCurrency(workedCalc.pensionContribution.monthly)}</strong>
                </div>
                <div className="rounded-lg bg-white border border-zinc-200/80 p-3">
                  <span className="text-[10px] font-sans text-zinc-500 block">PAYE Income Tax</span>
                  <strong className="text-rose-700 text-sm">−{formatCurrency(workedCalc.incomeTax.monthly)}</strong>
                </div>
                <div className="rounded-lg bg-white border border-zinc-200/80 p-3">
                  <span className="text-[10px] font-sans text-zinc-500 block">Class 1 NI</span>
                  <strong className="text-rose-700 text-sm">−{formatCurrency(workedCalc.nationalInsurance.monthly)}</strong>
                </div>
                <div className="rounded-lg bg-white border border-zinc-200/80 p-3">
                  <span className="text-[10px] font-sans text-zinc-500 block">Student Loan</span>
                  <strong className="text-amber-700 text-sm">
                    {workedCalc.studentLoanDeduction.monthly > 0
                      ? `−${formatCurrency(workedCalc.studentLoanDeduction.monthly)}`
                      : "£0"}
                  </strong>
                </div>
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3">
                  <span className="text-[10px] font-sans text-emerald-800 font-semibold block">Net Bank Deposit</span>
                  <strong className="text-emerald-700 text-sm">{formatCurrency(workedCalc.netPay.monthly)}/mo</strong>
                </div>
              </div>

              <p className="text-xs text-zinc-700 leading-relaxed border-t border-blue-200/60 pt-3">
                <strong className="text-zinc-950">Key Takeaway:</strong> {insight.workedExample.takeaway}
              </p>
            </div>
          </section>
        )}

        {/* Interactive Calculator Pre-loaded with this Band */}
        <section id="calculator" className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-zinc-200/80 pb-2">
            <h2 className="text-lg font-bold text-zinc-950">
              Interactive {bandObj.band} Pay &amp; Shift Modeler
            </h2>
            <span className="text-xs text-zinc-500 font-mono">
              {bandObj.band} (2026/27)
            </span>
          </div>
          <Calculator initialBand={bandObj.band} initialStepIndex={0} />
        </section>

        <AdPlaceholder slotId="band-hub-mid" format="in-content" />

        {/* Band-Specific Role Directory */}
        {bandRoleHubs.length > 0 && (
          <section className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-zinc-950">
                  NHS {bandObj.band} Job Role Guides ({bandRoleHubs.length} Roles)
                </h2>
                <p className="text-xs text-zinc-500">
                  Compare clinical entry requirements and net pay across {bandObj.band} job titles.
                </p>
              </div>
              <Link
                href="/roles/"
                className="text-xs font-semibold text-[#005EB8] hover:underline shrink-0"
              >
                All 41 NHS Job Roles →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {bandRoleHubs.map((role) => (
                <Link
                  key={role.roleSlug}
                  href={`/roles/${role.roleSlug}/`}
                  className="group flex items-center justify-between rounded-xl border border-blue-200/80 bg-blue-50/30 p-3.5 text-xs hover:border-[#005EB8] hover:bg-white hover:shadow-2xs transition-all"
                >
                  <div className="min-w-0 pr-2">
                    <span className="font-bold text-zinc-950 group-hover:text-[#005EB8] block truncate">
                      NHS {role.roleName}
                    </span>
                    <span className="text-[11px] text-zinc-500 block truncate mt-0.5">
                      {role.category} •{" "}
                      {entryCalc.netPay.monthly === topCalc.netPay.monthly
                        ? `${formatCurrency(entryCalc.netPay.monthly)}/mo net`
                        : `${formatCurrency(entryCalc.netPay.monthly)}–${formatCurrency(topCalc.netPay.monthly)}/mo net`}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#005EB8] shrink-0">
                    Role Guide →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Visible Band-Specific FAQs (100% unique per Band) */}
        <section className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-zinc-950">
            NHS {bandObj.band} Pay FAQs (2026/27)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {bandFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl bg-zinc-50 border border-zinc-200/70 p-4 space-y-1.5"
              >
                <h3 className="font-bold text-zinc-900 text-xs">{faq.question}</h3>
                <p className="text-zinc-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Compact Related Tools & Statutory Provenance Bar (Zero Boilerplate Duplication) */}
        <section className="rounded-xl border border-zinc-200/80 bg-white p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <span className="font-bold text-zinc-900 block">
              Related 2026/27 {bandObj.band} Tools &amp; Primary Sources
            </span>
            <p className="text-[11px] text-zinc-500">
              Verified against{" "}
              <a href="https://www.nhsemployers.org/articles/pay-scales-202627" target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline">
                NHS Employers
              </a>
              ,{" "}
              <a href="https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme" target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline">
                NHSBSA
              </a>
              , and{" "}
              <a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline">
                GOV.UK
              </a>{" "}
              (Dec 2026).{" "}
              <Link href="/about/" className="text-[#005EB8] font-semibold hover:underline">
                Full methodology →
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link href="/promotion-calculator/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-zinc-800 hover:border-[#005EB8] hover:text-[#005EB8]">
              Promotion Trap
            </Link>
            <Link href="/pension-calculator/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-zinc-800 hover:border-[#005EB8] hover:text-[#005EB8]">
              CARE Pension
            </Link>
            <Link href="/unsocial-hours-calculator/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-zinc-800 hover:border-[#005EB8] hover:text-[#005EB8]">
              Unsocial Hours
            </Link>
            <Link href="/nhs-on-costs-calculator/" className="rounded-lg border border-blue-200 bg-blue-50/50 px-3 py-1.5 font-semibold text-[#005EB8] hover:bg-blue-100/60">
              Employer On-Costs
            </Link>
            <Link href="/trusts/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-zinc-800 hover:border-[#005EB8] hover:text-[#005EB8]">
              NHS Trusts
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
