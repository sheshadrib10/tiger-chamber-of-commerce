export interface Session {
  id: string;
  day: number;
  time: string;
  title: string;
  track: 'Plenary' | 'Private Markets & PE' | 'Bilateral Corridors' | 'Tech & AI' | 'Chatham House';
  venue: string;
  description: string;
  speakers: { name: string; title: string; organization: string }[];
  isClosedDoor?: boolean;
}

export interface Corridor {
  id: string;
  country: string;
  flag: string;
  capital: string;
  leadPartner: string;
  status: 'Active Anchor' | 'Expansion Wave 1' | 'Expansion Wave 2';
  tradeVolume: string;
  strategicFocus: string;
  keyInitiatives: string[];
  metrics: { label: string; value: string }[];
  description: string;
}

export interface AwardCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  criteria: string;
  eligibleSectors: string[];
  pastOrNomineeHighlight: string;
}

export interface MembershipTier {
  id: string;
  name: string;
  annualFeeSGD: number;
  badge: string;
  tagline: string;
  idealFor: string;
  features: string[];
  allocationLimit: string;
  recommended?: boolean;
}

export interface Whitepaper {
  id: string;
  title: string;
  code: string;
  date: string;
  category: string;
  summary: string;
  readTime: string;
  downloadSize: string;
}

export const SUMMIT_METRICS = [
  { label: 'Bilateral Corridors', value: '5 Key Hubs', sub: 'Singapore, MY, IN, UAE, AU' },
  { label: 'Combined Enterprise Value', value: 'S$ 14.8B+', sub: 'Active Member Network' },
  { label: 'Accredited Delegates', value: '500+ Leaders', sub: 'Ministers, LPs, Unicorns, SMEs' },
  { label: 'Connect Desk Introductions', value: '1,200+ / Year', sub: '100% Permission & Opt-In' },
];

