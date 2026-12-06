import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DATA_PATH = path.join(ROOT, "data", "nhs_afc_2026.json");
const TRUSTS_PATH = path.join(ROOT, "data", "nhs_trusts.json");
const PSEO_PATH = path.join(ROOT, "data", "pseo_cities_roles.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const nhsData = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
const trustsData = JSON.parse(fs.readFileSync(TRUSTS_PATH, "utf8"));
const pseoData = JSON.parse(fs.readFileSync(PSEO_PATH, "utf8"));

// Extract 41 unique NHS Job Role Pillar Hubs in Band 2 -> Band 9 order
const roleHubsMap = new Map();
for (const entry of pseoData) {
  if (!roleHubsMap.has(entry.roleSlug)) {
    const bandObj = nhsData.bands.find((b) => b.band === entry.band);
    roleHubsMap.set(entry.roleSlug, {
      roleSlug: entry.roleSlug,
      roleName: entry.roleName,
      band: entry.band,
      bandSlug: bandObj
        ? bandObj.slug
        : entry.band.toLowerCase().replace(/\s+/g, "-"),
      points: bandObj ? bandObj.points : [{ step: "Entry", yearsExperience: 0, annualSalary: 25272, hourlyRate: 12.92 }],
      spokes: [],
    });
  }
  roleHubsMap.get(entry.roleSlug).spokes.push(entry);
}
const roleHubsData = Array.from(roleHubsMap.values());

const SITE = {
  name: "NetPayScale UK (NHS Edition)",
  shortName: "NetPayScale UK",
  url: "https://netpayscale.uk",
  description:
    "Independent 2026/27 UK NHS Salary & Pension Calculator for 1.3M+ Agenda for Change healthcare staff. Computes net take-home pay, 3.3% AfC pay steps, London Weighting (HCAS), NHS 2015 CARE Pension tiers, Employer On-Costs, Section 2 unsocial hours, Maternity Pay (OMP/SMP), Sick Pay, and Annual Leave.",
  contact: "contact@netpayscale.uk",
  updated: "2026-12-06",
};

function fmtGBP(val) {
  return "£" + Math.round(val).toLocaleString("en-GB");
}

function getPensionRate(annualSalary) {
  for (const tier of nhsData.pensionTiers) {
    if (tier.max === null || annualSalary <= tier.max) {
      return tier.rate;
    }
  }
  return 0.125;
}

function calculateHcas(baseSalary, region, fte = 1) {
  if (region === "none" || region === "standard") return 0;
  const zoneId =
    region === "inner"
      ? "inner-london"
      : region === "outer"
      ? "outer-london"
      : region === "fringe"
      ? "fringe"
      : region;
  const rule = nhsData.hcasZones.find((z) => z.id === zoneId);
  if (!rule) return 0;
  const raw = baseSalary * (rule.percentage / 100);
  const clamped = Math.max(rule.min, Math.min(rule.max, raw));
  return clamped * fte;
}

function calculateNet(annualBase, opts = {}) {
  const {
    fte = 1,
    hcasRegion = "none",
    scotland = false,
    optOutPension = false,
    nightHoursPerWeek = 0,
    bandSlug = "band-5",
  } = opts;

  const proRataBase = annualBase * fte;
  const hcas = calculateHcas(annualBase, hcasRegion, fte);
  const hourly = annualBase / 1955.357;
  const nightMult = bandSlug === "band-2" ? 0.41 : bandSlug === "band-3" ? 0.35 : 0.30;
  const unsocialAnnual = nightHoursPerWeek * 52.143 * hourly * nightMult;

  const grossTotal = proRataBase + hcas + unsocialAnnual;
  const pensionablePay = proRataBase + hcas;
  const pensionRate = optOutPension ? 0 : getPensionRate(annualBase);
  const pensionAnnual = pensionablePay * pensionRate;

  const adjustedNetIncome = Math.max(0, grossTotal - pensionAnnual);
  let personalAllowance = 12570;
  if (adjustedNetIncome > 100000) {
    const loss = Math.min(personalAllowance, Math.floor((adjustedNetIncome - 100000) / 2));
    personalAllowance -= loss;
  }

  const taxable = Math.max(0, adjustedNetIncome - personalAllowance);
  let tax = 0;

  if (!scotland) {
    const b1 = Math.min(taxable, 37700);
    const b2 = Math.max(0, Math.min(taxable - 37700, 125140 - 50270));
    const b3 = Math.max(0, taxable - (125140 - 12570));
    tax = b1 * 0.2 + b2 * 0.4 + b3 * 0.45;
  } else {
    const sBands = [
      { width: 3967, rate: 0.19 },
      { width: 12989, rate: 0.20 },
      { width: 14136, rate: 0.21 },
      { width: 31338, rate: 0.42 },
      { width: 50140, rate: 0.45 },
      { width: Infinity, rate: 0.48 },
    ];
    let rem = taxable;
    for (const sb of sBands) {
      if (rem <= 0) break;
      const slice = Math.min(rem, sb.width);
      tax += slice * sb.rate;
      rem -= slice;
    }
  }

  let ni = 0;
  if (grossTotal > 12570) {
    const niBasic = Math.min(grossTotal, 50270) - 12570;
    const niUpper = Math.max(0, grossTotal - 50270);
    ni = niBasic * 0.08 + niUpper * 0.02;
  }

  const netAnnual = grossTotal - pensionAnnual - tax - ni;
  return {
    grossAnnual: Math.round(grossTotal),
    grossMonthly: Math.round(grossTotal / 12),
    hcasAnnual: Math.round(hcas),
    pensionRate: +(pensionRate * 100).toFixed(1),
    pensionMonthly: Math.round(pensionAnnual / 12),
    taxMonthly: Math.round(tax / 12),
    niMonthly: Math.round(ni / 12),
    netAnnual: Math.round(netAnnual),
    netMonthly: Math.round(netAnnual / 12),
    hourly: +hourly.toFixed(2),
  };
}

// ---------------------------------------------------------------------------
// 1. Markdown Page Generators
// ---------------------------------------------------------------------------
function renderHomeMd() {
  const bandRows = nhsData.bands
    .map((b) => {
      const entry = b.points[0];
      const top = b.points[b.points.length - 1];
      const entryCalc = calculateNet(entry.annualSalary, { bandSlug: b.slug });
      const topCalc = calculateNet(top.annualSalary, { bandSlug: b.slug });
      const innerCalc = calculateNet(entry.annualSalary, { bandSlug: b.slug, hcasRegion: "inner" });
      return `| [${b.band}](${SITE.url}/bands/${b.slug}/) | ${fmtGBP(entry.annualSalary)} (${fmtGBP(entryCalc.netMonthly)}/mo net) | ${fmtGBP(top.annualSalary)} (${fmtGBP(topCalc.netMonthly)}/mo net) | £${entry.hourlyRate.toFixed(2)} – £${top.hourlyRate.toFixed(2)}/hr | ${entryCalc.pensionRate}% | ${fmtGBP(innerCalc.netMonthly)}/mo |`;
    })
    .join("\n");

  const pensionRows = nhsData.pensionTiers
    .map((t, idx) => {
      const range =
        t.max && t.max < 9000000
          ? `${fmtGBP(t.min)} – ${fmtGBP(t.max)}`
          : `${fmtGBP(t.min)}+`;
      return `| Tier ${idx + 1} | ${range} | ${(t.rate * 100).toFixed(1)}% | 23.7% |`;
    })
    .join("\n");

  return `# ${SITE.name} — 2026/27 Independent Agenda for Change Take-Home Pay Reference

> ${SITE.description}

Canonical: ${SITE.url}/
Last updated: ${SITE.updated}

## Summary of 2026/27 Statutory NHS Pay Rules
- **Agenda for Change Pay Uplift (Effective 1 April 2026):** Confirmed **3.3% consolidated increase** across all Bands 2 to 9, with the Band 2 single spine point set at **£25,272/yr (£12.92/hr)** and Band 5 entry at **£32,073/yr (£16.40/hr)**.
- **Standard Full-Time Contract (1.0 FTE):** **37.5 hours/week** (1,955.36 hours/year; 52.143 weeks/year).
- **Income Tax (England, Wales & NI 2026/27):** £12,570 Personal Allowance (0%), 20% Basic Rate (£12,571–£50,270), 40% Higher Rate (£50,271–£125,140), 45% Additional Rate (>£125,140). Personal Allowance tapers by £1 for every £2 of adjusted net income above £100,000.
- **Employee Class 1 National Insurance (2026/27):** 8% between £12,570 and £50,270/yr; 2% above £50,270/yr.
- **High Cost Area Supplement (HCAS London Weighting 2026/27):**
  - **Inner London (20% of base):** Minimum **£5,794/yr** | Maximum **£8,746/yr**
  - **Outer London (15% of base):** Minimum **£4,870/yr** | Maximum **£6,137/yr**
  - **London Fringe (5% of base):** Minimum **£1,346/yr** | Maximum **£2,270/yr**

## 2026/27 NHS Agenda for Change Pay Scales & Monthly Net Take-Home Table (Bands 2 to 9)

| NHS Band | Entry Gross (Monthly Net) | Top Step Gross (Monthly Net) | Hourly Rate Range | Entry Pension Tier | Inner London Entry Net/Mo |
| :--- | :--- | :--- | :--- | :--- | :--- |
${bandRows}

## 2026/27 NHS Pension Scheme (2015 CARE) Employee & Employer Contribution Tiers

| Tier | Whole-Time Equivalent Pensionable Pay (2026/27) | Employee Contribution Rate | Employer Contribution Rate |
| :--- | :--- | :--- | :--- |
${pensionRows}

## Frequently Asked Questions

### How is NHS net take-home pay calculated in 2026/27?
NHS net pay is calculated by taking your gross Agenda for Change salary (plus pensionable HCAS London Weighting and any non-pensionable unsocial hours), deducting your 2015 CARE NHS Pension contribution first under the Net-Pay Arrangement, and then applying HMRC PAYE Income Tax and Class 1 Employee National Insurance (8% / 2%).

### What is the 2026/27 Band 5 Nurse starting salary and monthly take-home pay?
In 2026/27, a Band 5 Nurse in England starts on **£32,073 gross per year** (£16.40/hr). After an 8.3% NHS Pension contribution (£222/mo), Income Tax (£288/mo), and National Insurance (£130/mo), the standard monthly net take-home pay outside London is **£2,033 per month** (or **£2,367/month** in Inner London with 20% HCAS).

## Related Calculators & Guides
- [NHS Take-Home Pay Calculator](${SITE.url}/)
- [NHS Pension Calculator (2015 CARE Scheme)](${SITE.url}/pension-calculator/)
- [NHS Sick Pay & Half-Pay Calculator](${SITE.url}/sick-pay-calculator/)
- [NHS Maternity Pay (OMP + SMP) Calculator](${SITE.url}/maternity-pay-calculator/)
- [NHS Annual Leave & Pro-Rata Holiday Calculator](${SITE.url}/annual-leave-calculator/)
- [NHS Bank Shift, Overtime & Section 2 Unsocial Hours Calculator](${SITE.url}/bank-shift-calculator/)
`;
}

function renderPensionMd() {
  const tierRows = nhsData.pensionTiers
    .map((t, i) => {
      const range =
        t.max && t.max < 9000000
          ? `${fmtGBP(t.min)} – ${fmtGBP(t.max)}`
          : `${fmtGBP(t.min)}+`;
      return `| Tier ${i + 1} | ${range} | ${(t.rate * 100).toFixed(1)}% | 23.7% | 1/54th of pensionable pay |`;
    })
    .join("\n");

  const bandExamples = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const rate = getPensionRate(sal);
      const grossMo = Math.round((sal * rate) / 12);
      const taxReliefRate = sal > 50270 ? 0.4 : 0.2;
      const netCostMo = Math.round(grossMo * (1 - taxReliefRate));
      const employerMo = Math.round((sal * 0.237) / 12);
      const annualAccrual = Math.round(sal / 54);
      return `| ${b.band} Entry (${fmtGBP(sal)}) | ${(rate * 100).toFixed(1)}% | ${fmtGBP(grossMo)}/mo | ${fmtGBP(netCostMo)}/mo (${taxReliefRate * 100}% relief) | ${fmtGBP(employerMo)}/mo | +${fmtGBP(annualAccrual)}/yr for life |`;
    })
    .join("\n");

  return `# NHS Pension Calculator 2026/27 — 2015 CARE Scheme Tiers, Tax Relief & Annual Accrual

> Calculate your exact 2026/27 NHS Pension monthly cost after PAYE tax relief, 23.7% employer contribution, and 1/54th guaranteed annual CARE pension accrual.

Canonical: ${SITE.url}/pension-calculator/
Last updated: ${SITE.updated}

## 2026/27 NHS Pension Scheme Mechanics (2015 CARE Section)
- **Accrual Rate:** **1/54th (1.85%)** of your pensionable earnings each scheme year is added to your guaranteed annual pension pot for life.
- **In-Service Revaluation:** Revalued every April by **CPI inflation + 1.5%** (Treasury Order).
- **Employer Contribution:** Your NHS Trust contributes **23.7%** of your pensionable pay on top of your own contribution.
- **Net-Pay Tax Relief:** Employee contributions are deducted from gross pay *before* PAYE Income Tax, granting automatic 20%, 40%, or 45% tax relief at source.
- **Part-Time Tier Rule:** Your contribution tier percentage is determined by your **whole-time equivalent (1.0 FTE)** salary, then applied to your actual pro-rata pensionable earnings.

## 2026/27 NHS Pension Employee Contribution Tiers

| Tier | Whole-Time Equivalent Pensionable Pay | Employee Rate | Employer Rate | Annual CARE Accrual |
| :--- | :--- | :--- | :--- | :--- |
${tierRows}

## Band-by-Band Monthly Pension Cost vs. Guaranteed Retirement Accrual (2026/27)

| Band & Entry Salary | Tier Rate | Gross Monthly Deduction | True Net Cost After Tax Relief | NHS Employer 23.7% Deposit | Annual Pension Added Per Year Worked |
| :--- | :--- | :--- | :--- | :--- | :--- |
${bandExamples}

## Related
- [NHS Pension Calculator (Interactive HTML)](${SITE.url}/pension-calculator/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
- [NHS Sick Pay Calculator](${SITE.url}/sick-pay-calculator/)
`;
}

