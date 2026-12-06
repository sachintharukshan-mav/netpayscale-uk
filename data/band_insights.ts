import type { CalculatorInputs } from "@/lib/calculator";

export interface BandInsight {
  slug: string;
  headlineBadge: string;
  editorialIntro: string;
  hcasMechanicNote: string;
  payrollAuditNotes: {
    title: string;
    detail: string;
  }[];
  workedExample: {
    title: string;
    context: string;
    input: CalculatorInputs;
    takeaway: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const BAND_INSIGHTS: Record<string, BandInsight> = {
  "band-2": {
    slug: "band-2",
    headlineBadge: "Single Spot Spine • +41%/+83% Sec 2 Rates",
    editorialIntro:
      "Band 2 operates as a single national spot-rate salary (£25,272 in 2026/27, or £12.92/hr) with no automatic tenure increments. Because daytime basic pay sits close to the National Living Wage floor, rotational Section 2 unsocial hours enhancements (+41% nights/Saturdays and +83% Sundays/Bank Holidays) represent the largest lever for Band 2 net earnings.",
    hcasMechanicNote:
      "Because 20% of £25,272 (£5,054) falls below the Inner London minimum floor, Band 2 staff in Inner London automatically receive the guaranteed £5,794 HCAS floor (+22.9% effective uplift). Outer London Band 2 staff likewise hit the £4,870 minimum floor (+19.3% effective uplift).",
    payrollAuditNotes: [
      {
        title: "Band 2 → Band 3 Clinical Regrading Claims",
        detail:
          "Under national NHS Job Evaluation guidance, HCAs routinely undertaking delegated clinical observations (NEWS2, blood glucose, ECGs, venepuncture, or cannulation) beyond personal care have successfully secured Trust-wide regrading to Band 3 with backdated arrears.",
      },
      {
        title: "Highest Section 2 Percentage Uplifts in the NHS",
        detail:
          "Annex 2 / Section 2 Table 2 grants Band 2 staff +41% for weekday nights and Saturdays (£18.22/hr) and +83% for Sundays and Bank Holidays (£23.65/hr)—the highest percentage multipliers on the Agenda for Change spine.",
      },
      {
        title: "Tier 2 Pension Stability (6.5%) & Plan 5 Threshold",
        detail:
          "At £25,272 basic pay, Band 2 sits squarely inside the 6.5% NHS CARE pension tier (up to £28,854). Staff on Student Loan Plan 5 (£25,000 threshold) see negligible repayments (~£2/mo) on plain daytime hours, though night shifts increase repayments at 9%.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 2 Acute Ward HCA (1 Night/Wk + 1 Sunday/Mo)",
      context:
        "Full-time 37.5h Band 2 Healthcare Assistant outside London working a typical acute ward rota with 11.5 night hours per week and 1 Sunday shift per month (2.88h/wk avg).",
      input: {
        band: "Band 2",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Adding just one night shift per week plus one Sunday per month lifts a Band 2 HCA's monthly bank deposit by hundreds of pounds because +41% and +83% enhancements are taxed only at the 20% basic rate plus 8% NI.",
    },
    faqs: [
      {
        question: "Why does NHS Band 2 only have one pay point in 2026/27?",
        answer:
          "Following the Agenda for Change pay structure reforms and National Living Wage compression, NHS Employers consolidated Band 2 into a single spot-rate point (£25,272/yr or £12.92/hr in 2026/27). Pay progression now comes via regrading or promotion to Band 3 rather than waiting years inside Band 2.",
      },
      {
        question: "What are the Band 2 night and Sunday hourly rates in 2026/27?",
        answer:
          "Under Agenda for Change Section 2 Table 2, Band 2 weekday nights (8pm–6am) and Saturdays pay +41% (£18.22/hr), while Sundays and Bank Holidays pay +83% (£23.65/hr) on top of the £12.92/hr basic rate.",
      },
      {
        question: "Does Band 2 Inner London get more than 20% HCAS?",
        answer:
          "Yes. Because 20% of £25,272 (£5,054) is below the statutory £5,794 Inner London HCAS floor, Band 2 Inner London staff receive the full £5,794 minimum supplement—an effective 22.9% location uplift taking gross pay to £31,066/yr.",
      },
    ],
  },

  "band-3": {
    slug: "band-3",
    headlineBadge: "2-Year Top Step • +35%/+69% Sec 2 Rates",
    editorialIntro:
      "Band 3 covers Senior Healthcare Assistants, Emergency Care Assistants (ECAs), Pharmacy Assistants, and senior medical administrators. Pay starts at £25,760 (£13.17/hr) and reaches the top step of £27,476 (£14.05/hr) after 2 years of reckonable service—with dedicated Section 2 Table 2 unsocial multipliers of +35% and +69%.",
    hcasMechanicNote:
      "Both Band 3 spine points trigger the statutory Inner London (£5,794) and Outer London (£4,870) minimum HCAS floors. In Inner London, a Band 3 Entry post pays £31,554 gross (+22.5% above national base), rising to £33,270 at Year 2.",
    payrollAuditNotes: [
      {
        title: "Watch the Band 3 Section 2 Rate Difference (+35% / +69%)",
        detail:
          "Many online calculators wrongly apply +44%/+88% to Band 3. The actual Agenda for Change Section 2 Table 2 uplift for Band 3 is +35% on weekday nights and Saturdays (£17.78–£18.97/hr) and +69% on Sundays and Bank Holidays (£22.26–£23.74/hr).",
      },
      {
        title: "Band 2 to Band 3 Entry Overlap Warning on Unsocial Shifts",
        detail:
          "Band 3 Entry (£25,760) sits only £488/yr above Band 2 (£25,272), while Band 3 night/Sunday percentages drop from +41%/+83% to +35%/+69%. Heavy night-shift Band 2 staff stepping to Band 3 Entry can briefly see similar gross pay until reaching the Band 3 Top step (£27,476) after 2 years.",
      },
      {
        title: "Ambulance Annex 5 vs. Section 2 for ECAs",
        detail:
          "Emergency Care Assistants in NHS Ambulance Trusts may be paid under Section 2 real-time unsocial hours or Annex 5 (a fixed percentage enhancement up to 25% paid continuously during annual leave and sickness).",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 3 Senior HCA (Top Step, Outer London + Nights)",
      context:
        "Experienced Band 3 Senior HCA (2+ years, £27,476 base) working in an Outer London Trust (+£4,870 HCAS floor) with 11.5 night hours per week.",
      input: {
        band: "Band 3",
        stepIndex: 1,
        hcasZone: "outer-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Outer London HCAS (£4,870 floor) pushes pensionable pay to £32,346, crossing the £28,854 pension threshold from 6.5% into the 8.3% Tier 3 bracket—important to check on ESR when relocating to London.",
    },
    faqs: [
      {
        question: "How long does it take to reach the top of NHS Band 3?",
        answer:
          "Band 3 has only two pay points in 2026/27: Entry (£25,760/yr) and Top Step (£27,476/yr), reached after 2 years of reckonable NHS service—an increase of +£1,716/yr gross (+£100/mo net).",
      },
      {
        question: "What is the Band 3 night shift and Sunday rate in 2026/27?",
        answer:
          "Band 3 Section 2 Table 2 rates pay +35% for weekday nights and Saturdays (£17.78/hr at Entry; £18.97/hr at Top Step) and +69% for Sundays and Bank Holidays (£22.26/hr at Entry; £23.74/hr at Top Step).",
      },
      {
        question: "Is moving from Band 2 to Band 3 worth it if I work nights?",
        answer:
          "Over two years, yes—reaching Band 3 Top (£27,476) delivers a higher basic salary, stronger pensionable base, and pathway to Band 4 Nursing Associate. However, during Year 1 at Band 3 Entry (£25,760), the lower percentage enhancement (+35% vs +41%) narrows the immediate net gap on heavy night rotas.",
      },
    ],
  },

  "band-4": {
    slug: "band-4",
    headlineBadge: "3-Year Progression • Tier 2→3 Pension Cliff",
    editorialIntro:
      "Band 4 spans Registered Nursing Associates (NMC-registered), Assistant Practitioners, Registered Pharmacy Technicians (GPhC), and internationally recruited Pre-OSCE nurses awaiting their NMC PIN. Pay starts at £28,392 (£14.52/hr) and rises by +£2,765/yr to £31,157 (£15.93/hr) after 3 years.",
    hcasMechanicNote:
      "At Band 4 Entry (£28,392), 20% equals £5,678—so Inner London staff still benefit from the £5,794 minimum floor, whereas Band 4 Top (£31,157) shifts onto the true 20% formula (£6,231). Outer London remains protected by the £4,870 floor across both Band 4 steps.",
    payrollAuditNotes: [
      {
        title: "Pension Tier Jump From 6.5% to 8.3% at Year 3",
        detail:
          "Band 4 Entry (£28,392) sits just £462 below the £28,854 NHS Pension Tier 2 ceiling (6.5%). Advancing to Band 4 Top (£31,157)—or working in any London HCAS zone—moves your entire pensionable salary into Tier 3 (8.3%), absorbing part of the step increment into extra pension savings.",
      },
      {
        title: "Pre-OSCE Overseas Nurse Bridge to Band 5",
        detail:
          "Internationally educated nurses typically start on Band 4 Entry (£28,392) while preparing for the NMC OSCE exam, then upgrade to Band 5 Entry (£32,073) once their NMC PIN is issued—a gross jump of +£3,681/yr.",
      },
      {
        title: "First Band on Standard +30% / +60% Unsocial Rates",
        detail:
          "Band 4 is the first pay band subject to the standard +30% weekday night/Saturday uplift (£18.88–£20.71/hr) and +60% Sunday/Bank Holiday uplift (£23.23–£25.49/hr).",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 4 Registered Nursing Associate (Entry, Standard Days)",
      context:
        "Newly registered NMC Band 4 Nursing Associate (37.5h/wk, £28,392 gross, national rate, Plan 5 student loan) on standard daytime shifts.",
      input: {
        band: "Band 4",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan5",
      },
      takeaway:
        "Staying just beneath £28,854 keeps a national Band 4 Entry RNA on the 6.5% pension tier rather than 8.3%, maximising early net take-home cash while still accruing £526/yr of guaranteed CARE pension.",
    },
    faqs: [
      {
        question: "What is the take-home pay for a Band 4 Nursing Associate in 2026/27?",
        answer:
          "Outside London on daytime shifts without a student loan, a Band 4 Entry Nursing Associate (£28,392) takes home £1,874/month net (6.5% pension tier), rising to £1,990/month net at the 3-year Top step (£31,157, 8.3% pension tier).",
      },
      {
        question: "Why does Band 4 Top step pay 8.3% pension instead of 6.5%?",
        answer:
          "The 2026/27 NHS 2015 CARE Pension Tier 2 ceiling is £28,854. Band 4 Entry (£28,392) falls under 6.5%, whereas Band 4 Top (£31,157) crosses £28,854 into Tier 3 (8.3%), applying 8.3% across full pensionable earnings.",
      },
      {
        question: "How much more do I earn moving from Band 4 Pre-OSCE to Band 5 Nurse?",
        answer:
          "Upgrading from Band 4 Entry (£28,392) to Band 5 Entry (£32,073) adds +£3,681/yr gross and roughly +£166/month in clean net take-home pay outside London (after stepping from 6.5% to 8.3% NHS Pension).",
      },
    ],
  },

  "band-5": {
    slug: "band-5",
    headlineBadge: "Largest Clinical Band • 3 Spine Steps (0 / 2 / 4 Yrs)",
    editorialIntro:
      "Band 5 is the single largest registered clinical pay band in the UK NHS, covering Staff Nurses, Newly Qualified Paramedics, Physiotherapists, Diagnostic/Therapeutic Radiographers, Occupational Therapists, and Preceptorship Midwives. Salaries span £32,073 at Entry (£16.40/hr), £34,592 after 2 years (£17.69/hr), and £39,043 after 4 years (£19.97/hr).",
    hcasMechanicNote:
      "Band 5 sits in the sweet spot of proportional Inner London HCAS: all three steps receive the full uncapped 20% supplement (+£6,415 at Entry, +£6,918 at Year 2, +£7,809 at Year 4). Outer London Band 5 Entry hits the £4,870 minimum floor, while Year 2 (+£5,189) and Year 4 (+£5,856) receive the full 15%.",
    payrollAuditNotes: [
      {
        title: "The Year 4 Pension Tier Cliff (8.3% → 9.8% at £35,155)",
        detail:
          "Band 5 Entry (£32,073) and Mid-Step (£34,592) both sit under the £35,155 Tier 3 limit (8.3%). Reaching Top of Band 5 (£39,043)—or adding Inner/Outer London HCAS at Entry—crosses £35,155 into Tier 4 (9.8%), applying an extra 1.5% pension rate across total pensionable pay.",
      },
      {
        title: "Student Loan Plan 2 (£29,385) vs. Plan 5 (£25,000) Squeeze",
        detail:
          "Every full-time Band 5 clinician exceeds both the 2026/27 Plan 2 (£29,385) and Plan 5 (£25,000) SLC thresholds. On Band 5 Entry (£32,073), a Plan 5 graduate repays £53/month compared to £20/month on Plan 2—a £396/year net gap for identical clinical work.",
      },
      {
        title: "Rotational Unsocial Hours Often Beat 9–5 Band 6 Entry",
        detail:
          "A Band 5 Nurse working 2 nights per week (+30% = £21.32–£25.96/hr) plus regular Sundays (+60% = £26.24–£31.95/hr) frequently clears £2,450–£2,700+/month net—higher than a non-rotational 9–5 Band 6 Entry clinic post.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 5 Staff Nurse (Year 2 Mid-Step, 1 Night/Wk + Plan 2 Loan)",
      context:
        "Full-time Band 5 Nurse with 2 years experience (£34,592 base), working 11.5 night hours/week on an acute ward outside London with a Plan 2 Student Loan.",
      input: {
        band: "Band 5",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      takeaway:
        "Because basic pay (£34,592) remains below £35,155, pensionable base stays in the 8.3% tier while night enhancements boost gross and net monthly cash substantially—just watch that contractual unsocial pay is pensionable and counted toward your annual tier assessment!",
    },
    faqs: [
      {
        question: "What is the take-home pay for a newly qualified Band 5 Nurse in 2026/27?",
        answer:
          "Outside London on daytime shifts without a student loan, a Band 5 Entry Nurse (£32,073 gross) takes home £2,040/month net after 8.3% NHS Pension (£222/mo), PAYE tax (£281/mo), and National Insurance (£130/mo). In Inner London (+20% HCAS = £38,488 gross), starting net pay rises to £2,384/month.",
      },
      {
        question: "When do Band 5 nurses get their pay increments?",
        answer:
          "Under Agenda for Change, Band 5 progresses from Entry (£32,073) to Intermediate (£34,592) after 2 years, and to Top of Band 5 (£39,043) after 4 years of reckonable service—a +£6,970/yr gross climb over four years.",
      },
      {
        question: "Why did my NHS pension rate jump from 8.3% to 9.8% on Band 5?",
        answer:
          "The 2026/27 Tier 3 ceiling is £35,155. Reaching Top of Band 5 (£39,043), receiving Inner/Outer London HCAS, or earning regular pensionable unsocial hours enhancements pushes pensionable pay above £35,155 into the 9.8% Tier 4 bracket.",
      },
    ],
  },

  "band-6": {
    slug: "band-6",
    headlineBadge: "Core Specialist Band • 0 / 2 / 5 Year Spine",
    editorialIntro:
      "Band 6 is the workhorse senior clinician band across NHS acute, community, and ambulance trusts—covering Junior Sisters/Charge Nurses, Experienced Paramedics, Specialist Midwives, Clinical Nurse Specialists (CNS), and Specialist AHPs. Pay spans £39,959 at Entry (£20.44/hr), £42,170 after 2 years (£21.57/hr), and £48,117 after 5 years (£24.61/hr).",
    hcasMechanicNote:
      "Band 6 Top Step (£48,117) is where HCAS ceilings start biting: in Inner London, 20% would be £9,623, so pay is capped at the £8,746 ceiling (effective 18.2%). In Outer London, both Mid-Step and Top Step hit the £6,137 ceiling, and Fringe hits the £2,270 cap at Top Step.",
    payrollAuditNotes: [
      {
        title: "The Band 5 Top → Band 6 Entry '£50/Month Promotion Trap'",
        detail:
          "Stepping from Band 5 Top (£39,043) to Band 6 Entry (£39,959) adds just +£916/yr gross (+£76/mo). After 9.8% pension, 20% PAYE tax, and 8% NI, take-home pay rises by only ~£49/mo (or ~£42/mo with Plan 2 Student Loan)—meaning the real payoff arrives at Year 2 (£42,170) and Year 5 (£48,117).",
      },
      {
        title: "50% Higher Rate Tax Threshold Crossover in London",
        detail:
          "Outside London, Band 6 Top (£48,117) stays under England's £50,270 40% tax threshold. In Inner or Outer London (+£6,137 to +£8,746 HCAS), Band 6 Mid and Top staff cross £50,270—though the 9.8% pre-tax NHS Pension deduction shields thousands of pounds from 40% tax!",
      },
      {
        title: "Scottish 42% Higher Rate Hits Band 6 Earlier",
        detail:
          "In NHS Scotland, the 42% Higher Rate starts at £43,662 taxable income. A Band 6 Top clinician (£48,117) in Scotland stays mostly under 42% only because pre-tax 9.8% pension (£4,715) drops adjusted net income to £43,402!",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 6 Specialist Clinician (Top Step, Inner London)",
      context:
        "Full-time Band 6 Top Step (£48,117 base + £8,746 capped Inner London HCAS = £56,863 gross) working daytime specialist clinics.",
      input: {
        band: "Band 6",
        stepIndex: 2,
        hcasZone: "inner-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Inner London HCAS lifts Band 6 Top gross to £56,863, triggering BOTH the 10.7% pension tier (above £52,778) and 40% PAYE tax above £50,270—though 10.7% pre-tax pension relief drops taxable income right back near the 20% boundary!",
    },
    faqs: [
      {
        question: "Why is the pay rise from Top of Band 5 to Band 6 Entry so small?",
        answer:
          "The 2026/27 gross gap between Band 5 Top (£39,043) and Band 6 Entry (£39,959) is only £916/year. After 9.8% pension, 20% tax, and 8% NI, net monthly pay increases by roughly £49/month until you reach the Band 6 2-year (£42,170) and 5-year (£48,117) increments.",
      },
      {
        question: "How much does a top-of-Band-6 clinician take home per month in 2026/27?",
        answer:
          "At Band 6 Top Step (£48,117 gross, 5+ years) outside London with no student loan, monthly net take-home pay is £2,866/month after 9.8% NHS Pension (£393/mo), PAYE tax (£514/mo), and NI (£237/mo).",
      },
      {
        question: "Does Band 6 Top Step pay 40% higher rate income tax?",
        answer:
          "Outside London on daytime shifts, no: £48,117 gross is below £50,270, and after 9.8% pre-tax NHS Pension (£4,715), adjusted net income is £43,402. Regular overtime, bank shifts, or London HCAS can push earnings above £50,270.",
      },
    ],
  },

  "band-7": {
    slug: "band-7",
    headlineBadge: "40% Tax & 10.7% Pension Crossover Band",
    editorialIntro:
      "Band 7 is the gateway to senior clinical leadership and autonomous advanced practice—encompassing Ward Managers, Advanced Clinical Practitioners (ACPs), Specialist Pharmacists, Advanced Paramedics, and Clinical Team Leaders. Salaries rise from £49,387 at Entry (£25.26/hr) to £51,932 at Year 2 (£26.56/hr) and £56,515 at Year 5 (£28.90/hr).",
    hcasMechanicNote:
      "Every Band 7 spine point hits the statutory HCAS ceilings across all three London zones: Inner London caps at £8,746 (15.5%–17.7% effective), Outer London caps at £6,137, and Fringe caps at £2,270.",
    payrollAuditNotes: [
      {
        title: "Pension Tier 4→5 Jump (9.8% → 10.7%) at £52,778",
        detail:
          "Band 7 Entry (£49,387) and Mid-Step (£51,932) sit in Tier 4 (9.8%). Advancing to Top of Band 7 (£56,515)—or holding any Inner/Outer London Band 7 post—crosses £52,778 into Tier 5 (10.7%), though 40% PAYE tax relief softens the net impact.",
      },
      {
        title: "NHS Pension Keeps Band 7 Entry & Mid Out of 40% Tax",
        detail:
          "Although Band 7 Mid-Step (£51,932) exceeds England's £50,270 Higher Rate threshold on paper, deducting 9.8% pre-tax NHS Pension (£5,089) brings adjusted net income down to £46,843—keeping 100% of basic salary inside the 20% basic rate band!",
      },
      {
        title: "Overtime Eligibility Ceiling (Agenda for Change Section 3)",
        detail:
          "Band 7 is the highest Agenda for Change band eligible for contractual 1.5x overtime (Bands 8a–9 receive TOIL or plain time unless local Trust incentives apply). Check ESR carefully for any non-pensionable overtime shifting marginal income into 40% tax.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 7 Top Step Ward Manager / ACP (National + Plan 2 Loan)",
      context:
        "Experienced Band 7 Top Step (£56,515 gross, 5+ years) working full-time outside London with a Plan 2 Student Loan.",
      input: {
        band: "Band 7",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      takeaway:
        "Even at £56,515 gross, deducting 10.7% pre-tax NHS Pension (£6,047) brings taxable income down to £50,468—meaning only £198/year actually touches the 40% higher rate band, saving ~£2,419/yr in income tax!",
    },
    faqs: [
      {
        question: "Do Band 7 NHS staff pay 40% income tax in 2026/27?",
        answer:
          "Outside London without extra shifts, Band 7 Entry (£49,387) and Year 2 (£51,932) pay 0% at the 40% higher rate because pre-tax NHS Pension deductions reduce adjusted net income below £50,270. At Band 7 Top (£56,515), only £198/year crosses £50,270 after 10.7% pension relief.",
      },
      {
        question: "What is the Band 7 hourly rate and night shift rate in 2026/27?",
        answer:
          "Band 7 basic hourly pay starts at £25.26/hr (Entry), rises to £26.56/hr (Year 2), and reaches £28.90/hr (Year 5 Top). Weekday nights and Saturdays (+30%) pay £32.84–£37.57/hr; Sundays and Bank Holidays (+60%) pay £40.42–£46.24/hr.",
      },
      {
        question: "How much is London Weighting for a Band 7 clinician?",
        answer:
          "All Band 7 points hit the maximum HCAS caps: +£8,746/yr in Inner London, +£6,137/yr in Outer London, and +£2,270/yr in London Fringe.",
      },
    ],
  },

  "band-8a": {
    slug: "band-8a",
    headlineBadge: "40% Tax Relief Zone • 3 Steps (0 / 2 / 5 Yrs)",
    editorialIntro:
      "Band 8a marks the transition into senior clinical and operational leadership—including Modern Matrons, Principal Clinical Psychologists, Lead Credentialed ACPs, Associate Nurse Consultants, and Service Managers. Salaries span £57,528 (Entry), £60,417 (Year 2), and £64,750 (Year 5 Top).",
    hcasMechanicNote:
      "HCAS ceilings apply in full (+£8,746 Inner London, +£6,137 Outer London, +£2,270 Fringe). Crucially, adding Inner London HCAS (+£8,746) to Band 8a Year 2 (£60,417) pushes total pensionable pay to £69,163—crossing the £67,668 ceiling into the top 12.5% NHS Pension tier!",
    payrollAuditNotes: [
      {
        title: "40% Tax Relief Slashes the Net Cost of NHS Pension",
        detail:
          "Because every Band 8a step crosses £50,270 even after pension deductions, your 10.7% NHS Pension receives 40% marginal PAYE tax relief on income above £50,270—cutting the true net take-home cost of every £100 pension contribution to just £60.",
      },
      {
        title: "No Contractual 1.5x Overtime Above Band 7",
        detail:
          "Under Agenda for Change Section 3, Band 8a–9 staff are excluded from contractual 1.5x overtime rates and instead accrue Time Off in Lieu (TOIL) or receive local on-call availability supplements.",
      },
      {
        title: "Child Benefit HICBC Threshold (£60,000) Planning",
        detail:
          "HMRC assesses the High Income Child Benefit Charge (£60,000–£80,000 taper) on Adjusted Net Income AFTER pre-tax NHS Pension deductions. A Band 8a Top clinician (£64,750) paying 10.7% pension (£6,928) lowers Adjusted Net Income to £57,822—preserving 100% of Child Benefit!",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 8a Modern Matron / Lead ACP (Top Step, Inner London)",
      context:
        "Senior Band 8a Top Step (£64,750 base + £8,746 Inner London HCAS = £73,496 gross) demonstrating the 12.5% top pension tier and 40% tax relief.",
      input: {
        band: "Band 8a",
        stepIndex: 2,
        hcasZone: "inner-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Even though Inner London HCAS lifts Band 8a Top into the 12.5% pension tier (£766/mo gross), 40% marginal tax relief reduces the actual net cash cost while accruing £1,361/yr of guaranteed index-linked retirement pension every single year.",
    },
    faqs: [
      {
        question: "What is the monthly take-home pay for NHS Band 8a in 2026/27?",
        answer:
          "Outside London with no student loan, Band 8a takes home £3,353/month at Entry (£57,528 gross), £3,477/month at Year 2 (£60,417), and £3,663/month at Year 5 Top (£64,750).",
      },
      {
        question: "Does Band 8a have to pay back Child Benefit?",
        answer:
          "Outside London, usually not! The High Income Child Benefit Charge starts at £60,000 Adjusted Net Income AFTER deducting pre-tax NHS Pension. Band 8a Top (£64,750 minus £6,928 pension) has an Adjusted Net Income of £57,822—retaining full Child Benefit.",
      },
      {
        question: "When does Band 8a trigger the top 12.5% NHS Pension tier?",
        answer:
          "The 12.5% Tier 6 threshold is £67,668 in 2026/27. National Band 8a staff stay in Tier 5 (10.7%), whereas Band 8a Mid and Top staff in Inner London (or Top Step in Outer London) cross £67,668 into 12.5%.",
      },
    ],
  },

  "band-8b": {
    slug: "band-8b",
    headlineBadge: "Top 12.5% Pension Tier Transition Band",
    editorialIntro:
      "Band 8b covers Senior Matrons, Consultant Clinical Psychologists, Heads of Clinical Services, and Divisional General Managers. Salaries start at £66,582 (£34.05/hr), step up to £70,896 at Year 2 (£36.26/hr), and reach £77,368 at Year 5 (£39.57/hr)—crossing the final NHS Pension tier threshold midway through the band.",
    hcasMechanicNote:
      "All Band 8b posts receive the capped HCAS supplements (+£8,746 Inner London, +£6,137 Outer London, +£2,270 Fringe). In Inner London, Band 8b Top reaches £86,114 gross (£4,447/mo net).",
    payrollAuditNotes: [
      {
        title: "The £67,668 Top Pension Tier Cliff (10.7% → 12.5%)",
        detail:
          "Band 8b Entry (£66,582) sits £1,086 under the £67,668 Tier 5 ceiling (10.7%). Moving to Year 2 (£70,896)—or receiving any London HCAS—moves pension contributions across the entire salary to the top 12.5% rate.",
      },
      {
        title: "High Value of 1/54th CARE Pension Accrual at Band 8b",
        detail:
          "Each year worked at Band 8b Top (£77,368) adds £1,433/yr of guaranteed, CPI+1.5% revalued annual retirement income for life—backed by a 23.78% NHS employer contribution (£18,398/yr in England & Wales).",
      },
      {
        title: "Scotland 45% Advanced Tax Crossover (£75,000)",
        detail:
          "In NHS Scotland, the 45% Advanced Rate starts at £75,000. Pre-tax 12.5% NHS Pension (£9,671 on Band 8b Top) keeps adjusted net income at £67,697, shielding national Scottish Band 8b salaries from the 45% bracket.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 8b Senior Matron / Head of Service (Year 2, Scotland S1257L)",
      context:
        "Full-time Band 8b Year 2 (£70,896 gross) under NHS Scotland 35h/wk terms and Scottish S1257L 6-band Income Tax.",
      input: {
        band: "Band 8b",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: true,
        studentLoan: "none",
      },
      takeaway:
        "At £70,896 gross, Scottish 42% Higher Rate tax reduces monthly take-home compared to England, but the 12.5% pre-tax pension relief saves 42p on every £1 contributed—and Scotland's 35h full-time week lifts effective hourly pay to £38.85/hr.",
    },
    faqs: [
      {
        question: "What is the take-home pay for NHS Band 8b in 2026/27?",
        answer:
          "Outside London with no student loan, Band 8b takes home £3,742/month at Entry (£66,582), £3,857/month at Year 2 (£70,896, stepping into the 12.5% pension tier), and £4,136/month at Year 5 Top (£77,368).",
      },
      {
        question: "Why does Band 8b Year 2 only add £115/month net despite a £4,314 gross rise?",
        answer:
          "Crossing £67,668 moves your NHS Pension contribution from 10.7% to 12.5% across your entire pensionable salary (+£1,738/yr gross pension deduction), alongside 40% PAYE tax and 2% NI on the increment.",
      },
      {
        question: "How much retirement pension does Band 8b accrue per year?",
        answer:
          "Under the 2015 CARE Scheme (1/54th), Band 8b accrues +£1,233/yr at Entry and +£1,433/yr at Top Step in guaranteed index-linked annual pension for every year worked.",
      },
    ],
  },

  "band-8c": {
    slug: "band-8c",
    headlineBadge: "Senior Divisional Leadership • £79.5k–£91.6k",
    editorialIntro:
      "Band 8c encompasses Divisional Heads of Nursing & Midwifery, Consultant Clinical Scientists (HSST/FRCPath), and Associate Directors of Operations. Salaries span £79,504 (Entry), £84,346 (Year 2), and £91,609 (Year 5 Top)—sitting on the final step below the £100,000 Personal Allowance taper zone.",
    hcasMechanicNote:
      "In Inner London (+£8,746 cap), Band 8c Top Step reaches £100,355 gross—just breaching £100,000 headline pay, though 12.5% pre-tax NHS Pension (£12,544) pulls Adjusted Net Income safely down to £87,811, completely avoiding the 60% personal allowance tax trap!",
    payrollAuditNotes: [
      {
        title: "Clean 40% Tax + 2% NI Marginal Rate (42% Non-Pension Marginal)",
        detail:
          "Every Band 8c point sits firmly inside the 40% Higher Rate tax and 2% Upper Earnings Limit NI band, with a flat 12.5% NHS Pension contribution. Each £1,000 pay rise nets ~£505 after pension, tax, and NI.",
      },
      {
        title: "Inner London Band 8c Top Avoids the £100k Childcare Cliff",
        detail:
          "Because HMRC's £100,000 threshold for Free Childcare Hours and Personal Allowance tapering uses Adjusted Net Income AFTER Net-Pay pension contributions, even Inner London Band 8c Top (£100,355 gross − £12,544 pension = £87,811) remains fully protected!",
      },
      {
        title: "NHS Fleet EV Salary Sacrifice & Annual Allowance Awareness",
        detail:
          "At £80k–£92k+, Band 8c clinicians using NHS EV salary sacrifice receive 40% tax relief plus 2% NI and 12.5% pension reduction—making it essential to weigh immediate monthly savings against the 1/54th CARE pension accrual trade-off.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 8c Consultant Clinical Scientist / Head of Nursing (Top, Inner London)",
      context:
        "Band 8c Top Step (£91,609 + £8,746 Inner London HCAS = £100,355 gross) illustrating how 12.5% Net-Pay NHS Pension preserves the full £12,570 Personal Allowance.",
      input: {
        band: "Band 8c",
        stepIndex: 2,
        hcasZone: "inner-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Despite crossing £100,000 gross in Inner London, the 12.5% Net-Pay NHS Pension reduces Adjusted Net Income to £87,811—preserving 100% of the £12,570 tax-free Personal Allowance and eligibility for tax-free childcare.",
    },
    faqs: [
      {
        question: "What is the monthly take-home pay for NHS Band 8c in 2026/27?",
        answer:
          "Outside London with no student loan, Band 8c takes home £4,226/month at Entry (£79,504), £4,425/month at Year 2 (£84,346), and £4,735/month at Year 5 Top (£91,609).",
      },
      {
        question: "Does Band 8c in London lose the £12,570 Personal Allowance?",
        answer:
          "No. Even at Band 8c Top in Inner London (£100,355 gross), mandatory 12.5% NHS Pension (£12,544) is deducted before tax under Net-Pay rules, reducing Adjusted Net Income to £87,811—well below the £100,000 HMRC taper trigger.",
      },
      {
        question: "What is the hourly rate for Band 8c in 2026/27?",
        answer:
          "Based on 1,955.36 annual hours, Band 8c hourly rates are £40.66/hr (Entry), £43.14/hr (Year 2), and £46.85/hr (Year 5 Top).",
      },
    ],
  },

  "band-8d": {
    slug: "band-8d",
    headlineBadge: "£100k Tax-Trap Threshold • Deputy Director Level",
    editorialIntro:
      "Band 8d represents Trust-wide deputy executive leadership—Deputy Directors of Nursing (Deputy Chief Nurses), Trust Chief Pharmacists, and Hospital Directors of Operations. Salaries span £94,356 (Entry), £100,140 (Year 2), and £108,814 (Year 5 Top), directly straddling the £100,000 HMRC Personal Allowance cliff.",
    hcasMechanicNote:
      "In Inner London (+£8,746 cap), Band 8d gross earnings reach £103,102 (Entry), £108,886 (Year 2), and £117,560 (Top Step). Because 12.5% NHS Pension deducts £14,695 at Top Step, Adjusted Net Income sits at £102,865—meaning only £2,865 actually enters the 60% Personal Allowance taper!",
    payrollAuditNotes: [
      {
        title: "How 12.5% NHS Pension Shields Band 8d From the 60% Tax Trap",
        detail:
          "On paper, Band 8d Top (£108,814) sits £8,814 above HMRC's £100,000 Personal Allowance taper. However, deducting 12.5% pre-tax NHS Pension (£13,602) drops Adjusted Net Income to £95,212—saving 100% of the £12,570 allowance outside London!",
      },
      {
        title: "Self Assessment Return & Free Childcare Threshold Check",
        detail:
          "Senior Band 8d staff in Inner London earning £117,560 gross have Adjusted Net Income of £102,865 after NHS Pension. Adding modest NHS EV salary sacrifice, charity Gift Aid, or SIPP contributions of ~£2,900/yr drops Adjusted Net Income back under £100,000.",
      },
      {
        title: "Annual Allowance (£60,000) Monitoring After Step Increments",
        detail:
          "Big pay jumps—such as moving from Band 8c Top (£91,609) to Band 8d Year 2/Top—create Pension Input Amount (PIA) spikes in legacy 1995/2008 final-salary linked benefits. Check your NHSBSA Annual Allowance statement after promotions.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 8d Deputy Director of Nursing (Top Step, National)",
      context:
        "Full-time Band 8d Top Step (£108,814 gross) outside London demonstrating complete protection from the £100k Personal Allowance taper via 12.5% NHS Pension.",
      input: {
        band: "Band 8d",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Opting out of the NHS Pension at Band 8d Top (£108,814) would immediately push Adjusted Net Income to £108,814—triggering a £4,407 Personal Allowance loss (60% marginal tax!) on top of sacrificing £2,015/yr in guaranteed lifetime CARE pension.",
    },
    faqs: [
      {
        question: "What is the take-home pay for NHS Band 8d in 2026/27?",
        answer:
          "Outside London with no student loan, Band 8d takes home £4,851/month at Entry (£94,356), £5,093/month at Year 2 (£100,140), and £5,459/month at Year 5 Top (£108,814).",
      },
      {
        question: "Does Band 8d trigger the 60% HMRC tax trap above £100,000?",
        answer:
          "Outside London, no—provided you stay in the NHS Pension Scheme. At Band 8d Top (£108,814), your 12.5% pre-tax pension deduction (£13,602) reduces Adjusted Net Income to £95,212, preserving your full £12,570 Personal Allowance. In Inner London (£117,560 gross), £2,865 crosses £100,000.",
      },
      {
        question: "What is the NHS Employer On-Cost for a Band 8d post?",
        answer:
          "Including 23.78% Employer NHS Pension, 15% Employer NI above £5,000, and 0.5% Apprenticeship Levy, a Band 8d Top post (£108,814) costs an NHS Trust approximately £150,800/year in total employment budget.",
      },
    ],
  },

  "band-9": {
    slug: "band-9",
    headlineBadge: "AfC Pay Ceiling • £100k–£125k Personal Allowance Taper",
    editorialIntro:
      "Band 9 is the summit of the NHS Agenda for Change pay spine, covering Executive Directors of Nursing, Chief Operating Officers (COOs), and National Clinical Directors prior to Very Senior Manager (VSM) Board contracts. Salaries progress from £112,782 (Entry) to £119,583 (Year 2) and £129,783 (Year 5 Top).",
    hcasMechanicNote:
      "With capped Inner London HCAS (+£8,746), Band 9 total gross pay reaches £121,528 at Entry, £128,329 at Year 2, and £138,529 at Top Step—pushing Adjusted Net Income cleanly across the £100,000–£125,140 Personal Allowance taper band.",
    payrollAuditNotes: [
      {
        title: "The 60% Effective Marginal Rate Between £100k and £125,140",
        detail:
          "Even after deducting 12.5% pre-tax NHS Pension (£16,223 at Band 9 Top), Adjusted Net Income is £113,560—inside the £100k–£125,140 taper zone where £1 of Personal Allowance is lost for every £2 earned, creating a 60% effective income tax rate (+2% NI = 62%).",
      },
      {
        title: "Scottish 67.5% Marginal Taper Warning (S1257L)",
        detail:
          "In NHS Scotland, losing the Personal Allowance alongside the 45% Advanced Rate between £100,000 and £125,140 creates an effective 67.5% income tax rate (+2% NI = 69.5%)—making EV salary sacrifice or Gift Aid planning particularly valuable.",
      },
      {
        title: "£2,403/Yr Guaranteed CARE Pension + £60k Annual Allowance Check",
        detail:
          "Band 9 Top (£129,783) builds +£2,403/yr of guaranteed annual retirement pension for life every year worked (1/54th), equating to ~£38,450+ of HMRC Pension Input Amount (PIA) against the £60,000 Annual Allowance before any legacy 1995/2008 scheme growth.",
      },
    ],
    workedExample: {
      title: "Worked ESR Payslip: Band 9 Executive Director (Top Step, National)",
      context:
        "Band 9 Top Step (£129,783 gross) outside London illustrating how £16,223 of pre-tax 12.5% NHS Pension shrinks the £100k Personal Allowance taper loss from £12,570 down to £6,780.",
      input: {
        band: "Band 9",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      takeaway:
        "Without the 12.5% NHS Pension Net-Pay arrangement, Band 9 Top (£129,783) would lose 100% of its £12,570 Personal Allowance and enter the 45% Additional Rate band. Staying in the NHS Pension keeps £5,790 of tax-free allowance intact and avoids the 45% rate entirely!",
    },
    faqs: [
      {
        question: "What is the monthly take-home pay for NHS Band 9 in 2026/27?",
        answer:
          "Outside London with no student loan, Band 9 takes home £5,626/month at Entry (£112,782), £5,830/month at Year 2 (£119,583), and £6,115/month at Year 5 Top (£129,783).",
      },
      {
        question: "Why does Band 9 Year 2 → Top (+£10,200 gross) only increase net pay by £285/month?",
        answer:
          "Between £100,000 and £125,140 Adjusted Net Income, HMRC withdraws £1 of Personal Allowance for every £2 earned—creating a 60% effective income tax rate plus 2% National Insurance on top of the 12.5% NHS Pension contribution.",
      },
      {
        question: "What is the maximum Band 9 salary in Inner London for 2026/27?",
        answer:
          "Band 9 Top Step (£129,783) plus the capped Inner London HCAS (+£8,746) equals £138,529/year gross—the maximum basic Agenda for Change salary in the UK before Executive Very Senior Manager (VSM) contracts.",
      },
    ],
  },
};