export const CORRIDORS_DATA: Corridor[] = [
  {
    id: 'sg-my',
    country: 'Singapore & Malaysia',
    flag: '🇸🇬 🇲🇾',
    capital: 'Singapore City & Kuala Lumpur / Johor Bahru',
    leadPartner: 'Bilateral Chapter Secretariat & Joint Chambers',
    status: 'Active Anchor',
    tradeVolume: 'S$ 153B Annual Cross-Border Trade',
    strategicFocus: 'Johor-Singapore Special Economic Zone (JS-SEZ), Advanced Semiconductor Packaging, Renewable Energy Cross-Grid, & Cross-Causeway Supply Chains',
    keyInitiatives: [
      'JS-SEZ Fast-Track Corporate Delegation (Bi-Annual)',
      'Cross-Border SME Digital Trade Integration & Settlement Desk',
      'Singapore Capital & Malaysian Manufacturing Matchmaking',
      'Bilateral Clean Energy & EV Logistics Working Group'
    ],
    metrics: [
      { label: 'Active Member Companies', value: '140+' },
      { label: 'Facilitated B2B Linkages', value: '420' },
      { label: 'Corridor Deal Velocity', value: 'S$ 340M' }
    ],
    description: 'The foundation of the Tiger Summit. Harnessing the proximity of Singapore’s sovereign finance powerhouse with Malaysia’s world-class industrial depth, tech manufacturing, and expanding special economic zones.'
  },
  {
    id: 'in',
    country: 'India Corridor',
    flag: '🇮🇳',
    capital: 'New Delhi & Mumbai / Bengaluru',
    leadPartner: 'India-ASEAN Strategic Investment Desk',
    status: 'Expansion Wave 1',
    tradeVolume: 'S$ 42B Bilateral Trade & Capital Flow',
    strategicFocus: 'Digital Public Infrastructure (DPI), Cross-Border Fintech, DeepTech Innovation, High-Growth GCC Expansion, & India-ASEAN Supply Chain Re-shoring',
    keyInitiatives: [
      'Mumbai-Singapore Sovereign & Family Office Roundtables',
      'GIFT City & Singapore Financial Connectivity Exchange',
      'Bengaluru DeepTech & Southeast Asian Market Entry Clinics'
    ],
    metrics: [
      { label: 'Target Member Cohort', value: '60 Enterprises' },
      { label: 'Institutional Allocators', value: '28 Funds' },
      { label: 'Projected Corridor Capital', value: 'S$ 750M' }
    ],
    description: 'Bridging the fastest-growing major economy in the world with Southeast Asian sovereign capital and Singapore’s regulatory trust anchor.'
  },
  {
    id: 'uae',
    country: 'UAE / Dubai & GCC Gateway',
    flag: '🇦🇪',
    capital: 'Dubai & Abu Dhabi',
    leadPartner: 'Gulf-Asia Sovereign & Family Office Council',
    status: 'Expansion Wave 1',
    tradeVolume: 'S$ 38B Capital & Trade Flow',
    strategicFocus: 'GCC Sovereign Wealth Allocations into ASEAN, Cross-Border Family Office Structuring, Islamic Finance Arbitrage, & Global Logistics Hubs',
    keyInitiatives: [
      'Singapore-Dubai Twin Hub Dialogue on Alternative Assets',
      'GCC Sovereign Fund Private Equity Delegations',
      'ASEAN Enterprise Gateway to Middle East & North Africa'
    ],
    metrics: [
      { label: 'Sovereign LPs Engaged', value: '18 Entities' },
      { label: 'Family Offices in Network', value: '45 Offices' },
      { label: 'Deployment Appetite', value: 'US$ 2.4B' }
    ],
    description: 'Uniting the twin financial capitals of the Indian Ocean and South China Sea—connecting Middle Eastern sovereign liquidity with Asian entrepreneurial growth.'
  },
  {
    id: 'au',
    country: 'Australia & Indo-Pacific',
    flag: '🇦🇺',
    capital: 'Sydney & Melbourne',
    leadPartner: 'Australia-Asia Critical Minerals & Institutional Desk',
    status: 'Expansion Wave 2',
    tradeVolume: 'S$ 32B Minerals, AgTech & Institutional Flow',
    strategicFocus: 'Superannuation Pension Capital Deployment, Critical Minerals Supply Chain Security, AgTech & Food Resilience, & Energy Transition Infrastructure',
    keyInitiatives: [
      'Sydney Superannuation Funds ASEAN Real Asset Conclave',
      'Critical Minerals & Clean Tech Cross-Investment Forum',
      'Agritech & Food Security Corridor Exchange'
    ],
    metrics: [
      { label: 'Super Funds Engaged', value: '12 Funds' },
      { label: 'Renewable Projects Mapped', value: '22 Assets' },
      { label: 'Cross-Border Inflows', value: 'A$ 1.8B' }
    ],
    description: 'Linking Australia’s multi-trillion dollar superannuation pool and resources powerhouse into ASEAN’s consumer expansion and industrial upgrading.'
  }
];

