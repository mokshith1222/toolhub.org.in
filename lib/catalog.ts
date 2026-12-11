export const SITE_URL = "https://toolhub.org.in";
export const SITE_ROOT_URL = "https://toolhub.org.in/";
export const OG_IMAGE_URL = "https://toolhub.org.in/og-image.png";
export const LOGO_URL = "https://toolhub.org.in/logo.png";

export interface CatalogTool {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  category:
    | "Travel & Fuel"
    | "Property & Land"
    | "Finance & Tax"
    | "Education & Exams"
    | "Writing & Productivity";
  tags: string[];
  badge: string;
  lastModified: string;
  external?: boolean;
}

export interface CatalogGuide {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  badgeColor: string;
  readTime: string;
  tags: string[];
  publishedDate: string;
  lastModified: string;
}

export const HOSTED_TOOLS: CatalogTool[] = [
  {
    slug: "fuel-cost-calculator",
    href: "/tools/fuel-cost-calculator",
    name: "Fuel Cost & Mileage Calculator",
    shortName: "Fuel Cost Calculator",
    description:
      "Calculate trip fuel expenses, total litres/kg/kWh needed, running cost per km, and monthly commute budgets for Petrol, Diesel, CNG, and EVs.",
    icon: "⛽",
    category: "Travel & Fuel",
    tags: ["Petrol / Diesel / CNG / EV", "Commute Budget", "Bill Split"],
    badge: "Popular Utility",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "land-area-converter",
    href: "/tools/land-area-converter",
    name: "Indian Land Area Converter",
    shortName: "Land Area Converter",
    description:
      "Convert Indian property and agricultural land units including Square Feet, Gaj, Guntha, Cent, Acre, Hectare, Ground, Ankanam, Kanal, Marla, Dismil, and Bigha.",
    icon: "📐",
    category: "Property & Land",
    tags: ["Guntha / Cent", "Bigha / Gaj", "Acre / Hectare"],
    badge: "Regional Tool",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "gst-calculator",
    href: "/tools/gst-calculator",
    name: "GST Calculator (India)",
    shortName: "GST Calculator",
    description:
      "Add or extract Indian GST (3%, 5%, 12%, 18%, 28% or custom) with instant CGST + SGST intra-state and IGST inter-state breakdowns.",
    icon: "🧾",
    category: "Finance & Tax",
    tags: ["Exclusive / Inclusive", "CGST + SGST", "IGST"],
    badge: "New Tool",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "loan-emi-calculator",
    href: "/tools/loan-emi-calculator",
    name: "Loan EMI Calculator (India)",
    shortName: "Loan EMI Calculator",
    description:
      "Calculate monthly EMI, total interest payable, and year-by-year repayment schedules for Home, Car, Bike, and Personal loans in ₹.",
    icon: "🏦",
    category: "Finance & Tax",
    tags: ["Home Loan", "Car Loan EMI", "Amortization"],
    badge: "New Tool",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "sip-calculator",
    href: "/tools/sip-calculator",
    name: "SIP & Step-Up SIP Calculator (India)",
    shortName: "SIP Calculator",
    description:
      "Project mutual fund SIP wealth, annual Step-Up gains, invested capital vs. returns, and year-by-year growth schedules in ₹.",
    icon: "📈",
    category: "Finance & Tax",
    tags: ["Mutual Fund SIP", "Step-Up SIP", "Wealth Growth"],
    badge: "New Tool",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "word-character-counter",
    href: "/tools/word-character-counter",
    name: "Word & Character Counter",
    shortName: "Word & Character Counter",
    description:
      "Count words, characters (with/without spaces), sentences, paragraphs, and reading/speaking time with SEO meta limits and one-click case conversion.",
    icon: "📝",
    category: "Writing & Productivity",
    tags: ["Words & Chars", "Reading Time", "Case Converter"],
    badge: "Available Now",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "cgpa-to-percentage",
    href: "/tools/cgpa-to-percentage",
    name: "University CGPA to Percentage Converter",
    shortName: "CGPA to Percentage",
    description:
      "Convert CGPA to Percentage using CBSE (×9.5), VTU, JNTU, Mumbai University, SPPU, and 10-point engineering scales plus marks percentage.",
    icon: "🎓",
    category: "Education & Exams",
    tags: ["CBSE / VTU / JNTU", "Mumbai Univ / SPPU", "Marks %"],
    badge: "New Tool",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "age-calculator",
    href: "/tools/age-calculator",
    name: "Age & Exam Cutoff Date Calculator",
    shortName: "Age Calculator",
    description:
      "Calculate exact chronological age in years, months, and days on any target or government exam cut-off date with leap-year accuracy.",
    icon: "📅",
    category: "Education & Exams",
    tags: ["Exam Cut-Off", "Years / Months / Days", "Birthday Countdown"],
    badge: "New Tool",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "speed-converter",
    href: "/tools/speed-converter",
    name: "Speed Unit Converter",
    shortName: "Speed Converter",
    description:
      "Convert speed values between km/h, mph, m/s, knots, ft/s, and Mach in real time with formulas, presets, and worked reference tables.",
    icon: "🔁",
    category: "Travel & Fuel",
    tags: ["km/h to mph", "m/s / Knots", "Formulas"],
    badge: "Available Now",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "speed-distance-time",
    href: "/tools/speed-distance-time",
    name: "Speed, Distance & Time Calculator",
    shortName: "Speed, Distance & Time",
    description:
      "Solve for average speed, travel distance, or journey time with hours/minutes/seconds inputs, metric conversions, and step-by-step math.",
    icon: "⏱️",
    category: "Travel & Fuel",
    tags: ["Travel Math", "Duration / Speed", "Kinematics"],
    badge: "Available Now",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
];

export const EXTERNAL_TOOLS: CatalogTool[] = [
  {
    slug: "gps-speedometer",
    href: "https://speedometer.toolhub.org.in",
    name: "Online GPS Speedometer",
    shortName: "GPS Speedometer",
    description:
      "Measure real-time travel speed in km/h or mph using browser GPS and device location services on our companion web app.",
    icon: "🚀",
    category: "Travel & Fuel",
    tags: ["GPS", "Live Velocity", "Companion App"],
    badge: "Companion App",
    lastModified: "2026-11-22T00:00:00.000Z",
    external: true,
  },
];

export const GUIDES: CatalogGuide[] = [
  {
    slug: "car-running-cost-per-km-india",
    href: "/guides/car-running-cost-per-km-india",
    title: "Car Running Cost Per KM in India: Formula, Mileage & Fuel Comparison",
    shortTitle: "Car Running Cost Per KM in India",
    description:
      "Learn the running cost formula, how to measure real-world mileage with the tank-to-tank method, and compare Petrol, Diesel, CNG, and EV costs.",
    badge: "Fuel Economics",
    badgeColor: "bg-blue-950 text-blue-300 border-blue-800/60",
    readTime: "7 min read",
    tags: ["Running Cost Formula", "Tank-to-Tank", "Petrol / Diesel / CNG / EV"],
    publishedDate: "2026-11-30T00:00:00.000Z",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "land-area-units-india-bigha-guntha-cent",
    href: "/guides/land-area-units-india-bigha-guntha-cent",
    title: "Indian Land Measurement Units: Bigha, Guntha, Cent, Ground & Acre Guide",
    shortTitle: "Indian Land Units Explained",
    description:
      "Understand state-wise Bigha, Katha, Biswa, Guntha, Cent, Ground, Ankanam, Kanal, and Marla values in Square Feet with revenue-record caveats.",
    badge: "New Guide",
    badgeColor: "bg-purple-950 text-purple-300 border-purple-800/60",
    readTime: "6 min read",
    tags: ["State Bigha Guide", "7/12 & Guntha", "South India Cent/Ground"],
    publishedDate: "2026-12-06T00:00:00.000Z",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "cgpa-to-percentage-india-vtu-jntu-cbse",
    href: "/guides/cgpa-to-percentage-india-vtu-jntu-cbse",
    title: "CGPA to Percentage Formulas in India: CBSE, VTU, JNTU & Mumbai Univ",
    shortTitle: "Indian CGPA Formulas Guide",
    description:
      "Compare official CGPA-to-percentage rules for CBSE (×9.5), VTU CBCS & 2021, JNTU R16–R22, Mumbai University, SPPU Pune, and Anna University.",
    badge: "Education Guide",
    badgeColor: "bg-indigo-950 text-indigo-300 border-indigo-800/60",
    readTime: "6 min read",
    tags: ["CBSE / VTU / JNTU", "Mumbai Univ / SPPU", "Reverse % Math"],
    publishedDate: "2026-12-06T00:00:00.000Z",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
  {
    slug: "petrol-cost-for-100-km",
    href: "/guides/petrol-cost-for-100-km",
    title: "How Much Petrol Will a 100 km Trip Cost? Formula, Mileage & Examples",
    shortTitle: "100 km Petrol Cost Guide",
    description:
      "Calculate petrol litres and cost in ₹ for a 100 km trip in India across bikes, scooters, hatchbacks, sedans, and SUVs.",
    badge: "Travel Math",
    badgeColor: "bg-green-950 text-green-300 border-green-800/60",
    readTime: "5 min read",
    tags: ["100 km Trip", "Two-Wheelers", "Cars"],
    publishedDate: "2026-11-23T00:00:00.000Z",
    lastModified: "2026-12-06T00:00:00.000Z",
  },
];

export const STATIC_ROUTES = [
  { path: "/", lastModified: "2026-12-11T00:00:00.000Z", changeFrequency: "weekly" as const, priority: 1.0, sitemapInclude: true },
  { path: "/tools", lastModified: "2026-12-11T00:00:00.000Z", changeFrequency: "weekly" as const, priority: 0.9, sitemapInclude: true },
  { path: "/guides", lastModified: "2026-12-11T00:00:00.000Z", changeFrequency: "weekly" as const, priority: 0.85, sitemapInclude: true },
  { path: "/about", lastModified: "2026-12-11T00:00:00.000Z", changeFrequency: "monthly" as const, priority: 0.7, sitemapInclude: true },
  { path: "/contact", lastModified: "2026-11-22T00:00:00.000Z", changeFrequency: "monthly" as const, priority: 0.6, sitemapInclude: false },
  { path: "/privacy-policy", lastModified: "2026-12-11T00:00:00.000Z", changeFrequency: "yearly" as const, priority: 0.4, sitemapInclude: false },
  { path: "/terms-of-service", lastModified: "2026-12-11T00:00:00.000Z", changeFrequency: "yearly" as const, priority: 0.4, sitemapInclude: false },
];
