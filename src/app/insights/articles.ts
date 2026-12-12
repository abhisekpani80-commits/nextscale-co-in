export interface ArticleItem {
  slug: string;
  topic: string;
  published: string;
  updated: string;
  title: string;
  intro: string;
  takeaway: string;
  sections: string[][];
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  faqs?: { q: string; a: string }[];
  tool: string;
  action: string;
}

export const articles: ArticleItem[] = [
  {
    slug: "whatsapp-booking",
    topic: "WhatsApp",
    published: "2026-12-01",
    updated: "2026-12-12",
    title: "What to say when a booking request arrives after hours",
    intro:
      "A customer asks whether Tuesday at 6 pm is free. Your team has gone home. What can you say now without promising a slot nobody has checked?",
    takeaway:
      "An effective after-hours WhatsApp auto-reply confirms your opening hours, repeats the customer's requested day or service, promises an exact morning reply time your team can meet, and asks for one backup slot so reception can confirm the booking in one message.",
    sections: [
      [
        "Read the question before writing the greeting",
        "Imagine asking a studio for a Tuesday haircut and getting a menu of every service it offers. Now you have to find the right option and ask again. Look at a few recent enquiries and separate the ones that already include a service and time from those that simply say hello.",
      ],
      [
        "Write two short replies",
        "For a request that already includes a time, try “Thanks for asking about Tuesday at 6. We open at 10 tomorrow. We’ll check the diary and reply here then. Is there another time that works if 6 is taken?” Replace the hours with your own. Only offer a reply time your team can meet.",
        "For a new conversation, try “Which service would you like, and what day works best?” Put your hours in the greeting. If they arrived from a specific service page, include the service in the opening message so they can skip that question.",
      ],
      [
        "Decide who owns the morning reply",
        "Give one person the first pass through overnight requests. They check availability, reply with the exact date and time, and mark the conversation confirmed only when the customer accepts. If the requested slot is full, suggest the nearest two alternatives.",
      ],
      [
        "Try it on a busy day",
        "Ask someone to send a request just after closing. The next morning, check whether a colleague can finish that booking without asking the customer to repeat anything. If a detail is missing, add one question to the flow and try again.",
      ],
    ],
    tool: "whatsapp-link",
    action: "Make a WhatsApp link",
  },
  {
    slug: "mobile-booking",
    topic: "Web design",
    published: "2026-12-01",
    updated: "2026-12-12",
    title: "Can a stranger book your service from a phone?",
    intro:
      "You already know where every button on your site goes. A first-time visitor can show you which ones need a better label.",
    takeaway:
      "Most mobile booking drop-offs happen when starting fees are unclear or a 'Book now' button opens an empty WhatsApp chat. Label each fee with what it covers, match button copy to the next screen, and prefill the service name in the chat draft.",
    sections: [
      [
        "Give them a task with a constraint",
        "Hand a friend a phone and a specific request. For example, “Find an evening check-up near work, see what the first visit costs and ask for Tuesday.” Start on the same page your social profile links to. Stop before they send an actual request.",
      ],
      [
        "Watch where they scroll back",
        "Resist the urge to point. If they scroll past the price and come back, look at the words around it. A single amount below a row of services often raises a new question. Does it cover a first visit, a consultation or the full treatment? Label the fee with the thing it buys.",
      ],
      [
        "Match the button to the next screen",
        "A button labelled “Book now” suggests a calendar or a confirmed slot. If it opens an empty chat, a visitor has to work out what to say. Try “Ask for an evening slot” and put a draft request in the chat. Leave room to change the day.",
      ],
      [
        "Repeat after one change",
        "Change the first thing that caused a pause. Give a second person the same task. Write down where they stop and whether they can explain what will happen next. A faster tap means little if they walk away thinking a booking is confirmed when it is still pending.",
      ],
    ],
    tool: "booking-check",
    action: "Run the six checks",
  },
  {
    slug: "count-bookings",
    topic: "Measurement",
    published: "2026-12-01",
    updated: "2026-12-12",
    title: "What did that new booking actually cost?",
    intro:
      "A campaign can make the phone busy and still leave the calendar empty. Here’s a simple way to follow one month of enquiries all the way to a booking.",
    takeaway:
      "To find your true cost per booking, divide total campaign spend (ad spend plus management fee) by confirmed bookings from that same month's enquiry cohort—not by clicks or WhatsApp taps. Track attended visits separately if no-shows are common.",
    sections: [
      [
        "Use one group of customers",
        "Pick one campaign and one month. List the people who first contacted you through it that month. If someone sent three messages and called once, give them one row. Leave out anyone who only opened WhatsApp. You can’t tell from that tap whether they pressed send.",
      ],
      [
        "Keep the dates together",
        "Suppose a customer messages on 30 June and books on 2 July. If you’re measuring June’s enquiries, their booking belongs with the June group. Choose the same follow-up window for each group so recent enquiries get the same chance to book.",
      ],
      [
        "Work through a sample month",
        "Say you spend ₹9,000 on ads and ₹3,000 on management. Forty people enquire and eight confirm. Divide ₹12,000 by 40 and you get ₹300 per enquiry. Divide the same total by eight and each confirmed booking costs ₹1,500. Eight out of forty gives a 20% booking rate.",
        "If two of those people cancel, the cost per attended appointment rises to ₹2,000. Keep a separate column for attendance if missed visits are common.",
      ],
      [
        "Choose the next experiment",
        "Read the enquiries that went quiet. If most people disappear after asking for a fee, put a starting price on the page and track the next group. You might get fewer messages. Compare confirmed bookings and total spend before deciding whether the change helped.",
      ],
    ],
    tool: "enquiry-calculator",
    action: "Calculate your booking cost",
  },
  {
    slug: "website-cost-india",
    topic: "Pricing",
    published: "2026-12-13",
    updated: "2026-12-13",
    title: "How much does a service business website cost in India?",
    intro:
      "Quotes for a business website in India range from ₹3,000 templates to ₹2,00,000 retainers. Here is what actually drives the price and what each tier buys you.",
    takeaway:
      "In India, a custom single-offer landing page typically costs ₹7,500 to ₹12,000, a five-page mobile-first service business website costs ₹15,000 to ₹28,000, and adding an automated WhatsApp booking flow adds ₹12,000 one-time. Domain registration and hosting are billed separately.",
    table: {
      headers: ["Website option", "Typical INR range", "Best suited for", "Included scope"],
      rows: [
        ["Single landing page", "₹7,500 – ₹12,000", "One treatment, offer, or ad campaign", "Up to 6 sections, mobile layout, WhatsApp link, enquiry form"],
        ["Business website (up to 5 pages)", "₹15,000 – ₹28,000", "Clinics, agencies, and local services", "Separate service pages, copy editing, map pin, SEO metadata"],
        ["Website + WhatsApp booking", "₹27,000 – ₹40,000", "Teams missing after-hours enquiries", "Full website plus automated WhatsApp slot collection and handoff"],
      ],
    },
    sections: [
      [
        "Why cheap templates often cost more in lost enquiries",
        "A ₹4,000 template usually leaves you writing your own copy, guessing mobile spacing, and linking an empty WhatsApp chat. If a patient or client cannot see your starting fee and opening hours within ten seconds on a phone, ad clicks bounce before starting a conversation.",
      ],
      [
        "What should be a one-time fee vs a separate bill",
        "Keep ownership clean. Design, development, copy editing, and launch support belong in a one-time build fee. Domain registration (roughly ₹900–₹1,200/year), cloud hosting, and WhatsApp Business API conversation charges should stay in accounts registered in your business name.",
      ],
      [
        "How to pick the smallest build that works",
        "If you sell one primary service in one locality, start with a focused landing page from ₹7,500 and pair it with local Google Ads. Move to a five-page business website from ₹15,000 once buyers need to compare multiple services, locations, or specialist profiles.",
      ],
    ],
    faqs: [
      {
        q: "How long does it take to launch a business website?",
        a: "A focused landing page or five-page service website typically launches in 7 to 14 days once your service details, photos, and starting fees are ready.",
      },
      {
        q: "Are GST or domain fees included in starting prices?",
        a: "Published starting prices cover the design and engineering build. Domain registration, hosting, third-party messaging fees, and applicable taxes are confirmed upfront in writing before work begins.",
      },
      {
        q: "Can I add WhatsApp booking to an existing site later?",
        a: "Yes. Automated WhatsApp booking (from ₹12,000) can be added either during the initial build or wired into your existing site without rebuilding every page.",
      },
    ],
    tool: "website-cost-calculator",
    action: "Estimate your website cost",
  },
  {
    slug: "whatsapp-vs-contact-forms",
    topic: "Conversion",
    published: "2026-12-13",
    updated: "2026-12-13",
    title: "WhatsApp booking vs contact forms: which converts better in India?",
    intro:
      "Most Indian service websites lose mobile visitors at a seven-field contact form. Yet sending everyone to a blank WhatsApp chat creates a messy inbox. Here is how to combine both.",
    takeaway:
      "On mobile traffic in India, prefilled WhatsApp booking buttons earn faster initial replies than long email forms, because buyers already live inside WhatsApp. The highest-converting setup uses a two-step brief or prefilled service message so your team receives structured details without forcing visitors to type from scratch.",
    table: {
      headers: ["Flow", "Mobile speed", "After-hours capture", "Data quality for your team"],
      rows: [
        ["Long email form (6+ fields)", "Slow; high mobile drop-off", "Saves to inbox with no instant reply", "High, when completed"],
        ["Blank WhatsApp link", "Instant tap", "No context on service or preferred slot", "Low; team asks 4 follow-up questions"],
        ["Prefilled WhatsApp + auto-reply", "1 tap with draft filled", "Confirms hours and collects slot overnight", "High; service and day captured upfront"],
      ],
    },
    sections: [
      [
        "Why long contact forms stall on Indian mobile traffic",
        "Over 80% of local service clicks arrive on a phone. Typing a name, email, phone number, subject, and message box on a small screen feels slow, and buyers rarely check email for a quick clinic or salon appointment reply.",
      ],
      [
        "The hidden trap of plain wa.me links",
        "Dropping a bare WhatsApp number everywhere leads to dozens of messages that just say 'Hi' or 'Price?'. Without knowing which page or treatment the visitor came from, staff waste hours repeating fees and asking for preferred timings.",
      ],
      [
        "The hybrid flow that wins both speed and structure",
        "Put service-specific prefilled text inside every WhatsApp button (for example, 'Hi, I want to check evening slots for skin consultation'). For larger projects, collect 3 quick choices first and preview the finished draft before opening WhatsApp or email.",
      ],
    ],
    faqs: [
      {
        q: "Do I still need a contact form if I have WhatsApp?",
        a: "Yes, keep a lightweight brief or fallback email option for corporate buyers or people browsing from a work laptop who prefer not to open personal WhatsApp.",
      },
      {
        q: "How do I prefill a WhatsApp booking message on my site?",
        a: "Append '?text=' with URL-encoded copy to your wa.me link—or generate a tested click-to-chat link directly in our free WhatsApp link maker.",
      },
    ],
    tool: "whatsapp-link",
    action: "Create a prefilled WhatsApp link",
  },
  {
    slug: "clinic-website-checklist",
    topic: "Web design",
    published: "2026-12-13",
    updated: "2026-12-13",
    title: "What every clinic and dental website in India needs on mobile",
    intro:
      "Patients searching for a dentist, skin clinic, or physiotherapist usually decide between two nearby options in under thirty seconds on a phone.",
    takeaway:
      "A high-converting clinic website in India displays five facts immediately on mobile: exact neighbourhood and clinic hours, starting consultation fee, doctor credentials, a Google Maps pin, and a one-tap prefilled WhatsApp appointment button.",
    bullets: [
      "Above-the-fold clarity: State your specialty (e.g., dental, dermatology) and neighbourhood in the main headline.",
      "Transparent first-visit fee: Label whether ₹500 covers consultation only or diagnostics too, so patients do not hesitate to message.",
      "Evening & Sunday hours: Many working patients search specifically for clinics open after 6 pm.",
      "Doctor profile & real photos: Show qualifications, years in practice, and clinic hygiene photos instead of stock imagery.",
      "Prefilled WhatsApp slot request: Carry the treatment name straight into the chat message and explain when reception confirms.",
    ],
    sections: [
      [
        "Fix the first screen before spending more on Google Ads",
        "If a patient clicks your search ad for 'dentist near me open at 7 pm' and sees a generic welcome banner with no hours, they hit the back button. Putting opening hours, locality, and consultation fee right under the headline lifts booked slots without raising ad spend.",
      ],
      [
        "Give each core treatment its own clear section or page",
        "Patients searching for root canals, aligners, or laser skin treatments want to know how long the visit takes and what happens first. Separate sections also help Google and AI search engines match your clinic to specific treatment queries.",
      ],
      [
        "Add LocalBusiness and MedicalClinic schema markup",
        "Structured JSON-LD data listing your clinic address, opening hours, phone number, and services helps Google Search and AI Overviews verify your clinic facts reliably.",
      ],
    ],
    faqs: [
      {
        q: "Should a clinic show exact prices or just starting fees?",
        a: "Publish your exact consultation fee and clear 'starting from' ranges for standard procedures, while noting that final treatment plans are confirmed after examination.",
      },
      {
        q: "How can I test my clinic site right now?",
        a: "Run your URL through our Website Grader to check mobile viewport, page speed, schema markup, and WhatsApp booking links in under 10 seconds.",
      },
    ],
    tool: "website-grader",
    action: "Grade your clinic website",
  },
  {
    slug: "website-ai-search-geo",
    topic: "AI & SEO",
    published: "2026-12-13",
    updated: "2026-12-13",
    title: "How to get your service business recommended by ChatGPT and Google AI Overviews",
    intro:
      "Buyers increasingly ask ChatGPT, Perplexity, and Google AI Overviews who to hire and what services cost before ever clicking a blue link. Here is how to make your site citable.",
    takeaway:
      "AI search engines cite pages they can crawl without running heavy client JavaScript and extract cleanly into direct answers. To get recommended, publish server-rendered HTML, lead sections with 40–60 word factual answers, state exact INR pricing and locations visibly, add Schema.org JSON-LD, keep llms.txt current, and allow search crawlers like OAI-SearchBot and PerplexityBot in robots.txt.",
    bullets: [
      "Allow AI search crawlers: Ensure robots.txt permits Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, and Google-Extended.",
      "Server-render key content: Many AI fetchers do not execute client-side JavaScript; keep pricing, FAQs, and copy in initial HTML.",
      "Front-load direct answers: Put a self-contained 40–60 word answer immediately under question-style H2 headings.",
      "Publish real numbers & scope: AI tools skip vague marketing claims and cite pages that give concrete fees, timelines, and inclusions.",
      "Maintain matching Schema.org JSON-LD & llms.txt: Align Organization, Service, Article, and SoftwareApplication markup with visible text.",
    ],
    sections: [
      [
        "Good AI SEO (AEO and GEO) starts with solid technical SEO",
        "ChatGPT Search relies heavily on Bing's index, Google AI Overviews relies on Google's index, and Perplexity combines web indexes with live retrieval. If your sitemap, canonical tags, or page titles are broken, AI visibility suffers too.",
      ],
      [
        "Write for extractability, not keyword stuffing",
        "When someone asks 'how much does WhatsApp booking automation cost in India?', AI models look for a single paragraph that answers the question directly with a number, currency, and caveat. Burying pricing behind 'Book a call to find out' removes your brand from the answer.",
      ],
      [
        "Build verifiable off-site mentions alongside on-site structure",
        "AI systems cross-check claims across LinkedIn, GitHub, YouTube, and local profiles. Linking your founder profile, book or product work, and verified client stories via Schema sameAs connects those entities cleanly.",
      ],
    ],
    faqs: [
      {
        q: "Does adding llms.txt guarantee rankings in ChatGPT?",
        a: "No single file guarantees rankings. llms.txt helps user-triggered AI fetchers read an accurate summary of your pages and pricing, while rankings still depend on clean HTML, helpful content, and real brand authority.",
      },
      {
        q: "Do I need separate AI-only pages for GEO?",
        a: "No. Google states that optimizing for AI Overviews follows the same helpful-content and structured-data fundamentals as regular Search—just written clearly enough to quote.",
      },
    ],
    tool: "website-blueprint-generator",
    action: "Generate an SEO-ready blueprint",
  },
  {
    slug: "audit-competitor-website",
    topic: "Growth",
    published: "2026-12-13",
    updated: "2026-12-13",
    title: "How to audit a competitor website before redesigning yours",
    intro:
      "Before spending money on a website redesign, look at the two competitors currently winning the search clicks and WhatsApp enquiries in your city.",
    takeaway:
      "Audit a competitor website across five concrete signals: server response speed on mobile, clarity of title and H1 service/city keywords, visible starting fees, number of taps required to reach WhatsApp or booking, and structured Schema.org markup.",
    sections: [
      [
        "Test speed and first impression on a 4G phone",
        "Open your competitor's site on mobile data and check how fast the headline and booking button appear. A slow site with full-screen autoplay video often loses impatient local buyers even if it looks impressive on a large monitor.",
      ],
      [
        "Check how they state price and handle hesitation",
        "Read their pricing or service page. Do they give a starting consultation fee or package range? Do they explain what happens after someone submits a form? Wherever they leave buyers guessing, your redesign has an immediate advantage.",
      ],
      [
        "Inspect technical SEO signals you can beat in one afternoon",
        "Many established local businesses run old sites missing meta descriptions, canonical tags, image alt attributes, or JSON-LD Schema markup. Fixing those fundamentals alongside a faster booking flow lets a newer site overtake older domains faster.",
      ],
    ],
    faqs: [
      {
        q: "How many competitors should I compare?",
        a: "Compare two to three competitors who rank on page one for your primary service + city query, rather than copying large national brands with completely different budgets.",
      },
      {
        q: "Can I compare my site against a competitor automatically?",
        a: "Yes. Paste both URLs into our free Competitor Website Analyser to see side-by-side TTFB speed, metadata lengths, schema types, and WhatsApp CTA checks.",
      },
    ],
    tool: "competitor-analyser",
    action: "Compare against a competitor",
  },
];