export const AGENDA_SESSIONS: Session[] = [
  {
    id: 'sess-101',
    day: 1,
    time: '08:30 – 10:00 SGT',
    title: 'The Davos of the East Opening Plenary: Asia in the New Global Economic Architecture',
    track: 'Plenary',
    venue: 'Sands Grand Ballroom · Marina Bay Sands',
    description: 'A keynote dialogue assessing sovereign debt, shifting supply chains, central bank policies, and the rise of autonomous regional trade corridors across ASEAN, India, and the GCC.',
    speakers: [
      { name: 'Babu James', title: 'Founding Chairman', organization: 'Tiger Summit Forum' },
      { name: 'Tan Sri Dato Dr. Jeffrey Cheah', title: 'Senior Industrialist & Chancellor', organization: 'Bilateral Trade Council' },
      { name: 'Dr. Elizabeth Ng', title: 'Chief Economist & Board Member', organization: 'Asian Macro Institute' }
    ]
  },
  {
    id: 'sess-102',
    day: 1,
    time: '10:30 – 12:15 SGT',
    title: 'Sovereign Capital & Global Family Offices: Deploying into Asian Real Assets',
    track: 'Private Markets & PE',
    venue: 'Raffles Colonnade Suite · Singapore',
    description: 'Closed session exploring LP-GP dynamics, direct co-investments, private credit expansion, and family office relocation trends across Singapore and Dubai.',
    speakers: [
      { name: 'H.E. Tariq Al-Mansoor', title: 'Managing Director, Private Markets', organization: 'GCC Sovereign Investment Authority' },
      { name: 'Kavita Ramanathan', title: 'Managing Partner', organization: 'Straits Horizon Capital' },
      { name: 'Marcus Sterling', title: 'Head of Asia-Pacific Wealth', organization: 'Sterling Heritage Partners' }
    ],
    isClosedDoor: true
  },
  {
    id: 'sess-103',
    day: 1,
    time: '14:00 – 15:45 SGT',
    title: 'The Singapore-Malaysia Super-Corridor: Unlocking the Johor-Singapore SEZ',
    track: 'Bilateral Corridors',
    venue: 'Temasek Hall · Marina Bay',
    description: 'An executive deep-dive into passport-free QR border clearance, fiscal incentives, joint data center infrastructure, and renewable power grids between Singapore and Johor.',
    speakers: [
      { name: 'Dato’ Seri Azmin Hashim', title: 'Special Envoy for Cross-Border Development', organization: 'SEZ Joint Committee' },
      { name: 'Jonathan Goh', title: 'Director of Regional Industrial Policy', organization: 'Singapore Enterprise Development Board' },
      { name: 'Farah Zainal', title: 'Group CEO', organization: 'Southern Logistics Infrastructure' }
    ]
  },
  {
    id: 'sess-201',
    day: 2,
    time: '09:00 – 10:45 SGT',
    title: 'Autonomous Enterprise & Industrial AI: From Generative Hype to Operational Margin',
    track: 'Tech & AI',
    venue: 'Sands Grand Ballroom · Level 5',
    description: 'Evaluating tangible enterprise transformations: agentic workflow deployment, automated supply chains, semiconductor packaging robotics, and tokenized trade finance.',
    speakers: [
      { name: 'Dr. Arunav Sengupta', title: 'Co-Founder & Chief AI Officer', organization: 'Cognitive Matrix Global' },
      { name: 'Claire Vandevelde', title: 'Head of Global Technology Strategy', organization: 'Apex Industrial Systems' },
      { name: 'Kenji Takahashi', title: 'Managing Director', organization: 'Pan-Asian Robotics Consortium' }
    ]
  },
  {
    id: 'sess-202',
    day: 2,
    time: '11:15 – 13:00 SGT',
    title: 'Chatham House Closed Roundtable: Cross-Border Regulatory Navigation & Capital Repatriation',
    track: 'Chatham House',
    venue: 'The Padang Private Dining Pavilion',
    description: 'Strict Chatham House Rule dialogue for C-Suite members and institutional investors on navigating cross-border tax shields, currency swap lines, and M&A clearances.',
    speakers: [
      { name: 'Senior Partner', title: 'International Tax & Regulatory Practice', organization: 'Global Legal Advisory' },
      { name: 'Former Deputy Governor', title: 'Central Banking Oversight Board', organization: 'Regional Monetary Authority' }
    ],
    isClosedDoor: true
  },
  {
    id: 'sess-203',
    day: 2,
    time: '14:30 – 17:00 SGT',
    title: 'The IBIC Deal Presentation Suite: 16 Screened High-Growth Asian Enterprises',
    track: 'Private Markets & PE',
    venue: 'Canning Executive Chambers',
    description: 'Curated presentations by pre-vetted mid-market scaleups (S$10M–S$80M revenue) seeking growth equity, debt refinancing, or strategic cross-border joint venture partners.',
    speakers: [
      { name: 'IBIC Screening Committee', title: 'Investment Facilitation Leads', organization: 'Tiger Summit IBIC Desk' }
    ]
  },
  {
    id: 'sess-301',
    day: 3,
    time: '09:30 – 11:30 SGT',
    title: 'The Next Generation SME: Scaling Beyond National Borders',
    track: 'Bilateral Corridors',
    venue: 'Sands Grand Ballroom',
    description: 'Actionable blueprints for small-to-mid enterprises entering neighboring markets without burning balance sheet capital: distributor vetting, customs clearance, and local compliance.',
    speakers: [
      { name: 'Rashid Al-Khouri', title: 'Chairman', organization: 'Middle East SME Federation' },
      { name: 'Mei-Ling Chong', title: 'Founder & CEO', organization: 'OmniTrade Logistics Asia' },
      { name: 'Vikramaditya Rao', title: 'Managing Director', organization: 'Indo-ASEAN Growth Partners' }
    ]
  },
  {
    id: 'sess-302',
    day: 3,
    time: '18:30 – 22:30 SGT',
    title: 'The Tiger Excellence Awards Gala Dinner & Black-Tie Celebration',
    track: 'Plenary',
    venue: 'The Grand Ballroom · The Fullerton Hotel Singapore',
    description: 'Honoring cross-border pioneers across 8 prestigious categories. Featuring keynote address by Founding Chairman Babu James, distinguished guest of honor, and charity patron banquet.',
    speakers: [
      { name: 'Babu James', title: 'Founding Chairman', organization: 'Tiger Summit' },
      { name: 'Distinguished Guest of Honor', title: 'Minister for Trade and Industry', organization: 'Republic of Singapore' },
      { name: 'Awards Independent Jury Chair', title: 'Former Chief Justice & Jurist', organization: 'Independent Ethics Committee' }
    ]
  }
];

