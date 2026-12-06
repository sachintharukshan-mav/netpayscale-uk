import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "About NetPayScale UK & 2026/27 Payroll Methodology" },
  description:
    "How NetPayScale UK models 2026/27 NHS Agenda for Change salaries, HMRC PAYE income tax, Class 1 NI, 2015 CARE pensions, SMP/SSP, and Employer On-Costs.",
  alternates: {
    canonical: "https://netpayscale.uk/about/",
  },
  openGraph: {
    title: "About NetPayScale UK & 2026/27 Payroll Methodology",
    description:
      "Independent 2026/27 UK NHS Agenda for Change calculation methodology, primary statutory sources, and public payroll audit changelog.",
    url: "https://netpayscale.uk/about/",
    siteName: "NetPayScale UK",
    locale: "en_GB",
    type: "website",
  },
};

const PAYROLL_CHANGELOG = [
  {
    date: "6 December 2026",
    scope: "Statutory SMP, SSP, Employer On-Costs & ONS Local Rent Index",
    changes:
      "Updated Statutory Maternity Pay (SMP) to 2026/27 GOV.UK rate (£194.32/wk = £842.05/calendar mo; Lower Earnings Limit £129/wk) and Statutory Sick Pay (SSP) to £123.25/wk (Day-1 entitlement, LEL removed). Launched the 4-nation NHS Salary On-Costs Calculator (23.78% England/Wales full vs 14.38% local Trust, 22.5% Scotland SPPA, 23.2% NI HSC, 15% Employer NI >£5,000, 0.5% Levy) and integrated ONS 2026 PIPR local rent comparisons across 15 major NHS Trusts.",
  },
  {
    date: "6 December 2026",
    scope: "2026/27 Student Loans, Scottish PAYE, Section 2 Table 2 & Employer NI",
    changes:
      "Updated Student Loan thresholds to 2026/27 SLC rates (Plan 1 £26,900; Plan 2 £29,385; Plan 4 £33,795; Plan 5 £25,000; Postgrad £21,000), updated Scottish Income Tax 2026/27 starter/basic/intermediate widths (19% to £16,537, 20% to £29,526, 21% to £43,662), corrected Band 2 (+41%/+83%) and Band 3 (+35%/+69%) Section 2 Table 2 unsocial multipliers, and updated Employer Class 1 NI to 15% above £5,000 across agency IR35 comparators.",
  },
  {
    date: "1 November 2026",
    scope: "2027/28 PRB Proposal, ESR Payslip Decoder & Devolved Calculators",
    changes:
      "Published 2027/28 NHS Pay Rise model reflecting the 19 October 2026 DHSC/NHSE 2.4% written evidence to the NHSPRB, added NHS Wales 36.5-hour week (C1257L) and HSC Northern Ireland 3.3% parity backpay calculators, plus ESR payslip code decoder.",
  },
  {
    date: "1 April 2026",
    scope: "2026/27 Agenda for Change (+3.3%) & CARE Pension Tiers",
    changes:
      "Implemented the confirmed 2026/27 +3.3% Agenda for Change pay spine across Bands 2 to 9, Annex 9 HCAS London Weighting minimums/maximums (£5,794–£8,746 Inner; £4,870–£6,137 Outer; £1,346–£2,270 Fringe), and CPI-indexed 2015 CARE NHS Pension contribution thresholds.",
  },
];

