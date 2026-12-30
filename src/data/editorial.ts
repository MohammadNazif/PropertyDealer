export interface BlogTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  body: string;
  bullets?: string[];
  table?: BlogTable;
}

export interface BlogPost {
  slug: string;
  title: string;
  category:
    | "Buying Guide"
    | "Legal & UP RERA"
    | "Locality Insights"
    | "Market Trends"
    | "BDA & Schemes";
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  keyTakeaways: string[];
  relatedLocalitySlug?: string;
  sections: BlogSection[];
  faqs: Array<{ question: string; answer: string }>;
}

export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: "BDA & Awas Vikas" | "UP RERA" | "Infrastructure" | "Circle Rates";
  date: string;
  publishedAt: string;
  readTime: string;
  summary: string;
  body: string[];
  sourceNote: string;
  relatedPath: string;
  relatedLabel: string;
}

export interface BdaScheme {
  slug: string;
  name: string;
  authority: "BDA (Bareilly Development Authority)" | "UP Awas Vikas Parishad";
  location: string;
  propertyTypes: string;
  indicativeRate: string;
  status: "Active / Allotment" | "Resale & Ongoing" | "Upcoming / Planned";
  highlights: string[];
}

export const BAREILLY_BLOG_POSTS: BlogPost[] = [
  {
    slug: "greater-bareilly-and-ramganga-nagar-bda-schemes-2026",
    title: "Greater Bareilly & Ramganga Nagar BDA Schemes (2026): Rates, Sectors & Buyer Guide",
    category: "BDA & Schemes",
    excerpt:
      "Complete 2026 guide to Bareilly Development Authority (BDA) residential plot schemes: indicative ₹32,500–₹35,500/sq m rates, allotment rules, and resale checks.",
    coverImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
    publishedAt: "2026-12-26",
    updatedAt: "December 2026",
    readTime: "6 min read",
    author: "BareillyHomes Research Desk",
    authorRole: "Hyperlocal Bareilly Market Team",
    featured: true,
    keyTakeaways: [
      "Indicative BDA Greater Bareilly residential plot rates hover around ₹32,500–₹35,500 per sq meter depending on sector & road width.",
      "Ramganga Nagar Awasiya Yojana already has active construction and verified secondary resale plots.",
      "Always verify official allotment/lottery notices and transfer records directly at BDA Bareilly before paying any token.",
    ],
    relatedLocalitySlug: "bisalpur-road",
    sections: [
      {
        id: "overview",
        heading: "1. Why BDA Schemes Matter in Bareilly",
        body: "Unlike unapproved private colonies on city outskirts, Bareilly Development Authority (BDA) schemes offer planned sector roads, drainage, parks, and clear government-allotted titles that qualify smoothly for nationalized bank home loans.",
      },
      {
        id: "scheme-comparison",
        heading: "2. Greater Bareilly vs. Ramganga Nagar Snapshot",
        body: "Both flagship BDA developments serve different buyer timelines—new allotment seekers vs. ready-to-build plot buyers.",
        table: {
          caption: "Indicative BDA Scheme Comparison (2026)",
          headers: ["Scheme", "Indicative Rate", "Status", "Best For"],
          rows: [
            [
              "Greater Bareilly Awasiya Yojana",
              "~₹32,500 – ₹35,500 / sq m",
              "Active / Phased Allotment",
              "Long-term planners & lottery applicants",
            ],
            [
              "Ramganga Nagar Awasiya Yojana",
              "Sector & resale dependent",
              "Resale & Ongoing Construction",
              "Families wanting immediate house construction",
            ],
          ],
        },
      },
      {
        id: "checklist",
        heading: "3. Verification Checklist for BDA Resale Plots",
        body: "If you are purchasing a BDA-allotted plot in the secondary market, verify these documents before signing an agreement:",
        bullets: [
          "Original BDA allotment letter and possession certificate",
          "Up-to-date BDA dues clearance & lease/freehold status",
          "Formal BDA transfer/mutation endorsement in the seller's name",
          "Verified chain of registered sale deeds at Bareilly Sub-Registrar",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the indicative rate for Greater Bareilly BDA plots?",
        answer:
          "Recent BDA residential plot phases in Greater Bareilly have been priced around ₹32,500 to ₹35,500 per sq meter, excluding corner or park-facing premiums.",
      },
      {
        question: "Can I get a bank loan for a BDA-approved plot in Bareilly?",
        answer:
          "Yes. BDA-allotted and BDA-sanctioned freehold plots are widely eligible for SBI, HDFC, and major public/private sector bank plot + construction loans.",
      },
    ],
  },
  {
    slug: "how-to-check-up-rera-and-bda-approval-in-bareilly",
    title: "How to Check UP RERA & BDA Approval Before Buying Property in Bareilly",
    category: "Legal & UP RERA",
    excerpt:
      "Step-by-step checklist to verify UP RERA project registration, BDA layout sanction, Section 143 conversion, and freehold title in Bareilly.",
    coverImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    publishedAt: "2026-12-10",
    updatedAt: "December 2026",
    readTime: "5 min read",
    author: "BareillyHomes Research Desk",
    authorRole: "Legal & Compliance Desk",
    keyTakeaways: [
      "Projects > 500 sq m or > 8 units must carry a valid UP RERA registration ID on up-rera.in.",
      "Outer-corridor plots (Dohra Rd, Bisalpur Rd, Kargaina) require BDA layout sanction + Section 143 non-agricultural conversion.",
      "Verify 12–30 year title chain and tehsil mutation (Dakhil-Kharij) before paying a booking token.",
    ],
    relatedLocalitySlug: "pilibhit-bypass-road",
    sections: [
      {
        id: "rera-rules",
        heading: "1. When is UP RERA Registration Mandatory?",
        body: "Under UP RERA rules, any residential or commercial project exceeding 500 sq meters of land or more than 8 apartments must be registered on up-rera.in before marketing or booking. Always ask the builder for the 12-character UP RERA registration number and verify quarterly progress reports online.",
      },
      {
        id: "bda-sanction",
        heading: "2. Verifying BDA Sanction & Colony Approvals",
        body: "For plotted colonies along Pilibhit Bypass Road, Dohra Road, or Bisalpur Road, confirm whether the layout map is sanctioned by the Bareilly Development Authority (BDA). Unapproved colonies risk enforcement notices and difficulty obtaining bank home loans.",
      },
      {
        id: "title-mutation",
        heading: "3. Freehold Title, Mutation (Dakhil-Kharij) & Section 143",
        body: "Always complete these core title checks at the Bareilly Tehsil / Sub-Registrar:",
        bullets: [
          "12–30 year non-encumbrance & chain of sale deeds",
          "Updated mutation (Dakhil-Kharij) in municipal or revenue records",
          "Section 143 residential land-use conversion for peripheral plots",
        ],
      },
    ],
    faqs: [
      {
        question: "Do individual resale houses in Bareilly need a UP RERA number?",
        answer:
          "No. Individual plot sales or single-unit resale homes under 500 sq m / 8 units are generally exempt from RERA, though clear freehold title and BDA building/layout sanction remain essential.",
      },
      {
        question: "Where can I verify a Bareilly builder's RERA registration?",
        answer:
          "Visit the official Uttar Pradesh RERA portal (up-rera.in) and search by project name, promoter name, or district (Bareilly).",
      },
    ],
  },
  {
    slug: "civil-lines-vs-rajendra-nagar-vs-pilibhit-bypass-bareilly",
    title: "Civil Lines vs. Rajendra Nagar vs. Pilibhit Bypass: Where to Buy in Bareilly?",
    category: "Locality Insights",
    excerpt:
      "An honest comparison of Bareilly's top three residential hubs across 2 BHK/3 BHK prices, traffic, schools, gated amenities, and long-term value.",
    coverImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    publishedAt: "2026-12-15",
    updatedAt: "December 2026",
    readTime: "6 min read",
    author: "BareillyHomes Research Desk",
    authorRole: "Hyperlocal Bareilly Market Team",
    keyTakeaways: [
      "Civil Lines leads in central prestige & liquidity (₹6,200–₹9,500/sq ft) with limited new gated supply.",
      "Rajendra Nagar offers balanced family living near DD Puram at 25–35% lower cost than Civil Lines.",
      "Pilibhit Bypass Road dominates modern UP RERA gated societies and Bareilly Airport connectivity.",
    ],
    relatedLocalitySlug: "civil-lines",
    sections: [
      {
        id: "comparison-table",
        heading: "1. Side-by-Side Price & Lifestyle Comparison",
        body: "Use this quick matrix to match your budget and lifestyle priority across Bareilly's top three residential markets.",
        table: {
          caption: "Bareilly Top 3 Localities Comparison (December 2026)",
          headers: ["Locality", "Avg Rate / sq ft", "2 BHK Range", "Key Strength"],
          rows: [
            ["Civil Lines", "₹6,200 – ₹9,500", "₹48 – ₹70 Lakh", "Central hub, top schools, highest liquidity"],
            ["Rajendra Nagar", "₹4,800 – ₹6,800", "₹36 – ₹55 Lakh", "Mature family colony near DD Puram"],
            ["Pilibhit Bypass Rd", "₹5,000 – ₹7,800", "₹40 – ₹62 Lakh", "Gated societies, airport & mall access"],
          ],
        },
      },
      {
        id: "which-to-pick",
        heading: "2. Which Locality Should You Choose?",
        body: "Choose Civil Lines if central proximity to courts, banks, and schools matters most. Pick Rajendra Nagar for established neighborhood comfort at a moderate budget. Opt for Pilibhit Bypass Road if you prefer modern gated apartments, clubhouses, and airport-corridor appreciation.",
      },
    ],
    faqs: [
      {
        question: "Which area in Bareilly has the best gated apartments?",
        answer:
          "Pilibhit Bypass Road currently has the highest concentration of modern gated townships and UP RERA-registered apartment societies in Bareilly.",
      },
    ],
  },
  {
    slug: "bareilly-stamp-duty-and-registry-charges-guide",
    title: "Stamp Duty, Circle Rate & Registry Charges in Bareilly (UP Guide)",
    category: "Buying Guide",
    excerpt:
      "Calculate your true all-in property purchase cost in Bareilly including UP stamp duty, female buyer rebates, and registration fees.",
    coverImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
    publishedAt: "2026-12-18",
    updatedAt: "December 2026",
    readTime: "4 min read",
    author: "BareillyHomes Research Desk",
    authorRole: "Registry & Cost Advisory",
    keyTakeaways: [
      "Stamp duty is charged on the higher of agreement price or DM-notified Bareilly circle rate.",
      "Standard UP stamp duty is typically 7% for male buyers (with rebates for female buyers) + 1% registration fee.",
      "Recent circle rate increases on Pilibhit Bypass, Dohra Road, and Rajendra Nagar affect total closing budgets.",
    ],
    relatedLocalitySlug: "rajendra-nagar",
    sections: [
      {
        id: "circle-rate-role",
        heading: "1. How Circle Rate Determines Minimum Registry Cost",
        body: "Stamp duty in Bareilly is calculated on the higher of the actual sale consideration or the DM-notified circle rate valuation for your road/sector. Recent upward revisions along Pilibhit Bypass, Dohra Road, and Rajendra Nagar mean buyers should budget registry costs carefully.",
      },
      {
        id: "slabs",
        heading: "2. Standard UP Stamp Duty & Registration Slabs",
        body: "In Uttar Pradesh, standard stamp duty is typically 7% for male buyers (with statutory rebate for female buyers) plus 1% registration fee. Confirm exact applicable rebates on igrsup.gov.in prior to deed execution.",
      },
    ],
    faqs: [
      {
        question: "Do female buyers get a stamp duty discount in Bareilly?",
        answer:
          "Yes, Uttar Pradesh offers a statutory stamp duty rebate for female property buyers up to notified limits. Verify current slab limits on igrsup.gov.in.",
      },
    ],
  },
  {
    slug: "airport-corridor-and-greater-bareilly-market-outlook",
    title: "Bareilly Real Estate Market Snapshot: Airport Belt, Bypass & BDA Growth",
    category: "Market Trends",
    excerpt:
      "Why end-user demand in Tier-2 Bareilly stays resilient, and how Bareilly Airport, ring road links, and BDA Greater Bareilly shape 2026–2027.",
    coverImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    publishedAt: "2026-12-22",
    updatedAt: "December 2026",
    readTime: "5 min read",
    author: "BareillyHomes Research Desk",
    authorRole: "Market Intelligence Team",
    keyTakeaways: [
      "Bareilly remains an end-user-driven Tier-2 market with steady demand in the ₹30–85 Lakh housing bracket.",
      "Bareilly Airport and bypass road access anchor residential growth along Pilibhit Bypass & Dohra Road.",
      "BDA's Greater Bareilly & Ramganga Nagar sectors set transparent benchmarks for plotted developments.",
    ],
    relatedLocalitySlug: "dohra-road",
    sections: [
      {
        id: "stability",
        heading: "1. End-User Driven Stability",
        body: "Unlike speculative metro pockets, Bareilly housing demand is anchored by local families, medical/educational professionals, and regional business owners looking for 2 BHK/3 BHK homes (₹30–85 Lakh) and freehold plots.",
      },
      {
        id: "catalysts",
        heading: "2. Infrastructure Catalysts",
        body: "Flight connectivity at Bareilly Airport, bypass/highway upgrades, and BDA's Greater Bareilly & Ramganga Nagar planned sectors continue to anchor buyer interest along Pilibhit Bypass, Dohra Road, and Bisalpur Road.",
      },
    ],
    faqs: [
      {
        question: "Which corridors in Bareilly have strong long-term infrastructure drivers?",
        answer:
          "Pilibhit Bypass Road (airport & mall connectivity), Dohra Road, and the Bisalpur Road / Greater Bareilly BDA belt are the primary growth corridors.",
      },
    ],
  },
];

export const BAREILLY_NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    slug: "bda-greater-bareilly-ramganga-nagar-plot-allotment-2026",
    title: "BDA Greater Bareilly & Ramganga Nagar Residential Plot Allotment Updates",
    category: "BDA & Awas Vikas",
    date: "December 2026",
    publishedAt: "2026-12-24",
    readTime: "3 min read",
    summary:
      "Bareilly Development Authority continues phased residential plot allotment and sector infrastructure work in Greater Bareilly and Ramganga Nagar, with indicative scheme rates around ₹32,500–₹35,500 per sq meter.",
    body: [
      "The Bareilly Development Authority (BDA) has maintained steady momentum on its flagship Greater Bareilly Awasiya Yojana alongside ongoing sector development in Ramganga Nagar. Planned residential plots in these sectors remain in high demand among end-users seeking clear government-allotted titles.",
      "Indicative allotment rates in recent BDA residential plot phases have ranged around ₹32,500 to ₹35,500 per sq meter depending on sector, road width, and corner/park-facing premiums.",
      "Prospective applicants should monitor official BDA notifications for registration windows, earnest money deposit (EMD) rules, and lottery dates, and verify resale BDA plots through formal transfer/mutation records at the BDA office.",
    ],
    sourceNote: "Based on public BDA scheme notices",
    relatedPath: "/bda-schemes/",
    relatedLabel: "Open BDA Schemes Directory",
  },
  {
    id: "news-2",
    slug: "bareilly-circle-rate-revisions-pilibhit-bypass-dohra-road",
    title: "Circle Rate Revisions Impact Registry Budgets on Pilibhit Bypass & Dohra Road",
    category: "Circle Rates",
    date: "December 2026",
    publishedAt: "2026-12-20",
    readTime: "4 min read",
    summary:
      "Updated circle rates across high-demand Bareilly corridors—including Pilibhit Bypass Road, Dohra Road, and select pockets of Rajendra Nagar and DD Puram—raise minimum stamp duty valuations.",
    body: [
      "Recent circle rate revisions in Bareilly have increased minimum government-notified property valuations along rapidly developing corridors such as Pilibhit Bypass Road, Dohra Road, and established pockets including Rajendra Nagar, Prem Nagar, and DD Puram.",
      "Because Uttar Pradesh stamp duty (typically 7% for male buyers, with statutory rebates for female buyers) and 1% registration fee are calculated on the higher of agreement value or circle rate, buyers in these zones should factor higher upfront registry expenses into their total purchase budget.",
      "Before finalizing any sale deed, verify the exact road/segment circle rate on the official UP Stamp & Registration portal (igrsup.gov.in) or with your deed writer at the Bareilly Sub-Registrar office.",
    ],
    sourceNote: "UP Stamp & Registration reference",
    relatedPath: "/circle-rates-bareilly/",
    relatedLabel: "Read Bareilly Circle Rates Guide",
  },
  {
    id: "news-3",
    slug: "up-rera-compliance-new-townships-bareilly",
    title: "UP RERA Compliance Focus for New Gated Townships in Bareilly",
    category: "UP RERA",
    date: "December 2026",
    publishedAt: "2026-12-16",
    readTime: "3 min read",
    summary:
      "Buyers booking under-construction apartments or plotted townships on Pilibhit Bypass and Nainital Road are advised to verify active UP RERA registration and quarterly construction status on up-rera.in.",
    body: [
      "As gated apartment complexes and plotted townships expand along Pilibhit Bypass Road, Dohra Road, and Nainital Road (Izatnagar), UP RERA verification has become the single most important safeguard for Bareilly homebuyers.",
      "Under UP RERA norms, projects exceeding 500 sq meters or 8 units must display a valid registration number on all marketing material and maintain an escrow-backed construction schedule.",
      "Buyers should cross-check the developer's RERA ID, sanctioned layout plan, and promised possession date directly on up-rera.in before paying any booking amount.",
    ],
    sourceNote: "UP RERA public advisory",
    relatedPath: "/blog/how-to-check-up-rera-and-bda-approval-in-bareilly/",
    relatedLabel: "Read UP RERA Verification Guide",
  },
  {
    id: "news-4",
    slug: "bareilly-airport-bypass-connectivity-drives-housing-demand",
    title: "Bareilly Airport & Bypass Connectivity Boosts Residential Demand in North-East Belt",
    category: "Infrastructure",
    date: "December 2026",
    publishedAt: "2026-12-12",
    readTime: "3 min read",
    summary:
      "Improved air connectivity and bypass road access continue to drive end-user inquiries for gated 3 BHK apartments and residential plots in Pilibhit Bypass, Izatnagar, and Dohra Road.",
    body: [
      "Commercial flight operations from Bareilly Airport (Trishul) combined with smoother bypass connectivity have strengthened residential demand across north-eastern Bareilly.",
      "Localities within a 10–15 minute radius—particularly Pilibhit Bypass Road, Mahanagar Colony, Suresh Sharma Nagar, and Dohra Road—have seen sustained interest from salaried professionals, medical faculty, and NRI families with roots in Bareilly.",
      "Compared to saturated central lanes in Civil Lines, these corridors offer wider approach roads, organized parking, and modern society amenities.",
    ],
    sourceNote: "BareillyHomes market tracking",
    relatedPath: "/bareilly/pilibhit-bypass-road/",
    relatedLabel: "Explore Pilibhit Bypass Road Guide",
  },
  {
    id: "news-5",
    slug: "bda-enforcement-advisory-unapproved-colonies-bareilly",
    title: "BDA Advisory: Verify Layout Sanctions Before Buying Plots on Outer Corridors",
    category: "BDA & Awas Vikas",
    date: "December 2026",
    publishedAt: "2026-12-08",
    readTime: "4 min read",
    summary:
      "Buyers exploring budget residential plots along Bisalpur Road, Kargaina, and outer Dohra Road should confirm BDA layout approval and Section 143 land-use status to avoid enforcement risks.",
    body: [
      "Rapid plotting activity on Bareilly's outer stretches—including Bisalpur Road, Kargaina (Badaun Road), and peripheral Dohra Road pockets—has prompted regular reminders for buyers to verify Bareilly Development Authority (BDA) layout sanctions.",
      "Plots carved out on agricultural land without proper BDA sanction or Section 143 non-agricultural conversion can face demolition/enforcement notices and are typically ineligible for nationalized bank home loans.",
      "Always inspect the original sanctioned map, verify 12–30 year title chain, and confirm mutation before registering outer-corridor plots.",
    ],
    sourceNote: "Local BDA enforcement & buyer advisory",
    relatedPath: "/bareilly/bisalpur-road/",
    relatedLabel: "View Bisalpur Road Guide",
  },
];