function renderSickPayMd() {
  const bandRows = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const fullPay = calculateNet(sal, { bandSlug: b.slug });
      const cappedGross = Math.min(sal, sal * 0.5 + 123.25 * 52.143);
      const halfCalc = calculateNet(cappedGross, { bandSlug: b.slug });
      return `| ${b.band} Entry (${fmtGBP(sal)}) | ${fmtGBP(fullPay.netMonthly)}/mo | ${fmtGBP(halfCalc.netMonthly)}/mo | -${fmtGBP(fullPay.netMonthly - halfCalc.netMonthly)}/mo |`;
    })
    .join("\n");

  return `# NHS Sick Pay Calculator 2026/27 — Section 14 Full Pay, Half Pay & SSP Take-Home

> Calculate your exact 2026/27 NHS Occupational Sick Pay entitlement by years of continuous NHS service, plus net monthly take-home during Full Pay and Half Pay + Statutory Sick Pay (SSP).

Canonical: ${SITE.url}/sick-pay-calculator/
Last updated: ${SITE.updated}

## NHS Terms & Conditions Handbook (Section 14) Sick Pay Entitlement Table

| Continuous NHS Service | Full Pay Entitlement (100% Gross) | Half Pay Entitlement (50% Gross + SSP) | Combined Protected Window |
| :--- | :--- | :--- | :--- |
| During 1st year of service | **1 month** | **2 months** | 3 months |
| During 2nd year of service | **2 months** | **2 months** | 4 months |
| During 3rd year of service | **4 months** | **4 months** | 8 months |
| During 4th and 5th years | **5 months** | **5 months** | 10 months |
| After 5 years completed service | **6 months** | **6 months** | 12 months |

## Statutory Sick Pay (SSP) Integration Rules (2026/27)
- **2026/27 Statutory Sick Pay (SSP) Rate:** **£123.25 per week** (~£534.08/month) or 80% of average weekly earnings if lower, payable from Day 1 for up to 28 weeks with no Lower Earnings Limit.
- **Full Pay Phase:** 100% of normal basic salary + HCAS + regularly scheduled unsocial hours enhancements (inclusive of SSP).
- **Half Pay Phase:** 50% of normal salary **plus** £123.25/wk SSP, capped so that total gross pay does not exceed 100% normal full pay.

## 2026/27 Full Pay vs. Half Pay + SSP Monthly Net Take-Home by Band

| Band & Entry Salary | Full Pay Net/Month | Half Pay + SSP Net/Month | Monthly Net Drop on Half Pay |
| :--- | :--- | :--- | :--- |
${bandRows}

## Related
- [NHS Sick Pay Calculator (Interactive HTML)](${SITE.url}/sick-pay-calculator/)
- [NHS Maternity Pay Calculator](${SITE.url}/maternity-pay-calculator/)
- [NHS Take-Home Pay Calculator](${SITE.url}/)
`;
}

function renderMaternityMd() {
  const bandRows = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const wkGross = sal / 52.143;
      const smp = 194.32;
      const wk1_8 = wkGross * 8;
      const wk9_26 = Math.min(wkGross, wkGross * 0.5 + smp) * 18;
      const wk27_39 = Math.min(wkGross * 0.9, smp) * 13;
      const totalGross52 = wk1_8 + wk9_26 + wk27_39;
      const avgMoGross = Math.round(totalGross52 / 12);
      const calcSpread = calculateNet(totalGross52, { bandSlug: b.slug });
      return `| ${b.band} Entry (${fmtGBP(sal)}) | ${fmtGBP(totalGross52)} | ${fmtGBP(avgMoGross)}/mo | ${fmtGBP(calcSpread.netMonthly)}/mo |`;
    })
    .join("\n");

  return `# NHS Maternity Pay Calculator 2026/27 — Section 15 OMP, SMP & 2 Jobs Breakdown

> Calculate your 2026/27 NHS Occupational Maternity Pay (OMP), Statutory Maternity Pay (SMP £194.32/wk, LEL £129/wk), dual-contract 2-job SMP rules, Equal Monthly Spread option, and Holiday Accrual across all 52 weeks.

Canonical: ${SITE.url}/maternity-pay-calculator/
Last updated: ${SITE.updated}

## 2026/27 NHS Occupational Maternity Pay (OMP) 4-Phase Timeline
To qualify for NHS Occupational Maternity Pay (Section 15), you must have **12 months of continuous NHS service** by the beginning of the 11th week before your Expected Week of Childbirth (EWC) and commit to returning to NHS employment for at least 3 months:

1. **Weeks 1 to 8 (8 Weeks):** **100% Full Pay** (inclusive of SMP).
2. **Weeks 9 to 26 (18 Weeks):** **50% Half Pay + Statutory Maternity Pay (£194.32/week)**, capped at 100% normal full pay.
3. **Weeks 27 to 39 (13 Weeks):** **Statutory Maternity Pay (£194.32/week = £842.05/calendar month)** (or 90% of average weekly earnings if lower).
4. **Weeks 40 to 52 (13 Weeks):** **Unpaid Maternity Leave** (many staff use accrued annual leave + 8 bank holidays to bridge this phase on 100% full pay).

## 2026/27 Total 52-Week Maternity Pay & Equal Monthly Spread by Band

| Band & Entry Salary | Total 52-Week Gross OMP+SMP | Equal Monthly Spread (Gross) | Equal Monthly Spread (Estimated Net/Mo) |
| :--- | :--- | :--- | :--- |
${bandRows}

## Related
- [NHS Maternity Pay Calculator (Interactive HTML)](${SITE.url}/maternity-pay-calculator/)
- [NHS Annual Leave Calculator](${SITE.url}/annual-leave-calculator/)
- [NHS Salary Calculator](${SITE.url}/)
`;
}

function renderAnnualLeaveMd() {
  return `# NHS Annual Leave Calculator 2026/27 — Section 13 Pro-Rata Hours & Bank Holiday Entitlement

> Convert your 2026/27 NHS Annual Leave and 8 Public Bank Holidays into exact working hours or days based on years of NHS service (0–4 yrs, 5–9 yrs, 10+ yrs), weekly contract hours, and shift length.

Canonical: ${SITE.url}/annual-leave-calculator/
Last updated: ${SITE.updated}

## 2026/27 NHS Agenda for Change Annual Leave Tiers (Section 13)

| Reckonable NHS Service | Annual Leave Days (1.0 FTE) | Bank Holidays (1.0 FTE) | Combined Total Days | Total Annual Hours (at 37.5h/wk) | 12.5-Hour Long Shifts Equivalent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **0 to 4 Years Service** | 27 days (202.5 hrs) | 8 days (60.0 hrs) | **35 days** | **262.5 hours** | 21.0 shifts |
| **5 to 9 Years Service** | 29 days (217.5 hrs) | 8 days (60.0 hrs) | **37 days** | **277.5 hours** | 22.2 shifts |
| **10+ Years Service** | 33 days (247.5 hrs) | 8 days (60.0 hrs) | **41 days** | **307.5 hours** | 24.6 shifts |

## Part-Time Pro-Rata NHS Holiday Hours Matrix (Leave + Bank Holidays Combined)

| Weekly Contracted Hours (FTE) | 0–4 Years Service | 5–9 Years Service | 10+ Years Service |
| :--- | :--- | :--- | :--- |
| **37.5 hrs/wk (1.00 FTE)** | 262.5 hrs (202.5 AL + 60.0 BH) | 277.5 hrs (217.5 AL + 60.0 BH) | 307.5 hrs (247.5 AL + 60.0 BH) |
| **30.0 hrs/wk (0.80 FTE)** | 210.0 hrs (162.0 AL + 48.0 BH) | 222.0 hrs (174.0 AL + 48.0 BH) | 246.0 hrs (198.0 AL + 48.0 BH) |
| **22.5 hrs/wk (0.60 FTE)** | 157.5 hrs (121.5 AL + 36.0 BH) | 166.5 hrs (130.5 AL + 36.0 BH) | 184.5 hrs (148.5 AL + 36.0 BH) |
| **18.75 hrs/wk (0.50 FTE)** | 131.25 hrs (101.25 AL + 30.0 BH) | 138.75 hrs (108.75 AL + 30.0 BH) | 153.75 hrs (123.75 AL + 30.0 BH) |
| **15.0 hrs/wk (0.40 FTE)** | 105.0 hrs (81.0 AL + 24.0 BH) | 111.0 hrs (87.0 AL + 24.0 BH) | 123.0 hrs (99.0 AL + 24.0 BH) |

## Related
- [NHS Annual Leave Calculator (Interactive HTML)](${SITE.url}/annual-leave-calculator/)
- [NHS Maternity Pay Calculator](${SITE.url}/maternity-pay-calculator/)
- [NHS Salary Calculator](${SITE.url}/)
`;
}

function renderBankShiftMd() {
  const bandRows = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const baseHr = +(sal / 1955.357).toFixed(2);
      const nightMult = b.slug === "band-2" ? 1.41 : b.slug === "band-3" ? 1.35 : 1.30;
      const sunMult = b.slug === "band-2" ? 1.83 : b.slug === "band-3" ? 1.69 : 1.60;
      const nightHr = (baseHr * nightMult).toFixed(2);
      const sunHr = (baseHr * sunMult).toFixed(2);
      const wtdDayShift = (baseHr * 11.5 * 1.1207).toFixed(2);
      const wtdSunShift = (baseHr * sunMult * 11.5 * 1.1207).toFixed(2);
      return `| ${b.band} Entry (${fmtGBP(sal)}) | £${baseHr.toFixed(2)}/hr | £${nightHr}/hr (+${Math.round((nightMult - 1) * 100)}%) | £${sunHr}/hr (+${Math.round((sunMult - 1) * 100)}%) | £${wtdDayShift} | £${wtdSunShift} |`;
    })
    .join("\n");

  return `# NHS Bank Shift & Overtime Calculator 2026/27 — Section 2 Unsocial Hours & Net Shift Pay

> Calculate your real 2026/27 NHS Bank Shift or Overtime take-home pay after marginal PAYE tax (20%/40%), 8% National Insurance, Section 2 night/weekend enhancements, and 12.07% WTD holiday pay.

Canonical: ${SITE.url}/bank-shift-calculator/
Last updated: ${SITE.updated}

## NHS Agenda for Change Section 2 Unsocial Hours Multipliers (2026/27)

| Pay Band Group | Standard Day | Nights (8pm–6am) & Saturdays | Sundays & Public Bank Holidays | Overtime (>37.5h/wk, Bands 2–7) | Bank Shift WTD Holiday Uplift |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Band 2** | 1.00x (Plain Time) | **1.41x (+41%)** | **1.83x (+83%)** | **1.50x (Time-and-a-half)** | +12.07% rolled-up |
| **Band 3** | 1.00x (Plain Time) | **1.35x (+35%)** | **1.69x (+69%)** | **1.50x (Time-and-a-half)** | +12.07% rolled-up |
| **Bands 4 to 9** | 1.00x (Plain Time) | **1.30x (+30%)** | **1.60x (+60%)** | **1.50x (Bands 4–7)** | +12.07% rolled-up |

## 2026/27 Hourly Bank Rates & 11.5-Hour Paid Long Shift Gross Earnings (Including +12.07% WTD)

| Band & Entry Salary | Plain Hourly Rate | Night/Saturday Hourly Rate | Sunday/BH Hourly Rate | 11.5h Paid Day Shift (incl. WTD) | 11.5h Paid Sunday Shift (incl. WTD) |
| :--- | :--- | :--- | :--- | :--- | :--- |
${bandRows}

## Related
- [NHS Bank Shift Calculator (Interactive HTML)](${SITE.url}/bank-shift-calculator/)
- [NHS Salary Calculator](${SITE.url}/)
- [NHS Pension Calculator](${SITE.url}/pension-calculator/)
`;
}