export default function AboutPage() {
  const schema = {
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
            name: "About & Methodology",
            item: "https://netpayscale.uk/about/",
          },
        ],
      },
      {
        "@type": "AboutPage",
        "@id": "https://netpayscale.uk/about/#webpage",
        url: "https://netpayscale.uk/about/",
        name: "About NetPayScale UK & 2026/27 Payroll Methodology",
        dateModified: "2026-12-06",
        mainEntity: {
          "@id": "https://netpayscale.uk/#organization",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-bg-page py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-950 transition-colors">
            Home
          </Link>
          <span className="text-zinc-400">/</span>
          <span className="font-medium text-zinc-900">About &amp; Methodology</span>
        </nav>

        {/* Header */}
        <div className="space-y-2 border-b border-zinc-200 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-mono font-bold text-emerald-800">
            Last Statutory Audit: 6 December 2026 · 2026/27 Tax Year
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            About NetPayScale UK &amp; Methodology
          </h1>
          <p className="text-xs text-zinc-500 font-mono">
            Independent, open-methodology UK NHS payroll models for 1.5M+ healthcare staff &amp; Trust budget holders
          </p>
        </div>

        {/* Content */}
        <article className="prose prose-zinc max-w-none text-xs sm:text-sm text-zinc-600 space-y-8 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-zinc-950">1. Our Mission &amp; Editorial Independence</h2>
            <p>
              NetPayScale UK was built to solve an everyday problem faced by nurses, paramedics, midwives, healthcare assistants, allied health professionals (AHPs), pharmacists, and NHS service managers: <strong>knowing exactly what lands in your bank account—and what a post genuinely costs to employ—under Agenda for Change</strong>.
            </p>
            <p>
              With tiered NHS 2015 CARE pension thresholds, London Weighting (HCAS) floors and caps, Section 2 Table 2 unsocial hours multipliers, devolved Scottish/Welsh tax and working-week differences, and student loan thresholds, headline gross salaries in NHS job adverts rarely match ESR payslips. Every calculation runs locally in your browser with zero personal payroll data stored on our servers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-zinc-950">2. Our 6-Step Calculation Methodology</h2>
            <p>
              Every salary model generated on NetPayScale UK follows a deterministic 6-stage calculation pipeline grounded in published 2026/27 UK statutory schedules:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
              <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#005EB8] text-[11px] font-bold text-white">
                    1
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950">Agenda for Change Base Salary</h3>
                </div>
                <p className="text-xs text-zinc-600">
                  Models the confirmed <strong>2026/27 +3.3% pay award</strong> across Bands 2–9 (37.5h/wk England/NI, 36.5h/wk Wales, 35.0h/wk Scotland), covering all entry, intermediate, and top step points.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#005EB8] text-[11px] font-bold text-white">
                    2
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950">High Cost Area Supplement (HCAS)</h3>
                </div>
                <p className="text-xs text-zinc-600">
                  Applied under AfC Annex 9: <strong>Inner London (20%, min £5,794, max £8,746)</strong>, <strong>Outer London (15%, min £4,870, max £6,137)</strong>, and <strong>Fringe (5%, min £1,346, max £2,270)</strong>, scaled pro-rata by WTE.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#005EB8] text-[11px] font-bold text-white">
                    3
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950">Section 2 Table 2 Shift Enhancements</h3>
                </div>
                <p className="text-xs text-zinc-600">
                  Models exact Section 2 Table 2 unsocial hours multipliers for nights/Saturdays (+41% Band 2, +35% Band 3, +30% Bands 4–9) and Sundays/Bank Holidays (+83% Band 2, +69% Band 3, +60% Bands 4–9).
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#005EB8] text-[11px] font-bold text-white">
                    4
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950">NHS 2015 CARE Pension &amp; Employer Costs</h3>
                </div>
                <p className="text-xs text-zinc-600">
                  Calculates employee tiers (5.2%–12.5%) deducted under Net-Pay tax relief, 1/54th annual accrual, plus 4-nation Employer Pension (23.78% England/Wales full vs 14.38% local, 22.5% Scotland, 23.2% NI).
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#005EB8] text-[11px] font-bold text-white">
                    5
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950">HMRC PAYE, Scottish Tax &amp; Class 1 NI</h3>
                </div>
                <p className="text-xs text-zinc-600">
                  Applies £12,570 Personal Allowance (with £100k taper), rUK 20%/40%/45% or Scottish 2026/27 6-band rates (19%–48%), 8%/2% Employee NI, and 15% Employer NI above £5,000.
                </p>
              </div>

              <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#005EB8] text-[11px] font-bold text-white">
                    6
                  </span>
                  <h3 className="text-xs font-bold text-zinc-950">Student Loans, SMP (£194.32) &amp; SSP (£123.25)</h3>
                </div>
                <p className="text-xs text-zinc-600">
                  Applies 2026/27 SLC thresholds (Plan 1 £26,900; Plan 2 £29,385; Plan 4 £33,795; Plan 5 £25,000; Postgrad £21,000), 2026/27 SMP (£194.32/wk, LEL £129/wk), and 2026/27 SSP (£123.25/wk).
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-zinc-950">3. Public Statutory Payroll Changelog</h2>
            <p>
              Every statutory circular change, rate revision, or bug fix applied to our calculation engine is logged publicly below for auditability:
            </p>
            <div className="space-y-3 not-prose">
              {PAYROLL_CHANGELOG.map((item) => (
                <div
                  key={`${item.date}-${item.scope}`}
                  className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-2xs space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-zinc-950">{item.scope}</span>
                    <span className="rounded bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-mono font-bold text-[#005EB8]">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 leading-relaxed">{item.changes}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-zinc-950">4. Primary Data Sources &amp; Governance</h2>
            <p>
              Our computational logic and regional affordability benchmarks are grounded strictly in published UK statutory and official statistical sources:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-600">
              <li>
                <a href="https://www.nhsemployers.org/articles/pay-scales-202627" target="_blank" rel="noopener noreferrer" className="text-nhs-blue underline hover:text-blue-800 font-semibold">
                  NHS Employers (2026/27 Pay Scales &amp; Handbook)
                </a>
                : Agenda for Change Pay Circulars, Section 2 Table 2 unsocial hours, Section 13–17 leave/sickness/maternity/mileage schedules, and Annex 9 HCAS caps.
              </li>
              <li>
                <a href="https://www.nhsbsa.nhs.uk/member-hub/cost-being-scheme" target="_blank" rel="noopener noreferrer" className="text-nhs-blue underline hover:text-blue-800 font-semibold">
                  NHS Business Services Authority (NHSBSA)
                </a>
                : 2015 NHS CARE Pension Scheme member tiers, 23.78% / 14.38% employer contribution structure, and GAD actuarial early retirement factors.
              </li>
              <li>
                <a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer" className="text-nhs-blue underline hover:text-blue-800 font-semibold">
                  HM Revenue &amp; Customs (GOV.UK)
                </a>{" "}
                &amp;{" "}
                <a href="https://www.gov.scot/publications/scottish-income-tax-rates-and-bands/" target="_blank" rel="noopener noreferrer" className="text-nhs-blue underline hover:text-blue-800 font-semibold">
                  Scottish Government
                </a>
                : 2026/27 PAYE Income Tax thresholds, Scottish devolved tax bands, Class 1 Employee &amp; Employer NI (15% above £5,000), SMP (£194.32/wk, LEL £129/wk), and SSP (£123.25/wk).
              </li>
              <li>
                <a href="https://www.gov.uk/repaying-your-student-loan/what-you-pay" target="_blank" rel="noopener noreferrer" className="text-nhs-blue underline hover:text-blue-800 font-semibold">
                  Student Loans Company / GOV.UK
                </a>
                : 2026/27 repayment thresholds for Plans 1, 2, 4, 5, and Postgraduate loans.
              </li>
              <li>
                <a href="https://www.ons.gov.uk/economy/inflationandpriceindices/bulletins/privaterentandhousepricesuk/latest" target="_blank" rel="noopener noreferrer" className="text-nhs-blue underline hover:text-blue-800 font-semibold">
                  Office for National Statistics (ONS PIPR)
                </a>
                : Price Index of Private Rents local authority and BRMA rental benchmarks used in our NHS Trust affordability tables.
              </li>
            </ul>
            <p className="text-xs text-zinc-500 pt-1">
              <strong>Editorial Independence &amp; Discrepancy Reporting:</strong> NetPayScale UK is an independent computational utility and is not affiliated with the NHS, NHS Employers, NHSBSA, ONS, or HMRC. Every update is verified via automated assertion checks against ESR payslip rules before deployment. Report any payroll discrepancy or Trust update request to{" "}
              <a href="mailto:contact@netpayscale.uk" className="text-nhs-blue underline">
                contact@netpayscale.uk
              </a>{" "}
              or via our{" "}
              <Link href="/contact/" className="text-nhs-blue underline hover:text-blue-800">
                Contact Page
              </Link>
              .
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