export const BDA_SCHEMES: BdaScheme[] = [
  {
    slug: "greater-bareilly-residential-scheme",
    name: "Greater Bareilly Awasiya Yojana",
    authority: "BDA (Bareilly Development Authority)",
    location: "Ramganga / Bisalpur–Pilibhit Bypass Growth Belt, Bareilly",
    propertyTypes: "Residential Plots (multiple size categories)",
    indicativeRate: "~₹32,500 – ₹35,500 / sq m",
    status: "Active / Allotment",
    highlights: [
      "Planned BDA sectors with wide internal roads, parks, and drainage",
      "Transparent lottery/e-auction allotment directly via BDA",
      "Clear title and bank-loan friendly documentation",
    ],
  },
  {
    slug: "ramganga-nagar-awasiya-yojana",
    name: "Ramganga Nagar Awasiya Yojana",
    authority: "BDA (Bareilly Development Authority)",
    location: "Ramganga Nagar, Bareilly",
    propertyTypes: "Residential Plots & Group Housing Sectors",
    indicativeRate: "Sector-dependent (BDA & Resale)",
    status: "Resale & Ongoing",
    highlights: [
      "Established BDA-developed sectors with ongoing house construction",
      "Active secondary resale market for verified BDA-allotted plots",
      "Planned civic utilities and sector parks",
    ],
  },
  {
    slug: "bda-housing-and-commercial-allotments",
    name: "BDA Flats & Commercial Plot E-Auctions",
    authority: "BDA (Bareilly Development Authority)",
    location: "Multiple BDA Sectors across Bareilly",
    propertyTypes: "EWS/LIG/MIG Flats & Commercial Plots",
    indicativeRate: "As per active BDA e-auction reserve price",
    status: "Resale & Ongoing",
    highlights: [
      "Periodic e-auctions for leftover residential & commercial BDA plots",
      "Verify active tender/lottery dates on official BDA Bareilly website",
    ],
  },
];
