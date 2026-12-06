export interface TrustPilotInsight {
  trustId: string;
  onsLocalAuthority: string;
  onsRent1Bed: number;
  onsRent2Bed: number;
  onsRentSourceNote: string;
  localPayContext: string;
  commuteAndSiteNote: string;
  staffBankAndShiftNote: string;
  devolvedOrHcasRule: string;
  localFaqs: {
    question: string;
    answer: string;
  }[];
}

export const TRUST_PILOT_INSIGHTS: Record<string, TrustPilotInsight> = {
  "imperial-college-healthcare": {
    trustId: "imperial-college-healthcare",
    onsLocalAuthority: "Hammersmith & Fulham (with St Mary's in Westminster)",
    onsRent1Bed: 2037,
    onsRent2Bed: 2673,
    onsRentSourceNote: "ONS PIPR 2026 local authority average (Hammersmith & Fulham £2,037 1-bed; Westminster £2,563 1-bed)",
    localPayContext:
      "Imperial College Healthcare operates five West London hospitals spanning Westminster (St Mary's Paddington, Western Eye) and Hammersmith & Fulham (Charing Cross, Hammersmith, Queen Charlotte's). Every site receives the maximum Inner London +20% HCAS (+£5,794 floor to +£8,746 ceiling), yet solo 1-bed renting locally absorbs ~85% of a starting Band 5 net salary—making Zone 3–5 Elizabeth Line/Piccadilly Line commuting or flatsharing standard practice.",
    commuteAndSiteNote:
      "St Mary's sits immediately beside Paddington Station (Elizabeth Line, Bakerloo, Circle, District, GWR), making Reading, Slough, and Ealing fast commutes; Charing Cross and Hammersmith sit on the Piccadilly/District/Central corridors. Staff benefit from interest-free annual TfL season-ticket loans and inter-site shuttle services.",
    staffBankAndShiftNote:
      "Imperial operates an in-house Trust Staff Bank alongside collaborative North West London NHS bank arrangements, paying AfC +12.07% WTR holiday pay on bank shifts with direct access to 2015 CARE pension accrual.",
    devolvedOrHcasRule:
      "Inner London HCAS (+20% of basic pay, min £5,794 / max £8,746). Band 2–4 Entry receive the £5,794 floor; Band 5 receives true 20% (+£6,415 to +£7,809); Band 6 Top through Band 9 hit the £8,746 cap.",
    localFaqs: [
      {
        question: "Do all five Imperial College Healthcare hospitals pay Inner London HCAS?",
        answer:
          "Yes. St Mary's (Paddington), Charing Cross, Hammersmith, Queen Charlotte's & Chelsea, and Western Eye all sit within the Inner London HCAS zone (+20%, £5,794 min to £8,746 max in 2026/27).",
      },
      {
        question: "Can a Band 5 nurse afford to live solo near St Mary's or Hammersmith Hospital?",
        answer:
          "On starting Band 5 net pay (£2,384/mo including Inner London HCAS), an average Hammersmith & Fulham 1-bed flat (£2,037/mo ONS) leaves ~£347/mo before utilities—so most Band 5–6 clinicians flatshare locally or commute via the Elizabeth Line from Outer London or Berkshire.",
      },
    ],
  },

  "manchester-university": {
    trustId: "manchester-university",
    onsLocalAuthority: "Manchester",
    onsRent1Bed: 1010,
    onsRent2Bed: 1244,
    onsRentSourceNote: "ONS PIPR 2026 Manchester local authority average (£1,010 1-bed / £1,244 2-bed / £1,386 all sizes)",
    localPayContext:
      "Manchester University NHS Foundation Trust (MFT) is one of the UK's largest acute trusts (28,000+ staff). Although MFT pays national Agenda for Change scales with 0% HCAS, Manchester's ONS 1-bed rent (£1,010/mo) is less than half of Inner London—leaving a starting Band 5 Nurse with ~£1,030/month disposable income after solo 1-bed rent (nearly 3× more post-rent cash than Inner London!).",
    commuteAndSiteNote:
      "The Oxford Road Campus (MRI, Royal Manchester Children's, Saint Mary's, Eye Hospital) is served by frequent Oxford Road buses and Manchester Oxford Road rail station; Wythenshawe Hospital connects via the Manchester Airport Metrolink line and M56, with Trust salary-sacrifice Metrolink passes and parking permit tiers.",
    staffBankAndShiftNote:
      "MFT manages high-volume internal Staff Bank shifts across its 10 hospital campuses plus Greater Manchester regional collaborative bank options—all paying +12.07% WTR rolled-up holiday pay and Section 2 unsocial uplifts.",
    devolvedOrHcasRule:
      "Standard National NHS England Agenda for Change (37.5h/wk, 0% HCAS, UK PAYE 1257L). Lower housing costs give Band 5–7 staff materially stronger real purchasing power than London Fringe/Inner London.",
    localFaqs: [
      {
        question: "Does Manchester University NHS Foundation Trust pay London Weighting or regional weighting?",
        answer:
          "No. MFT pays standard national England Agenda for Change scales (0% HCAS), starting at £32,073 gross (£2,040/mo net) for Band 5 in 2026/27—though Manchester 1-bed rents (£1,010/mo ONS) leave far higher disposable income than London.",
      },
      {
        question: "Are MFT pay scales identical across MRI, Wythenshawe, and North Manchester General?",
        answer:
          "Yes. All MFT hospital campuses operate under the same national 2026/27 Agenda for Change pay spine, Section 2 unsocial hours multipliers, and 2015 CARE Pension terms.",
      },
    ],
  },

  "st-georges-university-hospitals": {
    trustId: "st-georges-university-hospitals",
    onsLocalAuthority: "Wandsworth",
    onsRent1Bed: 1950,
    onsRent2Bed: 2479,
    onsRentSourceNote: "ONS PIPR 2026 Wandsworth local authority average (£1,950 1-bed / £2,479 2-bed / £2,651 all sizes)",
    localPayContext:
      "St George's (Tooting, SW17) is a major South West London trauma centre paying Inner London +20% HCAS (+£6,415 at Band 5 Entry -> £38,488 gross / £2,384/mo net). Wandsworth's ONS 1-bed average (£1,950/mo) leaves ~£434/mo on Band 5 Entry daytime hours, which improves sharply once reaching Band 6 Top (£3,261/mo net) or commuting one stop south into Merton/Sutton.",
    commuteAndSiteNote:
      "Tooting Broadway (Northern Line, Zone 3) sits a 5-minute walk from St George's main entrance, allowing clinicians to live in lower-rent Zone 4–5 Surrey/Merton commuter belts (Colliers Wood, Morden, Mitcham, Wimbledon) while keeping full Inner London +20% HCAS!",
    staffBankAndShiftNote:
      "St George's works in group partnership with Epsom & St Helier (gEsh). Verify your contract base site—St George's Tooting pays Inner London (+20% HCAS), whereas Epsom & St Helier sites pay Outer London (+15% HCAS).",
    devolvedOrHcasRule:
      "Inner London HCAS (+20%, min £5,794 / max £8,746). Note the critical geographic arbitrage: St George's pays full Inner London +20% despite sitting in TfL Zone 3!",
    localFaqs: [
      {
        question: "Does St George's Hospital in Tooting pay Inner London or Outer London HCAS?",
        answer:
          "St George's University Hospitals NHS Foundation Trust pays full Inner London HCAS (+20%, £5,794 min to £8,746 max), even though Tooting sits in Zone 3—creating one of London's strongest pay-to-commute ratios.",
      },
      {
        question: "What is Band 6 take-home pay at St George's Hospital in 2026/27?",
        answer:
          "A Band 6 clinician at St George's earns £47,951 at Entry (£2,858/mo net) rising to £56,863 at Top Step (£3,261/mo net) before rotational trauma/night shift enhancements.",
      },
    ],
  },

  "kings-college-hospital": {
    trustId: "kings-college-hospital",
    onsLocalAuthority: "Southwark / Lambeth (Denmark Hill) & Bromley (PRUH)",
    onsRent1Bed: 1923,
    onsRent2Bed: 2409,
    onsRentSourceNote: "ONS PIPR 2026 Southwark average (£1,923 1-bed / £2,409 2-bed); Lambeth £1,905 1-bed",
    localPayContext:
      "King's College Hospital spans a unique dual-zone footprint: Denmark Hill (Camberwell, SE5) is an Inner London major trauma and liver/neuro tertiary centre (+20% HCAS), whereas Princess Royal University Hospital (PRUH, Farnborough) and Orpington Hospital sit in Bromley (Outer London +15% HCAS)—always verify which HCAS zone is written on your ESR offer letter!",
    commuteAndSiteNote:
      "Denmark Hill station provides fast Overground and Thameslink rail links into South East London and Kent commuter towns (Beckenham, Bromley, Catford, Croydon), where 1-bed rents drop £350–£500/month below Zone 2 Southwark.",
    staffBankAndShiftNote:
      "King's Staff Bank uses NHS Professionals / internal bank booking across Denmark Hill and PRUH sites. Working regular ITU, trauma, or liver-unit nights (+30% / +60%) adds £360–£520/mo net on top of HCAS.",
    devolvedOrHcasRule:
      "Denmark Hill site: Inner London (+20%, up to £8,746). PRUH & Orpington sites: check contract—typically Outer London (+15%, £4,870–£6,137), a ~£80–£120/mo net difference vs Denmark Hill.",
    localFaqs: [
      {
        question: "Do PRUH (Bromley) and Denmark Hill pay the same London Weighting at King's?",
        answer:
          "Denmark Hill (SE5) pays Inner London HCAS (+20%, up to £8,746). Staff contracted primarily to Princess Royal University Hospital (PRUH) or Orpington Hospital in Bromley typically receive Outer London HCAS (+15%, up to £6,137)—always confirm your base site HCAS code in ESR.",
      },
      {
        question: "What does a Band 5 Nurse earn at King's College Hospital Denmark Hill?",
        answer:
          "At Denmark Hill (+20% Inner London HCAS), Band 5 pay starts at £38,488 gross (£2,384/mo net) and climbs to £46,852 gross (£2,802/mo net) after 4 years, before night/weekend shifts.",
      },
    ],
  },

  "university-hospitals-birmingham": {
    trustId: "university-hospitals-birmingham",
    onsLocalAuthority: "Birmingham",
    onsRent1Bed: 834,
    onsRent2Bed: 1009,
    onsRentSourceNote: "ONS PIPR 2026 Birmingham local authority average (£834 1-bed / £1,009 2-bed / £1,112 all sizes)",
    localPayContext:
      "University Hospitals Birmingham (UHB—Queen Elizabeth, Heartlands, Good Hope, Solihull) delivers one of England's strongest NHS real-income ratios: a starting Band 5 Nurse (£2,040/mo net) spends only ~40.9% of net pay on an average Birmingham 1-bed flat (£834/mo ONS), retaining ~£1,206/mo disposable income—higher than Band 6 Entry solo renters in Inner London!",
    commuteAndSiteNote:
      "Queen Elizabeth Hospital Birmingham sits beside University Station on the Cross-City rail line (7 mins from Birmingham New Street) and right next to Selly Oak and Harborne; Heartlands, Good Hope, and Solihull offer broader suburban housing access across the West Midlands.",
    staffBankAndShiftNote:
      "UHB runs one of England's largest in-house temporary staffing banks across its four acute hospitals, supporting weekly bank pay with +12.07% rolled-up WTR holiday pay and Section 2 unsocial uplifts.",
    devolvedOrHcasRule:
      "Standard National NHS England Agenda for Change (37.5h/wk, 0% HCAS, 1257L tax). Band 5 Top (£2,381/mo net) keeps £1,547/mo after average Birmingham 1-bed rent.",
    localFaqs: [
      {
        question: "How far does a Band 5 or Band 6 NHS salary go in Birmingham (UHB)?",
        answer:
          "With ONS average Birmingham 1-bed rents at £834/mo, a Band 5 Entry clinician (£2,040/mo net) retains ~£1,206/mo after rent, and a Band 6 Entry clinician (£2,430/mo net) retains ~£1,596/mo—making UHB one of the most affordable major UK trauma trusts.",
      },
      {
        question: "Do Queen Elizabeth, Heartlands, and Solihull Hospitals all pay the same UHB scales?",
        answer:
          "Yes. All four UHB hospital sites operate on identical national 2026/27 Agenda for Change pay bands and Section 2 unsocial hours rates.",
      },
    ],
  },

  "guys-and-st-thomas": {
    trustId: "guys-and-st-thomas",
    onsLocalAuthority: "Lambeth & Southwark",
    onsRent1Bed: 1905,
    onsRent2Bed: 2372,
    onsRentSourceNote: "ONS PIPR 2026 Lambeth (£1,905 1-bed / £2,372 2-bed) & Southwark (£1,923 1-bed / £2,409 2-bed)",
    localPayContext:
      "Guy's and St Thomas' (GSTT, 25,000+ staff) spans iconic Zone 1 campuses (St Thomas' opposite Westminster, Guy's at London Bridge, Evelina Children's, Royal Brompton in Chelsea) plus Harefield Hospital in outer West London. Inner London +20% HCAS lifts Band 5 Entry to £38,488 (£2,384/mo net), though Zone 1 Lambeth/Southwark 1-bed rents (£1,905/mo) consume ~80% of entry net pay.",
    commuteAndSiteNote:
      "Waterloo (for St Thomas') and London Bridge (for Guy's) are two of Britain's best-connected rail termini—allowing staff to commute in 25–40 minutes from Kent, Surrey, or Zone 4–6 boroughs while earning full Inner London +20% HCAS. GSTT also offers Trust key-worker accommodation allocations for newly relocating nurses.",
    staffBankAndShiftNote:
      "GSTT operates a large internal Staff Bank (plus South East London collaborative bank) covering acute wards, Evelina paediatrics, and Royal Brompton cardiothoracic ITU shifts.",
    devolvedOrHcasRule:
      "Inner London HCAS (+20%, £5,794 min / £8,746 max) for St Thomas', Guy's, Evelina, and Royal Brompton. Staff based solely at Harefield Hospital (UB9, Hillingdon) should verify Outer London (+15% HCAS) on their contract.",
    localFaqs: [
      {
        question: "What is Band 5 starting take-home pay at Guy's and St Thomas' in 2026/27?",
        answer:
          "With Inner London +20% HCAS (+£6,415), a Band 5 Entry Nurse at Guy's or St Thomas' earns £38,488/year gross and ~£2,384/month net (before night/weekend shifts or student loans).",
      },
      {
        question: "Does Harefield Hospital pay Inner or Outer London Weighting under GSTT?",
        answer:
          "While St Thomas', Guy's, Evelina, and Royal Brompton pay Inner London HCAS (+20%), Harefield sits in the London Borough of Hillingdon (Outer London HCAS, +15%)—check your ESR base location code.",
      },
    ],
  },

  "barts-health": {
    trustId: "barts-health",
    onsLocalAuthority: "Tower Hamlets (with sites in Newham & Waltham Forest)",
    onsRent1Bed: 2005,
    onsRent2Bed: 2436,
    onsRentSourceNote: "ONS PIPR 2026 Tower Hamlets average (£2,005 1-bed / £2,436 2-bed / £2,472 all sizes)",
    localPayContext:
      "Barts Health operates The Royal London (Whitechapel), St Bartholomew's (City), Whipps Cross (Leytonstone), Newham University Hospital, and Mile End. All sites attract Inner London +20% HCAS—meaning staff based at Whipps Cross or Newham keep the full Inner London +20% supplement while accessing lower East London / Essex commuter rents compared with Tower Hamlets (£2,005/mo 1-bed).",
    commuteAndSiteNote:
      "The Royal London sits directly across from Whitechapel Station (Elizabeth Line, District, Hammersmith & City, Windrush Overground), cutting travel times from Romford, Ilford, and Shenfield to 20–30 minutes.",
    staffBankAndShiftNote:
      "Barts Health Bank Partners / internal bank provides extensive acute trauma, cardiac (Barts Heart Centre), and maternity shifts paying +12.07% WTR holiday uplift plus Section 2 enhancements.",
    devolvedOrHcasRule:
      "Inner London HCAS (+20%, £5,794 min / £8,746 max) across Barts Health Trust sites—making Whipps Cross & Newham particularly attractive for maximizing net pay vs East London/Essex housing costs.",
    localFaqs: [
      {
        question: "Does Whipps Cross or Newham Hospital get Inner London Weighting at Barts Health?",
        answer:
          "Yes. All Barts Health NHS Trust hospitals—including Royal London, St Bartholomew's, Whipps Cross, Newham, and Mile End—are inside the Inner London HCAS zone (+20%, up to £8,746/yr).",
      },
      {
        question: "What is Band 7 take-home pay at Barts Health NHS Trust in 2026/27?",
        answer:
          "With the capped £8,746 Inner London HCAS, a Band 7 clinician at Barts Health earns £58,133–£65,261 gross (~£3,378–£3,685/month net on plain daytime hours).",
      },
    ],
  },

  "oxford-university-hospitals": {
    trustId: "oxford-university-hospitals",
    onsLocalAuthority: "Oxford",
    onsRent1Bed: 1346,
    onsRent2Bed: 1662,
    onsRentSourceNote: "ONS PIPR 2026 Oxford local authority average (£1,346 1-bed / £1,662 2-bed / £1,956 all sizes — highest in England outside London)",
    localPayContext:
      "Oxford University Hospitals (John Radcliffe, Churchill, NOC, Horton General) represents the sharpest HCAS anomaly in the NHS: Oxford has the highest average private rents in England outside London (£1,346/mo 1-bed; £1,956/mo all properties per ONS), yet Oxfordshire sits OUTSIDE the London Fringe HCAS zone (0% HCAS)! A starting Band 5 Nurse (£2,040/mo net) spends ~66% of take-home pay on an average solo 1-bed flat in Oxford.",
    commuteAndSiteNote:
      "Because Headington hospital parking is heavily restricted and expensive, most John Radcliffe / Churchill staff use Oxfordshire Park & Ride buses (Thornhill / Pear Tree), cycle routes, or commute from Didcot, Bicester, Abingdon, or Banbury (where Horton General sits with noticeably lower rents).",
    staffBankAndShiftNote:
      "OUH operates an active Staff Bank across its four Oxfordshire hospitals; many early-career Band 5 clinicians also check OUH's subsidised Trust key-worker accommodation around Headington and Churchill sites.",
    devolvedOrHcasRule:
      "Standard National NHS England AfC (0% HCAS, 37.5h/wk). Because there is NO Fringe weighting in Oxford, compare total post-rent cash carefully against nearby Frimley Health or Royal Berkshire Fringe posts!",
    localFaqs: [
      {
        question: "Does Oxford University Hospitals pay London Fringe Weighting (HCAS)?",
        answer:
          "No. Despite Oxford having England's highest private rents outside London (£1,346/mo ONS 1-bed average), Oxford University Hospitals sits outside the Annex 8 HCAS boundary and pays standard national Agenda for Change rates (0% HCAS).",
      },
      {
        question: "How much does a Band 5 Nurse take home at the John Radcliffe Hospital?",
        answer:
          "A newly qualified Band 5 Nurse at OUH earns £32,073 gross (~£2,040/month net on daytime hours), rising to £39,043 gross (~£2,381/month net) after 4 years, before night/weekend Section 2 shifts.",
      },
    ],
  },

  uclh: {
    trustId: "uclh",
    onsLocalAuthority: "Camden (with sites in Westminster)",
    onsRent1Bed: 2069,
    onsRent2Bed: 2644,
    onsRentSourceNote: "ONS PIPR 2026 Camden local authority average (£2,069 1-bed / £2,644 2-bed / £2,844 all sizes)",
    localPayContext:
      "UCLH sits in prime Zone 1 Bloomsbury/Euston (University College Hospital, Queen Square Neurology, Grafton Way proton beam/surgery, Westmoreland Street, Royal National ENT). Full Inner London +20% HCAS lifts Band 5 Entry to £38,488 (£2,384/mo net), while Camden's £2,069/mo ONS 1-bed rent means ~87% of entry net pay would go to solo local rent—making Euston/King's Cross rail commuting the financial norm.",
    commuteAndSiteNote:
      "Sitting literally minutes from Euston, King's Cross St Pancras, and Warren Street stations gives UCLH staff rapid direct rail links from Hertfordshire, Bedfordshire, Kent High Speed 1, and Outer North London.",
    staffBankAndShiftNote:
      "UCLH runs high-acuity specialist banks across Haematology, Oncology, Neurology (Queen Square), and Critical Care via NHS Professionals / internal bank with +12.07% WTR holiday uplift.",
    devolvedOrHcasRule:
      "Inner London HCAS (+20%, £5,794 min / £8,746 max) across all UCLH campuses. Band 8a+ clinicians should note that +£8,746 HCAS pushes Band 8a Mid (£69,163) into the 12.5% NHS Pension tier.",
    localFaqs: [
      {
        question: "What is Band 5 and Band 6 take-home pay at UCLH in 2026/27?",
        answer:
          "Including Inner London +20% HCAS, Band 5 at UCLH pays £2,384/mo net at Entry (£38,488 gross) up to £2,802/mo net at Top Step; Band 6 pays £2,858/mo net at Entry (£47,951 gross) up to £3,261/mo net at Top Step.",
      },
      {
        question: "Do all UCLH sites including Queen Square receive Inner London HCAS?",
        answer:
          "Yes. University College Hospital (Euston Road), National Hospital for Neurology and Neurosurgery (Queen Square), Grafton Way, Westmoreland Street, and Royal National ENT all pay full Inner London +20% HCAS.",
      },
    ],
  },

  "nhs-lothian": {
    trustId: "nhs-lothian",
    onsLocalAuthority: "Lothian BRMA (Edinburgh & Lothians)",
    onsRent1Bed: 1038,
    onsRent2Bed: 1325,
    onsRentSourceNote: "ONS / Scottish Government Lothian BRMA 2026 average (£1,038 1-bed / £1,325 2-bed)",
    localPayContext:
      "NHS Lothian (Royal Infirmary of Edinburgh, Western General, St John's Livingston, Royal Hospital for Children) benefits from Scotland's reduced 35.0-hour full-time working week (1,825 hrs/yr)—lifting effective hourly pay by +7.14% above NHS England! With Lothian 1-bed rents averaging £1,038/mo, a starting Band 5 clinician keeps ~£1,015+/mo after solo 1-bed rent while working 2.5 fewer contracted hours every week.",
    commuteAndSiteNote:
      "Royal Infirmary of Edinburgh (Little France) sits on Lothian Buses routes from central Edinburgh, Midlothian, and East Lothian; St John's Hospital in Livingston offers West Lothian affordability (~£200–£300/mo lower rents than central Edinburgh) with free NHS Scotland hospital parking!",
    staffBankAndShiftNote:
      "NHS Lothian Staff Bank pays enhanced Scottish hourly rates calculated on the 35-hour divisor (1,825 hrs/yr), and overtime starts after 35.0 hours/week rather than 37.5 hours. Employer SPPA pension contribution is 22.5%.",
    devolvedOrHcasRule:
      "NHS Scotland Devolved Terms: 35.0h/wk WTE (+7.14% hourly rate advantage), Scottish S1257L 6-band Income Tax (19% Starter up to £16,537; 20% Basic up to £29,526; 21% Intermediate up to £43,662; 42% Higher above £43,662), and free staff hospital parking.",
    localFaqs: [
      {
        question: "How does the 35-hour week affect hourly pay at NHS Lothian?",
        answer:
          "NHS Lothian full-time staff work 35.0 hours/week (1,825 hrs/year vs 1,955.36 in England) for the full annual salary—raising the effective Band 5 entry hourly rate from £16.40/hr to £17.57/hr (+7.14%) and starting overtime 2.5 hours earlier each week.",
      },
      {
        question: "Does Scottish S1257L tax reduce Band 5 take-home pay at NHS Lothian?",
        answer:
          "At Band 5 Entry (£32,073), Scottish 2026/27 starter (19%) and basic (20%) bands actually leave net pay virtually identical to England (~£2,040–£2,055/mo). Scottish 42% tax divergence primarily affects Band 7+ salaries above £43,662 taxable income.",
      },
    ],
  },

  "nhs-greater-glasgow-clyde": {
    trustId: "nhs-greater-glasgow-clyde",
    onsLocalAuthority: "Greater Glasgow BRMA",
    onsRent1Bed: 846,
    onsRent2Bed: 1090,
    onsRentSourceNote: "ONS / Scottish Government Greater Glasgow BRMA 2026 average (£846 1-bed / £1,090 2-bed)",
    localPayContext:
      "NHS Greater Glasgow and Clyde (NHSGGC—39,000+ staff, the UK's largest single NHS Health Board) pairs Scotland's 35.0-hour working week with Greater Glasgow's £846/mo ONS 1-bed rent—meaning a starting Band 5 clinician spends just ~41% of take-home pay on solo 1-bed rent while enjoying free staff parking and 130 fewer full-time hours/year than England.",
    commuteAndSiteNote:
      "Queen Elizabeth University Hospital (QEUH, Govan) connects via the Fastlink bus corridor, Clyde Tunnel, and Govan Subway/footbridge to Partick/West End; Glasgow Royal Infirmary sits at the edge of Glasgow City Centre beside High Street and Queen Street stations.",
    staffBankAndShiftNote:
      "NHSGGC Staff Bank covers QEUH, Glasgow Royal, Royal Hospital for Children, Gartnavel, Inverclyde, and RAH Paisley—paying Scottish 35h-divisor hourly rates (+12.07% WTR holiday pay) and 22.5% SPPA employer pension.",
    devolvedOrHcasRule:
      "NHS Scotland Devolved Terms: 35.0h/wk full-time week (1,825 hrs/yr), S1257L Scottish 6-band Income Tax (19%–48%), and free hospital parking across NHSGGC sites.",
    localFaqs: [
      {
        question: "Why is NHS Greater Glasgow & Clyde one of the highest real-value NHS employers?",
        answer:
          "Combining Scotland's 35.0-hour full-time week (+7.14% hourly pay boost), free staff hospital parking, and Greater Glasgow's £846/mo average 1-bed rent leaves Band 5 Entry staff with ~£1,200/mo post-rent disposable income.",
      },
      {
        question: "What is the Band 6 hourly rate at Queen Elizabeth University Hospital Glasgow?",
        answer:
          "Under NHS Scotland's 35-hour week (1,825 hrs/yr), Band 6 Entry (£39,959 benchmark) equates to £21.90/hr basic (vs £20.44/hr in England), rising to £26.37/hr at Top Step.",
      },
    ],
  },

  "cardiff-and-vale-university": {
    trustId: "cardiff-and-vale-university",
    onsLocalAuthority: "Cardiff",
    onsRent1Bed: 909,
    onsRent2Bed: 1086,
    onsRentSourceNote: "ONS PIPR 2026 Cardiff local authority average (£909 1-bed / £1,086 2-bed)",
    localPayContext:
      "Cardiff and Vale University Health Board (University Hospital of Wales at Heath Park & University Hospital Llandough) operates under NHS Wales (GIG Cymru) terms—combining the reduced 36.5-hour full-time week (+2.74% hourly rate boost, 52.1 hours/yr returned to staff) and free NHS Wales hospital parking with Cardiff's £909/mo average 1-bed rent (~44.6% of Band 5 Entry net pay).",
    commuteAndSiteNote:
      "University Hospital of Wales (Heath Park) sits directly off the A48(M)/M4 corridor with Heath High Level & Heath Low Level rail stations nearby; hospital staff parking across NHS Wales sites is free of charge (saving £600–£1,100/year vs many English Trusts).",
    staffBankAndShiftNote:
      "Cardiff & Vale Temporary Staffing Bank calculates hourly rates on the Welsh 36.5h/wk divisor (1,903.11 hrs/yr), lifting Band 5 Entry hourly pay to £16.85/hr basic before +12.07% WTR holiday uplift.",
    devolvedOrHcasRule:
      "NHS Wales (GIG Cymru): 36.5h/wk WTE (+2.74% effective hourly rate), Welsh tax code C1257L (identical 20%/40%/45% bands to England in 2026/27), and free NHS staff parking.",
    localFaqs: [
      {
        question: "How does the 36.5-hour NHS Wales week affect pay at University Hospital of Wales Cardiff?",
        answer:
          "Full-time staff at Cardiff & Vale work 36.5 hours/week (1,903.11 hrs/yr) for the full annual salary—increasing basic and unsocial hourly rates by +2.74% (Band 5 Entry = £16.85/hr vs £16.40/hr in England) and saving ~7 shifts per year.",
      },
      {
        question: "Does tax code C1257L change take-home pay in Cardiff compared to England?",
        answer:
          "No. In 2026/27 the Welsh Rate of Income Tax (C1257L) matches England's 20% Basic, 40% Higher, and 45% Additional bands exactly, so take-home pay on identical gross salaries is identical.",
      },
    ],
  },

  "swansea-bay-university": {
    trustId: "swansea-bay-university",
    onsLocalAuthority: "Swansea",
    onsRent1Bed: 689,
    onsRent2Bed: 799,
    onsRentSourceNote: "ONS PIPR 2026 Swansea local authority average (£689 1-bed / £799 2-bed)",
    localPayContext:
      "Swansea Bay University Health Board (Morriston, Singleton, Neath Port Talbot) tops our 15-Trust affordability rankings: Swansea's £689/mo ONS 1-bed rent takes just 33.8% of a starting Band 5 Nurse's net pay (£2,040/mo)—leaving ~£1,351/month disposable cash after rent alongside Wales's 36.5-hour working week and free hospital parking!",
    commuteAndSiteNote:
      "Morriston Hospital sits minutes off M4 Junction 46, Singleton Hospital sits right on the Swansea seafront beside Swansea University, and Neath Port Talbot Hospital serves the wider valley corridor with zero staff parking charges.",
    staffBankAndShiftNote:
      "Swansea Bay Staff Bank pays the 36.5h Welsh divisor hourly rate (£16.85/hr Band 5 Entry basic) plus +12.07% WTR holiday uplift and Section 2 night/weekend enhancements.",
    devolvedOrHcasRule:
      "NHS Wales (GIG Cymru): 36.5h/wk full-time week (+2.74% hourly rate boost), C1257L Welsh Income Tax (parity with England), and free NHS Wales hospital parking.",
    localFaqs: [
      {
        question: "Why is Swansea Bay one of the highest disposable-income NHS Trusts in the UK?",
        answer:
          "With ONS average 1-bed rent at £689/mo, free hospital parking, and NHS Wales's 36.5-hour week, a newly qualified Band 5 Nurse at Morriston or Singleton keeps ~£1,351/month after rent—over £1,000/month more post-rent cash than Inner London.",
      },
      {
        question: "What is Band 5 and Band 6 take-home pay at Swansea Bay in 2026/27?",
        answer:
          "Band 5 takes home £2,040/mo net at Entry up to £2,381/mo at Top Step; Band 6 takes home £2,430/mo net at Entry up to £2,866/mo at Top Step (36.5h/wk full-time, tax code C1257L).",
      },
    ],
  },

  "belfast-health-social-care": {
    trustId: "belfast-health-social-care",
    onsLocalAuthority: "Belfast BRMA",
    onsRent1Bed: 765,
    onsRent2Bed: 935,
    onsRentSourceNote: "ONS / NI Housing Executive Belfast BRMA 2026 average (~£765 1-bed / ~£935 2-bed)",
    localPayContext:
      "Belfast Health and Social Care Trust (Royal Victoria, Belfast City, Mater Infirmorum, Musgrave Park) operates under HSC Northern Ireland. Belfast's ~£765/mo 1-bed rent absorbs just ~37.5% of Band 5 parity net pay (~£1,275/mo post-rent disposable income), though HSCNI staff must monitor NI Executive implementation timing and accrued 3.3% backpay arrears from 1 April 2026.",
    commuteAndSiteNote:
      "Royal Victoria Hospital (Falls Road/Grosvenor Road) and Belfast City Hospital (Lisburn Road) sit within walking distance of Belfast Grand Central Station, with Glider rapid-transit links across East and West Belfast.",
    staffBankAndShiftNote:
      "HSCNI Bank shifts follow Agenda for Change Section 2 enhancements and +12.07% WTR holiday uplift. Remember that HSC Pension Scheme employer contributions in Northern Ireland are 23.2% (vs 23.78% in England/Wales).",
    devolvedOrHcasRule:
      "HSC Northern Ireland: UK 1257L PAYE tax bands (parity with England), 37.5h/wk WTE, 23.2% HSC Employer Pension, and backdated 3.3% parity pay award subject to NI Executive funding release (model exact arrears on our Northern Ireland Pay Calculator).",
    localFaqs: [
      {
        question: "How does Belfast Trust pay compare to England NHS pay in 2026/27?",
        answer:
          "HSC Northern Ireland targets Agenda for Change pay parity with England (Band 5 £32,073–£39,043 after the +3.3% uplift), though NI Executive budget delays often trigger lump-sum backdated arrears from 1 April. Use our Northern Ireland Pay Calculator to calculate exact accrued backpay.",
      },
      {
        question: "How affordable is Belfast on a Band 5 NHS salary?",
        answer:
          "With Belfast 1-bed rents averaging ~£765/mo, a Band 5 Entry clinician on 2026/27 parity pay (£2,040/mo net) keeps ~£1,275/mo after rent—one of the highest post-rent cash margins of any UK capital city.",
      },
    ],
  },

  "north-bristol-nhs-trust": {
    trustId: "north-bristol-nhs-trust",
    onsLocalAuthority: "City of Bristol",
    onsRent1Bed: 1230,
    onsRent2Bed: 1551,
    onsRentSourceNote: "ONS PIPR 2026 Bristol local authority average (£1,230 1-bed / £1,551 2-bed / £1,907 all sizes)",
    localPayContext:
      "North Bristol NHS Trust (Southmead Hospital's flagship Brunel Building & Cossham Hospital) is the South West's Major Trauma Centre and neurosciences/renal hub. Like Oxford, Bristol receives 0% HCAS despite high ONS private rents (£1,230/mo 1-bed -> ~60.3% of Band 5 Entry net pay), leaving ~£810/mo after solo 1-bed rent unless flatsharing or commuting from South Gloucestershire.",
    commuteAndSiteNote:
      "Southmead Hospital (BS10) sits north of central Bristol with strong access from Filton, Bradley Stoke, Yate, and Patchway (where rents are typically £150–£250/mo lower than central Clifton/Redland) plus direct MetroBus and cycle lanes.",
    staffBankAndShiftNote:
      "North Bristol operates an integrated BNSSG collaborative bank alongside UHBW (Bristol Royal Infirmary), allowing clinical staff to pick up shifts across both Southmead and BRI on +12.07% WTR bank rates.",
    devolvedOrHcasRule:
      "Standard National NHS England Agenda for Change (37.5h/wk, 0% HCAS, 1257L tax). Acute Major Trauma / ICU nights (+30%/+60%) are widely used by Band 5–6 staff to offset Bristol housing costs.",
    localFaqs: [
      {
        question: "Does Southmead Hospital (North Bristol NHS Trust) pay high-cost area weighting?",
        answer:
          "No. Despite Bristol's £1,230/mo average 1-bed rent (ONS), Bristol falls outside the London Fringe HCAS zone and pays standard national England Agenda for Change scales (0% HCAS).",
      },
      {
        question: "What is Band 5 and Band 6 take-home pay at Southmead Hospital in 2026/27?",
        answer:
          "At North Bristol NHS Trust, Band 5 takes home £2,040–£2,381/month net on daytime hours, while Band 6 takes home £2,430–£2,866/month net—plus Section 2 Major Trauma night/weekend shift uplifts.",
      },
    ],
  },
};