export const AWARDS_CATEGORIES: AwardCategory[] = [
  {
    id: 'cat-1',
    number: '01',
    title: 'Asian SME of the Year',
    subtitle: 'Under S$ 50M Turnover · Scalable Operating Excellence',
    criteria: 'Recognizes exceptional revenue resilience, disciplined capital efficiency, and sustainable EBITDA growth across Singapore, Malaysia, or regional corridors.',
    eligibleSectors: ['Advanced Manufacturing', 'Logistics & Trade', 'Consumer Brands', 'B2B Services'],
    pastOrNomineeHighlight: 'Rewarding agile enterprises that transitioned from domestic operators to regional corridor exporters.'
  },
  {
    id: 'cat-2',
    number: '02',
    title: 'Emerging Entrepreneur of the Year',
    subtitle: 'Under 40 Founders · Market Creation & Disruption',
    criteria: 'Honors visionary founders who have built defensible business models and created measurable employment and technological breakthroughs within their first 5 years.',
    eligibleSectors: ['SaaS & Enterprise Tech', 'CleanTech', 'Fintech Infrastructure', 'Agri-food'],
    pastOrNomineeHighlight: 'Spotlighting founders challenging traditional regional monopolies with modern execution.'
  },
  {
    id: 'cat-3',
    number: '03',
    title: 'Business Leader of the Year',
    subtitle: 'Enterprise Stewardship · Institutional Gravitas',
    criteria: 'Celebrating senior executive stewards who guided mid-to-large corporate balance sheets through market volatility while safeguarding employee welfare and investor value.',
    eligibleSectors: ['All Sectors', 'Conglomerates', 'Financial Institutions'],
    pastOrNomineeHighlight: 'Recognizing leadership that prioritizes long-term resilience over quarterly speculative cycles.'
  },
  {
    id: 'cat-4',
    number: '04',
    title: 'Innovation & Digital Transformation',
    subtitle: 'Operational Modernization · AI & Automation Integration',
    criteria: 'Awarded to companies that successfully integrated AI systems, industrial automation, or digital ledger architecture to enhance gross margins and operational precision.',
    eligibleSectors: ['Industrial Robotics', 'Supply Chain Tech', 'Healthcare Systems', 'Smart Logistics'],
    pastOrNomineeHighlight: 'Audited proofs of reduced unit economics and elevated operational speed.'
  },
  {
    id: 'cat-5',
    number: '05',
    title: 'International Business Expansion Champion',
    subtitle: 'Cross-Border Execution · Multi-Market Presence',
    criteria: 'Awarded to the business demonstrating the most disciplined and successful bilateral expansion (e.g. SG to MY, ASEAN to India or Dubai) in the preceding 24 months.',
    eligibleSectors: ['Retail & Franchising', 'Engineering & EPC', 'Logistics Infrastructure', 'Asset Management'],
    pastOrNomineeHighlight: 'Evaluation based on cross-border revenue share and compliance rigor in host jurisdictions.'
  },
  {
    id: 'cat-6',
    number: '06',
    title: 'Women in Business Leadership Award',
    subtitle: 'Trailblazing Governance · Executive Impact',
    criteria: 'Honoring women chairs, CEOs, and founders driving major balance-sheet growth, private capital governance, and mentorship across the Pan-Asian business landscape.',
    eligibleSectors: ['All Sectors', 'Venture Capital', 'Corporate Boards'],
    pastOrNomineeHighlight: 'Celebrating leaders who combine executive discipline with systemic community impact.'
  },
  {
    id: 'cat-7',
    number: '07',
    title: 'Excellence in Corporate Governance & Ethics',
    subtitle: 'Fiduciary Rigor · Transparent Shareholder Value',
    criteria: 'Selected strictly by our independent judicial committee for impeccable disclosure, board diversity, audit integrity, and exemplary related-party transaction safeguards.',
    eligibleSectors: ['Listed Companies', 'Regulated Financial Entities', 'Family Enterprises'],
    pastOrNomineeHighlight: 'Zero tolerance for obfuscation; benchmarked against OECD and SGX governance standards.'
  },
  {
    id: 'cat-8',
    number: '08',
    title: 'Lifetime Achievement in Asian Enterprise',
    subtitle: 'Generational Impact · Institutional Legacy',
    criteria: 'Conferred by unanimous vote of the Governing Board upon an elder statesman or businesswoman whose career reshaped bilateral trade and regional prosperity over 30+ years.',
    eligibleSectors: ['Honorary Conclave', 'National & Regional Builders'],
    pastOrNomineeHighlight: 'The highest civilian business accolade bestowed by the Tiger Summit.'
  }
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'sme',
    name: 'SME Member',
    annualFeeSGD: 1500,
    badge: 'Regional Growth',
    tagline: 'Foundational cross-border access for ambitious small & medium enterprises',
    idealFor: 'Businesses under S$15M revenue seeking vetted suppliers, buyers, and regional market entry.',
    allocationLimit: 'Limited to 50 Verified SME Places',
    features: [
      'Access to Tiger Summit Official Member Directory & Digital Registry',
      'Invitation to 12 Monthly Member Networking & Business Clinics',
      'Up to 6 Curated Permission-Based Introductions per year via IBIC Desk',
      'Priority consideration for SME of the Year & Emerging Awards categories',
      'Quarterly Asian Macro Intelligence & Cross-Border Briefings',
      '1 Complimentary Standard Delegate Pass to Annual Tiger Summit'
    ]
  },
  {
    id: 'corporate',
    name: 'Corporate Member',
    annualFeeSGD: 3500,
    badge: 'Established Enterprise',
    tagline: 'Expanded bilateral delegation access and strategic matchmaking',
    idealFor: 'Mid-to-large corporations (S$15M–S$100M revenue) scaling across Singapore, Malaysia, and India.',
    allocationLimit: 'Open Allocation · Subject to Screening',
    features: [
      'All SME Member privileges included',
      'Priority access to Bi-Annual Singapore–Malaysia Business Delegations',
      'Up to 15 Verified Double-Blind Introductions via IBIC Deal Desk',
      'Eligibility for Corporate Exhibition & B2B Matchmaking Suite at Annual Summit',
      'Access to Sectoral Working Groups (SEZ Logistics, DeepTech, Green Finance)',
      '2 Full Delegate Passes to Annual Tiger Summit + Gala Dinner Access'
    ]
  },
  {
    id: 'premium',
    name: 'Executive / Premium Council',
    annualFeeSGD: 7500,
    badge: 'Senior Leadership',
    tagline: 'High-trust closed-door roundtables and bespoke investor corridors',
    idealFor: 'C-Suite leaders, Managing Directors, Family Office Principals, and VC/PE General Partners.',
    allocationLimit: 'Strict Cap of 60 Executive Seats',
    recommended: true,
    features: [
      'All Corporate Member privileges included',
      'Exclusive access to Quarterly Closed-Door Chatham House Leadership Roundtables',
      'Dedicated IBIC Senior Facilitator for bespoke investor & sovereign introductions',
      'VIP Seating at Annual Tiger Summit Opening Plenary and Gala Dinner',
      'Executive Profile feature in Tiger Summit Annual Yearbook & Intelligence Journal',
      'Voting member of Corridor Advisory Working Groups',
      '3 All-Access VIP Delegate Passes to Annual Summit'
    ]
  },
  {
    id: 'strategic',
    name: 'Strategic Institutional Partner',
    annualFeeSGD: 15000,
    badge: 'Institutional & Fund',
    tagline: 'For sovereign allocators, major commercial banks, and corporate consortiums',
    idealFor: 'Investment banks, private equity funds, sovereign-linked entities, and multi-nationals.',
    allocationLimit: 'By Board Approval Only',
    features: [
      'All Executive Council privileges for up to 5 corporate representatives',
      'Co-hosting rights for 1 Sectoral Round Table or Bilateral Delegation',
      'Direct pipeline access to all pre-vetted IBIC investment-readiness candidates',
      'Keynote or Panelist placement at Flagship Tiger Summit Singapore',
      'Logo accreditation on official conference banners, whitepapers, and press releases',
      'Direct dialogue with Founding Chairman Babu James and Governing Board',
      '5 VIP All-Access Summit Credentials + Reserved Table at Tiger Awards Gala'
    ]
  },
  {
    id: 'founding-patron',
    name: 'Founding Patron Circle',
    annualFeeSGD: 25000,
    badge: 'Legacy Benefactor',
    tagline: 'Founding supporters shaping the permanent institutional constitution',
    idealFor: 'Industrialists, philanthropic patrons, and family office patriarchs shaping Asian commerce.',
    allocationLimit: 'Strictly Capped at 25 Founding Patrons',
    features: [
      'Permanent institutional recognition as Founding Patron on Forum Charter',
      'Seat on the Tiger Summit Global Advisory & Ethics Council',
      'Private Annual Dinner with the Founding Chairman, Ministers, and Jurists',
      'Unrestricted IBIC concierge introductions across all active bilateral corridors',
      'Lifetime Founding Fellow credentials across all future regional chapters (Dubai, India, AU)',
      '10 VIP Summit Platinum Credentials + 1 Full Banquet Table at Awards Gala Dinner'
    ]
  }
];