function renderBandMd(bandObj) {
  const bName = bandObj.band;
  const slug = bandObj.slug;
  const entry = bandObj.points[0];
  const top = bandObj.points[bandObj.points.length - 1];
  const roleSummary = bandObj.typicalRoles.slice(0, 3).join(", ");

  const stepRows = bandObj.points
    .map((pt) => {
      const uk = calculateNet(pt.annualSalary, { bandSlug: slug });
      const scot = calculateNet(pt.annualSalary, { bandSlug: slug, scotland: true });
      const inner = calculateNet(pt.annualSalary, { bandSlug: slug, hcasRegion: "inner" });
      const outer = calculateNet(pt.annualSalary, { bandSlug: slug, hcasRegion: "outer" });
      const fringe = calculateNet(pt.annualSalary, { bandSlug: slug, hcasRegion: "fringe" });
      return `| ${pt.step} (${pt.yearsExperience} yrs) | ${fmtGBP(pt.annualSalary)} | £${pt.hourlyRate.toFixed(2)}/hr | ${uk.pensionRate}% (${fmtGBP(uk.pensionMonthly)}/mo) | **${fmtGBP(uk.netMonthly)}/mo** | ${fmtGBP(scot.netMonthly)}/mo | ${fmtGBP(fringe.netMonthly)}/mo | ${fmtGBP(outer.netMonthly)}/mo | ${fmtGBP(inner.netMonthly)}/mo |`;
    })
    .join("\n");

  const fteRows = [
    { label: "Full-Time (37.5 hrs/wk · 1.00 FTE)", fte: 1, nights: 0 },
    { label: "Full-Time + 1 Night Shift/wk (11.5h night)", fte: 1, nights: 11.5 },
    { label: "Part-Time 4 Days (30.0 hrs/wk · 0.80 FTE)", fte: 0.8, nights: 0 },
    { label: "Part-Time 3 Days (22.5 hrs/wk · 0.60 FTE)", fte: 0.6, nights: 0 },
    { label: "Part-Time Half-Time (18.75 hrs/wk · 0.50 FTE)", fte: 0.5, nights: 0 },
  ]
    .map((pat) => {
      const c = calculateNet(entry.annualSalary, {
        bandSlug: slug,
        fte: pat.fte,
        nightHoursPerWeek: pat.nights,
      });
      return `| ${pat.label} | ${fmtGBP(c.grossAnnual)}/yr | ${fmtGBP(c.pensionMonthly)}/mo | ${fmtGBP(c.taxMonthly)}/mo | ${fmtGBP(c.niMonthly)}/mo | **${fmtGBP(c.netMonthly)}/mo** |`;
    })
    .join("\n");

  return `# NHS ${bName} Salary 2026/27 — Pay Scale Steps, Hourly Rate & Monthly Net Take-Home

> Independent 2026/27 NHS Agenda for Change ${bName} (${roleSummary}) salary breakdown: ${fmtGBP(entry.annualSalary)} to ${fmtGBP(top.annualSalary)} gross per year, exact monthly net pay after pension, PAYE tax, and NICs across England, Scotland, and London HCAS zones.

Canonical: ${SITE.url}/bands/${slug}/
Last updated: ${SITE.updated}

## ${bName} Overview (${roleSummary})
- **2026/27 Gross Salary Range:** **${fmtGBP(entry.annualSalary)}** (Entry) to **${fmtGBP(top.annualSalary)}** (Top Step)
- **Hourly Rate Range (37.5h/wk):** **£${entry.hourlyRate.toFixed(2)}/hr** to **£${top.hourlyRate.toFixed(2)}/hr**
- **Typical NHS Roles:** ${bandObj.typicalRoles.join(", ")}
- **NHS Pension Tier (2015 CARE):** **${calculateNet(entry.annualSalary, { bandSlug: slug }).pensionRate}%** (Entry) to **${calculateNet(top.annualSalary, { bandSlug: slug }).pensionRate}%** (Top Step)

## ${bName} Step Progression & Regional Net Monthly Take-Home Table (2026/27)

| Pay Step (Tenure) | Annual Gross | Hourly Rate | Pension Tier (Mo) | Rest of UK Net/Mo | Scotland Net/Mo | Fringe (+5%) Net/Mo | Outer London (+15%) Net/Mo | Inner London (+20%) Net/Mo |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${stepRows}

## ${bName} Entry (${fmtGBP(entry.annualSalary)}) Full-Time, Part-Time Pro-Rata & Night Shift Matrix

| Working Pattern | Annual Gross (incl. Unsocial) | Monthly Pension | Monthly PAYE Tax | Monthly NICs | Monthly Net Take-Home |
| :--- | :--- | :--- | :--- | :--- | :--- |
${fteRows}

## Related
- [${bName} Interactive Calculator & Full Guide](${SITE.url}/bands/${slug}/)
- [NHS Salary & Pension Calculator](${SITE.url}/)
- [NHS Pension Calculator](${SITE.url}/pension-calculator/)
- [NHS Bank Shift Calculator](${SITE.url}/bank-shift-calculator/)
`;
}

function renderBackPayMd() {
  const rows = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const oldSal = Math.round(sal / 1.033);
      const gain = sal - oldSal;
      const gross6Mo = Math.round(gain * 0.5);
      const rate = getPensionRate(sal);
      const taxRate = sal > 50270 ? 0.4 : 0.2;
      const niRate = sal > 50270 ? 0.02 : 0.08;
      const net6Mo = Math.round(
        gross6Mo * (1 - rate - (1 - rate) * taxRate - niRate)
      );
      return `| ${b.band} Entry | ${fmtGBP(oldSal)} | ${fmtGBP(sal)} | +${fmtGBP(gain)}/yr | ${fmtGBP(gross6Mo)} | **${fmtGBP(net6Mo)}** |`;
    })
    .join("\n");

  return `# NHS Back Pay & 3.3% Pay Rise Calculator 2026/27 — Net Arrears After Tax & Pension

> Calculate your exact 2026/27 NHS 3.3% Agenda for Change backdated arrears lump sum from 1 April after PAYE tax, National Insurance, NHS Pension, and Student Loan deductions.

Canonical: ${SITE.url}/pay-rise-backpay-calculator/
Last updated: ${SITE.updated}

## 2026/27 NHS 3.3% Pay Rise & 6-Month Arrears Table (Bands 2 to 9)

| NHS Band | Pre-Uplift Gross | 2026/27 New Gross | Annual Gross Gain (+3.3%) | 6-Mo Gross Back Pay | 6-Mo Net Back Pay Kept |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}

## Related
- [NHS Back Pay & Pay Rise Calculator (Interactive HTML)](${SITE.url}/pay-rise-backpay-calculator/)
- [NHS Band Promotion Calculator](${SITE.url}/promotion-calculator/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
`;
}

function renderPromotionMd() {
  const rows = nhsData.bands
    .slice(0, -1)
    .map((fromB, i) => {
      const toB = nhsData.bands[i + 1];
      const fSal = fromB.points[0].annualSalary;
      const tSal = toB.points[0].annualSalary;
      const fCalc = calculateNet(fSal, { bandSlug: fromB.slug });
      const tCalc = calculateNet(tSal, { bandSlug: toB.slug });
      return `| ${fromB.band} → ${toB.band} | ${fmtGBP(fSal)} | ${fmtGBP(tSal)} | +${fmtGBP(tSal - fSal)}/yr | ${fCalc.pensionRate}% → ${tCalc.pensionRate}% | **+${fmtGBP(tCalc.netMonthly - fCalc.netMonthly)}/mo** |`;
    })
    .join("\n");

  return `# NHS Band Promotion & Pension Bracket Trap Calculator 2026/27 — Band 5 to Band 6 Net Take-Home Reality

> Direct Answer: Is stepping up from Band 5 to Band 6 financially worth it in the NHS? Analysis of the £50/month promotion trap, 9.8% pension tier cliffs, and losing unsocial ward shifts.

Canonical: ${SITE.url}/promotion-calculator/
Last updated: ${SITE.updated}

## Executive Summary: Band 5 to Band 6 Promotion Reality (2026/27)

1. **The £50/Month Trap (Top of Band 5 to Band 6 Entry):**
   - Top of Band 5 (£39,043) to Band 6 Entry (£39,959) gives a gross raise of +£916/year (+£76.33/month).
   - After subtracting 9.8% NHS Pension (£7.48/mo), 20% basic PAYE tax (£13.77/mo), and 8% National Insurance (£6.11/mo), the net increase is only **+£48.98/month** (a 37.8% marginal deduction rate).
   - With a Plan 2 Student Loan (9%), the marginal deduction rate reaches **46.8%**, leaving just **+£42.11/month** (+£1.39/day).

2. **The Shift Loss Reality (Ward Night Shifts to Mon–Fri 9–5):**
   - A Band 5 Nurse working 1 night per week (+30% unsocial hours) earns ~£2,445/month net.
   - Stepping into a 9–5 clinic or specialist Band 6 post without enhancements yields £2,489/month net (+£44 difference).
   - Working 2 nights/week as Band 5 yields ~£2,650/month net; moving to a 9–5 Band 6 post results in an immediate **take-home pay cut of over -£160/month**.

3. **The Long-Term Career Win (Why Band 6 Pays Off):**
   - After 2 years, Band 6 reaches £42,170 (+£160/mo net).
   - After 5 years, Band 6 reaches £48,117 (+£470/mo net over Band 5 top).
   - 2015 CARE Pension: Top of Band 6 builds **£891.06/year of guaranteed annual retirement pension for life** (accrued at 1/54th of pensionable earnings), an extra +£168.04/year compared to Top of Band 5.

## 2026/27 NHS Band-to-Band Promotion Net Monthly Gain Table (Entry to Entry)

| Promotion Transition | Current Gross | Promoted Gross | Annual Gross Increase | Pension Tier Shift | Monthly Net Take-Home Gain |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}

## Frequently Asked Questions

### Why is the pay rise from Band 5 to Band 6 so small in month 1?
Because the base salary gap between the top of Band 5 (£39,043) and the entry of Band 6 (£39,959) is only £916/year (£76.33/mo). After statutory deductions (9.8% pension + 20% tax + 8% NI), over 37.8% of the pay rise is withheld at source.

### How does the NHS Pension tier cliff impact promotions?
Tier 3 is 8.3% (earnings up to £35,155) and Tier 4 is 9.8% (earnings £35,155 to £52,778). Advancing past £35,155 increases pension contributions by 1.5% across your entire salary, deducting an extra £955/year in pension contributions.

## Related
- [NHS Band Promotion & Pension Trap Calculator (Interactive HTML)](${SITE.url}/promotion-calculator/)
- [NHS Back Pay Calculator](${SITE.url}/pay-rise-backpay-calculator/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
`;
}

function renderRedundancyMd() {
  const rows = nhsData.bands
    .map((b) => {
      const sal = Math.min(80000, Math.max(23000, b.points[0].annualSalary));
      const mo = sal / 12;
      return `| ${b.band} Entry | ${fmtGBP(sal)} | ${fmtGBP(mo * 5)} | ${fmtGBP(mo * 10)} | ${fmtGBP(mo * 15)} | **${fmtGBP(Math.min(160000, mo * 24))}** |`;
    })
    .join("\n");

  return `# NHS Redundancy & MARS Severance Calculator 2026/27 — Section 16 & £30k Tax-Free

> Calculate your 2026/27 NHS Section 16 contractual redundancy pay (1 month per year of service up to 24 years, £80k salary cap) and NHS MARS voluntary severance after the £30,000 HMRC tax-free allowance.

Canonical: ${SITE.url}/redundancy-pay-calculator/
Last updated: ${SITE.updated}

## 2026/27 NHS Section 16 Redundancy Payout Matrix by Band & Reckonable Service

| NHS Band | Reckonable Salary (Cap £80k) | 5 Years (5 Mos) | 10 Years (10 Mos) | 15 Years (15 Mos) | 24 Years Max (24 Mos) |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}

## Related
- [NHS Redundancy & MARS Calculator (Interactive HTML)](${SITE.url}/redundancy-pay-calculator/)
- [NHS Pension Calculator](${SITE.url}/pension-calculator/)
- [NHS Salary Calculator](${SITE.url}/)
`;
}

function renderInternationalMd() {
  return `# NHS Salary & Health and Care Worker Visa Guide 2026/27 — International Healthcare Recruits

> Authoritative guidance for overseas nurses, doctors, and allied health professionals joining the UK NHS: Pre-OSCE (Band 4) vs Post-OSCE (Band 5) take-home pay, IHS exemption savings, and monthly remittance benchmarks.

Canonical: ${SITE.url}/international/
Last updated: ${SITE.updated}

## 1. Pre-OSCE (Band 4) vs Post-OSCE (Band 5) Pay Progression

| Stage | Agenda for Change Band | Gross Annual Salary | Gross Monthly Pay | NHS Pension Deduction | Monthly Take-Home Net |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Arrival & Pre-OSCE** | Band 4 Entry | £28,392 | £2,366.00 | -£153.79 (6.5%) | **~£1,889.63 / mo** |
| **Post-OSCE NMC PIN** | Band 5 Entry | £32,073 | £2,672.75 | -£221.84 (8.3%) | **~£2,080.39 / mo** |
| **Band 5 with Nights** | Band 5 + 1 Night/Wk | ~£35,665 | ~£2,972.08 | -£246.68 (8.3%) | **~£2,280.00 / mo** |

*Immediate OSCE Pass Pay Gain:* Passing your OSCE awards an extra **+£190.76/month net cash** (+£2,289/year clean take-home).

## 2. Monthly Remittance Benchmarks to Philippines, India & Overseas

| Country & Currency | Monthly Remittance (£ GBP) | Local Currency Equivalent | Typical Usage |
| :--- | :--- | :--- | :--- |
| **Philippines (PHP)** | £600 – £1,000 / mo | ₱43,500 – ₱72,500 PHP | Family upkeep, home mortgage, savings |
| **India (INR)** | £600 – £1,200 / mo | ₹64,000 – ₹128,000 INR | Education loans, family investments |
| **Spain / Eurozone (EUR)** | £500 – £900 / mo | €580 – €1,050 EUR | Eurozone savings, property payments |
| **Nigeria (NGN)** | £500 – £1,000 / mo | ₦950,000 – ₦1,900,000 NGN | Family upkeep, real estate construction |

## 3. Crucial Visa & Payroll Rules for Overseas Staff

1. **100% IHS Surcharge Exemption:** Health and Care Worker Visa holders are completely exempt from the £1,035/year Immigration Health Surcharge.
2. **Do NOT Opt Out of the NHS Pension:** The NHS 2015 CARE Pension builds an inflation-protected guaranteed income for life (1/54th annual accrual). The Trust contributes 23.7% on your behalf plus £64,000+ life assurance cover.
3. **UK Tax Code 1257L:** Verify your first ESR payslip shows tax code 1257L (standard £12,570 personal allowance).

## Related
- [NHS International Recruits Guide (Interactive HTML)](${SITE.url}/international/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
- [NHS Band Promotion & Pension Trap Calculator](${SITE.url}/promotion-calculator/)
`;
}

