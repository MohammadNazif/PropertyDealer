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

export interface BlogPostLocalized {
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: Array<{ question: string; answer: string }>;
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
  hi: BlogPostLocalized;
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
  hi: {
    name: string;
    authority: string;
    location: string;
    propertyTypes: string;
    status: string;
    highlights: string[];
  };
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
    hi: {
      title: "ग्रेटर बरेली और रामगंगा नगर BDA योजना (2026): रेट, सेक्टर और खरीदने की पूरी जानकारी",
      category: "BDA एवं योजनाएं",
      excerpt:
        "बरेली विकास प्राधिकरण (BDA) की आवासीय प्लॉट योजनाओं की 2026 गाइड: अनुमानित ₹32,500–₹35,500 प्रति वर्ग मीटर रेट, लॉटरी नियम और रीसेल जांच।",
      readTime: "6 मिनट पढ़ें",
      keyTakeaways: [
        "ग्रेटर बरेली BDA आवासीय प्लॉट के अनुमानित रेट सेक्टर व सड़क की चौड़ाई के अनुसार ₹32,500–₹35,500 प्रति वर्ग मीटर हैं।",
        "रामगंगा नगर आवासीय योजना में निर्माण कार्य सक्रिय है और रीसेल प्लॉट भी उपलब्ध हैं।",
        "कोई भी बयाना देने से पहले BDA बरेली के आधिकारिक आवंटन/लॉटरी नोटिस और ट्रांसफर रिकॉर्ड जरूर जांचें।",
      ],
      sections: [
        {
          id: "overview",
          heading: "1. बरेली में BDA योजनाएं क्यों भरोसेमंद हैं?",
          body: "शहर के बाहरी इलाकों की अनअप्रूव्ड प्राइवेट कॉलोनियों के मुकाबले बरेली विकास प्राधिकरण (BDA) की योजनाओं में चौड़ी सेक्टर सड़कें, ड्रेनेज, पार्क और साफ सरकारी टाइटल मिलता है, जिससे सरकारी बैंकों से होम लोन आसानी से मिल जाता है।",
        },
        {
          id: "scheme-comparison",
          heading: "2. ग्रेटर बरेली बनाम रामगंगा नगर तुलना",
          body: "दोनों प्रमुख BDA योजनाएं अलग-अलग खरीदारों के लिए उपयुक्त हैं—नए आवंटन के इच्छुक और तुरंत घर बनाने वाले खरीदार।",
          table: {
            caption: "प्रमुख BDA योजनाओं की तुलना (2026)",
            headers: ["योजना", "अनुमानित दर", "स्थिति", "किसके लिए बेहतर"],
            rows: [
              [
                "ग्रेटर बरेली आवासीय योजना",
                "~₹32,500 – ₹35,500 / वर्ग मीटर",
                "सक्रिय / चरणबद्ध आवंटन",
                "दीर्घकालिक निवेशक व लॉटरी आवेदक",
              ],
              [
                "रामगंगा नगर आवासीय योजना",
                "सेक्टर व रीसेल पर निर्भर",
                "रीसेल व निर्माण जारी",
                "तुरंत घर बनाने वाले परिवार",
              ],
            ],
          },
        },
        {
          id: "checklist",
          heading: "3. BDA रीसेल प्लॉट खरीदने से पहले जांच सूची",
          body: "यदि आप सेकेंडरी मार्केट में BDA प्लॉट खरीद रहे हैं, तो ये दस्तावेज अवश्य जांचें:",
          bullets: [
            "मूल BDA आवंटन पत्र (Allotment Letter) और कब्जा प्रमाण पत्र",
            "BDA बकाया क्लियरेंस और फ्रीहोल्ड/लीज की स्थिति",
            "विक्रेता के नाम पर BDA ट्रांसफर/नामांतरण (Mutation)",
            "बरेली सब-रजिस्ट्रार कार्यालय में पंजीकृत बैनामों की पूरी श्रृंखला",
          ],
        },
      ],
      faqs: [
        {
          question: "ग्रेटर बरेली BDA प्लॉट का अनुमानित रेट क्या है?",
          answer:
            "ग्रेटर बरेली के हालिया आवासीय चरणों में दरें लगभग ₹32,500 से ₹35,500 प्रति वर्ग मीटर रही हैं (कॉर्नर या पार्क-फेसिंग प्रीमियम अलग)।",
        },
        {
          question: "क्या बरेली में BDA अप्रूव्ड प्लॉट पर बैंक लोन मिलता है?",
          answer:
            "हां, BDA आवंटित और स्वीकृत फ्रीहोल्ड प्लॉट पर SBI, HDFC और अन्य प्रमुख बैंकों से प्लॉट व कंस्ट्रक्शन लोन आसानी से मिल जाता है।",
        },
      ],
    },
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
    hi: {
      title: "बरेली में प्रॉपर्टी खरीदने से पहले UP RERA और BDA अप्रूवल कैसे जांचें?",
      category: "कानूनी एवं UP RERA",
      excerpt:
        "बरेली में प्रॉपर्टी खरीदने से पहले UP RERA रजिस्ट्रेशन, BDA लेआउट स्वीकृति, धारा 143 (भू-उपयोग परिवर्तन) और फ्रीहोल्ड टाइटल जांचने की पूरी गाइड।",
      readTime: "5 मिनट पढ़ें",
      keyTakeaways: [
        "500 वर्ग मीटर से बड़ी या 8 से अधिक यूनिट वाली परियोजनाओं का up-rera.in पर रजिस्ट्रेशन अनिवार्य है।",
        "दोहरा रोड, बीसलपुर रोड और करगैना के बाहरी प्लॉट के लिए BDA लेआउट व धारा 143 स्वीकृति जरूरी है।",
        "टोकन देने से पहले 12–30 साल की टाइटल चेन और तहसील में दाखिल-खारिज जरूर जांचें।",
      ],
      sections: [
        {
          id: "rera-rules",
          heading: "1. UP RERA रजिस्ट्रेशन कब अनिवार्य है?",
          body: "UP RERA नियमों के अनुसार 500 वर्ग मीटर से अधिक जमीन या 8 से ज्यादा फ्लैट/प्लॉट वाले किसी भी प्रोजेक्ट को मार्केटिंग या बुकिंग से पहले up-rera.in पर रजिस्टर होना जरूरी है। बिल्डर से 12-अंकों का RERA नंबर मांगें और ऑनलाइन प्रगति रिपोर्ट जांचें।",
        },
        {
          id: "bda-sanction",
          heading: "2. BDA लेआउट और कॉलोनी अप्रूवल की जांच",
          body: "पीलीभीत बाईपास, दोहरा रोड या बीसलपुर रोड की कॉलोनियों में यह जरूर देखें कि लेआउट नक्शा बरेली विकास प्राधिकरण (BDA) से स्वीकृत है या नहीं। अनअप्रूव्ड कॉलोनियों में बैंक लोन और कार्रवाई का जोखिम रहता है।",
        },
        {
          id: "title-mutation",
          heading: "3. फ्रीहोल्ड टाइटल, दाखिल-खारिज और धारा 143",
          body: "बरेली तहसील व सब-रजिस्ट्रार कार्यालय में ये प्रमुख जांच जरूर कराएं:",
          bullets: [
            "12–30 साल के पुराने बैनामों की चेन और नॉन-एन्कम्ब्रेंस (भार-मुक्त) जांच",
            "नगर निगम या राजस्व अभिलेख (खतौनी) में अद्यतन दाखिल-खारिज",
            "बाहरी कृषि भूमि वाले प्लॉट के लिए धारा 143 (आवासीय परिवर्तन)",
          ],
        },
      ],
      faqs: [
        {
          question: "क्या बरेली में सिंगल रीसेल मकान के लिए RERA नंबर जरूरी है?",
          answer:
            "नहीं, व्यक्तिगत रीसेल प्लॉट या एकल मकान (500 वर्ग मीटर/8 यूनिट से कम) पर RERA लागू नहीं होता, लेकिन साफ फ्रीहोल्ड टाइटल और नक्शा स्वीकृति जरूरी है।",
        },
        {
          question: "बरेली के बिल्डर का RERA नंबर कहां जांचें?",
          answer:
            "आधिकारिक पोर्टल up-rera.in पर जाएं और प्रोजेक्ट का नाम या जिला 'Bareilly' चुनकर विवरण देखें।",
        },
      ],
    },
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
    hi: {
      title: "सिविल लाइंस बनाम राजेंद्र नगर बनाम पीलीभीत बाईपास: बरेली में कहां खरीदें प्रॉपर्टी?",
      category: "इलाका तुलना",
      excerpt:
        "बरेली के तीन सबसे लोकप्रिय इलाकों की 2 BHK/3 BHK कीमतों, ट्रैफिक, स्कूलों, गेटेड सुविधाओं और दीर्घकालिक वैल्यू की स्पष्ट तुलना।",
      readTime: "6 मिनट पढ़ें",
      keyTakeaways: [
        "सिविल लाइंस (₹6,200–₹9,500/वर्ग फुट) केंद्रीय लोकेशन और रीसेल वैल्यू में सबसे आगे है।",
        "राजेंद्र नगर, डीडी पुरम के पास सिविल लाइंस से 25–35% कम बजट में बेहतरीन पारिवारिक विकल्प देता है।",
        "पीलीभीत बाईपास रोड पर आधुनिक गेटेड सोसायटी, मॉल और बरेली एयरपोर्ट कनेक्टिविटी सबसे बेहतर है।",
      ],
      sections: [
        {
          id: "comparison-table",
          heading: "1. कीमत और सुविधाओं की सीधी तुलना",
          body: "अपने बजट और जरूरत के अनुसार बरेली के तीनों प्रमुख इलाकों की तुलना नीचे तालिका में देखें:",
          table: {
            caption: "बरेली के शीर्ष 3 इलाकों की तुलना (दिसंबर 2026)",
            headers: ["इलाका", "औसत दर / वर्ग फुट", "2 BHK रेंज", "प्रमुख विशेषता"],
            rows: [
              ["सिविल लाइंस", "₹6,200 – ₹9,500", "₹48 – ₹70 लाख", "शहर का केंद्र, टॉप स्कूल, मजबूत रीसेल"],
              ["राजेंद्र नगर", "₹4,800 – ₹6,800", "₹36 – ₹55 लाख", "डीडी पुरम के पास शांत पारिवारिक कॉलोनी"],
              ["पीलीभीत बाईपास रोड", "₹5,000 – ₹7,800", "₹40 – ₹62 लाख", "गेटेड सोसायटी, एयरपोर्ट और मॉल के करीब"],
            ],
          },
        },
        {
          id: "which-to-pick",
          heading: "2. आपके लिए कौन सा इलाका सही है?",
          body: "यदि कोर्ट, बैंक और स्कूल के पास केंद्रीय लोकेशन चाहिए तो सिविल लाइंस चुनें। संतुलित बजट में तैयार कॉलोनी के लिए राजेंद्र नगर बेहतर है। वहीं आधुनिक गेटेड अपार्टमेंट, पार्किंग और एयरपोर्ट कॉरिडोर के लिए पीलीभीत बाईपास सबसे उपयुक्त है।",
        },
      ],
      faqs: [
        {
          question: "बरेली में सबसे अच्छी गेटेड सोसायटी किस इलाके में हैं?",
          answer:
            "पीलीभीत बाईपास रोड पर आधुनिक गेटेड टाउनशिप और UP RERA रजिस्टर्ड अपार्टमेंट प्रोजेक्ट्स की संख्या सबसे अधिक है।",
        },
      ],
    },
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
    hi: {
      title: "बरेली में स्टांप ड्यूटी, सर्किल रेट और रजिस्ट्री खर्च की पूरी जानकारी",
      category: "खरीदने की गाइड",
      excerpt:
        "बरेली में प्रॉपर्टी रजिस्ट्री का सही खर्च जानें—सर्किल रेट नियम, यूपी स्टांप ड्यूटी, महिला खरीदार छूट और रजिस्ट्रेशन फीस।",
      readTime: "4 मिनट पढ़ें",
      keyTakeaways: [
        "स्टांप ड्यूटी सौदे की वास्तविक कीमत या DM सर्किल रेट—जो भी अधिक हो—उस पर लगती है।",
        "यूपी में पुरुष खरीदार के लिए सामान्य स्टांप ड्यूटी ~7% (महिला खरीदारों को छूट) + 1% रजिस्ट्रेशन शुल्क है।",
        "पीलीभीत बाईपास, दोहरा रोड और राजेंद्र नगर में सर्किल रेट बढ़ने से रजिस्ट्री बजट प्रभावित होता है।",
      ],
      sections: [
        {
          id: "circle-rate-role",
          heading: "1. सर्किल रेट से रजिस्ट्री खर्च कैसे तय होता है?",
          body: "बरेली में स्टांप ड्यूटी की गणना एग्रीमेंट मूल्य या जिलाधिकारी द्वारा अधिसूचित सर्किल रेट—जो भी ज्यादा हो—पर की जाती है। पीलीभीत बाईपास, दोहरा रोड और राजेंद्र नगर में हालिया बढ़ोतरी के कारण खरीदारों को रजिस्ट्री खर्च का पहले से अनुमान लगाना चाहिए।",
        },
        {
          id: "slabs",
          heading: "2. यूपी स्टांप ड्यूटी और रजिस्ट्रेशन शुल्क",
          body: "उत्तर प्रदेश में सामान्यतः पुरुष खरीदारों के लिए 7% स्टांप ड्यूटी (महिलाओं के लिए निर्धारित सीमा तक छूट) और 1% निबंधन शुल्क लागू होता है। रजिस्ट्री से पहले igrsup.gov.in पर वर्तमान दरें अवश्य जांचें।",
        },
      ],
      faqs: [
        {
          question: "क्या बरेली में महिला के नाम रजिस्ट्री पर स्टांप ड्यूटी में छूट मिलती है?",
          answer:
            "हां, उत्तर प्रदेश में निर्धारित मूल्य सीमा तक महिला खरीदारों को स्टांप ड्यूटी में विशेष छूट मिलती है। सटीक स्लैब igrsup.gov.in पर जांचें।",
        },
      ],
    },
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
    hi: {
      title: "बरेली रियल एस्टेट मार्केट रिपोर्ट: एयरपोर्ट बेल्ट, बाईपास और BDA विकास",
      category: "मार्केट ट्रेंड्स",
      excerpt:
        "टियर-2 बरेली बाजार में खुद रहने वाले खरीदारों की मांग क्यों मजबूत है, और बरेली एयरपोर्ट व ग्रेटर बरेली 2026–2027 को कैसे आकार दे रहे हैं।",
      readTime: "5 मिनट पढ़ें",
      keyTakeaways: [
        "बरेली मुख्य रूप से एंड-यूजर आधारित टियर-2 मार्केट है, जहां ₹30–85 लाख बजट की मजबूत मांग है।",
        "बरेली एयरपोर्ट और बाईपास कनेक्टिविटी से पीलीभीत बाईपास व दोहरा रोड पर विकास केंद्रित है।",
        "ग्रेटर बरेली और रामगंगा नगर BDA सेक्टर प्लॉटेड विकास के लिए पारदर्शी मानक तय कर रहे हैं।",
      ],
      sections: [
        {
          id: "stability",
          heading: "1. स्थानीय परिवारों पर आधारित स्थिर मांग",
          body: "महानगरों के सट्टा बाजार के विपरीत, बरेली में 2 BHK/3 BHK घरों (₹30–85 लाख) और फ्रीहोल्ड प्लॉट की मांग स्थानीय परिवारों, डॉक्टरों, शिक्षकों और व्यापारियों की वास्तविक जरूरत पर टिकी है।",
        },
        {
          id: "catalysts",
          heading: "2. प्रमुख इंफ्रास्ट्रक्चर कारक",
          body: "बरेली एयरपोर्ट से उड़ान कनेक्टिविटी, हाईवे/बाईपास सुधार और BDA की ग्रेटर बरेली व रामगंगा नगर योजनाएं पीलीभीत बाईपास, दोहरा रोड और बीसलपुर रोड को प्रमुख ग्रोथ कॉरिडोर बना रही हैं।",
        },
      ],
      faqs: [
        {
          question: "बरेली में दीर्घकालिक इंफ्रास्ट्रक्चर ग्रोथ वाले मुख्य कॉरिडोर कौन से हैं?",
          answer:
            "पीलीभीत बाईपास रोड (एयरपोर्ट व मॉल कनेक्टिविटी), दोहरा रोड और बीसलपुर रोड / ग्रेटर बरेली BDA बेल्ट प्रमुख ग्रोथ कॉरिडोर हैं।",
        },
      ],
    },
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
    hi: {
      name: "ग्रेटर बरेली आवासीय योजना",
      authority: "BDA (बरेली विकास प्राधिकरण)",
      location: "रामगंगा / बीसलपुर–पीलीभीत बाईपास ग्रोथ बेल्ट, बरेली",
      propertyTypes: "आवासीय प्लॉट (विभिन्न आकार श्रेणियां)",
      status: "सक्रिय / आवंटन",
      highlights: [
        "चौड़ी आंतरिक सड़कों, पार्क और ड्रेनेज के साथ नियोजित BDA सेक्टर",
        "BDA द्वारा पारदर्शी लॉटरी/ई-नीलामी के माध्यम से आवंटन",
        "साफ टाइटल और बैंक लोन के लिए उपयुक्त दस्तावेज",
      ],
    },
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
    hi: {
      name: "रामगंगा नगर आवासीय योजना",
      authority: "BDA (बरेली विकास प्राधिकरण)",
      location: "रामगंगा नगर, बरेली",
      propertyTypes: "आवासीय प्लॉट और ग्रुप हाउसिंग सेक्टर",
      status: "रीसेल एवं निर्माण जारी",
      highlights: [
        "विकसित BDA सेक्टर जहां आवास निर्माण कार्य लगातार जारी है",
        "सत्यापित BDA आवंटित प्लॉट का सक्रिय रीसेल बाजार",
        "नियोजित बुनियादी सुविधाएं और सेक्टर पार्क",
      ],
    },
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
    hi: {
      name: "BDA फ्लैट्स एवं कमर्शियल प्लॉट ई-नीलामी",
      authority: "BDA (बरेली विकास प्राधिकरण)",
      location: "बरेली के विभिन्न BDA सेक्टर",
      propertyTypes: "EWS/LIG/MIG फ्लैट्स और कमर्शियल प्लॉट",
      status: "ई-नीलामी / रीसेल",
      highlights: [
        "शेष आवासीय और व्यावसायिक BDA प्लॉट के लिए समय-समय पर ई-नीलामी",
        "आवेदन से पहले आधिकारिक BDA बरेली वेबसाइट पर टेंडर/लॉटरी तिथियां जांचें",
      ],
    },
  },
];