export const GOVERNANCE_LEADERS = [
  {
    name: 'Babu James',
    role: 'Founding Chairman',
    bio: 'Institutional visionary and business leader with extensive international governance and enterprise acumen. Convening senior leaders across ASEAN and global financial corridors to establish Tiger Summit as a high-trust, standalone institution.',
    institution: 'Tiger Summit Forum · Singapore'
  },
  {
    name: 'Independent Board of Governors',
    role: 'Fiduciary Oversight & Risk Committee',
    bio: 'Independent directors comprising senior jurists, former central bankers, and corporate audit specialists ensuring absolute fiduciary integrity, non-affiliation autonomy, and strict related-party safeguards.',
    institution: 'Singapore Incorporated Statutory Board'
  },
  {
    name: 'Chief Executive Officer',
    role: 'Executive Secretariat',
    bio: 'Professional executive director leading daily operations, program delivery, IBIC deal desk operations, and chapter expansion across Singapore, Malaysia, India, and the UAE.',
    institution: 'Tiger Summit Secretariat'
  },
  {
    name: 'Bilateral Chapter Councils',
    role: 'Corridor Chapter Leads',
    bio: 'Distinguished local business chairs in Kuala Lumpur, Mumbai, Dubai, and Sydney anchoring market intelligence, site visits, and trusted local introductions.',
    institution: 'Regional Chapter Desks'
  }
];

