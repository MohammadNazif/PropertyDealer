import { getSupabaseClient } from "@/lib/supabase";

export interface LocalityFaq {
  question: string;
  answer: string;
}

export interface Locality {
  slug: string;
  name: string;
  priority: number;
  tagline: string;
  summary: string;
  price2Bhk: string;
  price3Bhk: string;
  priceHouse: string;
  pricePlot: string;
  pricePerSqft: string;
  connectivity: string;
  amenities: string;
  pros: string[];
  cons: string[];
  whoShouldBuy: string;
  developments: string;
  relatedSlugs: string[];
  faqs: LocalityFaq[];
  lastUpdated: string;
}

export interface Listing {
  id: string;
  slug: string;
  title: string;
  intent: "buy" | "rent" | "plots";
  propertyType: "flat" | "house" | "plot" | "villa";
  localitySlug: string;
  localityName: string;
  priceInr: number;
  priceDisplay: string;
  areaSqft: number;
  bhk: number | null;
  facing: string;
  ownership: string;
  reraId: string | null;
  bdaApproved: boolean;
  listedBy: "Owner" | "Agent" | "Builder";
  status: "active" | "under_offer" | "sold";
  heroImagePublicId: string | null;
  description: string;
  highlights: string[];
  verifiedAt: string;
}