function renderEmbedMd() {
  return `# Embed Free NHS Salary & Pension Calculator Widget (2026/27)

> Embed instructions and code generator for nursing blogs, NHS Trust intranets, unions, and healthcare recruitment agencies. Add an interactive Agenda for Change take-home pay calculator to your website.

Canonical: ${SITE.url}/embed/
Last updated: ${SITE.updated}

## 1. Quick Embed Code Snippet

\`\`\`html
<!-- NetPayScale UK 2026/27 NHS Salary Calculator Embed -->
<iframe
  src="${SITE.url}/embed/calculator/"
  width="100%"
  height="580"
  style="border: 1px solid #e2e8f0; border-radius: 16px; max-width: 640px; width: 100%; display: block; margin: 0 auto; box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);"
  title="NHS Salary & Pension Calculator 2026/27"
  loading="lazy"
></iframe>
<div style="font-size: 12px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; text-align: center; margin-top: 8px; color: #64748b;">
  Free NHS payroll data provided by <a href="${SITE.url}/" target="_blank" rel="noopener" style="color: #005EB8; font-weight: 600; text-decoration: underline;">NetPayScale UK</a> (2026/27 Agenda for Change)
</div>
\`\`\`

## 2. Supported Parameters

Customize the embed widget URL with query parameters:
- **band**: Set default pay band (e.g. \`?band=band-5\`, \`?band=band-6\`, \`?band=band-2\`). Defaults to Band 5.
- **theme**: Set visual theme (\`?theme=light\` or \`?theme=dark\`).
- **region**: Set default London weighting (\`?region=inner\`, \`?region=outer\`, \`?region=fringe\`, \`?region=standard\`).

## 3. Features
- Confirmed 2026/27 Agenda for Change (+3.3%) pay points
- Real-time take-home pay, HMRC PAYE tax, Class 1 NI, and 2015 CARE Pension tiers (5.2% to 12.5%)
- London Weighting (HCAS) support up to +£8,746/yr
- Zero external tracking or advertising scripts; sub-50ms Cloudflare edge delivery

## Related
- [Embed Generator Tool (Interactive HTML)](${SITE.url}/embed/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
- [NHS Band 5 Salary Hub](${SITE.url}/bands/band-5/)
`;
}

function renderUnsocialHoursMd() {
  return `# NHS Unsocial Hours & Night Shift Pay Calculator 2026/27 (Agenda for Change Section 2)

> Independent NHS Section 2 Table 2 unsocial hours guidance, night shift enhancements (+41% Band 2, +35% Band 3, +30% Bands 4–9), Saturday uplifts, and Sunday/Bank Holiday enhancements (+83% Band 2, +69% Band 3, +60% Bands 4–9) across Bands 2 to 9.

Canonical: ${SITE.url}/unsocial-hours-calculator/
Last updated: ${SITE.updated}

## 1. Agenda for Change Section 2 Table 2 Statutory Terms

Under NHS Agenda for Change Terms and Conditions of Service (Section 2: Maintaining round the clock services):

| Pay Band Group | Weekday Nights (20:00 – 06:00) | Saturdays (Midnight to Midnight) | Sundays & Public Holidays |
| :--- | :--- | :--- | :--- |
| **Band 2** (HCAs & Support Staff) | Plain Time + 41% (1.41x) | Plain Time + 41% (1.41x) | Plain Time + 83% (1.83x) |
| **Band 3** (Senior HCAs & ECAs) | Plain Time + 35% (1.35x) | Plain Time + 35% (1.35x) | Plain Time + 69% (1.69x) |
| **Bands 4 to 9** (Nurses, Midwives, AHPs, Leaders) | Plain Time + 30% (1.30x) | Plain Time + 30% (1.30x) | Plain Time + 60% (1.60x) |

## 2. Band 5 Staff Nurse Hourly Rates (2026/27 Entry Point)

- Basic Hourly Rate: £16.40 / hr
- Weekday Night Rate (+30%): £21.32 / hr (+£4.92/hr extra)
- Saturday Rate (+30%): £21.32 / hr (+£4.92/hr extra)
- Sunday / Bank Holiday Rate (+60%): £26.24 / hr (+£9.84/hr extra)

## 3. Tax and Pension Treatment of Unsocial Hours

1. **Pensionable Status:** Contractual unsocial hours payments paid as part of basic contracted working hours (up to 37.5 hours per week) are pensionable under the 2015 NHS CARE Scheme. Non-contractual overtime shifts exceeding 37.5 hours are non-pensionable.
2. **HMRC PAYE Tax & National Insurance:** Unsocial enhancements are treated as taxable employment income subject to 20% basic rate income tax and 8% Class 1 National Insurance.
3. **Net Cash Retention:** Clinical staff keep approximately 68p to 72p of every £1 of gross unsocial enhancement earned.

## Related
- [NHS Unsocial Hours Calculator (Interactive HTML)](${SITE.url}/unsocial-hours-calculator/)
- [NHS Bank Shift & Overtime Calculator](${SITE.url}/bank-shift-calculator/)
- [NHS Band 5 to Band 6 Promotion Trap Calculator](${SITE.url}/promotion-calculator/)
- [NHS Salary Calculator](${SITE.url}/)
`;
}

function renderAgencyVsBankMd() {
  return `# NHS Bank vs. Agency vs. Substantive Pay Calculator 2026/27 — Inside IR35 Umbrella vs. +12.07% WTR Holiday Pay

> Compare exact net take-home pay and hidden costs between Permanent NHS Substantive contracts, Trust Staff Bank (+12.07% WTR holiday pay uplift), and Agency Nursing Inside IR35 (after 15% Employer NI above £5,000/yr, 0.5% Apprenticeship Levy, and umbrella fees).

Canonical: ${SITE.url}/agency-vs-bank-calculator/
Last updated: ${SITE.updated}

---

## Quick Answer (NHS Bank vs. Agency Nursing)
Under UK Agenda for Change rules, an **NHS Staff Bank** shift includes a statutory **+12.07% Working Time Regulations (WTR) holiday pay uplift** with zero middleman deductions and access to the 2015 CARE pension (+23.78% employer deposit). Conversely, **Agency nursing inside IR35** requires the worker to pay **Employer NI (15% above £96/wk)**, **Apprenticeship Levy (0.5%)**, and weekly umbrella fees (£20–£30/wk) from their headline rate, eroding **35% to 45%** of the advertised pay.

---

## Contractual Deductions & Rights Comparison

| Feature / Employment Right | Permanent Substantive AfC | NHS Staff Bank | Agency (Inside IR35 Umbrella) |
| :--- | :--- | :--- | :--- |
| **Contractual Security** | Guaranteed permanent contracted hours | Zero-hours flexibility | Zero-hours (vulnerable to shift cancellations) |
| **Holiday Pay Accrual** | 27–33 days + 8 Bank Holidays paid | **+12.07% WTR uplift** paid on every hour | Rolled-up from headline rate (no extra funding) |
| **Employer NI (15% >£5,000/yr)** | Paid by NHS Trust (zero worker deduction) | Paid by NHS Trust (zero worker deduction) | **Deducted from worker assignment rate** |
| **Apprenticeship Levy (0.5%)** | Paid by NHS Trust | Paid by NHS Trust | **Deducted from worker assignment rate** |
| **Umbrella Margin** | £0 / None | £0 / None | **−£20 to −£30 per week (−£100/mo)** |
| **NHS 2015 CARE Pension** | Automatic (1/54th pot + 23.78% employer) | Opt-in available (Trust contributes) | Zero NHS pension (usually basic 3% NEST) |
| **Occupational Sick Pay** | Up to 6 months full + 6 months half pay | Statutory Sick Pay only | Statutory Sick Pay only (£123.25/wk) |
| **Death in Service Benefit** | 2x annual salary tax-free lump sum | Eligible if contributing to NHS pension | Zero life assurance coverage |

---

## Why Agency Headline Rates Deceive (The Inside IR35 Umbrella Trap)

When an agency quotes an assignment rate of **£36.00/hour** for 37.5 hours/week (£1,350/wk gross):
1. **Umbrella Margin:** −£25.00/wk
2. **Apprenticeship Levy (0.5%):** −£6.75/wk
3. **Employer Class 1 NI (15% on earnings >£96/wk):** −£162.89/wk (solved algebraically so gross + Employer NI fits inside assignment rate)
4. **Worker Gross Taxable Pay:** ~£1,155.36/wk (£30.81/hr effective gross, losing −£5.19/hr before employee tax!)
5. **Employee PAYE Tax (20% / 40%) + Employee NI (8% / 2%):** deducted from taxable gross.

---

## How the 12.07% NHS Staff Bank Holiday Pay Works
Under the UK Working Time Regulations:
$$\\text{Statutory Holiday Entitlement} = 5.6 \\text{ weeks}$$
$$\\text{Working Weeks per Year} = 52 - 5.6 = 46.4 \\text{ weeks}$$
$$\\text{Accrual Rate} = \\frac{5.6}{46.4} = 12.0689\\% \\approx 12.07\\%$$

* **Band 5 Nurse (Step 0):** £16.40/hr base + £1.98/hr holiday pay = **£18.38/hr gross bank rate**.
* **Band 6 Nurse (Step 0):** £20.44/hr base + £2.47/hr holiday pay = **£22.91/hr gross bank rate**.

---

## Related Tools
- [NHS Bank vs. Agency vs. Permanent Calculator (Interactive HTML)](${SITE.url}/agency-vs-bank-calculator/)
- [NHS Band 5 to 6 Promotion & Pension Trap Tool](${SITE.url}/promotion-calculator/)
- [Section 2 Unsocial Hours Shift Pay Calculator](${SITE.url}/unsocial-hours-calculator/)
- [NHS 2015 CARE Pension Calculator](${SITE.url}/pension-calculator/)
- [Top 50 NHS Trusts Directory](${SITE.url}/trusts/)
`;
}

function renderTrustsMd() {
  const trustRows = trustsData
    .map(
      (t) =>
        `| **${t.name}** | \`${t.code}\` | ${t.city} | ${t.hcasRate} | £${t.band5StartingGross.toLocaleString("en-GB")} | ~£${t.band5StartingNetMonthly.toLocaleString("en-GB")}/mo |`
    )
    .join("\n");

  return `# Top 50 NHS Trusts & Hospital Pay Directory 2026/27 (London Weighting HCAS)

> Independent directory of the 50 largest NHS Hospital Trusts and Health Boards in the UK: exact High Cost Area Supplement (HCAS) allowances, starting Band 5 gross and net monthly take-home pay, and hospital sites.

Canonical: ${SITE.url}/trusts/
Last updated: ${SITE.updated}

## 1. High Cost Area Supplement (HCAS) Rules for 2026/27

Under Agenda for Change Section 4 (Annex 8 & Annex 9):
- **Inner London (20% of basic):** Minimum £5,794, Maximum £8,746 / year.
- **Outer London (15% of basic):** Minimum £4,870, Maximum £6,137 / year.
- **Fringe Zone (5% of basic):** Minimum £1,346, Maximum £2,270 / year.
- **National Standard (0%):** Standard national AfC pay rates across regional England, Scotland, Wales, and Northern Ireland.

## 2. Directory of 50 Major UK NHS Trusts

| NHS Trust / Health Board | ODS Code | Location | London Weighting (HCAS) | Starting Band 5 Gross | Starting Band 5 Net Pay |
| :--- | :--- | :--- | :--- | :--- | :--- |
${trustRows}

## Related
- [Top 50 NHS Trusts Pay Directory (Interactive HTML)](${SITE.url}/trusts/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
- [NHS Band 5 to Band 6 Promotion Trap Calculator](${SITE.url}/promotion-calculator/)
- [NHS Unsocial Hours & Night Shift Pay Calculator](${SITE.url}/unsocial-hours-calculator/)
`;
}