export const WHITEPAPERS_DATA: Whitepaper[] = [
  {
    id: 'wp-1',
    title: 'The 2027 ASEAN Cross-Border Investment Outlook: Capital Flows in an Era of Trade Realignment',
    code: 'TS-REP-2027-01',
    date: 'November 2026',
    category: 'Macroeconomics & Capital Mobility',
    summary: 'A 48-page institutional empirical report analyzing private equity, sovereign wealth deployment, and cross-border M&A volumes across Singapore, Malaysia, Indonesia, and Vietnam.',
    readTime: '18 min read',
    downloadSize: '3.4 MB PDF'
  },
  {
    id: 'wp-2',
    title: 'Johor-Singapore SEZ Playbook: Tax Harmonization, Cross-Grid Energy & High-Tech Supply Chains',
    code: 'TS-BRIEF-2027-04',
    date: 'October 2026',
    category: 'Bilateral Industrial Policy',
    summary: 'Practical operational guide for multinational manufacturing and data infrastructure companies leveraging the twin-corridor synergy between Jurong and Forest City/Iskandar.',
    readTime: '14 min read',
    downloadSize: '2.8 MB PDF'
  },
  {
    id: 'wp-3',
    title: 'Sovereign Wealth & GCC-Asia Linkages: Bridging Gulf Liquidity with Southeast Asian Growth Assets',
    code: 'TS-MEMO-2026-12',
    date: 'September 2026',
    category: 'Sovereign & Family Office Funds',
    summary: 'Strategic analysis of bilateral sovereign MOUs, Islamic debt capital markets, and cross-border family office co-investment structures.',
    readTime: '12 min read',
    downloadSize: '2.1 MB PDF'
  }
];
