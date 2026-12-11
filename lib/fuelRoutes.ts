import type { FaqEntry } from "@/components/FaqSection";

export interface FuelRouteSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  fromCity: string;
  toCity: string;
  distanceKm: number;
  corridorName: string;
  estimatedDriveHours: string;
  corridorNotes: string;
  workedTripTitle: string;
  workedTripBody: string;
  faqs: FaqEntry[];
}

export const FUEL_ROUTE_PAGES: FuelRouteSpec[] = [
  {
    slug: "bangalore-to-tirupati-fuel-cost",
    title: "Bangalore to Tirupati Fuel Cost Calculator (250 km)",
    metaTitle: "Bangalore to Tirupati Fuel Cost (250 km Split)",
    metaDescription:
      "Calculate petrol, diesel, CNG, and EV fuel cost for Bangalore to Tirupati (250 km via NH 75/NH 69). Compare vehicles and split bills cleanly on WhatsApp.",
    badge: "South India · 250 km",
    fromCity: "Bengaluru",
    toCity: "Tirupati",
    distanceKm: 250,
    corridorName: "NH 75 (via Hoskote–Kolar–Mulbagal) & NH 69 / NH 40 via Chittoor",
    estimatedDriveHours: "4.5 – 5.5 hours (one way)",
    corridorNotes:
      "A standard Bengaluru–Tirupati road trip covers roughly 250 km one way (500 km round trip via Kolar and Chittoor). Remember to keep FASTag balance active for NHAI toll plazas and account for ghat climbing gradients up Tirumala hills, which slightly lower uphill mileage on petrol/CNG vehicles.",
    workedTripTitle: "Illustrative 4-Person Weekend Group Split (Bengaluru–Tirupati)",
    workedTripBody:
      "Suppose 4 friends drive a petrol hatchback averaging 16 km/L over the 500 km round trip via Kolar and Chittoor at an illustrative ₹102/L. Total fuel needed = 500 ÷ 16 = 31.25 litres (₹3,187.50 total fuel, or ~₹796.88 per passenger excluding FASTag tolls and Tirumala hill parking).",
    faqs: [
      {
        question: "How much petrol is needed from Bangalore to Tirupati?",
        answerText:
          "Over 250 km one way, a petrol hatchback delivering 16 km/L consumes about 15.63 L (roughly ₹1,594 at ₹102/L), whereas a 50 km/L motorcycle needs 5.00 L (about ₹510).",
      },
      {
        question: "What is the Bangalore to Tirupati round trip distance and fuel cost?",
        answerText:
          "Enabling the Round Trip toggle doubles the 250 km highway distance to 500 km total, allowing you to split both onward and return fuel bills across carpool passengers.",
      },
      {
        question: "Are tolls included in this Bangalore to Tirupati calculator?",
        answerText:
          "No. This calculator covers direct fuel or EV battery-side energy cost. Add NH 75/NH 69 FASTag tolls and Tirumala hill parking charges separately.",
      },
      {
        question: "Can an electric car make Bangalore to Tirupati in one charge?",
        answerText:
          "Most 30–40 kWh Indian EVs cover 250 km highway distance comfortably at steady 80–90 km/h cruising, though climbing Tirumala or using full AC warrants a top-up near Chittoor or Tirupati city.",
      },
    ],
  },
  {
    slug: "bangalore-to-mysore-fuel-cost",
    title: "Bangalore to Mysore Fuel Cost Calculator (145 km)",
    metaTitle: "Bangalore to Mysore Fuel Cost (145 km Split)",
    metaDescription:
      "Calculate fuel cost for Bangalore to Mysore (145 km via NH 275 Expressway) across Petrol, Diesel, CNG, and EVs. Compute round trips and passenger splits.",
    badge: "Karnataka · 145 km",
    fromCity: "Bengaluru",
    toCity: "Mysuru",
    distanceKm: 145,
    corridorName: "NH 275 Bengaluru–Mysuru Access-Controlled Expressway",
    estimatedDriveHours: "2.0 – 2.5 hours (one way)",
    corridorNotes:
      "Following the NH 275 Expressway (Kengeri to Mysuru Ring Road), one-way travel averages 145 km (290 km return). Smooth expressway cruising typically yields higher mileage than city traffic unless driving over 100 km/h, where aerodynamic drag increases petrol and EV kWh consumption.",
    workedTripTitle: "Illustrative Weekend Expressway Cost (Bengaluru–Mysuru)",
    workedTripBody:
      "On a 290 km same-day return drive along NH 275 in a CNG sedan averaging 24 km/kg (illustrative ₹82/kg), total CNG consumption is ~12.08 kg costing ~₹990.83 total fuel (approx. ₹330.28 each across 3 travellers before expressway FASTag tolls).",
    faqs: [
      {
        question: "How much fuel cost does Bangalore to Mysore take by car?",
        answerText:
          "For 145 km one way at 16 km/L and ₹102/L petrol, one-way fuel cost is about ₹924 (9.06 L), or roughly ₹1,849 for a 290 km weekend round trip.",
      },
      {
        question: "Are two-wheelers allowed on the main Bengaluru–Mysuru Expressway?",
        answerText:
          "Two-wheelers and autos use the adjacent service roads or older highway stretches under expressway traffic rules rather than the access-controlled main carriageway.",
      },
      {
        question: "How much does CNG or EV cost for Bangalore to Mysore?",
        answerText:
          "Illustrative benchmarks (24 km/kg CNG at ₹82/kg or 7 km/kWh EV at ₹9/kWh) place 145 km fuel/energy around ₹495 for CNG and ~₹186 home-charged for EV.",
      },
      {
        question: "Can friends split the Bangalore to Mysore trip bill easily?",
        answerText:
          "Yes. Enter the number of passengers in the calculator above and tap Share on WhatsApp to send the per-person fuel share straight to your trip group.",
      },
    ],
  },
  {
    slug: "hyderabad-to-tirupati-fuel-cost",
    title: "Hyderabad to Tirupati Fuel Cost Calculator (560 km)",
    metaTitle: "Hyderabad to Tirupati Fuel Cost (560 km Split)",
    metaDescription:
      "Estimate fuel expenses for Hyderabad to Tirupati (560 km via Kurnool–Kadapa NH 40) across bike, car, CNG, and EV. Includes 2-way calculation & bill split.",
    badge: "Telangana–AP · 560 km",
    fromCity: "Hyderabad",
    toCity: "Tirupati",
    distanceKm: 560,
    corridorName: "NH 44 (Hyderabad–Kurnool) & NH 40 (Kurnool–Kadapa–Tirupati)",
    estimatedDriveHours: "9.0 – 10.5 hours (one way)",
    corridorNotes:
      "Covering roughly 560 km one way (1,120 km round trip via Kurnool and Kadapa), this long inter-state pilgrimage corridor requires planning fuel halts and FASTag budget alongside driver rest breaks.",
    workedTripTitle: "Illustrative Family SUV Diesel Estimate (Hyderabad–Tirupati)",
    workedTripBody:
      "Driving an SUV delivering 20 km/L diesel over 1,120 km round trip via Kurnool and Kadapa at an illustrative ₹88/L consumes 56.00 litres of diesel (~₹4,928.00 total fuel for both directions before NH 44/40 FASTag tolls and ORR charges).",
    faqs: [
      {
        question: "How many litres of petrol does Hyderabad to Tirupati take?",
        answerText:
          "Over 560 km one way, a petrol car achieving 16 km/L burns 35.00 L (approx. ₹3,570 at ₹102/L), while a diesel SUV at 20 km/L uses 28.00 L (approx. ₹2,464 at ₹88/L).",
      },
      {
        question: "Should I toggle Round Trip for a 2-day Hyderabad–Tirupati darshan trip?",
        answerText:
          "Yes — checking Round Trip calculates all 1,120 km in fuel quantity, INR expense, and per-passenger split before you leave Hyderabad.",
      },
      {
        question: "Is CNG available along the Hyderabad–Kurnool–Kadapa–Tirupati route?",
        answerText:
          "CNG stations exist near Hyderabad ORR, Kurnool, and major highway towns, though planning refuelling intervals is wise given smaller CNG tank ranges (180–240 km).",
      },
      {
        question: "Does this calculator count ORR and NH 44/40 highway tolls?",
        answerText:
          "No. Keep separate room for Hyderabad Outer Ring Road (ORR) and NH 44/NH 40 FASTag tolls when budgeting your total group contribution.",
      },
    ],
  },
  {
    slug: "hyderabad-to-vijayawada-fuel-cost",
    title: "Hyderabad to Vijayawada Fuel Cost Calculator (275 km)",
    metaTitle: "Hyderabad to Vijayawada Fuel Cost (275 km)",
    metaDescription:
      "Calculate Hyderabad to Vijayawada petrol, diesel, CNG, and EV fuel cost (275 km via NH 65) with per-km rates, round-trip budget, and WhatsApp bill split.",
    badge: "Telangana–AP · 275 km",
    fromCity: "Hyderabad",
    toCity: "Vijayawada",
    distanceKm: 275,
    corridorName: "NH 65 (via LB Nagar–Choutuppal–Suryapet–Nandigama)",
    estimatedDriveHours: "4.5 – 5.5 hours (one way)",
    corridorNotes:
      "Hyderabad to Vijayawada runs ~275 km along 4-laned NH 65 via Choutuppal and Suryapet. With consistent speeds and well-spaced fuel/EV charging hubs around Suryapet and Kodad, you can forecast fuel bills reliably.",
    workedTripTitle: "Illustrative One-Way Carpool Check (Hyderabad–Vijayawada NH 65)",
    workedTripBody:
      "At 275 km one way in a petrol sedan averaging 16 km/L (illustrative ₹102/L), total fuel required is 17.19 litres (₹1,753.13), which comes to ₹438.28 per seat when split across 4 passengers.",
    faqs: [
      {
        question: "How much petrol cost is needed from Hyderabad to Vijayawada?",
        answerText:
          "At 16 km/L and an illustrative ₹102/L petrol price, 275 km takes 17.19 L costing roughly ₹1,753 one way (or ₹3,506 round trip).",
      },
      {
        question: "What is the cost per km difference between Petrol and Diesel on NH 65?",
        answerText:
          "At illustrative benchmarks, 16 km/L Petrol (₹102/L) costs ₹6.38/km versus 20 km/L Diesel (₹88/L) at ₹4.40/km — saving nearly ₹544 one way on a 275 km drive.",
      },
      {
        question: "Can I enter city-adjusted Telangana or AP state petrol prices?",
        answerText:
          "Yes. Type your exact local petrol, diesel, or CNG pump rate in ₹ into the Fuel Price input to override the default illustration instantly.",
      },
      {
        question: "How many passengers can split the bill?",
        answerText:
          "Any integer passenger count (e.g., 2, 4, or 5 carpool travellers) automatically computes the exact Per Person Share in rupees.",
      },
    ],
  },
  {
    slug: "mumbai-to-pune-fuel-cost",
    title: "Mumbai to Pune Fuel Cost Calculator (150 km)",
    metaTitle: "Mumbai to Pune Fuel Cost (150 km Expressway)",
    metaDescription:
      "Calculate petrol, diesel, CNG, and EV fuel cost for Mumbai to Pune (150 km via Expressway) plus daily commute estimates and passenger fare splits in INR.",
    badge: "Maharashtra · 150 km",
    fromCity: "Mumbai",
    toCity: "Pune",
    distanceKm: 150,
    corridorName: "Yashwantrao Chavan Mumbai–Pune Expressway (NH 48)",
    estimatedDriveHours: "2.5 – 3.5 hours (one way)",
    corridorNotes:
      "Depending on your Mumbai starting suburb and Pune destination, road distance via the Mumbai–Pune Expressway averages 150 km one way (300 km return). Lonavala–Khandala ghat ascents noticeably reduce uphill fuel economy for heavily loaded cars.",
    workedTripTitle: "Illustrative 300 km Ghat & Expressway Return Trip (Mumbai–Pune)",
    workedTripBody:
      "A petrol car averaging 15 km/L across the 300 km return journey including Lonavala ghat climbs uses 20.00 litres of petrol (~₹2,040.00 at ₹102/L), or ₹510.00 per passenger in a 4-person cab/carpool before Expressway tolls.",
    faqs: [
      {
        question: "How much petrol is required from Mumbai to Pune?",
        answerText:
          "For 150 km at 15–16 km/L petrol economy, a car consumes around 9.38–10.00 litres costing roughly ₹956–₹1,020 one way at ₹102/L.",
      },
      {
        question: "Is CNG cheaper for a Mumbai–Pune round trip?",
        answerText:
          "Yes — at 24 km/kg CNG (₹82/kg), a 300 km Mumbai–Pune round trip burns roughly 12.50 kg costing ~₹1,025 total versus ~₹1,913 in a petrol car.",
      },
      {
        question: "Are two-wheelers allowed on the Mumbai–Pune Expressway?",
        answerText:
          "No. Two-wheelers and three-wheelers are prohibited on the Mumbai–Pune Expressway and must use the Old Mumbai–Pune Highway (NH 48).",
      },
      {
        question: "Are Lonavala Expressway tolls included?",
        answerText:
          "No. Fuel calculations exclude Expressway FASTag toll charges, which should be added on top of per-person trip splits.",
      },
    ],
  },
  {
    slug: "delhi-to-jaipur-fuel-cost",
    title: "Delhi to Jaipur Fuel Cost Calculator (280 km)",
    metaTitle: "Delhi to Jaipur Fuel Cost (280 km Highway)",
    metaDescription:
      "Calculate petrol, diesel, CNG, and EV cost for Delhi to Jaipur (280 km via NH 48 / Expressway) with round-trip budget and WhatsApp trip bill split.",
    badge: "NCR–Rajasthan · 280 km",
    fromCity: "New Delhi",
    toCity: "Jaipur",
    distanceKm: 280,
    corridorName: "NH 48 (Gurgaon–Behror–Kotputli) or Delhi–Dausa–Jaipur Expressway",
    estimatedDriveHours: "4.0 – 5.0 hours (one way)",
    corridorNotes:
      "Delhi to Jaipur covers ~280 km one way (560 km round trip) along NH 48 or the Sohna–Dausa NE-4 expressway alignment. High sustained cruising speeds on NE-4 reduce travel time but increase fuel burn past 100 km/h — adjust your mileage field accordingly.",
    workedTripTitle: "Illustrative Weekend Highway Drive (Delhi–Jaipur NE-4 / NH 48)",
    workedTripBody:
      "Covering 560 km round trip in a diesel car averaging 20 km/L (illustrative ₹88/L) requires 28.00 litres costing ₹2,464.00 total fuel (~₹4.40/km direct fuel cost before NE-4/NH 48 expressway tolls).",
    faqs: [
      {
        question: "What is the petrol cost from Delhi to Jaipur by car?",
        answerText:
          "Over 280 km one way, a petrol car at 16 km/L consumes 17.50 L. At an illustrative ₹95/L Delhi pump price, that equals roughly ₹1,663 one way (enter exact pump rate above).",
      },
      {
        question: "Can I adjust petrol price to Delhi vs Gurgaon or Rajasthan rates?",
        answerText:
          "Yes — edit the Fuel Price input to match Delhi, Haryana, or Jaipur state fuel prices for immediate updated INR totals.",
      },
      {
        question: "What does 120 km/h Expressway driving do to mileage?",
        answerText:
          "Aerodynamic drag increases sharply above 90–100 km/h, often dropping car economy by 10%–20% and shortening EV highway range; lowering your Mileage input captures this accurately.",
      },
      {
        question: "How do I share the Delhi–Jaipur split with my friends?",
        answerText:
          "Enter the number of passengers under Bill Split and click Share on WhatsApp to post the exact total fuel, distance, and per-person rupee figure cleanly.",
      },
    ],
  },
];

export function getFuelRouteBySlug(slug: string): FuelRouteSpec | undefined {
  return FUEL_ROUTE_PAGES.find((route) => route.slug === slug);
}