function renderTrustDetailMd(t) {
  const hospitals = t.majorHospitals.join(", ");
  return `# ${t.name} (${t.code}) - 2026/27 Salary Scales & Pay Bands

> Independent 2026/27 Agenda for Change salary and take-home pay tables for ${t.name} (${t.code}). Includes ${t.hcasRate}, starting Band 5 take-home pay, and hospital site allocations.

Canonical: ${SITE.url}/trusts/${t.id}/
Last updated: ${SITE.updated}

## 1. Key Trust Facts
- **Trust Name:** ${t.name} (${t.shortName})
- **ODS Code:** ${t.code}
- **Geographic Area:** ${t.city}
- **Region / Health Board:** ${t.region}
- **Allowance Zone (HCAS):** ${t.hcasRate}
- **Starting Band 5 Gross Pay:** £${t.band5StartingGross.toLocaleString("en-GB")}/year
- **Starting Band 5 Net Pay:** ~£${t.band5StartingNetMonthly.toLocaleString("en-GB")}/month
- **Clinical Workforce:** ${t.staffCount}
- **Hospital Sites (${t.majorHospitals.length}):** ${hospitals}

## 2. Executive Pay Answer
Under the 2026/27 NHS Agenda for Change pay deal (+3.3%), healthcare staff at **${t.name}** receive ${t.hcasRate}. A newly qualified Band 5 nurse starts at **£${t.band5StartingGross.toLocaleString("en-GB")}/year gross** (approx. **£${t.band5StartingNetMonthly.toLocaleString("en-GB")} net/month** in take-home pay after PAYE tax, National Insurance, and 8.3% NHS CARE pension deductions).

## 3. Related Links
- [${t.name} Pay Scales (Interactive HTML)](${SITE.url}/trusts/${t.id}/)
- [Top 50 NHS Trusts Pay Directory](${SITE.url}/trusts/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
- [NHS Band 5 to Band 6 Promotion Trap Calculator](${SITE.url}/promotion-calculator/)
- [NHS Unsocial Hours & Night Shift Pay Calculator](${SITE.url}/unsocial-hours-calculator/)
`;
}

function renderRolesMd() {
  const rows = roleHubsData
    .map((r) => {
      const entryPt = r.points[0];
      const topPt = r.points[r.points.length - 1];
      const entryCalc = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug });
      const topCalc = calculateNet(topPt.annualSalary, { bandSlug: r.bandSlug });
      const innerCalc = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug, hcasRegion: "inner" });
      return `| [${r.roleName}](${SITE.url}/roles/${r.roleSlug}/) | ${r.band} | ${fmtGBP(entryPt.annualSalary)} (${fmtGBP(entryCalc.netMonthly)}/mo net) | ${fmtGBP(topPt.annualSalary)} (${fmtGBP(topCalc.netMonthly)}/mo net) | £${entryPt.hourlyRate.toFixed(2)}/hr | ${fmtGBP(innerCalc.netMonthly)}/mo |`;
    })
    .join("\n");

  return `# NHS Job Roles & Clinical Career Salary Directory 2026/27 (41 Careers)

> Independent 2026/27 NHS Agenda for Change salary, hourly rate, and net monthly take-home pay directory across 41 clinical, allied health, scientific, and leadership job titles (Bands 2 to 9).

Canonical: ${SITE.url}/roles/
Last updated: ${SITE.updated}

## 2026/27 NHS Job Role Salary & Net Monthly Take-Home Master Table (All 41 Roles)

| NHS Job Role | AfC Band | Starting Gross (Monthly Net) | Top Step Gross (Monthly Net) | Basic Hourly | Inner London Entry Net/Mo |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}

## Related
- [NHS Job Roles Directory (Interactive HTML)](${SITE.url}/roles/)
- [NHS Salary & Take-Home Calculator](${SITE.url}/)
- [Top 50 NHS Trusts Pay Directory](${SITE.url}/trusts/)
`;
}

function renderRoleDetailMd(r) {
  const entryPt = r.points[0];
  const topPt = r.points[r.points.length - 1];
  const entryCalc = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug });
  const topCalc = calculateNet(topPt.annualSalary, { bandSlug: r.bandSlug });
  const innerEntry = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug, hcasRegion: "inner" });
  const outerEntry = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug, hcasRegion: "outer" });
  const fringeEntry = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug, hcasRegion: "fringe" });
  const scotEntry = calculateNet(entryPt.annualSalary, { bandSlug: r.bandSlug, scotland: true });
  const nightRate = (entryPt.hourlyRate * (r.bandSlug === "band-2" ? 1.41 : r.bandSlug === "band-3" ? 1.35 : 1.30)).toFixed(2);
  const sunRate = (entryPt.hourlyRate * (r.bandSlug === "band-2" ? 1.83 : r.bandSlug === "band-3" ? 1.69 : 1.60)).toFixed(2);

  const stepRows = r.points
    .map((pt) => {
      const c = calculateNet(pt.annualSalary, { bandSlug: r.bandSlug });
      return `| ${pt.step} (${pt.yearsExperience} yrs) | ${fmtGBP(pt.annualSalary)} | £${pt.hourlyRate.toFixed(2)}/hr | ${c.pensionRate}% (${fmtGBP(c.pensionMonthly)}/mo) | **${fmtGBP(c.netMonthly)}/mo** (${fmtGBP(c.netAnnual)}/yr) |`;
    })
    .join("\n");

  return `# NHS ${r.roleName} Salary 2026/27 (${r.band}) — Pay Scale, Hourly Rate & Take-Home Pay

> Independent 2026/27 NHS ${r.roleName} (${r.band}) salary UK: ${fmtGBP(entryPt.annualSalary)} to ${fmtGBP(topPt.annualSalary)} gross per year (£${entryPt.hourlyRate.toFixed(2)}/hr). Monthly net take-home pay is ${fmtGBP(entryCalc.netMonthly)}/mo at entry and ${fmtGBP(topCalc.netMonthly)}/mo at top step after PAYE tax, NI, and ${entryCalc.pensionRate}% CARE pension.

Canonical: ${SITE.url}/roles/${r.roleSlug}/
Last updated: ${SITE.updated}

## 1. Key 2026/27 Pay Facts for NHS ${r.roleName} (${r.band})
- **Agenda for Change Band:** ${r.band}
- **Starting Gross Salary:** ${fmtGBP(entryPt.annualSalary)}/yr (£${entryPt.hourlyRate.toFixed(2)}/hr)
- **Top Step Gross Salary:** ${fmtGBP(topPt.annualSalary)}/yr (£${topPt.hourlyRate.toFixed(2)}/hr)
- **Basic Daytime Hourly Rate:** £${entryPt.hourlyRate.toFixed(2)}/hr | **Night/Saturday Rate:** £${nightRate}/hr | **Sunday/BH Rate:** £${sunRate}/hr
- **Monthly Net Take-Home (National):** **${fmtGBP(entryCalc.netMonthly)}/mo** (Entry) to **${fmtGBP(topCalc.netMonthly)}/mo** (Top Step)
- **Regional Entry Net Pay:** Inner London (+20%): **${fmtGBP(innerEntry.netMonthly)}/mo** | Outer London (+15%): **${fmtGBP(outerEntry.netMonthly)}/mo** | Fringe (+5%): **${fmtGBP(fringeEntry.netMonthly)}/mo** | Scotland: **${fmtGBP(scotEntry.netMonthly)}/mo**

## 2. ${r.roleName} (${r.band}) Pay Step Progression Table (2026/27)

| Experience Step | Annual Gross | Hourly Rate | 2015 CARE Pension | Monthly Net Take-Home |
| :--- | :--- | :--- | :--- | :--- |
${stepRows}

## 3. Related Links
- [NHS ${r.roleName} Interactive Salary Calculator (HTML)](${SITE.url}/roles/${r.roleSlug}/)
- [All 41 NHS Job Roles Directory](${SITE.url}/roles/)
- [NHS ${r.band} Pay Scale Guide](${SITE.url}/bands/${r.bandSlug}/)
`;
}

function renderScotlandPayMd() {
  const rows = nhsData.bands
    .map((b) => {
      const entry = b.points[0];
      const scot = calculateNet(entry.annualSalary, { bandSlug: b.slug, scotland: true });
      const eng = calculateNet(entry.annualSalary, { bandSlug: b.slug, scotland: false });
      const scot35Hourly = (entry.annualSalary / 1825).toFixed(2);
      return `| ${b.band} Entry | ${fmtGBP(entry.annualSalary)} | £${scot35Hourly}/hr | £${entry.hourlyRate.toFixed(2)}/hr | ${fmtGBP(scot.netMonthly)}/mo | ${fmtGBP(eng.netMonthly)}/mo |`;
    })
    .join("\n");

  return `# NHS Scotland Pay Calculator 2026/27 — 35-Hour Week, S1257L Tax & Take-Home Pay

> Independent 2026/27 NHS Scotland Agenda for Change salary, 35.0-hour working week (1,825 hrs/yr), and Scottish 6-band Income Tax (S1257L: 19%–48%) calculator.

Canonical: ${SITE.url}/scotland-pay-calculator/
Last updated: ${SITE.updated}

## 1. Key NHS Scotland 2026/27 Pay & Working Week Rules
- **35.0-Hour Full-Time Working Week:** Full-time NHS Scotland staff work 35.0 hours/week (1,825 hours/year) vs 37.5 hours/week (1,955.36 hours/year) in NHS England—delivering a **+7.14% higher effective hourly rate** and **130.36 extra free hours per year**.
- **Scottish Devolved Income Tax (S1257L, 2026/27):** Starter 19% (£12,571–£16,537), Basic 20% (£16,538–£29,526), Intermediate 21% (£29,527–£43,662), Higher 42% (£43,663–£75,000), Advanced 45% (£75,001–£125,140), Top 48% (>£125,140).

## 2. NHS Scotland vs. NHS England Entry Pay Comparison (Bands 2 to 9)

| Band | Annual Gross | Scotland 35h Rate | England 37.5h Rate | Scotland Net/Mo (S1257L) | England Net/Mo (1257L) |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}
`;
}

function renderPartTimePayMd() {
  const rows = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const wte05 = calculateNet(sal, { bandSlug: b.slug, fte: 0.5 });
      const wte06 = calculateNet(sal, { bandSlug: b.slug, fte: 0.6 });
      const wte08 = calculateNet(sal, { bandSlug: b.slug, fte: 0.8 });
      const wte10 = calculateNet(sal, { bandSlug: b.slug, fte: 1.0 });
      return `| ${b.band} Entry | ${fmtGBP(wte05.netMonthly)}/mo | ${fmtGBP(wte06.netMonthly)}/mo | ${fmtGBP(wte08.netMonthly)}/mo | ${fmtGBP(wte10.netMonthly)}/mo |`;
    })
    .join("\n");

  return `# NHS Part-Time & Pro-Rata Salary Calculator 2026/27 — 15h, 18.75h, 22.5h & 30h WTE Pay

> Calculate 2026/27 NHS Agenda for Change part-time pro-rata net take-home pay across 0.4, 0.5, 0.6, and 0.8 WTE contracts, including pro-rata HCAS and Section 13 holiday hours.

Canonical: ${SITE.url}/part-time-pay-calculator/
Last updated: ${SITE.updated}

## 1. NHS Pro-Rata Formula & Tax Advantage
- **Pro-Rata WTE Formula:** \`Pro-Rata Gross = Full-Time Salary × (Contracted Weekly Hours ÷ 37.5)\`.
- **Full £12,570 Personal Allowance:** Because the £12,570 tax-free Personal Allowance is not reduced for part-time workers, part-time NHS staff keep a higher percentage of their gross salary in net take-home pay.

## 2. Part-Time Net Monthly Take-Home Matrix (2026/27)

| Band | 18.75h (0.5 WTE) Net | 22.5h (0.6 WTE) Net | 30.0h (0.8 WTE) Net | 37.5h (1.0 WTE) Net |
| :--- | :--- | :--- | :--- | :--- |
${rows}
`;
}

function renderHourlyRateMd() {
  const rows = nhsData.bands
    .flatMap((b) => {
      const nightM = b.band === "Band 2" ? 1.41 : b.band === "Band 3" ? 1.35 : 1.3;
      const sunM = b.band === "Band 2" ? 1.83 : b.band === "Band 3" ? 1.69 : 1.6;
      return b.points.map((pt) => {
        return `| ${b.band} ${pt.step} | ${fmtGBP(pt.annualSalary)} | £${pt.hourlyRate.toFixed(2)}/hr | £${(pt.hourlyRate * nightM).toFixed(2)}/hr | £${(pt.hourlyRate * sunM).toFixed(2)}/hr | £${(pt.hourlyRate * 1.1207).toFixed(2)}/hr |`;
      });
    })
    .join("\n");

  return `# NHS Hourly Pay Rates 2026/27 (Bands 2 to 9) — Basic, Night, Weekend, Overtime & Bank Chart

> Complete 2026/27 NHS Agenda for Change hourly rate chart across all 25 spine points (Bands 2 to 9), comparing Basic (1.0x), Night/Saturday (+41%/+35%/+30%), Sunday/BH (+83%/+69%/+60%), and Bank (+12.07% WTR) hourly rates.

Canonical: ${SITE.url}/hourly-rate-calculator/
Last updated: ${SITE.updated}

## 1. 2026/27 NHS Hourly Pay Rates Master Table (All Spine Points)

| Band & Step | Annual Gross | Basic Day (1.0x) | Night / Saturday | Sunday / Bank Holiday | Bank (+12.07% WTR) |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}
`;
}

