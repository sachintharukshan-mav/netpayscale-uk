import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import nhsData from "@/data/nhs_afc_2026.json";
import { formatCurrency } from "@/lib/formatters";
import { OnCostsCalculatorClient } from "@/components/OnCostsCalculatorClient";
import AdPlaceholder from "@/components/AdPlaceholder";

const canonicalUrl = "https://netpayscale.uk/nhs-on-costs-calculator/";

export const metadata: Metadata = {
  title: { absolute: "NHS Salary On-Costs Calculator 2026/27 (NI & Pension)" },
  description:
    "Calculate 2026/27 NHS employer salary on-costs across Bands 2–9: 23.78% England/Wales Pension (14.38% local + 9.4% central), 22.5% Scotland, 23.2% NI, 15% Employer NI (>£5k), and 0.5% Levy.",
  alternates: {
    canonical: canonicalUrl,
    types: {
      "text/markdown": "https://netpayscale.uk/nhs-on-costs-calculator.md",
    },
  },
  other: {
    "ai-summary":
      "2026/27 NHS Salary On-Costs Calculator for NHS budget holders, HR, and UK university/NIHR research grant teams. Models 15% Employer Class 1 NI above £5,000, Employer NHS Pension (23.78% England/Wales full statutory vs 14.38% local Trust direct charge; 22.5% Scotland; 23.2% Northern Ireland), 0.5% Apprenticeship Levy, London HCAS, and 1–5 year CSV grant projections.",
  },
  openGraph: {
    title: "NHS Salary On-Costs Calculator 2026/27 (Employer NI, Pension & Grants) | NetPayScale UK",
    description:
      "Model exact 2026/27 NHS employer on-costs (15% NI >£5k, 23.78%/14.38% Pension, 0.5% Levy) with multi-year NIHR grant CSV export across Bands 2 to 9.",
    url: canonicalUrl,
    siteName: "NetPayScale UK",
    locale: "en_GB",
    type: "website",
    images: [{ url: "https://netpayscale.uk/og-image.png", width: 1200, height: 630 }],
  },
};

