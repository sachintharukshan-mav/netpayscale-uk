import type { CalculatorInputs } from "@/lib/calculator";

export interface RoleDeepInsight {
  roleSlug: string;
  workedPayslip: {
    title: string;
    context: string;
    input: CalculatorInputs;
    esrNote: string;
  };
  bandJumpTrap: {
    heading: string;
    summary: string;
    compareFrom?: CalculatorInputs;
    compareFromLabel?: string;
    compareTo?: CalculatorInputs;
    compareToLabel?: string;
  };
  payrollPitfalls: {
    title: string;
    detail: string;
  }[];
  extraFaqs: {
    question: string;
    answer: string;
  }[];
}

export const ROLE_DEEP_INSIGHTS: Record<string, RoleDeepInsight> = {
  acp: {
    roleSlug: "acp",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 7 Credentialed ACP in Inner London (1 Night/Wk + V300)",
      context:
        "Qualified Band 7 Mid-Step ACP (£51,932 base + £8,746 Inner London HCAS) rotating on an Emergency Department medical-tier rota with 11.5 night hours/week.",
      input: {
        band: "Band 7",
        stepIndex: 1,
        hcasZone: "inner-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "Inner London HCAS (£8,746 cap) pushes pensionable pay above £52,778 into Tier 5 (10.7%), while contractual night Duty EN (+30% = £34.53/hr) adds pensionable unsocial pay taxed at 40% marginal PAYE.",
    },
    bandJumpTrap: {
      heading: "Trainee ACP (Band 7) → Qualified Lead ACP (Band 8a) Net-Pay Delta",
      summary:
        "Most Trainee ACPs sit on Band 7 during their MSc/V300 under Annex 21 (70%–75% of Band 8a or full Band 7 pay) before moving to Band 8a Entry (£57,528). Compare Top of Band 7 (£56,515) stepping to Band 8a Entry (£57,528): the £1,013 gross gap nets only ~£44/month initially—and dropping 1 night/week in ED to take a 9–5 Band 8a clinic post causes an immediate net drop until reaching Band 8a Top (£64,750).",
      compareFrom: {
        band: "Band 7",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 7 Top ACP (with 1 Night/wk)",
      compareTo: {
        band: "Band 8a",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 8a Entry ACP (9–5 Days Only)",
    },
    payrollPitfalls: [
      {
        title: "Annex 21 Trainee ACP Pay vs. Full Band 7 Protection",
        detail:
          "Existing Band 6/7 clinicians starting an Annex 21 Trainee ACP post must verify pay protection rules—Annex 21 pays 70% (Year 1) and 75% (Year 2+) of Band 8a Top (£64,750), which equals £45,325 and £48,563, lower than Band 7 Entry (£49,387) unless the Trust applies a full Band 7 training contract.",
      },
      {
        title: "Loss of Contractual 1.5x Overtime Moving to Band 8a",
        detail:
          "Band 7 ACPs qualify for AfC Section 3 1.5x overtime on extra shifts, whereas Band 8a Lead ACPs lose automatic contractual 1.5x overtime and rely on local Trust bank/locum medical-tier rates or TOIL.",
      },
      {
        title: "Non-Medical Prescribing (V300) & Section 13.9 Holiday Pay",
        detail:
          "ACPs working rolling ED/AMU rotas should check their ESR payslip for 'AfC Absence' during annual leave—Section 13.9 requires Trusts to pay your average regular night and weekend enhancements during holiday weeks.",
      },
    ],
    extraFaqs: [
      {
        question: "Are NHS ACPs paid Band 7 or Band 8a in 2026/27?",
        answer:
          "Trainee ACPs are typically banded at Band 7 (£49,387–£56,515) or Annex 21 (70%–75% of Band 8a Top) during their MSc. Once credentialed with MSc + V300 independent prescribing, fully autonomous ACPs are increasingly graded at Band 8a (£57,528–£64,750).",
      },
      {
        question: "Does an ACP in London hit the 12.5% NHS Pension tier?",
        answer:
          "At Band 7 in Inner London (£58,133–£65,261 gross), ACPs stay in the 10.7% pension tier. Moving to Band 8a Mid (£60,417 + £8,746 HCAS = £69,163) crosses £67,668 into the 12.5% Tier 6 bracket.",
      },
    ],
  },

  nurse: {
    roleSlug: "nurse",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 5 Acute Ward Nurse (Year 2 + Rotational Nights & Plan 2 Loan)",
      context:
        "Full-time Band 5 Staff Nurse with 2 years experience (£34,592 base) working 1 night/week (11.5h) and 1 Sunday/month (2.88h/wk avg) outside London with a Plan 2 Student Loan.",
      input: {
        band: "Band 5",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      esrNote:
        "Notice how contractual unsocial hours (Night Duty EN +30% and Sunday EN +60%) are pensionable and count toward your annual NHS Pension tier assessment—crossing £35,155 lifts pension from 8.3% to 9.8%.",
    },
    bandJumpTrap: {
      heading: "Ward Staff Nurse (Band 5 Top + Nights) vs. Clinic Junior Sister (Band 6 Entry Days)",
      summary:
        "A Top-of-Band-5 Ward Nurse (£39,043) working 1 night/week and 1 Sunday/month takes home noticeably MORE cash each month than a 9–5 Band 6 Entry clinic/CNS post (£39,959)—a classic NHS retention surprise until Band 6 Year 2 (£42,170) and Year 5 (£48,117) kick in.",
      compareFrom: {
        band: "Band 5",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 5 Top Nurse (Ward Nights + Sundays)",
      compareTo: {
        band: "Band 6",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 6 Entry Nurse (Mon–Fri 9–5)",
    },
    payrollPitfalls: [
      {
        title: "Missing 'AfC Absence' Enhancement Top-Up on Annual Leave",
        detail:
          "Rotational Band 5 nurses must check for 'AfC Absence' on ESR whenever taking annual leave. Without it, you only receive plain daytime pay instead of your 3-month rolling average unsocial hours enhancements.",
      },
      {
        title: "NMC Registration Fee (£120/yr) & RCN / Unison Tax Relief",
        detail:
          "Registered nurses can claim HMRC flat-rate tax relief on their £120/yr NMC fee, RCN/Unison union fees, and uniform laundry allowance (£125/yr)—worth ~£70–£100/year directly through a tax-code adjustment (e.g. 1281L).",
      },
      {
        title: "11.5h Paid vs. 12.5h Shift Length (Unpaid Break Deduction)",
        detail:
          "Three 12.5-hour ward shifts per week equal 34.5 paid hours (not 37.5h) after 1-hour unpaid breaks, meaning full-time nurses work a 4th shift every ~4 weeks to maintain 1.0 WTE pay.",
      },
    ],
    extraFaqs: [
      {
        question: "How much does a Band 5 Nurse earn on night shifts in 2026/27?",
        answer:
          "At Entry (£16.40/hr basic), weekday nights (8pm–6am) and Saturdays pay £21.32/hr (+30%), rising to £25.96/hr at Band 5 Top Step. Sundays and Bank Holidays pay £26.24/hr at Entry and £31.95/hr at Top Step (+60%).",
      },
      {
        question: "Does a Band 5 Nurse keep more net pay in Scotland or England?",
        answer:
          "At Band 5 Entry (£32,073), England and Scotland net pay are within ~£15–£20/month of each other, but NHS Scotland's 35-hour full-time week gives Scottish nurses a +7.14% higher hourly rate (£17.57/hr vs £16.40/hr) and 130 extra free hours per year.",
      },
    ],
  },

  midwife: {
    roleSlug: "midwife",
    workedPayslip: {
      title: "Worked ESR Payslip: Preceptorship Band 5 Midwife (Delivery Suite Rota + Plan 2)",
      context:
        "Newly Qualified Band 5 Midwife (£32,073 base) working 11.5 night hours/week and 1 Sunday/month on Delivery Suite with a Plan 2 Student Loan.",
      input: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      esrNote:
        "Labour ward nights (+30%) and Sundays (+60%) routinely add £320–£420/month net during the 12-to-18-month Band 5 preceptorship year before automatic Annex 20 progression to Band 6.",
    },
    bandJumpTrap: {
      heading: "Band 5 Preceptorship Midwife → Band 6 Rotational Midwife (Annex 20 Upgrade)",
      summary:
        "Unlike Staff Nurses who spend 4+ years in Band 5, Midwives progress automatically to Band 6 Entry (£39,959) after signing off their 12–18 month preceptorship—a massive +£7,886/yr gross jump (+£390/mo net on plain hours even after stepping from 8.3% to 9.8% NHS Pension!).",
      compareFrom: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 5 Entry Preceptorship Midwife",
      compareTo: {
        band: "Band 6",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 6 Entry Qualified Midwife",
    },
    payrollPitfalls: [
      {
        title: "Community Midwife On-Call Availability & Call-Out Pay",
        detail:
          "Community midwives moving from Labour Ward to Continuity of Carer teams trade regular +30%/+60% night enhancements for on-call availability supplements (2%–9.5% depending on frequency) plus Section 2 call-out pay—check whether your Trust treats on-call retainers as pensionable.",
      },
      {
        title: "Section 17 Mileage Reimbursement (59p/Mile) for Home Visits",
        detail:
          "Community midwives driving personal vehicles receive 59p/mile for the first 3,500 business miles/year (45p tax-free AMAP, 14p taxable) and 24p/mile thereafter (allowing an HMRC P87 tax-relief claim on the 21p gap!).",
      },
      {
        title: "Backdating Band 6 Pay Upon Preceptorship Sign-Off",
        detail:
          "Delays in ESR change forms after completing Band 5 preceptorship competencies are common—ensure your Band 6 effective date matches your formal competency sign-off date so backpay arrears are triggered.",
      },
    ],
    extraFaqs: [
      {
        question: "How quickly do NHS Midwives move from Band 5 to Band 6?",
        answer:
          "Under national NHS Annex 20 preceptorship frameworks, Newly Qualified Midwives enter at Band 5 (£32,073) and progress directly to Band 6 (£39,959) upon completing their 12-to-18-month preceptorship competencies.",
      },
      {
        question: "What is the top salary for a rotational Band 6 Midwife in 2026/27?",
        answer:
          "After 5 years at Band 6, a rotational Midwife reaches £48,117/yr basic gross (£2,866/mo net outside London before night/weekend shifts), or £56,863 gross in Inner London (+£8,746 HCAS).",
      },
    ],
  },

  paramedic: {
    roleSlug: "paramedic",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 5 NQP Paramedic (24/7 Emergency Rota + 1 Night & Sunday)",
      context:
        "Newly Qualified Paramedic (Band 5 Entry, £32,073) working an emergency 999 ambulance rota averaging 11.5 night hours/week and 1 Sunday/month outside London.",
      input: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "Ambulance Trusts pay unsocial hours either via Section 2 real-time enhancements (+30%/+60%) or Annex 5 fixed 25% unsocial allowance—always check which scheme applies at your specific Ambulance Trust.",
    },
    bandJumpTrap: {
      heading: "Band 5 NQP Paramedic → Band 6 Qualified Paramedic (24-Month Consolidation)",
      summary:
        "Completing the 24-month NQP portfolio moves a Paramedic straight from Band 5 Entry (£32,073) to Band 6 Entry (£39,959)—adding +£7,886/yr gross (+£390/mo net on daytime hours, and over +£480/mo net with 25% Annex 5 unsocial pay!).",
      compareFrom: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 5 Entry NQP (Rotational)",
      compareTo: {
        band: "Band 6",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 6 Entry Paramedic (Rotational)",
    },
    payrollPitfalls: [
      {
        title: "Annex 5 (Fixed 25%) vs. Section 2 Unsocial Hours Differences",
        detail:
          "Many NHS Ambulance Trusts (e.g., LAS, WMAS, SECAmb, NWAS) pay frontline 999 paramedics a fixed 25% Annex 5 unsocial allowance—which is pensionable, paid during sickness and annual leave, and boosts pension tier assessments above £35,155 (9.8%).",
      },
      {
        title: "Late Shift Overruns & Meal Break Disturbance Payments",
        detail:
          "Missed meal breaks and late emergency job overruns beyond contracted 12-hour shifts trigger contractual 1.5x overtime (non-pensionable) and local disturbance allowances—verify these appear separately from basic pay on ESR.",
      },
      {
        title: "HCPC Registration & College of Paramedics Tax Relief",
        detail:
          "Paramedics can claim HMRC tax relief on HCPC renewal fees and professional body subscriptions (College of Paramedics), plus uniform laundry allowance.",
      },
    ],
    extraFaqs: [
      {
        question: "How much does a Band 5 NQP Paramedic earn with 25% unsocial hours?",
        answer:
          "Adding 25% Annex 5 unsocial pay to Band 5 Entry (£32,073) brings gross earnings to £40,091/year (~£2,440/month net outside London, or ~£2,825/month net in Inner London with LAS +20% HCAS).",
      },
      {
        question: "When do NHS Paramedics upgrade from Band 5 to Band 6?",
        answer:
          "Following the 24-month Newly Qualified Paramedic (NQP) consolidation period and portfolio sign-off, NHS Paramedics transition automatically to Band 6 Entry (£39,959 basic, or ~£49,949 with 25% Annex 5 unsocial pay).",
      },
    ],
  },

  radiographer: {
    roleSlug: "radiographer",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 5 Diagnostic Radiographer (Emergency 24/7 X-Ray/CT Rota)",
      context:
        "Full-time Band 5 Radiographer (Entry, £32,073) working an acute trauma imaging rota with 1 night shift/week (+30%) and 1 Sunday/month (+60%).",
      input: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      esrNote:
        "Diagnostic radiographers covering 24/7 A&E plain film and acute CT scanning often earn £350+/mo extra net from unsocial enhancements compared with daytime-only outpatient/therapeutic rosters.",
    },
    bandJumpTrap: {
      heading: "Band 5 Diagnostic Radiographer → Band 6 CT/MRI Specialist Radiographer",
      summary:
        "Most diagnostic radiographers spend 18–24 months in Band 5 before securing a Band 6 CT, MRI, or Interventional post (£39,959). Moving from Band 5 Year 2 (£34,592) to Band 6 Entry (£39,959) adds +£5,367/yr gross (+£261/mo net on plain hours after the 8.3%→9.8% pension tier step).",
      compareFrom: {
        band: "Band 5",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 5 Mid Radiographer (2 yrs)",
      compareTo: {
        band: "Band 6",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 6 Entry Specialist Radiographer",
    },
    payrollPitfalls: [
      {
        title: "On-Call vs. Shift-System Imaging Rotas (CT/Stroke Thrombolysis)",
        detail:
          "Trusts operating on-call CT/interventional rotas pay an on-call availability retainer (typically 2%–9.5%) plus 1.5x call-out pay, whereas shift-system departments pay Section 2 +30%/+60% enhancements. Compare total net annual cash carefully before switching Trusts.",
      },
      {
        title: "NHS Scotland 35h Radiographer Pay Advantage",
        detail:
          "Because NHS Scotland pays a full-time Band 5 Radiographer on a 35-hour week (1,825 hrs/yr vs 1,955.36 in England), Scotland's effective basic hourly rate is £17.57/hr vs £16.40/hr—and overtime starts after 35 hours!",
      },
      {
        title: "Society of Radiographers (SoR) & HCPC Tax Relief",
        detail:
          "Claim HMRC tax relief on both HCPC registration and SoR membership subscriptions—worth ~£75–£95/year back via PAYE.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the Band 5 Radiographer salary in Scotland vs England in 2026/27?",
        answer:
          "On the 2026/27 £32,073 entry benchmark, NHS Scotland's 35-hour working week yields £17.57/hr (vs £16.40/hr in England for 37.5h), with monthly net pay around £2,060/mo in Scotland (S1257L) vs £2,040/mo in England (1257L).",
      },
      {
        question: "How much extra do radiographers earn doing weekend MRI/CT lists?",
        answer:
          "Contractual Saturday shifts pay +30% (£21.32–£25.96/hr at Band 5), Sunday shifts pay +60% (£26.24–£31.95/hr), and voluntary waiting-list initiative (WLI) sessions above 37.5h pay 1.5x overtime (£24.60–£29.96/hr) or enhanced local WLI sessional rates.",
      },
    ],
  },

  "specialist-radiographer": {
    roleSlug: "specialist-radiographer",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 6 CT/MRI Specialist Radiographer (Mid Step + Extended Days)",
      context:
        "Band 6 Year 2 Specialist Radiographer (£42,170 base) in Outer London (+£6,137 HCAS cap) covering Saturday MRI lists (7.5h/wk avg at +30%).",
      input: {
        band: "Band 6",
        stepIndex: 1,
        hcasZone: "outer-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 7.5,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "Outer London HCAS (£6,137) plus regular Saturday MRI enhancements lifts total gross above £50,270, though 9.8% pre-tax NHS Pension keeps taxable income near the 20% basic rate ceiling.",
    },
    bandJumpTrap: {
      heading: "Band 6 Top Specialist Radiographer → Band 7 Reporting Radiographer / Sonographer",
      summary:
        "Progressing from Band 6 Top (£48,117) to Band 7 Entry (£49,387) adds +£1,270/yr gross initially (~£68/mo net) before climbing to Band 7 Top (£56,515 = £3,309/mo net)—and Reporting Radiographers / Sonographers frequently attract Trust Recruitment & Retention Premia (RRP) of 5%–10%!",
      compareFrom: {
        band: "Band 6",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 6 Top Specialist Radiographer",
      compareTo: {
        band: "Band 7",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 7 Top Reporting Radiographer",
    },
    payrollPitfalls: [
      {
        title: "Waiting List Initiative (WLI) Sessional Pay vs. 40% Tax Creep",
        detail:
          "Many Band 6 Top CT/MRI radiographers (£48,117) earn lucrative weekend WLI scanning sessions (£35–£50+/hr). Because WLI is non-pensionable, every £1 above £50,270 is taxed at 40% PAYE + 2% NI (+9% Student Loan if applicable = 51% marginal deduction).",
      },
      {
        title: "Interventional Radiology On-Call Frequency Bands",
        detail:
          "Verify your on-call frequency tier (1:3 or more frequent = 9.5% supplement; 1:4–1:6 = 4.5%) matches your actual rota template whenever colleagues leave and rota gaps increase your frequency.",
      },
      {
        title: "Recruitment & Retention Premia (RRP) Pensionability",
        detail:
          "Some Trusts pay short-term RRP for MRI, Nuclear Medicine, or Ultrasound posts. Check your contract letter—long-term RRP is pensionable, whereas short-term RRP is usually non-pensionable.",
      },
    ],
    extraFaqs: [
      {
        question: "How much does a Band 6 Specialist Radiographer take home per month?",
        answer:
          "Outside London on daytime hours with no student loan, a Band 6 Specialist Radiographer takes home £2,430/mo at Entry (£39,959), £2,556/mo at Year 2 (£42,170), and £2,866/mo at Top Step (£48,117).",
      },
      {
        question: "What is the next salary band after Band 6 Specialist Radiographer?",
        answer:
          "Completing a PG Cert/Diploma in Ultrasound, Plain-Film/CT Reporting, or Modality Leadership moves radiographers into Band 7 (£49,387–£56,515) and Consultant Radiographer Band 8a–8c (£57,528–£91,609).",
      },
    ],
  },

  "consultant-scientist": {
    roleSlug: "consultant-scientist",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 8c Consultant Clinical Scientist (Top Step, National)",
      context:
        "HSST/FRCPath Consultant Clinical Scientist heading a pathology or medical physics service at Band 8c Top (£91,609 gross, 12.5% NHS Pension).",
      input: {
        band: "Band 8c",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "At £91,609 gross, 12.5% pre-tax NHS Pension (£954/mo) receives 40% PAYE tax relief—meaning your true net take-home sacrifice for £1,696/yr of guaranteed index-linked retirement pension is only ~£573/mo.",
    },
    bandJumpTrap: {
      heading: "Band 8b Principal Scientist → Band 8c Consultant Scientist → Band 8d Clinical Director",
      summary:
        "Stepping from Band 8b Top (£77,368) to Band 8c Entry (£79,504) adds +£2,136/yr gross (~£90/mo net), before rising to £91,609 at Year 5 (+£599/mo net vs Band 8b Top). Crucially, Band 8c Top in Inner London (£100,355) still avoids the £100k tax trap thanks to 12.5% pre-tax pension relief!",
      compareFrom: {
        band: "Band 8b",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 8b Top Principal Scientist",
      compareTo: {
        band: "Band 8c",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 8c Top Consultant Scientist",
    },
    payrollPitfalls: [
      {
        title: "Clinical Excellence / Local Clinical Impact Awards Eligibility",
        detail:
          "Unlike medical consultants on the 2003 Consultant Contract, Agenda for Change Consultant Clinical Scientists do not automatically receive national medical CEA awards—check local Trust honorary university supplements or RRP for rare specialties (genomics, nuclear medicine, radiotherapy physics).",
      },
      {
        title: "HMRC Annual Allowance Check After Band 8b → 8c → 8d Promotion",
        detail:
          "Scientists with pre-2015 1995/2008 final-salary NHS Pension links should request an NHSBSA Pension Savings Statement after any Band 8c/8d step jump to check against the £60,000 Annual Allowance.",
      },
      {
        title: "Professional Subscriptions Relief (RCPath, IPEM, ACB, HCPC)",
        detail:
          "At 40% marginal tax, claiming HMRC tax relief on FRCPath, HCPC, IPEM, or AHCS fees returns 40p on every £1 paid—frequently £200–£350/year via Self Assessment or online P87.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the take-home pay of a Band 8c Consultant Clinical Scientist in 2026/27?",
        answer:
          "Outside London, a Band 8c Consultant Clinical Scientist takes home £4,226/month net at Entry (£79,504), £4,425/month at Year 2 (£84,346), and £4,735/month at Top Step (£91,609).",
      },
      {
        question: "Do Consultant Clinical Scientists reach Band 8d or Band 9?",
        answer:
          "Yes. Heads of multi-Trust pathology networks, Genomics Laboratory Hub directors, and Chief Healthcare Scientists frequently progress to Band 8d (£94,356–£108,814) and Band 9 (£112,782–£129,783).",
      },
    ],
  },

  "deputy-director-nursing": {
    roleSlug: "deputy-director-nursing",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 8d Deputy Director of Nursing (Top Step, Inner London)",
      context:
        "Band 8d Top Step Deputy Chief Nurse (£108,814 + £8,746 Inner London HCAS = £117,560 gross) showing how 12.5% Net-Pay NHS Pension shrinks the £100k tax trap.",
      input: {
        band: "Band 8d",
        stepIndex: 2,
        hcasZone: "inner-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "At £117,560 gross, 12.5% pre-tax NHS Pension (£14,695) reduces Adjusted Net Income to £102,865—meaning only £2,865 enters the 60% Personal Allowance taper (avoiding ~£5,000+ of extra tax!).",
    },
    bandJumpTrap: {
      heading: "Band 8c Head of Nursing → Band 8d Deputy Director of Nursing (The £100k Cliff)",
      summary:
        "Outside London, stepping from Band 8c Top (£91,609) to Band 8d Top (£108,814) delivers a clean +£724/month net increase with ZERO Personal Allowance loss because 12.5% pre-tax pension keeps Adjusted Net Income at £95,212. Only Inner/Outer London Band 8d Top crosses £100,000 Adjusted Net Income.",
      compareFrom: {
        band: "Band 8c",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 8c Top Head of Nursing",
      compareTo: {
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
      compareToLabel: "Band 8d Top Deputy Director of Nursing",
    },
    payrollPitfalls: [
      {
        title: "Executive On-Call Director Rota Allowances & £100k Taper",
        detail:
          "Many Band 8d Deputy Chief Nurses join the Trust Silver/Gold On-Call Director rota (+5%–8% supplement). If non-pensionable on-call pay pushes Adjusted Net Income over £100,000, every £1 above £100k suffers a 60% effective tax rate (+2% NI = 62%).",
      },
      {
        title: "HMRC Self Assessment Threshold (£150k vs. £100k Childcare)",
        detail:
          "While HMRC raised the mandatory PAYE-only Self Assessment threshold to £150,000, any Band 8d leader in London claiming Tax-Free Childcare or 30 free hours must monitor Adjusted Net Income below £100,000 (using NHS EV salary sacrifice or Gift Aid if needed).",
      },
      {
        title: "McCloud / 1995 Section Retirement Planning at Band 8d",
        detail:
          "Deputy Directors with long NHS service hold both 1995/2008 final-salary benefits (linked to Band 8d pensionable pay!) and 2015 CARE accrual—making Band 8d top-step pensionable salary extraordinarily valuable in final-salary calculations.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the take-home pay of an NHS Deputy Director of Nursing in 2026/27?",
        answer:
          "Outside London, a Band 8d Deputy Director of Nursing takes home £4,851/month at Entry (£94,356), £5,093/month at Year 2 (£100,140), and £5,459/month at Top Step (£108,814).",
      },
      {
        question: "Does a Band 8d Deputy Director of Nursing lose their Personal Allowance?",
        answer:
          "Outside London, no—12.5% pre-tax NHS Pension reduces Band 8d Top (£108,814) to £95,212 Adjusted Net Income, preserving 100% of the £12,570 Personal Allowance. In Inner London (£117,560 gross), £2,865 crosses £100,000.",
      },
    ],
  },

  "sister-charge-nurse": {
    roleSlug: "sister-charge-nurse",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 6 Junior Sister / Charge Nurse (Year 2 + Acute Nights)",
      context:
        "Band 6 Mid-Step Junior Sister (£42,170 base) coordinating acute inpatient shifts with 11.5 night hours/week and 1 Sunday/month outside London.",
      input: {
        band: "Band 6",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "Keeping 1 night/week and 1 Sunday/month on Band 6 adds ~£420/month clean net cash—putting acute ward Sisters well ahead of daytime-only Band 6 CNS peers.",
    },
    bandJumpTrap: {
      heading: "Band 6 Top Junior Sister → Band 7 Entry Ward Manager (Shift-Loss Warning)",
      summary:
        "Stepping from Band 6 Top (£48,117) with ward night/Sunday shifts to a supernumerary Mon–Fri Band 7 Ward Manager post (£49,387) drops take-home pay by over -£300/month in Year 1 despite taking on 24/7 ward budget and CQC accountability!",
      compareFrom: {
        band: "Band 6",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 2.88,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 6 Top Sister (Ward Rota)",
      compareTo: {
        band: "Band 7",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 7 Entry Ward Manager (9–5 Days)",
    },
    payrollPitfalls: [
      {
        title: "Verify Your Step Credit When Moving From Band 5 Top",
        detail:
          "Under Agenda for Change Section 6, stepping up from Band 5 Top (£39,043) places you on Band 6 Entry (£39,959) with a new 2-year wait for Mid-Step (£42,170). Double-check ESR so your incremental date matches your Band 6 start date.",
      },
      {
        title: "Secondment / Acting-Up Pay Rules (Band 6 Acting as Band 7)",
        detail:
          "If acting up into a Band 7 Ward Manager post for >1 month, ESR should pay the full Band 7 Entry salary (£49,387)—and acting-up service counts as reckonable experience if you later secure the substantive Band 7 post.",
      },
      {
        title: "High Marginal Deductions on Bank Shifts at Band 6 Top",
        detail:
          "At Band 6 Top (£48,117), extra NHS Bank shifts quickly cross £50,270—shifting marginal tax from 20% to 40% (42% tax+NI, or 51% with Plan 2 loan). Model every extra shift first.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the take-home pay for a Band 6 Junior Sister / Charge Nurse?",
        answer:
          "On plain daytime hours outside London, a Band 6 Junior Sister takes home £2,430/mo at Entry (£39,959), £2,556/mo at Year 2 (£42,170), and £2,866/mo at Year 5 Top (£48,117).",
      },
      {
        question: "What is the Band 6 night shift and Sunday hourly rate in 2026/27?",
        answer:
          "Band 6 weekday nights and Saturdays (+30%) pay £26.57/hr at Entry up to £31.99/hr at Top Step. Sundays and Bank Holidays (+60%) pay £32.70/hr at Entry up to £39.38/hr at Top Step.",
      },
    ],
  },

  pharmacist: {
    roleSlug: "pharmacist",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 7 Specialist Clinical Pharmacist (Mid Step, Inner London + Plan 2)",
      context:
        "Band 7 Year 2 Specialist Pharmacist (£51,932 + £8,746 Inner London HCAS = £60,678 gross) with a Plan 2 MPharm Student Loan.",
      input: {
        band: "Band 7",
        stepIndex: 1,
        hcasZone: "inner-london",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      esrNote:
        "Combining Inner London HCAS (£8,746) with a 4-year MPharm Plan 2 Student Loan puts marginal deductions at 51% above £50,270—making 10.7% pre-tax NHS Pension relief worth 40p on every £1!",
    },
    bandJumpTrap: {
      heading: "Band 6 Foundation Pharmacist → Band 7 Specialist → Band 8a Lead Clinical Pharmacist",
      summary:
        "Hospital pharmacists climb fastest through Bands 6→7→8a: moving from Band 6 Entry (£39,959) to Band 7 Entry (£49,387) after 18–24 months adds +£9,428/yr gross (+£504/mo net), and progressing from Band 7 Top (£56,515) to Band 8a Top (£64,750) adds +£354/mo net plus stronger CARE pension accrual.",
      compareFrom: {
        band: "Band 6",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 6 Foundation Pharmacist",
      compareTo: {
        band: "Band 7",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 7 Specialist Clinical Pharmacist",
    },
    payrollPitfalls: [
      {
        title: "Emergency Duty Commitment (EDC) / On-Call Pharmacy Pay",
        detail:
          "Band 7 hospital pharmacists covering residency/on-call medicines-information rotas receive EDC/on-call supplements plus weekend dispensary payments—confirm whether your Trust applies a flat EDC allowance or Section 2 +30%/+60% enhancements.",
      },
      {
        title: "Lead Clinical Pharmacist Banding (Band 8a vs. Band 7 Top)",
        detail:
          "Many Lead Clinical Pharmacists (Antimicrobial Stewardship, Oncology, ITU, Cardiology) are graded at Band 8a (£57,528–£64,750) rather than Band 7—and Primary Care Network (PCN) ARRS Senior Clinical Pharmacists are benchmarked against Band 7–8a.",
      },
      {
        title: "GPhC (£276/yr) & Royal Pharmaceutical Society Tax Relief",
        detail:
          "Hospital pharmacists in the 40% tax band save ~£110/yr in PAYE tax just by claiming HMRC relief on their annual GPhC fee plus RPS/UKCPA membership.",
      },
    ],
    extraFaqs: [
      {
        question: "What is a Lead Clinical Pharmacist salary in the NHS (2026/27)?",
        answer:
          "Specialist Clinical Pharmacists earn Band 7 (£49,387–£56,515; £2,934–£3,309/mo net), while Lead / Principal Clinical Pharmacists earn Band 8a (£57,528–£64,750; £3,353–£3,663/mo net) or Band 8b (£66,582–£77,368).",
      },
      {
        question: "How much does an NHS Hospital Pharmacist earn with Inner London Weighting?",
        answer:
          "In Inner London (+£8,746 HCAS cap), a Band 7 Pharmacist earns £58,133–£65,261 gross (£3,378–£3,685/mo net), and a Band 8a Lead Pharmacist earns £66,274–£73,496 gross.",
      },
    ],
  },

  matron: {
    roleSlug: "matron",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 8a Modern Matron (Top Step, National Standard)",
      context:
        "Experienced Band 8a Modern Matron (5+ years, £64,750 gross) leading an acute medicine or surgical ward group outside London.",
      input: {
        band: "Band 8a",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "Pre-tax 10.7% NHS Pension (£577/mo) lowers Adjusted Net Income from £64,750 to £57,822—protecting 100% of Child Benefit below HMRC's £60,000 High Income Child Benefit Charge threshold!",
    },
    bandJumpTrap: {
      heading: "Band 7 Top Ward Manager → Band 8a Modern Matron → Band 8b Senior Matron",
      summary:
        "Stepping from Band 7 Top (£56,515) to Band 8a Entry (£57,528) yields +£1,013/yr gross (+£44/mo net) initially while removing contractual 1.5x overtime eligibility. Real net growth arrives at Band 8a Year 2 (£60,417) and Top Step (£64,750 = +£354/mo net over Band 7 Top).",
      compareFrom: {
        band: "Band 7",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 7 Top Ward Manager",
      compareTo: {
        band: "Band 8a",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 8a Top Modern Matron",
    },
    payrollPitfalls: [
      {
        title: "Weekend Matron / Site Coordinator Duty Pay Rules",
        detail:
          "Matrons covering weekend clinical site management still qualify for Section 2 unsocial hours (+30% Saturdays / +60% Sundays) when rostered within their contracted 37.5h week—only overtime above 37.5h is excluded from 1.5x at Band 8a+.",
      },
      {
        title: "Inner London Matron Pension Tier Cliff (10.7% → 12.5%)",
        detail:
          "Band 8a Mid (£60,417) + Inner London HCAS (£8,746) = £69,163, crossing £67,668 into Tier 6 (12.5%) across total pensionable salary.",
      },
      {
        title: "NHS Fleet EV Salary Sacrifice at 40% Marginal Tax",
        detail:
          "Matrons paying 40% PAYE tax receive 40% tax + 2% NI + 10.7% pension savings on NHS Fleet/Tusker EV leases—making EV salary sacrifice cheaper net/mo than Band 5/6 staff, though always check the 1/54th pension accrual trade-off.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the NHS Matron pay scale in 2026/27?",
        answer:
          "Modern Matrons are graded at Band 8a: £57,528 (Entry), £60,417 (Year 2), and £64,750 (Year 5 Top)—equivalent to £3,353–£3,663/month net outside London, or £3,727–£3,998/month net in Inner London (+£8,746 HCAS).",
      },
      {
        question: "Do NHS Matrons get paid extra for weekend shifts?",
        answer:
          "Yes, if scheduled within contracted 37.5 hours under Section 2 (+30% Saturday, +60% Sunday). Extra hours beyond 37.5h at Band 8a receive TOIL or local on-call/tactical commander payments rather than contractual 1.5x overtime.",
      },
    ],
  },

  "head-of-nursing": {
    roleSlug: "head-of-nursing",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 8c Head of Nursing (Mid Step, National Standard)",
      context:
        "Divisional Head of Nursing (Band 8c Year 2, £84,346 gross) overseeing a major acute clinical division outside London.",
      input: {
        band: "Band 8c",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "At £84,346 gross, 12.5% NHS Pension (£879/mo) builds +£1,562/yr of guaranteed annual retirement pension for life while receiving 40% PAYE tax relief at source.",
    },
    bandJumpTrap: {
      heading: "Band 8b Senior Matron → Band 8c Head of Nursing (Clean 12.5% Tier Progression)",
      summary:
        "Because Band 8b Mid/Top already sits in the top 12.5% NHS Pension tier, stepping from Band 8b Top (£77,368) to Band 8c Top (£91,609) has zero additional pension tier cliffs—delivering a clean +£599/month net gain (+£7,188/yr net) while staying safely under £100,000 Adjusted Net Income!",
      compareFrom: {
        band: "Band 8b",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 8b Top Senior Matron",
      compareTo: {
        band: "Band 8c",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 8c Top Head of Nursing",
    },
    payrollPitfalls: [
      {
        title: "Inner London Band 8c Top (£100,355) Still Avoids the 60% Tax Trap",
        detail:
          "Although Band 8c Top + Inner London HCAS (£8,746) totals £100,355 gross, 12.5% pre-tax NHS Pension (£12,544) pulls Adjusted Net Income down to £87,811—preserving 100% of the £12,570 Personal Allowance.",
      },
      {
        title: "On-Call Divisional Manager Supplement Audit",
        detail:
          "Heads of Nursing participating in tactical Silver on-call rotas should confirm whether their Trust pays a fixed % availability supplement (typically 4.5%–9.5%) or compensatory TOIL.",
      },
      {
        title: "Employer Total Budget Cost Exceeds £110k–£127k",
        detail:
          "When writing workforce business cases for Band 8c leadership posts, include 23.78% statutory Employer Pension + 15% Employer NI (>£5k) + 0.5% Levy (~+38% on-costs).",
      },
    ],
    extraFaqs: [
      {
        question: "What is the Band 8c Head of Nursing take-home pay in 2026/27?",
        answer:
          "Outside London, a Band 8c Head of Nursing takes home £4,226/month at Entry (£79,504), £4,425/month at Year 2 (£84,346), and £4,735/month at Year 5 Top (£91,609).",
      },
      {
        question: "How much does a Head of Nursing earn in Inner London?",
        answer:
          "With the capped £8,746 Inner London HCAS, a Band 8c Head of Nursing earns £88,250–£100,355 gross (£4,590–£5,103/month net after 12.5% pension, PAYE tax, and NI).",
      },
    ],
  },

  "healthcare-assistant": {
    roleSlug: "healthcare-assistant",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 2 Acute Ward HCA (1 Night/Wk + 1 Sunday/Mo)",
      context:
        "Full-time Band 2 Healthcare Assistant (£25,272 spot rate) working 11.5 night hours/week (+41%) and 1 Sunday/month (+83%) outside London.",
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
      esrNote:
        "Under Section 2 Table 2, Band 2 enjoys +41% nights/Saturdays (£18.22/hr) and +83% Sundays/Bank Holidays (£23.65/hr)—the biggest percentage shift uplifts in the NHS.",
    },
    bandJumpTrap: {
      heading: "Band 2 Ward HCA → Band 3 Senior HCA (Regrading Backpay & Year 2 Payoff)",
      summary:
        "Because Band 2 is a single spot salary (£25,272), securing Band 3 regrading unlocks £25,760 (Entry) and £27,476 after 2 years (+£123/mo net on daytime shifts). Check your Trust's UNISON/RCN Band 2→3 job-evaluation agreement if you regularly record NEWS2 obs, ECGs, or blood sugars!",
      compareFrom: {
        band: "Band 2",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 2 HCA (Spot Rate, Days)",
      compareTo: {
        band: "Band 3",
        stepIndex: 1,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 3 Top Senior HCA (2+ yrs, Days)",
    },
    payrollPitfalls: [
      {
        title: "Band 2 → Band 3 Regrading Eligibility for Clinical Tasks",
        detail:
          "Dozens of NHS Trusts have settled union-led Band 2→3 regrading claims (often with lump-sum backpay) for HCAs performing clinical duties beyond personal care—such as observations, blood glucose, ECGs, or urinalysis.",
      },
      {
        title: "Inner London Minimum HCAS Floor Gives Band 2 +22.9%",
        detail:
          "20% of £25,272 is only £5,054, so Inner London Band 2 HCAs automatically receive the guaranteed £5,794 minimum floor (+22.9%), lifting starting gross to £31,066 (£1,986/mo net on plain days).",
      },
      {
        title: "NHS Pension Is 6.5% Employee + 23.78% Employer",
        detail:
          "Even on Band 2 (£137/mo gross pension -> ~£110/mo true cost after 20% tax relief), staying in the 2015 CARE scheme adds +£468/yr of inflation-protected retirement income for life every year plus 2× salary death-in-service cover.",
      },
    ],
    extraFaqs: [
      {
        question: "How much does an NHS Band 2 HCA earn per hour on nights and Sundays?",
        answer:
          "In 2026/27, Band 2 HCAs earn £12.92/hr basic daytime, £18.22/hr (+41%) on weekday nights and Saturdays, and £23.65/hr (+83%) on Sundays and Bank Holidays under Section 2 Table 2.",
      },
      {
        question: "What is the take-home pay for a full-time Band 2 HCA in 2026/27?",
        answer:
          "On plain daytime shifts outside London (6.5% pension, tax code 1257L), a full-time Band 2 HCA takes home £1,700/month net—rising to £1,986/month net in Inner London (+£5,794 HCAS floor) or £2,000+/month with regular night and weekend shifts.",
      },
    ],
  },

  physiotherapist: {
    roleSlug: "physiotherapist",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 5 Rotational Physiotherapist (Entry + Plan 2 Loan)",
      context:
        "Newly Qualified Band 5 NHS Physiotherapist (£32,073 gross) completing core 4–6 month MSK, respiratory, and neuro rotations outside London with a Plan 2 Student Loan.",
      input: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "plan2",
      },
      esrNote:
        "Most acute Band 5 physiotherapists add respiratory on-call availability retainers and weekend orthopaedic/chest-physio shifts on top of this daytime baseline.",
    },
    bandJumpTrap: {
      heading: "Band 5 Rotational Physiotherapist → Band 6 Specialist → Band 7 FCP (Primary Care)",
      summary:
        "Physiotherapists typically step into Band 6 Specialist roles (£39,959) after 18–24 months (+£390/mo net vs Band 5 Entry) and can accelerate rapidly into Band 7 First Contact Practitioner (FCP) GP-practice MSK roles (£49,387–£56,515) after 3–5 years post-qualification!",
      compareFrom: {
        band: "Band 5",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 5 Entry Physiotherapist",
      compareTo: {
        band: "Band 6",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 6 Entry Specialist Physio",
    },
    payrollPitfalls: [
      {
        title: "Emergency Respiratory On-Call Standby vs. Call-Out Pay",
        detail:
          "Acute respiratory on-call rotas pay a small standby retainer plus time-and-a-half (or double time on Bank Holidays) per call-out including travel time—always log call-out start/end timestamps promptly on HealthRoster.",
      },
      {
        title: "Weekend Ortho/Resp Shifts: TOIL vs. Paid +30%/+60% Enhancement",
        detail:
          "When working a rostered Saturday/Sunday within 37.5h (taking Monday/Tuesday off), confirm ESR still pays the +30% Saturday / +60% Sunday Section 2 enhancement on those weekend hours.",
      },
      {
        title: "CSP & HCPC Subscription Tax Relief",
        detail:
          "Physiotherapists can claim HMRC PAYE tax relief on both Chartered Society of Physiotherapy (CSP) and HCPC fees plus uniform laundry allowance.",
      },
    ],
    extraFaqs: [
      {
        question: "What is the starting take-home pay for a Band 5 NHS Physiotherapist?",
        answer:
          "At Band 5 Entry (£32,073 gross) outside London, monthly net take-home pay is £2,040/month (no loan) or £2,020/month (Plan 2 loan) before weekend or respiratory on-call payments.",
      },
      {
        question: "How much do Band 7 First Contact Practitioner (FCP) Physiotherapists earn?",
        answer:
          "Band 7 FCP and Highly Specialist Physiotherapists earn £49,387–£56,515 gross (£2,934–£3,309/month net outside London, or £3,378–£3,685/month net in Inner London).",
      },
    ],
  },

  "nursing-associate": {
    roleSlug: "nursing-associate",
    workedPayslip: {
      title: "Worked ESR Payslip: Band 4 Registered Nursing Associate (Entry + 1 Night/Wk)",
      context:
        "NMC-Registered Band 4 Nursing Associate (£28,392 base) working an acute ward rota with 11.5 night hours/week (+30%) outside London.",
      input: {
        band: "Band 4",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 11.5,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      esrNote:
        "Watch the £28,854 pension threshold: Band 4 Entry basic pay (£28,392) sits in the 6.5% tier, so regular pensionable night enhancements or London HCAS push your pension contribution to 8.3%.",
    },
    bandJumpTrap: {
      heading: "Band 3 Senior HCA / TNA → Band 4 RNA → Band 5 RN Top-Up Degree",
      summary:
        "Qualifying from a Band 3 Trainee Nursing Associate (£25,760–£27,476) to Band 4 RNA (£28,392–£31,157) unlocks NMC registration and £1,874–£1,990/mo net on plain days, while completing the 18–24 month RN top-up degree moves you onto Band 5 (£32,073–£39,043 = up to £2,381/mo net!).",
      compareFrom: {
        band: "Band 4",
        stepIndex: 0,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareFromLabel: "Band 4 Entry RNA (Days)",
      compareTo: {
        band: "Band 5",
        stepIndex: 2,
        hcasZone: "standard",
        contractedHours: 37.5,
        nightHoursPerWeek: 0,
        sundayHoursPerWeek: 0,
        pensionOptedOut: false,
        isScottishTax: false,
        studentLoan: "none",
      },
      compareToLabel: "Band 5 Top RN (Post Top-Up Degree)",
    },
    payrollPitfalls: [
      {
        title: "Band 3 (+35%/+69%) → Band 4 (+30%/+60%) Unsocial Rate Step-Down",
        detail:
          "Moving from Band 3 Top (£27,476 with +35%/+69% unsocial uplifts) to Band 4 Entry (£28,392 with +30%/+60% uplifts) narrows the initial gross gain on heavy night/Sunday rotas until reaching Band 4 Top (£31,157) at Year 3.",
      },
      {
        title: "NMC PIN Renewal (£120/yr) Tax Relief",
        detail:
          "Because Registered Nursing Associates hold full NMC registration, you can claim HMRC tax relief on your £120/yr NMC fee plus union dues and uniform laundry allowance.",
      },
      {
        title: "Apprenticeship Top-Up Pay Protection",
        detail:
          "Band 4 RNAs undertaking a Trust-funded RN top-up apprenticeship usually retain Band 4 salary throughout the 18–24 month course while avoiding new undergraduate tuition loan debt!",
      },
    ],
    extraFaqs: [
      {
        question: "What is the take-home pay for a Band 4 Nursing Associate in 2026/27?",
        answer:
          "Outside London on daytime shifts, a Band 4 Nursing Associate takes home £1,874/month at Entry (£28,392, 6.5% pension) and £1,990/month at Top Step (£31,157, 8.3% pension).",
      },
      {
        question: "How much does a Band 4 Nursing Associate earn in Inner London?",
        answer:
          "In Inner London (+£5,794 HCAS floor at Entry / +£6,231 at Top Step), Band 4 RNAs earn £34,186–£37,388 gross (£2,155–£2,309/month net on daytime hours).",
      },
    ],
  },
};