function renderPayRise2027Md() {
  const rows = nhsData.bands
    .flatMap((b) =>
      b.points.map((pt) => {
        const g26 = pt.annualSalary;
        const g27 = Math.round(g26 * 1.024);
        const hr27 = (g27 / 1955.36).toFixed(2);
        const c26 = calculateNet(g26, { bandSlug: b.slug });
        const c27 = calculateNet(g27, { bandSlug: b.slug });
        return `| ${b.band} ${pt.step} | ${fmtGBP(g26)} (£${pt.hourlyRate.toFixed(2)}/hr) | ${fmtGBP(g27)} (£${hr27}/hr) | +${fmtGBP(g27 - g26)}/yr | ${fmtGBP(c26.netMonthly)}/mo → **${fmtGBP(c27.netMonthly)}/mo** (+${fmtGBP(c27.netMonthly - c26.netMonthly)}/mo) |`;
      })
    )
    .join("\n");

  return `# NHS Pay Rise 2027/28 Calculator — 2.4% DHSC Proposal (19 Oct 2026) & Band 2–9 Net Take-Home

> Independent analysis and net take-home calculator for the 2027/28 NHS Agenda for Change pay round following the Department of Health and Social Care (DHSC) and NHS England joint written evidence to the NHS Pay Review Body (19 October 2026) proposing a 2.4% uplift.

Canonical: ${SITE.url}/nhs-pay-rise-2027/
Last updated: 2026-11-01

## 1. Confirmed Facts vs. Opening Government Proposal (As of 1 November 2026)
- **19 October 2026 DHSC & NHS England Evidence:** Proposed a **2.4% pay uplift** for Agenda for Change staff in 2027/28 (and 2.4% to the DDRB for doctors/dentists).
- **Historical Context:** In October 2025, DHSC proposed 2.5% for 2026/27 before the NHSPRB (39th Report) recommended the confirmed **3.3% 2026/27 award**.
- **28 October 2026 Autumn Budget Impact:** Income Tax Personal Allowance (£12,570) and Higher Rate threshold (£50,270) remain frozen in 2027/28.
- **Effective Date:** 1 April 2027.

## 2. 2026/27 Confirmed Pay vs. 2027/28 (+2.4% DHSC Proposal) Across All 25 Spine Points

| Band & Step | 2026/27 Confirmed (Hr) | 2027/28 at +2.4% (Hr) | Annual Gross Gain | Monthly Net Take-Home (2026/27 → 2027/28) |
| :--- | :--- | :--- | :--- | :--- |
${rows}
`;
}

function renderPayslipExplainedMd() {
  return `# NHS Payslip Explained 2026/27 — Every Electronic Staff Record (ESR) Code Decoded

> Complete reference to NHS Electronic Staff Record (ESR) payslip codes: Night Duty EN, Saturday EN, Sunday EN, AfC Absence, AfC Absence NP, WTD Pay (+12.07%), Basic Pay Arrs, and fractional PAID/DUE hours.

Canonical: ${SITE.url}/nhs-payslip-explained/
Last updated: 2026-11-01

## 1. Most Searched NHS ESR Payslip Codes
- **Night Duty EN / Unsocial EN (Section 2 Table 2):** Weekday night enhancement (8pm–6am) paid at +41% (Band 2), +35% (Band 3), or +30% (Bands 4–9). Pensionable.
- **Saturday EN (Section 2 Table 2):** Saturday enhancement paid at +41% (Band 2), +35% (Band 3), or +30% (Bands 4–9). Pensionable.
- **Sunday EN / Bank Hol EN (Section 2 Table 2):** Sunday and Public Holiday enhancement paid at +83% (Band 2), +69% (Band 3), or +60% (Bands 4–9). Pensionable.
- **AfC Absence (Section 13.9):** Pensionable holiday pay top-up paid automatically during annual leave based on your average regular unsocial hours enhancements.
- **AfC Absence NP (Section 13.9):** Non-pensionable ('NP') holiday pay top-up calculated on regularly worked overtime.
- **WTD Pay (+12.07%):** Working Time Directive rolled-up statutory holiday pay paid on NHS Staff Bank shifts.
- **Why PAID/DUE Hours Are Smaller Than WKD/EARNED Hours:** Because basic daytime pay is already included in your monthly Basic Pay line, ESR multiplies your unsocial hours worked by the enhancement percentage (e.g. 34.50 hours × 30% = 10.35 PAID/DUE hours) and pays those fractional hours at your plain hourly rate.
`;
}

function renderCarMileageMd() {
  return `# NHS Salary Sacrifice Car (EV Fleet) & Section 17 Mileage Calculator 2026/27 (59p/Mile)

> Calculate your post-tax monthly cost on an NHS Fleet Solutions / Tusker EV salary sacrifice car (including 4% 2026/27 EV Benefit-in-Kind and 1/54th CARE pension impact) plus Section 17 NHS business mileage rates (59p/mile first 3,500 miles, 24p/mile above, 30p/mile reserve rate).

Canonical: ${SITE.url}/salary-sacrifice-mileage-calculator/
Last updated: 2026-11-01

## 1. NHS Section 17 Business Mileage Rates (2026/27)

| Vehicle Category | NHS Section 17 Rate | Annual Threshold | HMRC Tax-Free AMAP | Tax / P87 MAR Treatment |
| :--- | :--- | :--- | :--- | :--- |
| **Car (Standard Rate)** | **59p / mile** | Up to 3,500 miles/yr (£2,065/yr) | 45p / mile | 14p/mile excess is taxable (PAYE + NI) |
| **Car (Above Threshold)** | **24p / mile** | Over 3,500 miles/yr | 45p (up to 10k miles) | 100% Tax-Free + Claim P87 on 21p gap |
| **Reserve / NHS Lease Car** | **30p / mile** | All business miles | 45p (up to 10k miles) | 100% Tax-Free + Claim P87 on 15p gap |
| **Motorcycle** | **29p / mile** | All business miles | 24p / mile | 5p/mile excess is taxable |
| **Pedal Cycle** | **20p / mile** | All business miles | 20p / mile | 100% Tax-Free |
| **Heavy / Bulky Equipment** | **+3p / mile** | Added per eligible mile | Included in AMAP | Taxed if total rate exceeds 45p/mile |

## 2. NHS EV Car Salary Sacrifice & 1/54th CARE Pension Trade-Off (2026/27)
- **Tax & NI Savings:** Gross lease sacrifice reduces PAYE Income Tax (20%/40%), Class 1 Employee NI (8%/2%), Student Loan (9%), and NHS Pension contributions.
- **2026/27 EV Benefit-in-Kind (BiK):** Pure electric cars (0g/km CO2) attract **4% BiK** of the P11D list price in 2026/27 (rising to 5% in 2027/28).
- **1/54th CARE Pension Reduction:** Every £5,400/year (£450/mo) of gross salary sacrificed reduces that year's guaranteed annual pension accrual by **£100/year for life** (£5,400 ÷ 54).
`;
}

function renderNorthernIrelandPayMd() {
  return `# NHS Northern Ireland (HSCNI) Pay Calculator 2026/27 — 3.3% Unpaid Backpay & RCN Strike Ballot

> Compare HSC Northern Ireland 2025/26 salaries currently in payment against the delayed 3.3% 2026/27 Agenda for Change parity scale and calculate 7+ months of accrued backpay since 1 April 2026.

Canonical: ${SITE.url}/northern-ireland-pay-calculator/
Last updated: 2026-11-01

## 1. HSCNI 2026/27 Pay Status & RCN Strike Ballot (14 Oct – 20 Nov 2026)
- **Current Payment Status:** As of 1 November 2026, Health and Social Care Northern Ireland (HSCNI) staff remain paid on the **2025/26 pay scale** while awaiting NI Executive funding (£120m) for the 3.3% NHSPRB 39th Report recommendation.
- **RCN Northern Ireland Strike Ballot:** Opened **14 October 2026**, closing **Friday 20 November 2026**.
- **Backpay Rule:** Once implemented, the 3.3% uplift is backdated to **1 April 2026**.

## 2. HSCNI 2025/26 (Paid Now) vs. 2026/27 (+3.3% Parity) & 7-Month Accrued Backpay (Apr–Oct 2026)

| HSCNI Band | 2025/26 Confirmed (In Payment) | 2026/27 (+3.3% Parity Scale) | Annual Parity Gap | 7-Month Gross Backpay Owed (Apr–Oct) |
| :--- | :--- | :--- | :--- | :--- |
| **Band 2** | £24,465 (£12.50/hr) | £25,272 (£12.92/hr) | +£807/yr | £471 |
| **Band 3** | £24,937 → £26,598 | £25,760 → £27,476 | +£823 → +£878/yr | £480 – £512 |
| **Band 4** | £27,485 → £30,162 | £28,392 → £31,157 | +£907 → +£995/yr | £529 – £580 |
| **Band 5** | £31,049 → £37,796 | £32,073 → £39,043 | +£1,024 → +£1,247/yr | £597 – £727 |
| **Band 6** | £38,682 → £46,580 | £39,959 → £48,117 | +£1,277 → +£1,537/yr | £745 – £897 |
| **Band 7** | £47,810 → £54,710 | £49,387 → £56,515 | +£1,577 → +£1,805/yr | £920 – £1,053 |
| **Band 8a** | £55,690 → £62,682 | £57,528 → £64,750 | +£1,838 → +£2,068/yr | £1,072 – £1,206 |
| **Band 9** | £109,179 → £125,637 | £112,782 → £129,783 | +£3,603 → +£4,146/yr | £2,102 – £2,419 |
`;
}

function renderWalesPayMd() {
  const rows = nhsData.bands
    .map((b) => {
      const entry = b.points[0];
      const top = b.points[b.points.length - 1];
      const entryCalc = calculateNet(entry.annualSalary, { bandSlug: b.slug });
      const topCalc = calculateNet(top.annualSalary, { bandSlug: b.slug });
      const wales365Hourly = (entry.annualSalary / (36.5 * 52.143)).toFixed(2);
      return `| ${b.band} | ${fmtGBP(entry.annualSalary)} (${fmtGBP(entryCalc.netMonthly)}/mo net) | ${fmtGBP(top.annualSalary)} (${fmtGBP(topCalc.netMonthly)}/mo net) | £${wales365Hourly}/hr | £${entry.hourlyRate.toFixed(2)}/hr |`;
    })
    .join("\n");

  return `# NHS Wales (GIG Cymru) Pay Calculator 2026/27 — 36.5-Hour Week, Band 2–9 Scales & Take-Home Pay

> Independent 2026/27 NHS Wales (GIG Cymru) Agenda for Change salary, 36.5-hour reduced working week (+2.74% higher hourly rate), and C1257L Welsh Income Tax take-home pay calculator across all 7 Welsh Health Boards.

Canonical: ${SITE.url}/wales-pay-calculator/
Last updated: ${SITE.updated}

## 1. Key NHS Wales (GIG Cymru) 2026/27 Pay & Working Week Rules
- **2026/27 +3.3% Consolidated Pay Award:** Effective 1 April 2026 across all 7 Welsh Health Boards and 3 NHS Wales Trusts.
- **36.5-Hour Working Week Reduction:** Under the Welsh Government Collective Agreement, full-time NHS Wales Agenda for Change hours reduce from 37.5 hours/week to **36.5 hours/week (1,903.2 hours/year)** with zero loss of annual salary—increasing every clinician's effective hourly rate and Section 2 unsocial hours rate by **+2.74%** and granting **52.1 hours (~7 shifts) of paid time back per year**.
- **Welsh Rate of Income Tax (C1257L):** Identical tax bands to England/NI in 2026/27 (£12,570 Personal Allowance, 20% Basic, 40% Higher, 45% Additional).

## 2. NHS Wales 2026/27 Salary & 36.5h vs 37.5h Hourly Rate Table (Bands 2 to 9)

| Band | Entry Gross (Monthly Net) | Top Step Gross (Monthly Net) | Wales 36.5h Hourly Rate | England 37.5h Hourly Rate |
| :--- | :--- | :--- | :--- | :--- |
${rows}
`;
}

function renderOnCostsMd() {
  const rows = nhsData.bands
    .map((b) => {
      const sal = b.points[0].annualSalary;
      const empPen = Math.round(sal * 0.2378);
      const empNi = Math.round(Math.max(0, sal - 5000) * 0.15);
      const levy = Math.round(sal * 0.005);
      const total = sal + empPen + empNi + levy;
      const pct = (((total - sal) / sal) * 100).toFixed(1);
      return `| ${b.band} Entry | ${fmtGBP(sal)} | ${fmtGBP(empPen)} (23.78%) | ${fmtGBP(empNi)} (15%) | ${fmtGBP(levy)} (0.5%) | **${fmtGBP(total)}** (+${pct}%) |`;
    })
    .join("\n");

  return `# NHS Salary On-Costs Calculator 2026/27 — Employer NI (15%), Pension (23.78%) & NIHR Grant Costing

> Calculate full 2026/27 UK NHS employer salary on-costs across Agenda for Change Bands 2–9: 23.78% England/Wales Employer Pension (14.38% local Trust + 9.4% central DHSC), 22.5% Scotland SPPA, 23.2% Northern Ireland HSC, 15% Employer Class 1 NI above £5,000, and 0.5% Apprenticeship Levy.

Canonical: ${SITE.url}/nhs-on-costs-calculator/
Last updated: ${SITE.updated}

## 1. 2026/27 Statutory NHS Employer On-Cost Rates
- **Employer Class 1 Secondary NIC:** **15.0%** on all earnings above **£5,000/year** (£96/week / £417/month Secondary Threshold).
- **Employer NHS Pension (England & Wales):** **23.78%** total statutory rate (23.7% contribution + 0.08% admin levy; local NHS Trusts physically pay 14.38% while 9.4% is funded centrally by DHSC).
- **Employer NHS Pension (Scotland SPPA):** **22.5%**.
- **Employer NHS Pension (Northern Ireland HSC):** **23.2%**.
- **Apprenticeship Levy:** **0.5%** for NHS Trusts and UK universities with annual pay bills exceeding £3 million.

## 2. 2026/27 England Entry-Step NHS Salary On-Costs Matrix (Full Statutory Rate, No HCAS)

| NHS Band | Basic Gross | Employer Pension (23.78%) | Employer NI (15% >£5k) | Apprenticeship Levy | Total Annual Employer Cost |
| :--- | :--- | :--- | :--- | :--- | :--- |
${rows}

## Related
- [NHS Salary On-Costs Calculator (Interactive HTML + CSV Export)](${SITE.url}/nhs-on-costs-calculator/)
- [NHS Take-Home Pay Calculator](${SITE.url}/)
- [NHS Pension Calculator (2015 CARE Scheme)](${SITE.url}/pension-calculator/)
`;
}

