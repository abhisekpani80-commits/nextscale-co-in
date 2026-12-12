import { ROUTES } from "@/lib/routes";

export interface HeroTranscriptLine {
  timeStart: number;
  timeEnd: number;
  speaker: "AI AGENT" | "PROSPECT";
  text: string;
}

export interface GearCardData {
  id: string;
  index: string;
  tag: string;
  title: string;
  summary: string;
  metric: string;
  href: string;
}

export interface LeadPreviewRow {
  company: string;
  decisionMaker: string;
  sector: "B2B SaaS" | "Clinics & Healthcare" | "Exporters & Agencies";
  signal: string;
  verifiedContact: string;
  openingHook: string;
}

export interface LinkedInMilestonePoint {
  month: string;
  followers: number;
  impressions: string;
  hookWinner: string;
}

export interface RolloutStepData {
  index: string;
  window: string;
  title: string;
  description: string;
}

export interface ProofCounterData {
  prefix?: string;
  numericValue: number;
  suffix: string;
  displayFallback: string;
  label: string;
}

export const HOME_COPY = {
  hero: {
    eyebrow: "[ MSME-REGISTERED ACQUISITION STUDIO -- INDIA & GLOBAL ]",
    headlineLead: "MAKE PIPELINES",
    headlinePunch: "MOVE.",
    subheadline:
      "Your competitors are not beating you with a better product. They are just finding your buyers first, building trust in public, and answering the phone in ten seconds. We install the 4-gear system that fills your calendar while you run the company.",
    primaryCta: {
      label: "Book 15-Min Pipeline Audit",
      href: ROUTES.PRICING_AUDIT_GATE,
    },
    secondaryCta: {
      label: "Hear Our AI Close a Lead (0:28)",
      durationSeconds: 28,
    },
    microProof: [
      "<10s VOICE RESPONSE",
      "14-DAY DEPLOYMENT",
      "ZERO LOCK-IN",
    ],
    visualCard: {
      tag: "LIVE PIPELINE TELEMETRY",
      caption: "4-GEAR REVENUE ENGINE",
      metrics: [
        { label: "PICKUP LATENCY", value: "1.2s" },
        { label: "QUALIFIED IN", value: "28s" },
        { label: "CALENDAR STATUS", value: "BOOKED" },
      ],
    },
  },

  voiceDemo: {
    scenarioTitle: "Inbound Clinic Missed-Call Recovery",
    languageTag: "ENGLISH + HINDI CADENCE",
    badges: ["Pickup: 1.2s", "Qualification: 28s", "Calendar Booked"],
    totalDuration: 28,
    transcript: [
      {
        timeStart: 0,
        timeEnd: 6,
        speaker: "AI AGENT",
        text: "Namaste, thanks for calling Aurelia Dental Studio. Sorry our front desk was on another line—how can I help you today?",
      },
      {
        timeStart: 6,
        timeEnd: 12,
        speaker: "PROSPECT",
        text: "Hi, I saw your implant ad on Instagram. Do you have any consultation slots open tomorrow afternoon?",
      },
      {
        timeStart: 12,
        timeEnd: 20,
        speaker: "AI AGENT",
        text: "Yes, Dr. Mehta has 4:30 PM or 6:00 PM open tomorrow. Are you booking for a single implant assessment or full-arch?",
      },
      {
        timeStart: 20,
        timeEnd: 24,
        speaker: "PROSPECT",
        text: "Single implant, and 4:30 PM works great for me.",
      },
      {
        timeStart: 24,
        timeEnd: 28,
        speaker: "AI AGENT",
        text: "Locked in for 4:30 PM tomorrow. I just sent your WhatsApp calendar pass and clinic pin.",
      },
    ] satisfies HeroTranscriptLine[],
  },

  realityCheck: {
    sectionLabel: "--- WHY OLD AGENCIES ARE DEAD",
    headlineLead: "Pretty websites don't pay payroll.",
    headlinePunch: "Unanswered leads kill growth.",
    body: "Founders are right to reject generic web redesigns and ChatGPT social posts. Anyone can prompt a template. Almost nobody builds the unglamorous infrastructure underneath—verified buyer signals, retention-engineered founder authority, relentless ad testing, and instant phone follow-up. That is all we build.",
    counters: [
      {
        numericValue: 10,
        suffix: "K+",
        displayFallback: "10K+",
        label: "Organic LinkedIn Audience Built",
      },
      {
        numericValue: 25,
        suffix: "+",
        displayFallback: "25+",
        label: "Live Web & Pipeline Systems Shipped",
      },
      {
        prefix: "<",
        numericValue: 10,
        suffix: "s",
        displayFallback: "<10s",
        label: "AI Voice Lead Response",
      },
    ] as ProofCounterData[],
  },

  gears: {
    indexLabel: "02 / 04",
    headline: "Four gears.",
    headlineAccent: "One unfair pipeline.",
    description:
      "Every gear multiplies the next. Leads extracted from buying intent meet an authoritative founder profile, convert on fast landing pages, and get dialed in ten seconds.",
    ctaLabel: "Explore All Systems",
    ctaHref: ROUTES.SYSTEMS,
    cards: [
      {
        id: "gear-01",
        index: "01",
        tag: "FIND BUYERS",
        title: "Signal-Based Lead Extractor",
        summary:
          "Stop cold-messaging strangers. We pull verified decision-makers showing live buying intent every single week.",
        metric: "400+ VERIFIED SIGNALS / MO",
        href: ROUTES.SYSTEM_GEAR_01,
      },
      {
        id: "gear-02",
        index: "02",
        tag: "BUILD TRUST",
        title: "LinkedIn & YouTube Authority",
        summary:
          "Buyers stalk your profile before they ever reply. We turn the founder into the category voice they already trust.",
        metric: "0 -> 10K+ ORGANIC PROOF",
        href: ROUTES.SYSTEM_GEAR_02,
      },
      {
        id: "gear-03",
        index: "03",
        tag: "CAPTURE DEMAND",
        title: "Paid Ads & Conversion Lab",
        summary:
          "Clicks are useless without conversion velocity. High-frequency creative testing wired into sub-second Next.js landing pages.",
        metric: "<1.4s LCP LANDING PAGES",
        href: ROUTES.SYSTEM_GEAR_03,
      },
      {
        id: "gear-04",
        index: "04",
        tag: "CLOSE CALLS",
        title: "24/7 AI Voice Calling Agent",
        summary:
          "A lead goes cold in five minutes. Our phone agent calls them in ten seconds in natural English or Hindi and books your calendar.",
        metric: "1.2s PICKUP / 24-7 TELEPHONY",
        href: ROUTES.SYSTEM_GEAR_04,
      },
    ] satisfies GearCardData[],
  },

  receipts: {
    indexLabel: "03 / 04",
    headline: "Proof you can touch yourself.",
    subcopy: "Interact with real output before you ever read a pricing table.",
    linkedinMilestones: [
      {
        month: "M1",
        followers: 640,
        impressions: "18K views",
        hookWinner: "Contrarian agency teardown post",
      },
      {
        month: "M2",
        followers: 1850,
        impressions: "64K views",
        hookWinner: "7-day build receipt thread",
      },
      {
        month: "M3",
        followers: 3720,
        impressions: "142K views",
        hookWinner: "Missed-call clinic audit breakdown",
      },
      {
        month: "M4",
        followers: 5940,
        impressions: "215K views",
        hookWinner: "Voice AI latency live recording",
      },
      {
        month: "M5",
        followers: 8120,
        impressions: "310K views",
        hookWinner: "Why ChatGPT outreach hits spam",
      },
      {
        month: "M6",
        followers: 10480,
        impressions: "420K views",
        hookWinner: "4-Gear Acquisition Blueprint",
      },
    ] satisfies LinkedInMilestonePoint[],
    leadRows: [
      {
        company: "Kinetix Cloud Ops",
        decisionMaker: "Rohan Mehta · VP Growth",
        sector: "B2B SaaS",
        signal: "Hiring 3 outbound SDRs + active HubSpot job post",
        verifiedContact: "rohan@kinetix... [VERIFIED]",
        openingHook:
          "Saw the 3 SDR reqs—your ads still land on a 4.1s contact form.",
      },
      {
        company: "Aurelia Dental Studio",
        decisionMaker: "Dr. Kavita Nair · Managing Partner",
        sector: "Clinics & Healthcare",
        signal: "4.1-star review citing missed after-hours calls",
        verifiedContact: "+91 9820x xxxxx [VERIFIED]",
        openingHook:
          "You ran 14 implant ads this week while 3 reviews flagged busy lines.",
      },
      {
        company: "Vanguard MedTech US",
        decisionMaker: "Daniel Brooks · Head of Demand",
        sector: "B2B SaaS",
        signal: "Running Meta Ads without retargeting pixel",
        verifiedContact: "dbrooks@vanguard... [VERIFIED]",
        openingHook:
          "Your paid clicks drop on a static brochure with zero speed-to-lead call.",
      },
      {
        company: "Meridian Textile Exports",
        decisionMaker: "Vikram Shah · Director",
        sector: "Exporters & Agencies",
        signal: "Exhibiting at trade expo + zero US distributor funnel",
        verifiedContact: "v.shah@meridian... [VERIFIED]",
        openingHook:
          "Built a US buyer capture sheet for teams exhibiting in Q1.",
      },
    ] satisfies LeadPreviewRow[],
  },

  rollout: {
    indexLabel: "04 / 04",
    headlineLead: "No 6-month retainers.",
    headlinePunch: "Live in 14 days.",
    subnote: "Fixed weekly operating rhythm. Cancel after any 30-day sprint.",
    steps: [
      {
        index: "01",
        window: "Days 1–3",
        title: "Leak Audit",
        description:
          "Map where leads drop off, lock ICP buying signals, and script voice/content angles.",
      },
      {
        index: "02",
        window: "Days 4–10",
        title: "Engine Build",
        description:
          "Wire lead extractors, ad landing pages, content calendar, and calibrate Voice AI telephony.",
      },
      {
        index: "03",
        window: "Day 11+",
        title: "Live Pipeline",
        description:
          "Switch on traffic and outbound, monitor call recordings daily, and optimize weekly cost-per-booked-call.",
      },
    ] satisfies RolloutStepData[],
  },

  closingBanner: {
    eyebrow: "[ ZERO FLUFF · ZERO LOCK-IN · LIVE IN 14 DAYS ]",
    headlineLead: "Pick the one leak costing you the most deals right now.",
    headlinePunch: "We'll plug it first.",
    ctaLabel: "Start Your Audit",
    ctaHref: ROUTES.PRICING_AUDIT_GATE,
    secondaryCtaLabel: "Inspect Live Proof",
    secondaryCtaHref: ROUTES.PROOF,
  },
} as const;