export const PRIORITY_LOCALITIES: Locality[] = [
  {
    slug: "civil-lines",
    name: "Civil Lines",
    priority: 1,
    tagline: "Bareilly's premier central residential & commercial hub",
    summary:
      "Civil Lines is Bareilly's most established, centrally located neighborhood, known for wide tree-lined avenues, proximity to district courts, major banks, top schools, and strong long-term resale liquidity. Properties here command a premium due to limited new land supply and consistent end-user demand.",
    price2Bhk: "₹48 – ₹70 Lakh",
    price3Bhk: "₹75 Lakh – ₹1.35 Cr",
    priceHouse: "₹1.4 Cr – ₹4.5 Cr+",
    pricePlot: "₹7,500 – ₹12,000+ / sq ft",
    pricePerSqft: "₹6,200 – ₹9,500 / sq ft",
    connectivity:
      "Located in the heart of Bareilly, 2.5 km from Bareilly Junction railway station, 8 km from Bareilly Airport (via Pilibhit Bypass), and seamlessly linked to Ayub Khan Chauraha and Chowki Chauraha.",
    amenities:
      "Close to St. Maria Goretti, Bishop Conrad, and Hartford schools; Clara Swain Mission Hospital & SRMS clinics; Butler Plaza, Phoenix United Mall (short drive), and major nationalized/private banks.",
    pros: [
      "Central location with unbeatable connectivity across Bareilly",
      "High social prestige, mature greenery, and strong resale/rental demand",
      "Walkable access to offices, coaching centers, hospitals, and markets",
    ],
    cons: [
      "Highest entry prices and circle rates in Bareilly",
      "Peak-hour traffic congestion near Ayub Khan Chauraha and Kachahri",
      "Limited availability of large new gated townships",
    ],
    whoShouldBuy:
      "Established families, doctors, legal professionals, and buyers seeking central convenience and capital preservation.",
    developments:
      "Redevelopment of older independent bungalows into boutique builder floors and modern low-rise apartments; steady commercial-cum-residential demand.",
    relatedSlugs: ["rajendra-nagar", "mahanagar-colony", "suresh-sharma-nagar"],
    faqs: [
      {
        question: "What is the average price of a 3 BHK flat in Civil Lines, Bareilly?",
        answer:
          "Indicative asking prices for 3 BHK flats and builder floors in Civil Lines typically range from ₹75 Lakh to ₹1.35 Cr depending on age, floor, parking, and exact lane.",
      },
      {
        question: "Is Civil Lines good for rental income in Bareilly?",
        answer:
          "Yes. Proximity to government offices, banks, and coaching hubs keeps 2 BHK and 3 BHK rental demand steady year-round.",
      },
      {
        question: "Are most properties in Civil Lines freehold?",
        answer:
          "Most residential plots and houses are freehold, though buyers should verify chain of title and mutation records carefully before registry.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "rajendra-nagar",
    name: "Rajendra Nagar",
    priority: 2,
    tagline: "Established residential pocket with balanced pricing & strong amenities",
    summary:
      "Rajendra Nagar is one of Bareilly's most sought-after middle-to-upper-middle-income residential colonies. It blends quiet residential lanes with quick access to DD Puram, Ekta Nagar, and Pilibhit Bypass, making it a favorite for families upgrading from older core areas.",
    price2Bhk: "₹36 – ₹55 Lakh",
    price3Bhk: "₹58 – ₹95 Lakh",
    priceHouse: "₹95 Lakh – ₹2.5 Cr",
    pricePlot: "₹5,500 – ₹8,500 / sq ft",
    pricePerSqft: "₹4,800 – ₹6,800 / sq ft",
    connectivity:
      "Well connected to DD Puram, Izatnagar, and Pilibhit Bypass Road; ~5 km from Bareilly Junction and ~7 km from Bareilly Airport.",
    amenities:
      "Near Radha Madhav Public School, Shri Gulab Rai Montessori, Rohilkhand Medical College & local multispecialty clinics, DD Puram market, and neighborhood parks.",
    pros: [
      "Strong mix of independent houses, builder floors, and apartments",
      "More affordable than Civil Lines while retaining central convenience",
      "Active neighborhood markets, schools, and healthcare nearby",
    ],
    cons: [
      "Interior lanes can feel narrow for heavy parking",
      "Select pockets saw recent circle rate upward revisions",
    ],
    whoShouldBuy:
      "Nuclear and joint families looking for ready-to-move homes near schools and daily markets without Civil Lines price tags.",
    developments:
      "Steady infill construction of 3 BHK builder floors and renovation of older plots; improved road resurfacing along key connecting lanes.",
    relatedSlugs: ["civil-lines", "suresh-sharma-nagar", "mahanagar-colony"],
    faqs: [
      {
        question: "How much does a 2 BHK flat cost in Rajendra Nagar, Bareilly?",
        answer:
          "2 BHK flats and builder floors in Rajendra Nagar generally fall between ₹36 Lakh and ₹55 Lakh based on carpet area and building age.",
      },
      {
        question: "Is Rajendra Nagar better than Pilibhit Bypass for families?",
        answer:
          "Rajendra Nagar offers mature neighborhood markets and immediate daily convenience, while Pilibhit Bypass offers newer gated societies and wider roads.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "pilibhit-bypass-road",
    name: "Pilibhit Bypass Road",
    priority: 3,
    tagline: "Bareilly's fastest-growing corridor for modern gated societies & villas",
    summary:
      "Pilibhit Bypass Road has emerged as Bareilly's primary growth corridor, driven by Bareilly Airport connectivity, Phoenix United Mall, university campuses, and modern gated residential townships. It attracts both end-users seeking clubhouses/security and investors eyeing infrastructure-led growth.",
    price2Bhk: "₹40 – ₹62 Lakh",
    price3Bhk: "₹65 Lakh – ₹1.15 Cr",
    priceHouse: "₹1.1 Cr – ₹2.8 Cr",
    pricePlot: "₹4,800 – ₹7,800 / sq ft",
    pricePerSqft: "₹5,000 – ₹7,800 / sq ft",
    connectivity:
      "Direct access to Bareilly Airport (Trishul), NH-24/NH-30 links, Satellite Bus Stand (~4–6 km), and quick bypass routing around city congestion.",
    amenities:
      "Phoenix United Mall, MJP Rohilkhand University nearby, Invertis/SRMS access, modern hospitals (Medicity, Rohilkhand), and organized gated community amenities.",
    pros: [
      "Modern gated societies, wider roads, and organized parking",
      "Strongest airport and highway connectivity in Bareilly",
      "Higher concentration of UP RERA-registered new projects",
    ],
    cons: [
      "Higher circle rates and registration costs after recent revisions",
      "Traffic bottlenecks at major bypass intersections during peak hours",
    ],
    whoShouldBuy:
      "Young professionals, NRIs, upgraders wanting gated amenities, and investors targeting airport-corridor growth.",
    developments:
      "New residential towers, commercial retail plazas, and plotted developments extending toward Dohra Road and the airport belt.",
    relatedSlugs: ["dohra-road", "mahanagar-colony", "suresh-sharma-nagar"],
    faqs: [
      {
        question: "Why is Pilibhit Bypass Road popular for Bareilly real estate?",
        answer:
          "It combines Bareilly Airport proximity, Phoenix United Mall, wide highway access, and the city's largest cluster of modern gated societies.",
      },
      {
        question: "Are there UP RERA registered projects on Pilibhit Bypass Road?",
        answer:
          "Yes, several new apartment and township projects along Pilibhit Bypass Road are UP RERA registered. Always verify the RERA ID on up-rera.in before booking.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "dohra-road",
    name: "Dohra Road",
    priority: 4,
    tagline: "Active developing corridor with budget-to-mid-segment plots & homes",
    summary:
      "Dohra Road connects key eastern and bypass belts of Bareilly and has seen rapid residential expansion in plotted colonies, duplexes, and mid-budget independent houses. It offers lower entry prices than Pilibhit Bypass while benefiting from spillover demand.",
    price2Bhk: "₹28 – ₹44 Lakh",
    price3Bhk: "₹45 – ₹72 Lakh",
    priceHouse: "₹55 Lakh – ₹1.3 Cr",
    pricePlot: "₹3,200 – ₹5,200 / sq ft",
    pricePerSqft: "₹3,600 – ₹5,200 / sq ft",
    connectivity:
      "Links directly to Pilibhit Bypass Road and Bisalpur Road corridors; ~6–8 km from Bareilly Airport and Satellite Bus Stand.",
    amenities:
      "Growing number of local schools, grocery markets, clinics, and easy 10–15 minute drive to Phoenix United Mall and Pilibhit Bypass hospitals.",
    pros: [
      "More affordable plot and duplex options than Pilibhit Bypass",
      "Good appreciation potential as surrounding colonies fill in",
      "Active supply of newly built independent houses",
    ],
    cons: [
      "Civic infrastructure (drainage, street lighting) varies by colony",
      "Must carefully check BDA approval and 143/land-use status on outer plots",
    ],
    whoShouldBuy:
      "First-time homebuyers seeking independent houses or plots in the ₹35–75 Lakh budget range.",
    developments:
      "Ongoing residential colony development, road widening stretches, and new retail shops serving incoming residents.",
    relatedSlugs: ["pilibhit-bypass-road", "bisalpur-road", "green-park-colony"],
    faqs: [
      {
        question: "What should buyers verify before buying a plot on Dohra Road?",
        answer:
          "Verify BDA approval status, non-agricultural (Section 143) conversion if applicable, road width, and clear freehold chain of title.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "mahanagar-colony",
    name: "Mahanagar Colony",
    priority: 5,
    tagline: "Planned, peaceful BDA-era residential neighborhood",
    summary:
      "Mahanagar Colony is a well-regarded, planned residential locality in Bareilly known for wider internal roads, parks, and a calm family-oriented environment near Pilibhit Bypass and Rohilkhand University.",
    price2Bhk: "₹38 – ₹54 Lakh",
    price3Bhk: "₹56 – ₹88 Lakh",
    priceHouse: "₹90 Lakh – ₹2.1 Cr",
    pricePlot: "₹5,200 – ₹7,600 / sq ft",
    pricePerSqft: "₹4,600 – ₹6,500 / sq ft",
    connectivity:
      "Excellent access to Pilibhit Bypass Road, University Road, and Suresh Sharma Nagar; ~7 km from Bareilly Junction.",
    amenities:
      "Close to MJP Rohilkhand University, reputed schools, neighborhood parks, and Phoenix United Mall.",
    pros: [
      "Planned layout with wider roads and green pockets",
      "Strong family community and peaceful residential character",
      "Quick access to Pilibhit Bypass without highway noise",
    ],
    cons: [
      "Limited new plot inventory; mostly resale or builder-floor redevelopment",
      "Prices have climbed steadily alongside Pilibhit Bypass",
    ],
    whoShouldBuy:
      "Families prioritizing a quiet, planned colony with good road widths and proximity to schools and universities.",
    developments:
      "Modernization of existing houses into multi-unit builder floors and steady demand from university/medical professionals.",
    relatedSlugs: ["suresh-sharma-nagar", "pilibhit-bypass-road", "rajendra-nagar"],
    faqs: [
      {
        question: "Is Mahanagar Colony BDA approved?",
        answer:
          "Mahanagar Colony is an established planned colony; however, buyers should always verify individual plot/building sanction plans with BDA records.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "suresh-sharma-nagar",
    name: "Suresh Sharma Nagar",
    priority: 6,
    tagline: "Popular residential zone bridging city core and Pilibhit Bypass",
    summary:
      "Suresh Sharma Nagar sits strategically between central Bareilly and Pilibhit Bypass Road, offering a practical balance of affordability, established civic amenities, and strong rental demand.",
    price2Bhk: "₹34 – ₹50 Lakh",
    price3Bhk: "₹50 – ₹80 Lakh",
    priceHouse: "₹75 Lakh – ₹1.8 Cr",
    pricePlot: "₹4,500 – ₹6,800 / sq ft",
    pricePerSqft: "₹4,200 – ₹5,800 / sq ft",
    connectivity:
      "Direct access to University Road and Pilibhit Bypass; ~5–6 km from Bareilly Junction and Satellite Bus Stand.",
    amenities:
      "Near schools, coaching centers, hospitals along Pilibhit Bypass, and daily-needs markets.",
    pros: [
      "Balanced pricing with strong connectivity to both core city and bypass",
      "Good availability of 2 BHK and 3 BHK builder floors",
      "Reliable resale and rental liquidity",
    ],
    cons: [
      "Some internal lanes experience parking congestion",
      "Limited large-scale gated society amenities",
    ],
    whoShouldBuy:
      "Salaried families and investors looking for mid-segment homes with easy commutes across Bareilly.",
    developments:
      "Continued builder-floor construction and improved commercial convenience along main connecting roads.",
    relatedSlugs: ["mahanagar-colony", "rajendra-nagar", "pilibhit-bypass-road"],
    faqs: [
      {
        question: "What is the typical 2 BHK price in Suresh Sharma Nagar, Bareilly?",
        answer:
          "2 BHK apartments and builder floors typically range between ₹34 Lakh and ₹50 Lakh depending on floor, lift/parking, and exact block.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "izatnagar",
    name: "Izatnagar",
    priority: 7,
    tagline: "Northern Bareilly hub anchored by IVRI, railway division & Nainital Road",
    summary:
      "Izatnagar is a major northern Bareilly residential and institutional hub anchored by the Indian Veterinary Research Institute (IVRI), North Eastern Railway facilities, and Nainital Road connectivity.",
    price2Bhk: "₹28 – ₹45 Lakh",
    price3Bhk: "₹44 – ₹72 Lakh",
    priceHouse: "₹60 Lakh – ₹1.5 Cr",
    pricePlot: "₹3,500 – ₹5,800 / sq ft",
    pricePerSqft: "₹3,500 – ₹5,200 / sq ft",
    connectivity:
      "Served by Izatnagar Railway Station and Nainital Road (NH-109); well connected to Rajendra Nagar and Bareilly Airport.",
    amenities:
      "IVRI campus greenery, Kendriya Vidyalaya, railway hospital & local clinics, and bustling Nainital Road markets.",
    pros: [
      "Green, open surroundings near IVRI campus",
      "Direct Nainital Road highway access and local railway station",
      "Value-for-money pricing compared to Civil Lines",
    ],
    cons: [
      "Traffic congestion along Nainital Road railway crossings at peak hours",
      "Older housing stock in several pockets",
    ],
    whoShouldBuy:
      "Government/railway employees, researchers, and families preferring northern Bareilly with Nainital Road access.",
    developments:
      "New residential colonies along Nainital Road outskirts and improved road connectivity toward the airport belt.",
    relatedSlugs: ["rajendra-nagar", "green-park-colony", "pilibhit-bypass-road"],
    faqs: [
      {
        question: "Is Izatnagar good for long-term family living?",
        answer:
          "Yes, Izatnagar offers strong institutional stability, schools like KV, green surroundings near IVRI, and good connectivity via Nainital Road.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "kargaina",
    name: "Kargaina",
    priority: 8,
    tagline: "Budget-friendly plotted & independent housing pocket on Badaun Road",
    summary:
      "Kargaina, located along the Badaun Road side of Bareilly, is an active residential pocket popular with budget-conscious homebuyers seeking affordable plots and independent houses.",
    price2Bhk: "₹22 – ₹34 Lakh",
    price3Bhk: "₹34 – ₹52 Lakh",
    priceHouse: "₹38 – ₹85 Lakh",
    pricePlot: "₹2,200 – ₹3,800 / sq ft",
    pricePerSqft: "₹2,800 – ₹4,000 / sq ft",
    connectivity:
      "Located on Badaun Road with access toward Subhash Nagar and Bareilly Junction (~5–7 km).",
    amenities:
      "Local markets, primary/secondary schools, and basic healthcare clinics; major malls/hospitals are a 15–25 minute drive.",
    pros: [
      "Highly accessible entry prices for plots and independent homes",
      "Growing residential density with active local retail",
    ],
    cons: [
      "Civic infrastructure and road widths vary significantly by colony",
      "Farther from Pilibhit Bypass and Bareilly Airport",
    ],
    whoShouldBuy:
      "First-time budget buyers and local business owners prioritizing independent plot/house ownership under ₹50–60 Lakh.",
    developments:
      "Gradual residential expansion along Badaun Road and nearby BDA/private plotted pockets.",
    relatedSlugs: ["bisalpur-road", "dohra-road", "izatnagar"],
    faqs: [
      {
        question: "What is the plot rate in Kargaina, Bareilly?",
        answer:
          "Residential plot rates in Kargaina typically range from ₹2,200 to ₹3,800 per sq ft depending on main-road proximity and colony approvals.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "bisalpur-road",
    name: "Bisalpur Road",
    priority: 9,
    tagline: "Emerging residential & villa-plot belt in southeastern Bareilly",
    summary:
      "Bisalpur Road has gained steady traction for new residential plotted colonies, budget-to-mid-segment villas, and BDA-linked growth corridors in southeastern Bareilly.",
    price2Bhk: "₹26 – ₹40 Lakh",
    price3Bhk: "₹42 – ₹68 Lakh",
    priceHouse: "₹48 Lakh – ₹1.15 Cr",
    pricePlot: "₹2,600 – ₹4,500 / sq ft",
    pricePerSqft: "₹3,200 – ₹4,600 / sq ft",
    connectivity:
      "Connects Satellite Bus Stand and Pilibhit Bypass toward Bisalpur; reasonable access to Ramganga Nagar / Greater Bareilly BDA belt.",
    amenities:
      "Developing local schools, daily markets, and clinics; Satellite Bus Stand and major hospitals within 10–20 minutes.",
    pros: [
      "Attractive pricing for new duplexes and residential plots",
      "Proximity to BDA Greater Bareilly / Ramganga Nagar growth zone",
    ],
    cons: [
      "Outer stretches are still developing full civic and commercial infrastructure",
      "Requires careful due diligence on colony approvals",
    ],
    whoShouldBuy:
      "Long-term plot investors and families seeking newly built duplex homes at moderate budgets.",
    developments:
      "New gated villa/plot projects and BDA-driven infrastructure spillover in surrounding sectors.",
    relatedSlugs: ["dohra-road", "kargaina", "pilibhit-bypass-road"],
    faqs: [
      {
        question: "Is Bisalpur Road good for buying residential plots in Bareilly?",
        answer:
          "Yes, for buyers with a 3–7 year horizon, Bisalpur Road offers affordable entry rates near BDA's Greater Bareilly growth corridor.",
      },
    ],
    lastUpdated: "December 2026",
  },
  {
    slug: "green-park-colony",
    name: "Green Park Colony",
    priority: 10,
    tagline: "Quiet, established residential pocket near Bisalpur & Dohra corridors",
    summary:
      "Green Park Colony (and nearby Karamchari Nagar pockets) offers a settled, family-friendly residential environment with practical access to Satellite Bus Stand, Pilibhit Bypass, and daily conveniences.",
    price2Bhk: "₹30 – ₹45 Lakh",
    price3Bhk: "₹45 – ₹72 Lakh",
    priceHouse: "₹65 Lakh – ₹1.45 Cr",
    pricePlot: "₹3,800 – ₹5,800 / sq ft",
    pricePerSqft: "₹3,800 – ₹5,400 / sq ft",
    connectivity:
      "Well connected to Pilibhit Bypass, Dohra Road, and Satellite Bus Stand (~4–5 km).",
    amenities:
      "Established neighborhood parks, local schools, clinics, and easy access to Phoenix United Mall.",
    pros: [
      "Settled residential vibe with lower noise than main highways",
      "Good balance of price and connectivity",
    ],
    cons: [
      "Limited new high-rise inventory",
      "Selective resale availability",
    ],
    whoShouldBuy:
      "Families seeking ready independent houses or builder floors in a peaceful, established neighborhood.",
    developments:
      "Incremental residential upgrades and steady demand from families working in eastern and central Bareilly.",
    relatedSlugs: ["dohra-road", "bisalpur-road", "suresh-sharma-nagar"],
    faqs: [
      {
        question: "What types of properties are common in Green Park Colony, Bareilly?",
        answer:
          "Independent houses, duplexes, and low-rise builder floors are the most common property types in Green Park Colony.",
      },
    ],
    lastUpdated: "December 2026",
  },
];

export const STARTER_LISTINGS: Listing[] = [
  {
    id: "bl-101",
    slug: "bl-101-3bhk-builder-floor-civil-lines-bareilly",
    title: "3 BHK Newly Built Builder Floor in Civil Lines",
    intent: "buy",
    propertyType: "flat",
    localitySlug: "civil-lines",
    localityName: "Civil Lines",
    priceInr: 8800000,
    priceDisplay: "₹88 Lakh",
    areaSqft: 1650,
    bhk: 3,
    facing: "East",
    ownership: "Freehold",
    reraId: null,
    bdaApproved: true,
    listedBy: "Owner",
    status: "active",
    heroImagePublicId:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    description:
      "Spacious 3 BHK freehold builder floor in a quiet lane of Civil Lines, Bareilly, featuring covered car parking, modular kitchen, and lift access. Walking distance to schools and main market.",
    highlights: [
      "Freehold property with clear mutation",
      "Covered stilt parking + lift",
      "5 mins from Ayub Khan Chauraha",
    ],
    verifiedAt: "2026-12-20",
  },
  {
    id: "bl-102",
    slug: "bl-102-3bhk-gated-flat-pilibhit-bypass-bareilly",
    title: "3 BHK Gated Society Apartment on Pilibhit Bypass Road",
    intent: "buy",
    propertyType: "flat",
    localitySlug: "pilibhit-bypass-road",
    localityName: "Pilibhit Bypass Road",
    priceInr: 7200000,
    priceDisplay: "₹72 Lakh",
    areaSqft: 1580,
    bhk: 3,
    facing: "North-East",
    ownership: "Freehold",
    reraId: "UPRERAPRJ000000",
    bdaApproved: true,
    listedBy: "Builder",
    status: "active",
    heroImagePublicId:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
    description:
      "Modern 3 BHK apartment in a UP RERA-registered gated township on Pilibhit Bypass Road with 24x7 security, power backup, and clubhouse. 10 minutes from Bareilly Airport.",
    highlights: [
      "UP RERA Registered & BDA Approved",
      "10 mins to Bareilly Airport & Phoenix Mall",
      "24x7 gated security & power backup",
    ],
    verifiedAt: "2026-12-22",
  },
  {
    id: "bl-103",
    slug: "bl-103-independent-house-rajendra-nagar-bareilly",
    title: "4 BHK Independent House in Rajendra Nagar",
    intent: "buy",
    propertyType: "house",
    localitySlug: "rajendra-nagar",
    localityName: "Rajendra Nagar",
    priceInr: 13500000,
    priceDisplay: "₹1.35 Cr",
    areaSqft: 2100,
    bhk: 4,
    facing: "North",
    ownership: "Freehold",
    reraId: null,
    bdaApproved: true,
    listedBy: "Owner",
    status: "active",
    heroImagePublicId:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    description:
      "Well-maintained 4 BHK independent duplex house in Rajendra Nagar, Bareilly on a 30-ft wide road. Ideal for joint families looking for immediate possession.",
    highlights: [
      "30-ft wide residential road",
      "2-car porch + terrace garden",
      "Near DD Puram market & schools",
    ],
    verifiedAt: "2026-12-18",
  },
  {
    id: "bl-104",
    slug: "bl-104-residential-plot-dohra-road-bareilly",
    title: "1,800 sq ft Residential Plot on Dohra Road",
    intent: "plots",
    propertyType: "plot",
    localitySlug: "dohra-road",
    localityName: "Dohra Road",
    priceInr: 6800000,
    priceDisplay: "₹68 Lakh",
    areaSqft: 1800,
    bhk: null,
    facing: "East",
    ownership: "Freehold",
    reraId: null,
    bdaApproved: true,
    listedBy: "Agent",
    status: "active",
    heroImagePublicId:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    description:
      "East-facing 1,800 sq ft (30x60 ft) residential plot in a developing gated colony off Dohra Road, Bareilly with 30-ft paved road and boundary wall.",
    highlights: [
      "Standard 30x60 ft dimensions",
      "East-facing corner-adjacent plot",
      "Quick access to Pilibhit Bypass",
    ],
    verifiedAt: "2026-12-24",
  },
  {
    id: "bl-105",
    slug: "bl-105-2bhk-flat-for-rent-suresh-sharma-nagar",
    title: "2 BHK Semi-Furnished Flat for Rent in Suresh Sharma Nagar",
    intent: "rent",
    propertyType: "flat",
    localitySlug: "suresh-sharma-nagar",
    localityName: "Suresh Sharma Nagar",
    priceInr: 14500,
    priceDisplay: "₹14,500 / mo",
    areaSqft: 1100,
    bhk: 2,
    facing: "South-East",
    ownership: "Freehold",
    reraId: null,
    bdaApproved: false,
    listedBy: "Owner",
    status: "active",
    heroImagePublicId:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    description:
      "Bright, ventilated 2 BHK semi-furnished floor in Suresh Sharma Nagar, Bareilly. Suitable for families and working professionals; close to University Road.",
    highlights: [
      "Dedicated two-wheeler & car parking",
      "24-hour water supply",
      "5 mins to University Road",
    ],
    verifiedAt: "2026-12-26",
  },
  {
    id: "bl-106",
    slug: "bl-106-residential-plot-bisalpur-road-bareilly",
    title: "1,350 sq ft Residential Plot near Bisalpur Road",
    intent: "plots",
    propertyType: "plot",
    localitySlug: "bisalpur-road",
    localityName: "Bisalpur Road",
    priceInr: 4500000,
    priceDisplay: "₹45 Lakh",
    areaSqft: 1350,
    bhk: null,
    facing: "West",
    ownership: "Freehold",
    reraId: null,
    bdaApproved: false,
    listedBy: "Owner",
    status: "active",
    heroImagePublicId:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    description:
      "Affordable 1,350 sq ft freehold residential plot near Bisalpur Road, Bareilly, positioned near upcoming residential colonies and Greater Bareilly growth corridor.",
    highlights: [
      "Clear freehold registry",
      "25-ft internal approach road",
      "Near Greater Bareilly BDA belt",
    ],
    verifiedAt: "2026-12-21",
  },
];

export async function getLocalities(): Promise<Locality[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return PRIORITY_LOCALITIES;

  const { data, error } = await supabase
    .from("localities")
    .select("*")
    .order("priority", { ascending: true });

  if (error || !data || data.length === 0) return PRIORITY_LOCALITIES;

  return data.map((row) => ({
    slug: row.slug,
    name: row.name,
    priority: row.priority,
    tagline: row.summary.slice(0, 90),
    summary: row.summary,
    price2Bhk: row.price_2bhk,
    price3Bhk: row.price_3bhk,
    priceHouse: row.price_house,
    pricePlot: row.price_plot,
    pricePerSqft: row.price_per_sqft,
    connectivity: row.connectivity,
    amenities: row.amenities,
    pros: row.pros || [],
    cons: row.cons || [],
    whoShouldBuy: row.who_should_buy,
    developments: row.developments,
    relatedSlugs: PRIORITY_LOCALITIES.find((l) => l.slug === row.slug)?.relatedSlugs ?? [],
    faqs: Array.isArray(row.faqs) ? row.faqs : [],
    lastUpdated: row.last_updated || "December 2026",
  }));
}

export async function getLocalityBySlug(slug: string): Promise<Locality | undefined> {
  const localities = await getLocalities();
  return localities.find((l) => l.slug === slug);
}

export async function getListings(filters?: {
  intent?: string;
  locality?: string;
  bhk?: string;
  q?: string;
}): Promise<Listing[]> {
  let items = STARTER_LISTINGS;

  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .neq("status", "expired")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      items = data.map((row) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        intent: row.intent,
        propertyType: row.property_type,
        localitySlug: row.locality_slug,
        localityName: row.locality_name,
        priceInr: Number(row.price_inr),
        priceDisplay: row.price_display,
        areaSqft: row.area_sqft,
        bhk: row.bhk,
        facing: row.facing || "East",
        ownership: row.ownership || "Freehold",
        reraId: row.rera_id,
        bdaApproved: Boolean(row.bda_approved),
        listedBy: row.listed_by,
        status: row.status,
        heroImagePublicId: row.hero_image_public_id,
        description: row.description,
        highlights: row.highlights || [],
        verifiedAt: row.verified_at,
      }));
    }
  }

  return items.filter((item) => {
    if (filters?.intent && item.intent !== filters.intent) return false;
    if (filters?.locality && item.localitySlug !== filters.locality) return false;
    if (filters?.bhk && item.bhk !== Number(filters.bhk)) return false;
    if (filters?.q) {
      const term = filters.q.toLowerCase();
      const hay = `${item.title} ${item.localityName} ${item.description}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });
}

export async function getListingBySlug(slug: string): Promise<Listing | undefined> {
  const listings = await getListings();
  return listings.find((l) => l.slug === slug);
}