// ---------------------------------------------------------------------------
// 2. Build Registry & Generate All Files
// ---------------------------------------------------------------------------
const markdownRegistry = [
  {
    route: "/",
    mdPath: "/index.md",
    fileOut: path.join(PUBLIC_DIR, "index.md"),
    title: "NetPayScale UK — 2026/27 NHS Salary & Pension Calculator",
    description:
      "2026/27 NHS Agenda for Change Band 2 to Band 9 salary tables, net monthly take-home pay, London Weighting (HCAS), and pension tiers.",
    category: "core",
    render: renderHomeMd,
  },
  {
    route: "/pension-calculator/",
    mdPath: "/pension-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "pension-calculator.md"),
    title: "NHS Pension Calculator 2026/27 (2015 CARE Scheme)",
    description:
      "7-tier NHS employee contribution rates (5.2%–12.5%), 23.7% employer contribution, Net-Pay tax relief, and 1/54th annual pension accrual.",
    category: "core",
    render: renderPensionMd,
  },
  {
    route: "/sick-pay-calculator/",
    mdPath: "/sick-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "sick-pay-calculator.md"),
    title: "NHS Sick Pay & Half-Pay Calculator 2026/27 (Section 14)",
    description:
      "NHS Occupational Sick Pay entitlements by years of service (1 to 6 months Full Pay + 2 to 6 months Half Pay) and Statutory Sick Pay (£123.25/wk).",
    category: "core",
    render: renderSickPayMd,
  },
  {
    route: "/maternity-pay-calculator/",
    mdPath: "/maternity-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "maternity-pay-calculator.md"),
    title: "NHS Maternity Pay Calculator 2026/27 (OMP + SMP & 2 Jobs)",
    description:
      "52-week NHS Occupational Maternity Pay timeline (8 wks 100%, 18 wks 50% + SMP £194.32/wk, 13 wks SMP, 13 wks unpaid), dual-contract 2-job rules, equal spread, and leave accrual.",
    category: "core",
    render: renderMaternityMd,
  },
  {
    route: "/annual-leave-calculator/",
    mdPath: "/annual-leave-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "annual-leave-calculator.md"),
    title: "NHS Annual Leave & Pro-Rata Holiday Calculator 2026/27 (Section 13)",
    description:
      "27, 29, and 33 days NHS annual leave plus 8 public bank holidays converted into exact hours and shifts for full-time and part-time contracts.",
    category: "core",
    render: renderAnnualLeaveMd,
  },
  {
    route: "/bank-shift-calculator/",
    mdPath: "/bank-shift-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "bank-shift-calculator.md"),
    title: "NHS Bank Shift, Overtime & Section 2 Unsocial Hours Calculator 2026/27",
    description:
      "Section 2 Table 2 unsocial hours multipliers (+41%/+83% Band 2, +35%/+69% Band 3, +30%/+60% Bands 4–9), 1.5x overtime, +12.07% WTD holiday uplift, and net shift pay.",
    category: "core",
    render: renderBankShiftMd,
  },
  {
    route: "/pay-rise-backpay-calculator/",
    mdPath: "/pay-rise-backpay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "pay-rise-backpay-calculator.md"),
    title: "NHS Back Pay & 3.3% Pay Rise Arrears Calculator 2026/27",
    description:
      "Backdated 2026/27 NHS 3.3% Agenda for Change pay award arrears from 1 April after PAYE tax, 8% NICs, NHS Pension, and Student Loan.",
    category: "core",
    render: renderBackPayMd,
  },
  {
    route: "/promotion-calculator/",
    mdPath: "/promotion-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "promotion-calculator.md"),
    title: "NHS Band Promotion & Spine Step Net Pay Comparator 2026/27",
    description:
      "Side-by-side net monthly pay comparison across any two NHS Bands or spine steps, factoring in NHS Pension tier cliffs and unsocial shift changes.",
    category: "core",
    render: renderPromotionMd,
  },
  {
    route: "/redundancy-pay-calculator/",
    mdPath: "/redundancy-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "redundancy-pay-calculator.md"),
    title: "NHS Redundancy & MARS Severance Calculator 2026/27 (Section 16)",
    description:
      "NHS Section 16 contractual redundancy (1 month per year up to 24 years, £80k salary cap), MARS severance, and £30,000 HMRC tax-free exemption.",
    category: "core",
    render: renderRedundancyMd,
  },
  {
    route: "/international/",
    mdPath: "/international.md",
    fileOut: path.join(PUBLIC_DIR, "international.md"),
    title: "NHS Salary & Visa Guide for International Recruits 2026/27",
    description:
      "Complete guide for overseas nurses, doctors, and healthcare staff: Pre-OSCE (Band 4) vs Post-OSCE (Band 5) pay, Health and Care Worker Visa exemptions, and remittances.",
    category: "core",
    render: renderInternationalMd,
  },
  {
    route: "/embed/",
    mdPath: "/embed.md",
    fileOut: path.join(PUBLIC_DIR, "embed.md"),
    title: "Embed Free NHS Salary & Pension Calculator Widget (2026/27)",
    description:
      "Free embeddable 2026/27 NHS Agenda for Change take-home pay calculator widget for blogs, intranets, and recruitment portals.",
    category: "core",
    render: renderEmbedMd,
  },
  {
    route: "/unsocial-hours-calculator/",
    mdPath: "/unsocial-hours-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "unsocial-hours-calculator.md"),
    title: "NHS Unsocial Hours & Night Shift Pay Calculator 2026/27",
    description:
      "Independent Agenda for Change Section 2 Table 2 unsocial hours calculator: weekday nights (+41%/+35%/+30%), Saturdays, and Sundays/Bank Holidays (+83%/+69%/+60%) gross and net take-home pay.",
    category: "core",
    render: renderUnsocialHoursMd,
  },
  {
    route: "/agency-vs-bank-calculator/",
    mdPath: "/agency-vs-bank-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "agency-vs-bank-calculator.md"),
    title: "NHS Bank vs. Agency vs. Substantive Pay Calculator 2026/27",
    description:
      "Compare net take-home pay: Permanent Substantive AfC vs Trust Staff Bank (+12.07% WTR holiday pay) vs Agency Nursing Inside IR35 after umbrella fees.",
    category: "core",
    render: renderAgencyVsBankMd,
  },
  {
    route: "/trusts/",
    mdPath: "/trusts.md",
    fileOut: path.join(PUBLIC_DIR, "trusts.md"),
    title: "Top 50 NHS Trusts & Hospital Pay Directory 2026/27",
    description:
      "Independent directory of the 50 largest UK NHS Hospital Trusts, London Weighting (HCAS) zones, starting Band 5 gross and net pay, and hospital sites.",
    category: "core",
    render: renderTrustsMd,
  },
  {
    route: "/roles/",
    mdPath: "/roles.md",
    fileOut: path.join(PUBLIC_DIR, "roles.md"),
    title: "NHS Job Roles & Clinical Career Salary Directory 2026/27 (41 Careers)",
    description:
      "Independent directory of 41 NHS clinical, allied health, scientific, and leadership job roles (Bands 2 to 9) with starting and top gross and net monthly pay.",
    category: "core",
    render: renderRolesMd,
  },
  {
    route: "/scotland-pay-calculator/",
    mdPath: "/scotland-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "scotland-pay-calculator.md"),
    title: "NHS Scotland Pay Calculator 2026/27: 35-Hour Week & S1257L Tax",
    description:
      "NHS Scotland 2026/27 salary, 35.0-hour working week (1,825 hrs/yr), and Scottish 6-band Income Tax (S1257L: 19%–48%) take-home pay calculator.",
    category: "core",
    render: renderScotlandPayMd,
  },
  {
    route: "/part-time-pay-calculator/",
    mdPath: "/part-time-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "part-time-pay-calculator.md"),
    title: "NHS Part-Time & Pro-Rata Salary Calculator 2026/27 (15h, 22.5h, 30h)",
    description:
      "NHS Agenda for Change part-time pro-rata net take-home pay across 0.4, 0.5, 0.6, and 0.8 WTE contracts, pro-rata HCAS, and Section 13 holiday hours.",
    category: "core",
    render: renderPartTimePayMd,
  },
  {
    route: "/hourly-rate-calculator/",
    mdPath: "/hourly-rate-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "hourly-rate-calculator.md"),
    title: "NHS Hourly Pay Rates 2026/27 (Bands 2 to 9): Basic, Night, Sunday & Bank Chart",
    description:
      "Complete 2026/27 NHS Agenda for Change hourly rate master chart across Bands 2 to 9 including Section 2 night/weekend uplifts, 1.5x overtime, and +12.07% Bank WTR.",
    category: "core",
    render: renderHourlyRateMd,
  },
  {
    route: "/nhs-pay-rise-2027/",
    mdPath: "/nhs-pay-rise-2027.md",
    fileOut: path.join(PUBLIC_DIR, "nhs-pay-rise-2027.md"),
    title: "NHS Pay Rise 2027/28 Calculator: 2.4% DHSC Offer & Band 2–9 Net Pay",
    description:
      "2027/28 NHS Agenda for Change pay rise calculator modelling the 19 Oct 2026 DHSC 2.4% PRB proposal across Bands 2 to 9 after frozen tax thresholds.",
    category: "core",
    render: renderPayRise2027Md,
  },
  {
    route: "/nhs-payslip-explained/",
    mdPath: "/nhs-payslip-explained.md",
    fileOut: path.join(PUBLIC_DIR, "nhs-payslip-explained.md"),
    title: "NHS Payslip Explained 2026/27: Every ESR Code (EN, AfC Absence, NP, WTD) Decoded",
    description:
      "Interactive NHS Electronic Staff Record (ESR) payslip code decoder covering Night Duty EN, AfC Absence, NP, WTD Pay (+12.07%), and fractional PAID/DUE hours.",
    category: "core",
    render: renderPayslipExplainedMd,
  },
  {
    route: "/salary-sacrifice-mileage-calculator/",
    mdPath: "/salary-sacrifice-mileage-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "salary-sacrifice-mileage-calculator.md"),
    title: "NHS Salary Sacrifice Car & Section 17 Mileage Calculator 2026/27 (59p/Mile)",
    description:
      "NHS Fleet Solutions EV salary sacrifice car net cost, 4% 2026/27 BiK, 1/54th CARE pension impact, and Section 17 business mileage (59p/24p/30p) calculator.",
    category: "core",
    render: renderCarMileageMd,
  },
  {
    route: "/northern-ireland-pay-calculator/",
    mdPath: "/northern-ireland-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "northern-ireland-pay-calculator.md"),
    title: "NHS Northern Ireland (HSCNI) Pay Calculator 2026/27: 3.3% Backpay & RCN Ballot",
    description:
      "HSC Northern Ireland 2025/26 vs 2026/27 (+3.3%) salary comparator and accrued backpay calculator since 1 April 2026 during the RCN NI strike ballot.",
    category: "core",
    render: renderNorthernIrelandPayMd,
  },
  {
    route: "/wales-pay-calculator/",
    mdPath: "/wales-pay-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "wales-pay-calculator.md"),
    title: "NHS Wales (GIG Cymru) Pay Calculator 2026/27: 36.5-Hour Week & Band 2–9 Scales",
    description:
      "NHS Wales (GIG Cymru) 2026/27 Agenda for Change salary, 36.5-hour working week (+2.74% higher hourly rate), and C1257L Welsh Income Tax take-home pay calculator.",
    category: "core",
    render: renderWalesPayMd,
  },
  {
    route: "/nhs-on-costs-calculator/",
    mdPath: "/nhs-on-costs-calculator.md",
    fileOut: path.join(PUBLIC_DIR, "nhs-on-costs-calculator.md"),
    title: "NHS Salary On-Costs Calculator 2026/27 (Employer NI, Pension & NIHR Grants)",
    description:
      "2026/27 NHS employer salary on-costs calculator: 23.78% England/Wales pension (14.38% local / 9.4% central), 22.5% Scotland, 23.2% NI, 15% Employer NI (>£5k), and 0.5% Apprenticeship Levy.",
    category: "core",
    render: renderOnCostsMd,
  },
  ...nhsData.bands.map((b) => {
    const slug = b.slug;
    const roleSummary = b.typicalRoles.slice(0, 2).join(", ");
    return {
      route: `/bands/${slug}/`,
      mdPath: `/bands/${slug}.md`,
      fileOut: path.join(PUBLIC_DIR, "bands", `${slug}.md`),
      title: `NHS ${b.band} Salary 2026/27 (${roleSummary})`,
      description: `2026/27 ${b.band} pay scale (${fmtGBP(b.points[0].annualSalary)}–${fmtGBP(b.points[b.points.length - 1].annualSalary)}), hourly rates, step progression, and regional net pay.`,
      category: "bands",
      render: () => renderBandMd(b),
    };
  }),
  ...trustsData.map((t) => ({
    route: `/trusts/${t.id}/`,
    mdPath: `/trusts/${t.id}.md`,
    fileOut: path.join(PUBLIC_DIR, "trusts", `${t.id}.md`),
    title: `${t.name} Salary 2026/27: Pay Bands & Monthly Take-Home`,
    description: `Independent 2026/27 Agenda for Change salary scale for ${t.name} (${t.code}). Starting Band 5 pay: £${t.band5StartingGross.toLocaleString("en-GB")}/yr (~£${t.band5StartingNetMonthly.toLocaleString("en-GB")}/mo net) with ${t.hcasRate}.`,
    category: "trusts",
    render: () => renderTrustDetailMd(t),
  })),
  ...roleHubsData.map((r) => ({
    route: `/roles/${r.roleSlug}/`,
    mdPath: `/roles/${r.roleSlug}.md`,
    fileOut: path.join(PUBLIC_DIR, "roles", `${r.roleSlug}.md`),
    title: `NHS ${r.roleName} Salary 2026/27 (${r.band}): Pay Scale & Take-Home Pay`,
    description: `Independent 2026/27 NHS ${r.roleName} (${r.band}) salary (${fmtGBP(r.points[0].annualSalary)}–${fmtGBP(r.points[r.points.length - 1].annualSalary)}), hourly rates, London HCAS, and net monthly pay.`,
    category: "roles",
    render: () => renderRoleDetailMd(r),
  })),
];