export default function NhsOnCostsCalculatorPage() {
  const bandRows = nhsData.bands.map((b) => {
    const entry = b.points[0].annualSalary;
    const top = b.points[b.points.length - 1].annualSalary;
    const calcCost = (sal: number, penRate: number) => {
      const pen = sal * penRate;
      const ni = Math.max(0, sal - 5000) * 0.15;
      const levy = sal * 0.005;
      const total = sal + pen + ni + levy;
      return { pen, ni, levy, total, pct: ((total - sal) / sal) * 100 };
    };
    return {
      band: b.band,
      slug: b.slug,
      entry,
      top,
      entryFull: calcCost(entry, 0.2378),
      entryLocal: calcCost(entry, 0.1438),
      topFull: calcCost(top, 0.2378),
    };
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "NetPayScale UK NHS Pay Calculator",
            item: "https://netpayscale.uk/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "NHS Salary On-Costs Calculator (2026/27)",
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "WebApplication",
        "@id": `${canonicalUrl}#webapp`,
        name: "NetPayScale UK — 2026/27 NHS Salary On-Costs & NIHR Grant Costing Calculator",
        url: canonicalUrl,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: "0.00",
          priceCurrency: "GBP",
        },
        featureList: [
          "2026/27 Employer Class 1 Secondary NIC (15% above £5,000 Secondary Threshold)",
          "4-Nation NHS Employer Pension rates (23.78% England/Wales full vs 14.38% Trust local charge, 22.5% Scotland SPPA, 23.2% Northern Ireland HSC)",
          "Optional 0.5% Apprenticeship Levy and Annex 9 HCAS London Weighting",
          "Multi-year NIHR and university clinical research grant costing with CSV export",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What are the NHS salary on-costs percentage in 2026/27?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In 2026/27, total UK NHS employer on-costs typically add 35% to 38.5% on top of basic gross salary at the full statutory pension rate (23.78% England & Wales Employer Pension + 15% Employer NI above £5,000 + 0.5% Apprenticeship Levy), or 26% to 29% when budgeting on the local NHS Trust direct pension charge (14.38%, excluding the 9.4% central DHSC contribution).",
            },
          },
          {
            "@type": "Question",
            name: "Why are there two NHS employer pension rates in England and Wales (23.78% vs 14.38%)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Following the 2020 Scheme Valuation, the statutory NHS Pension employer contribution rate in England and Wales is 23.7% plus a 0.08% scheme administration levy (23.78% total). However, standard NHS Trusts physically pay 14.38% from local budgets while the remaining 9.4% is funded centrally by DHSC/NHS England. Research grants (NIHR/UKRI) and external contracts frequently require full statutory costing at 23.78%.",
            },
          },
          {
            "@type": "Question",
            name: "What is the Employer National Insurance rate and threshold in 2026/27?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "For 2026/27, UK Employer Class 1 Secondary National Insurance is 15.0% on all earnings above the £5,000/year (£96/week / £417/month) Secondary Threshold per employee post.",
            },
          },
          {
            "@type": "Question",
            name: "What are the NHS employer pension rates in Scotland and Northern Ireland?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "For 2026/27, the NHS Scotland (SPPA) employer pension contribution rate is 22.5%, and the Health and Social Care (HSC) Northern Ireland employer pension contribution rate is 23.2%.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#fafafa] py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-950 transition-colors">
            NetPayScale UK NHS Pay Calculator
          </Link>
          <span className="text-zinc-400">/</span>
          <span className="font-semibold text-zinc-900">
            NHS Salary On-Costs Calculator (2026/27)
          </span>
        </nav>

        {/* Hero */}
        <section className="space-y-3 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-[#005EB8]">
            <span>2026/27 Employer Costing • 15% Employer NI (&gt;£5k) • 23.78% / 14.38% NHS Pension</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight">
            NHS Salary On-Costs Calculator{" "}
            <span className="text-[#005EB8]">2026/27</span>
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Calculate total employer employment costs across NHS Agenda for Change Bands 2–9 for{" "}
            <strong className="text-zinc-900">NHS Trust workforce budgets, business cases, and NIHR / university clinical research grants</strong>. Models 15% Employer Class 1 NI (above £5,000), 4-nation NHS Employer Pension rates, 0.5% Apprenticeship Levy, London HCAS, and multi-year CSV projections.
          </p>
        </section>

        {/* Position 0 Quick Answer */}
        <section className="rounded-2xl border-2 border-[#005EB8]/25 bg-gradient-to-r from-blue-50/80 via-white to-blue-50/40 p-5 sm:p-6 shadow-xs space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#005EB8]">
            Quick Answer: 2026/27 NHS Salary On-Costs Formula
          </div>
          <p className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
            In <strong>2026/27</strong>, employing a full-time <strong>Band 5 Entry Nurse (£32,073 gross, England)</strong> costs <strong>£43,923/year (+36.9% on-costs)</strong> at the full statutory pension rate—comprising <strong>£7,627 Employer NHS Pension (23.78%)</strong>, <strong>£4,061 Employer Class 1 NI (15% above £5,000)</strong>, and <strong>£160 Apprenticeship Levy (0.5%)</strong>. For internal NHS England Trust budgets charged at the <strong>14.38% local pension rate</strong> (with 9.4% funded centrally by DHSC), the direct departmental charge is <strong>£40,908/year (+27.5%)</strong>.
          </p>
        </section>

        <AdPlaceholder slotId="on-costs-top" format="leaderboard" />

        {/* Interactive Calculator */}
        <OnCostsCalculatorClient />

        {/* Table 1: 4-Nation Statutory On-Cost Rates */}
        <section
          aria-labelledby="four-nation-oncosts-heading"
          className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-4"
        >
          <div>
            <h2 id="four-nation-oncosts-heading" className="text-lg font-bold text-zinc-950">
              1. 2026/27 UK NHS Employer On-Costs by Nation (England, Wales, Scotland &amp; NI)
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Verified against NHSBSA, NHS Employers, SPPA, HSC Pension Service, and GOV.UK 2026/27 Employer NI thresholds.
            </p>
          </div>
          <div tabIndex={0} role="region" aria-labelledby="four-nation-oncosts-heading" className="overflow-x-auto rounded-lg border border-zinc-200/80">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600 font-semibold">
                  <th scope="col" className="py-3 px-4">UK Health Service</th>
                  <th scope="col" className="py-3 px-4">Employer NHS Pension</th>
                  <th scope="col" className="py-3 px-4">Employer NI (2026/27)</th>
                  <th scope="col" className="py-3 px-4">Apprenticeship Levy</th>
                  <th scope="col" className="py-3 px-4">Standard Full-Time WTE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-zinc-800">
                <tr>
                  <th scope="row" className="py-3 px-4 font-bold text-zinc-950">NHS England</th>
                  <td className="py-3 px-4 font-mono">23.78% full (14.38% local + 9.40% DHSC)</td>
                  <td className="py-3 px-4 font-mono">15.0% above £5,000/yr</td>
                  <td className="py-3 px-4 font-mono">0.5% (&gt;£3M payroll)</td>
                  <td className="py-3 px-4 font-mono">37.5 hrs/wk</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-bold text-zinc-950">NHS Wales (GIG Cymru)</th>
                  <td className="py-3 px-4 font-mono">23.78% full (14.38% local + 9.40% central)</td>
                  <td className="py-3 px-4 font-mono">15.0% above £5,000/yr</td>
                  <td className="py-3 px-4 font-mono">0.5% (&gt;£3M payroll)</td>
                  <td className="py-3 px-4 font-mono">36.5 hrs/wk</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-bold text-zinc-950">NHS Scotland (SPPA)</th>
                  <td className="py-3 px-4 font-mono">22.50% statutory</td>
                  <td className="py-3 px-4 font-mono">15.0% above £5,000/yr</td>
                  <td className="py-3 px-4 font-mono">0.5% (&gt;£3M payroll)</td>
                  <td className="py-3 px-4 font-mono">35.0 hrs/wk</td>
                </tr>
                <tr>
                  <th scope="row" className="py-3 px-4 font-bold text-zinc-950">HSC Northern Ireland</th>
                  <td className="py-3 px-4 font-mono">23.20% statutory</td>
                  <td className="py-3 px-4 font-mono">15.0% above £5,000/yr</td>
                  <td className="py-3 px-4 font-mono">0.5% (&gt;£3M payroll)</td>
                  <td className="py-3 px-4 font-mono">37.5 hrs/wk</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Table 2: Complete Band 2–9 On-Costs Reference Matrix */}
        <section
          aria-labelledby="band-oncosts-matrix-heading"
          className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-4"
        >
          <div>
            <h2 id="band-oncosts-matrix-heading" className="text-lg font-bold text-zinc-950">
              2. 2026/27 NHS Salary On-Costs Table by Band (Bands 2 to 9, England 1.0 WTE)
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Compares full statutory grant costing (23.78% pension + 15% NI &gt;£5k + 0.5% levy) against local NHS Trust direct charge (14.38% pension). Excludes HCAS London Weighting.
            </p>
          </div>
          <div tabIndex={0} role="region" aria-labelledby="band-oncosts-matrix-heading" className="overflow-x-auto rounded-lg border border-zinc-200/80">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-600 font-sans font-semibold">
                  <th scope="col" className="py-3 px-3.5">NHS Band</th>
                  <th scope="col" className="py-3 px-3.5 text-right">Entry Basic Gross</th>
                  <th scope="col" className="py-3 px-3.5 text-right">Entry Full Cost (23.78% Pen)</th>
                  <th scope="col" className="py-3 px-3.5 text-right">On-Cost %</th>
                  <th scope="col" className="py-3 px-3.5 text-right">Trust Local Budget (14.38%)</th>
                  <th scope="col" className="py-3 px-3.5 text-right">Top Step Full Cost (23.78%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-zinc-800">
                {bandRows.map((row) => (
                  <tr key={row.band} className="hover:bg-zinc-50/70">
                    <th scope="row" className="py-2.5 px-3.5 font-sans font-bold text-zinc-950">
                      <Link href={`/bands/${row.slug}/`} className="text-[#005EB8] hover:underline">
                        {row.band}
                      </Link>
                    </th>
                    <td className="py-2.5 px-3.5 text-right tabular-nums">{formatCurrency(row.entry)}</td>
                    <td className="py-2.5 px-3.5 text-right tabular-nums font-bold text-zinc-950">
                      {formatCurrency(Math.round(row.entryFull.total))}
                    </td>
                    <td className="py-2.5 px-3.5 text-right tabular-nums text-[#005EB8] font-semibold">
                      +{row.entryFull.pct.toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3.5 text-right tabular-nums text-emerald-700 font-semibold">
                      {formatCurrency(Math.round(row.entryLocal.total))}
                    </td>
                    <td className="py-2.5 px-3.5 text-right tabular-nums font-bold text-zinc-900">
                      {formatCurrency(Math.round(row.topFull.total))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs & Primary Sources */}
        <section className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-5">
          <h2 className="text-lg font-bold text-zinc-950">
            Frequently Asked Questions: NHS Salary On-Costs (2026/27)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl bg-zinc-50 border border-zinc-200/70 p-4 space-y-1.5">
              <h3 className="font-bold text-zinc-900">
                Should NIHR or UKRI research grants use 23.78% or 14.38% NHS employer pension?
              </h3>
              <p className="text-zinc-600 leading-relaxed">
                Check your host Trust R&amp;D office and funder guidance: NIHR full economic costing and university-hosted clinical research contracts commonly cost the full statutory <strong>23.78%</strong> rate (23.7% employer contribution + 0.08% admin levy), whereas internal NHS England Trust budgets typically budget <strong>14.38%</strong> because DHSC funds the remaining 9.40% centrally.
              </p>
            </div>
            <div className="rounded-xl bg-zinc-50 border border-zinc-200/70 p-4 space-y-1.5">
              <h3 className="font-bold text-zinc-900">
                Why did NHS employer on-costs increase after April 2025?
              </h3>
              <p className="text-zinc-600 leading-relaxed">
                From April 2025 (continuing in 2026/27), UK Employer Class 1 Secondary National Insurance rose from 13.8% to <strong>15.0%</strong> while the Secondary Threshold dropped from £9,100 to <strong>£5,000/year</strong>—adding approximately £890–£1,500+ per full-time NHS post in Employer NI alone.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-zinc-500">
              Primary sources:{" "}
              <a href="https://www.nhsemployers.org/articles/pay-scales-202627" target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline">
                NHS Employers
              </a>
              ,{" "}
              <a href="https://www.nhsbsa.nhs.uk/employer-hub" target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline">
                NHSBSA Employer Hub
              </a>
              , and{" "}
              <a href="https://www.gov.uk/national-insurance-rates-letters" target="_blank" rel="noopener noreferrer" className="text-[#005EB8] underline">
                GOV.UK Employer NIC
              </a>
              .
            </span>
            <div className="flex flex-wrap gap-2">
              <Link href="/pension-calculator/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-[#005EB8] hover:bg-white">
                NHS 2015 CARE Pension →
              </Link>
              <Link href="/agency-vs-bank-calculator/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-[#005EB8] hover:bg-white">
                Bank vs. Agency IR35 Costs →
              </Link>
              <Link href="/" className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-semibold text-[#005EB8] hover:bg-white">
                Employee Take-Home Calculator →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