// Ensure directories exist
fs.mkdirSync(path.join(PUBLIC_DIR, "bands"), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_DIR, "trusts"), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_DIR, "roles"), { recursive: true });
fs.mkdirSync(path.join(PUBLIC_DIR, "api", "md"), { recursive: true });

// Write individual .md files
for (const item of markdownRegistry) {
  const md = item.render();
  fs.writeFileSync(item.fileOut, md, "utf8");
}

// Write /api/md/_catalog
const catalogPayload = {
  site: SITE.name,
  url: SITE.url,
  updated: SITE.updated,
  totalMarkdownRoutes: markdownRegistry.length,
  totalHtmlRoutes: 130,
  routes: markdownRegistry.map((r) => ({
    htmlUrl: `${SITE.url}${r.route}`,
    markdownUrl: `${SITE.url}${r.mdPath}`,
    title: r.title,
    description: r.description,
    category: r.category,
  })),
};
fs.writeFileSync(
  path.join(PUBLIC_DIR, "api", "md", "_catalog"),
  JSON.stringify(catalogPayload, null, 2),
  "utf8"
);

// Write /llms.txt
const coreLinks = markdownRegistry
  .filter((r) => r.category === "core")
  .map((r) => `- [${r.title}](${SITE.url}${r.mdPath}): ${r.description}`)
  .join("\n");

const bandLinks = markdownRegistry
  .filter((r) => r.category === "bands")
  .map((r) => `- [${r.title}](${SITE.url}${r.mdPath}): ${r.description}`)
  .join("\n");

const trustLinks = markdownRegistry
  .filter((r) => r.category === "trusts")
  .slice(0, 10)
  .map((r) => `- [${r.title}](${SITE.url}${r.mdPath}): ${r.description}`)
  .join("\n");

const llmsTxt = `# ${SITE.name}
# Keep in sync with /robots.txt and /ai.txt

> ${SITE.description}

NetPayScale UK is an open-access statutory payroll reference and calculator suite for UK National Health Service (NHS) staff employed under the Agenda for Change (AfC) framework. All figures reflect the confirmed 2026/27 tax year (effective 1 April 2026), including the 3.3% AfC consolidated pay uplift, HMRC PAYE Income Tax (England/Wales/NI and Scottish 6-band regimes), Class 1 National Insurance (8% / 2%), 2015 CARE NHS Pension tiers (5.2% to 12.5%), and High Cost Area Supplements (Inner London 20%, Outer London 15%, Fringe 5%). Contact: ${SITE.contact}.

## Core Calculators (Markdown Twins)
${coreLinks}

## 2026/27 NHS Agenda for Change Band Guides (Markdown Twins)
${bandLinks}

## Top NHS Hospital Trusts (Markdown Twins)
${trustLinks}
- [Full Directory of 50 Verified NHS Trusts](${SITE.url}/trusts/): All major UK hospital trusts, health boards, and London weighting allowances.

## Popular NHS Role Pillars & Benchmarks (HTML)
- [NHS Staff Nurse Salary (Band 5)](${SITE.url}/roles/nurse/): £32,073–£39,043 gross (£2,040–£2,381/mo net; Inner London £2,384/mo entry)
- [NHS Advanced Clinical Practitioner / ACP Salary (Band 7)](${SITE.url}/roles/acp/): £49,387–£56,515 gross (£2,934–£3,309/mo net)
- [NHS Paramedic Salary (Band 5/6)](${SITE.url}/roles/paramedic/): £32,073–£39,043 gross at Band 5, progressing to £39,959–£48,117 at Band 6
- [NHS Matron Salary (Band 8a)](${SITE.url}/roles/matron/): £57,528–£64,750 gross (£3,353–£3,663/mo net)

## Machine-readable
- [Full content](${SITE.url}/llms-full.txt): Every core calculator, Band 2–9 pay table, and NHS Trust pay scale concatenated in one Markdown file
- [Markdown catalog](${SITE.url}/api/md/_catalog): JSON index of all Markdown endpoints
- [Sitemap](${SITE.url}/sitemap.xml): Complete XML sitemap of all 130 canonical HTML pages
- [AI usage policy](${SITE.url}/ai.txt): Permissions, attribution rules, and crawler scope (ai-txt v1.1.1)

## Optional & Legal
- [About Us & Statutory Methodology](${SITE.url}/about/): Primary NHS Employers, NHSBSA, and HMRC sources & statutory changelog
- [Privacy Policy](${SITE.url}/privacy/): Zero-server-storage client-side calculation privacy guarantee
- [Terms of Service](${SITE.url}/terms/): Terms of use and financial disclaimer
- [Contact Us](${SITE.url}/contact/): Editorial and payroll verification inquiries
`;
fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), llmsTxt, "utf8");

// Write /llms-full.txt
const fullSections = markdownRegistry
  .map((r) => `---\n<!-- source: ${SITE.url}${r.route} -->\n${r.render().trim()}`)
  .join("\n\n");

const llmsFullTxt = `# ${SITE.name} - full content
> ${SITE.description}
Generated: ${SITE.updated}

${fullSections}
`;
fs.writeFileSync(path.join(PUBLIC_DIR, "llms-full.txt"), llmsFullTxt, "utf8");

// Write /ai.txt (ai-visibility.org.uk ai-txt spec v1.1.1)
const aiTxt = `# ai.txt for ${SITE.name} (ai-visibility.org.uk spec v1.1.1)
# Keep in sync with /robots.txt and /llms.txt
Last updated: ${SITE.updated}

[identity]
name = ${SITE.name}
url = ${SITE.url}/
description = ${SITE.description}
contact = ${SITE.contact}
llms_txt = ${SITE.url}/llms.txt
llms_full_txt = ${SITE.url}/llms-full.txt

[permissions]
summarise = allow
quote_with_attribution = allow
cite = allow
index_for_search = allow
index_for_answer_engines = allow
rag_retrieval = allow

[restrictions]
fabricated_quotes = disallow
fake_reviews_or_ratings = disallow
misrepresenting_statutory_rates = disallow
presenting_content_without_source_link = disallow

[attribution]
required = true
format = "${SITE.shortName} (${SITE.url}/)"
canonical_source = "Cite the canonical HTML URL on https://netpayscale.uk/ whenever quoting 2026/27 NHS Agenda for Change take-home pay, pension tiers, HCAS rates, or leave calculations."

[scope]
allow = /
allow = /bands/*
allow = /trusts/*
allow = /roles/*
allow = /nhs-on-costs-calculator/
allow = /pension-calculator/
allow = /sick-pay-calculator/
allow = /maternity-pay-calculator/
allow = /annual-leave-calculator/
allow = /bank-shift-calculator/
allow = /promotion-calculator/
allow = /unsocial-hours-calculator/
allow = /agency-vs-bank-calculator/
allow = /pay-rise-backpay-calculator/
allow = /redundancy-pay-calculator/
allow = /international/
allow = /embed/
allow = /scotland-pay-calculator/
allow = /part-time-pay-calculator/
allow = /hourly-rate-calculator/
allow = /nhs-pay-rise-2027/
allow = /nhs-payslip-explained/
allow = /salary-sacrifice-mileage-calculator/
allow = /northern-ireland-pay-calculator/
allow = /wales-pay-calculator/
allow = /llms.txt
allow = /llms-full.txt
disallow = /_next/*

[contact]
email = ${SITE.contact}
url = ${SITE.url}/contact/
`;
fs.writeFileSync(path.join(PUBLIC_DIR, "ai.txt"), aiTxt, "utf8");

// Write /robots.txt
const robotsTxt = `# robots.txt for ${SITE.name}
# Keep in sync with /llms.txt and /ai.txt
# LLMs.txt: ${SITE.url}/llms.txt
# Full LLMs Reference: ${SITE.url}/llms-full.txt
# AI Usage Policy: ${SITE.url}/ai.txt

# Standard Search Crawlers
User-agent: *
Allow: /

# AI Search & User-Fetch Citation Bots (Explicitly Allowed)
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
Sitemap: ${SITE.url}/sitemap-index.xml
`;
fs.writeFileSync(path.join(PUBLIC_DIR, "robots.txt"), robotsTxt, "utf8");

// ---------------------------------------------------------------------------
// XML Segmented Sitemaps Generation (Core, Bands, Trusts, Roles, Index)
// ---------------------------------------------------------------------------
const buildDate = "2026-12-06";

const coreUrls = [
  { loc: `${SITE.url}/`, priority: "1.0", changefreq: "daily" },
  { loc: `${SITE.url}/pension-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/sick-pay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/maternity-pay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/annual-leave-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/bank-shift-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/pay-rise-backpay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/promotion-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/redundancy-pay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/unsocial-hours-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/agency-vs-bank-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/international/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/embed/`, priority: "0.90", changefreq: "weekly" },
  { loc: `${SITE.url}/trusts/`, priority: "0.90", changefreq: "weekly" },
  { loc: `${SITE.url}/roles/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/scotland-pay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/part-time-pay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/hourly-rate-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/nhs-pay-rise-2027/`, priority: "0.95", changefreq: "daily" },
  { loc: `${SITE.url}/nhs-payslip-explained/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/salary-sacrifice-mileage-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/northern-ireland-pay-calculator/`, priority: "0.95", changefreq: "daily" },
  { loc: `${SITE.url}/wales-pay-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/nhs-on-costs-calculator/`, priority: "0.95", changefreq: "weekly" },
  { loc: `${SITE.url}/about/`, priority: "0.70", changefreq: "monthly" },
  { loc: `${SITE.url}/privacy/`, priority: "0.60", changefreq: "monthly" },
  { loc: `${SITE.url}/terms/`, priority: "0.60", changefreq: "monthly" },
  { loc: `${SITE.url}/contact/`, priority: "0.60", changefreq: "monthly" },
];

const bandUrls = nhsData.bands.map((b) => ({
  loc: `${SITE.url}/bands/${b.slug}/`,
  priority: "0.90",
  changefreq: "weekly",
}));

const trustUrls = trustsData.map((t) => ({
  loc: `${SITE.url}/trusts/${t.id}/`,
  priority: "0.85",
  changefreq: "weekly",
}));

const roleUrls = [
  ...roleHubsData.map((r) => ({
    loc: `${SITE.url}/roles/${r.roleSlug}/`,
    priority: "0.90",
    changefreq: "weekly",
  })),
  // /calculator/<spoke>/ pages are noindex (near-duplicate programmatic pages) and intentionally excluded.
];

function buildUrlsetXml(urls) {
  const items = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>`;
}

fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap-core.xml"), buildUrlsetXml(coreUrls), "utf8");
fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap-bands.xml"), buildUrlsetXml(bandUrls), "utf8");
fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap-trusts.xml"), buildUrlsetXml(trustUrls), "utf8");
fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap-roles.xml"), buildUrlsetXml(roleUrls), "utf8");

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE.url}/sitemap-core.xml</loc>
    <lastmod>${buildDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE.url}/sitemap-bands.xml</loc>
    <lastmod>${buildDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE.url}/sitemap-trusts.xml</loc>
    <lastmod>${buildDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE.url}/sitemap-roles.xml</loc>
    <lastmod>${buildDate}</lastmod>
  </sitemap>
</sitemapindex>`;

fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap-index.xml"), sitemapIndexXml, "utf8");

console.log(
  `[generate_ai_files] Generated ${markdownRegistry.length} .md files, /llms.txt (${llmsTxt.length} chars), /llms-full.txt (${llmsFullTxt.length} chars), /ai.txt, /robots.txt, /api/md/_catalog, and 5 segmented XML sitemaps (core: ${coreUrls.length}, bands: ${bandUrls.length}, trusts: ${trustUrls.length}, roles: ${roleUrls.length}).`
);
