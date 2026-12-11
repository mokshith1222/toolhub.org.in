import type { LandUnit } from "./calculators";

export interface RegionalLandSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge: string;
  regionLabel: string;
  fromUnit: LandUnit;
  toUnit: LandUnit;
  highlightUnits: LandUnit[];
  defaultInput: string;
  leadSummary: string;
  workedExampleTitle: string;
  workedExampleBody: string;
  localDocumentNote: string;
  legalCaveat: string;
  faqs: { question: string; answerText: string }[];
}

export const REGIONAL_LAND_QUANTITIES = [1, 2, 5, 10, 20, 50, 100];

export const REGIONAL_LAND_PAGES: RegionalLandSpec[] = [
  {
    slug: "bigha-to-sq-ft-uttar-pradesh",
    title: "Bigha to Sq Ft in Uttar Pradesh",
    metaTitle: "UP Bigha to Sq Ft Converter – 1 Bigha in Square Feet",
    metaDescription:
      "Convert Uttar Pradesh Pucca Bigha to Sq Ft, Gaj & Acres. 1 UP Pucca Bigha = 27,225 sq ft (3,025 sq yd). Includes pre-filled calculator & 1–100 table.",
    h1: "Uttar Pradesh Bigha to Square Feet Converter",
    badge: "Uttar Pradesh / North India",
    regionLabel: "Uttar Pradesh (Pucca Bigha Std)",
    fromUnit: "bigha_pucca",
    toUnit: "sqft",
    highlightUnits: ["sqft", "sqyd", "acre", "hectare"],
    defaultInput: "1",
    leadSummary:
      "In standard Uttar Pradesh Pucca Bigha measurements (also used across large parts of Rajasthan and Bihar), 1 Pucca Bigha equals 27,225 square feet (3,025 square yards / Gaj, or 5/8 Acre).",
    workedExampleTitle: "Worked UP Farmland Check: 2.5 Pucca Bigha Agricultural Holding",
    workedExampleBody:
      "Suppose an agricultural deed in Barabanki or Prayagraj quotes 2.5 Pucca Bighas. Multiply 2.5 × 27,225 sq ft = 68,062.5 sq ft (7,562.5 Gaj, or 1.5625 Acres). Dividing 68,062.5 by 1,07,639.10 gives ~0.6323 Hectares matching UP Bhulekh Khatauni entries.",
    localDocumentNote:
      "UP Khatauni and Bhulekh revenue records report statutory land holdings in Hectares; verify whether your tehsil follows the Pucca Bigha (27,225 sq ft) or a local Kachcha Bigha convention before signing.",
    legalCaveat:
      "Traditional Kachcha Bigha in specific districts of Western UP or Haryana can be 1/3rd or smaller fractions of a Pucca Bigha. Always confirm district survey units with the local Lekhpal or Tehsil.",
    faqs: [
      {
        question: "How many square feet is 1 Bigha in Uttar Pradesh?",
        answerText:
          "1 standard UP Pucca Bigha equals 27,225 square feet, which is 3,025 square yards (Gaj) or 0.625 Acre (5/8 Acre).",
      },
      {
        question: "How many Gaj is 1 Pucca Bigha in UP?",
        answerText:
          "1 standard UP Pucca Bigha equals 3,025 Square Yards (Gaj), since 1 Gaj equals 9 square feet (27,225 ÷ 9 = 3,025).",
      },
      {
        question: "How many Bigha make 1 Acre in Uttar Pradesh?",
        answerText:
          "Since 1 Acre = 43,560 sq ft and 1 Pucca Bigha = 27,225 sq ft, 1 Acre equals 1.6 Pucca Bighas.",
      },
    ],
  },
  {
    slug: "bigha-to-sq-ft-west-bengal",
    title: "Bigha to Sq Ft in West Bengal",
    metaTitle: "West Bengal Bigha to Sq Ft – 1 Bigha = 14,400 Sq Ft",
    metaDescription:
      "Convert West Bengal & Assam Bigha to Sq Ft, Katha, Dismil & Acres. 1 WB Bigha = 14,400 sq ft (20 Kathas). Includes instant calculator & 1–100 table.",
    h1: "West Bengal Bigha to Square Feet Converter",
    badge: "West Bengal / Assam / Tripura",
    regionLabel: "West Bengal & Assam Standard",
    fromUnit: "bigha_wb",
    toUnit: "sqft",
    highlightUnits: ["sqft", "katha_wb", "cent", "acre"],
    defaultInput: "1",
    leadSummary:
      "Across West Bengal and Assam, 1 standardized Bigha equals 14,400 square feet, subdivided into 20 Kathas (720 sq ft per Katha) or 33.0578 Dismil (Cents).",
    workedExampleTitle: "Worked Bengal Plot Example: 1 Bigha 5 Katha Land Parcel",
    workedExampleBody:
      "In districts around Kolkata, Howrah, or Siliguri, 1 Bigha + 5 Kathas equals 25 Kathas total. Multiplying 25 × 720 sq ft gives 18,000 sq ft (1.25 West Bengal Bighas, or ~41.32 Dismil / Decimals on a Banglarbhumi Khatian extract).",
    localDocumentNote:
      "Banglarbhumi Khatian and Parcha extracts record plots in Acres and Decimals (1 Acre = 100 Decimals/Dismil = 3.025 West Bengal Bighas).",
    legalCaveat:
      "While 14,400 sq ft (20 Katha × 720 sq ft) is standard across Kolkata and West Bengal, verify old Zamindari deeds in border districts against statutory Acre/Decimal figures.",
    faqs: [
      {
        question: "How many square feet is 1 Bigha in West Bengal?",
        answerText:
          "1 West Bengal Bigha equals 14,400 square feet (1,600 square yards or approx. 1,337.80 square meters).",
      },
      {
        question: "How many Katha and Decimal equal 1 Bigha in West Bengal?",
        answerText:
          "1 West Bengal Bigha equals 20 Kathas (each Katha = 720 sq ft) and approximately 33.06 Decimals / Cents.",
      },
      {
        question: "Why is UP Bigha larger than West Bengal Bigha?",
        answerText:
          "Because Bigha originated as a historical regional survey chain: standard UP Pucca Bigha measures 27,225 sq ft, whereas West Bengal fixed 1 Bigha at 14,400 sq ft (20 Kathas of 720 sq ft each).",
      },
    ],
  },
  {
    slug: "vigha-to-sq-ft-gujarat",
    title: "Vigha to Sq Ft in Gujarat",
    metaTitle: "Gujarat Vigha to Sq Ft Converter – 1 Vigha in Guntha",
    metaDescription:
      "Convert Gujarat Vigha (Bigha) to Sq Ft, Guntha & Acres. Standard Gujarat Vigha = 17,424 sq ft (16 Gunthas). Includes instant table & calculator.",
    h1: "Gujarat Vigha (Bigha) to Square Feet Converter",
    badge: "Gujarat",
    regionLabel: "Gujarat Standard (16 Guntha)",
    fromUnit: "bigha_gj",
    toUnit: "sqft",
    highlightUnits: ["sqft", "guntha", "acre", "hectare"],
    defaultInput: "1",
    leadSummary:
      "In the standard 16-Guntha convention widely used in Gujarat, 1 Vigha equals 17,424 square feet (16 Gunthas × 1,089 sq ft, or exactly 0.40 Acre / 2/5 Acre).",
    workedExampleTitle: "Worked Gujarat Revenue Check: 3 Vigha Farm Plot (48 Guntha)",
    workedExampleBody:
      "For an agricultural plot measuring 3 standard Gujarat Vighas near Vadodara or Anand, 3 × 16 Gunthas = 48 Gunthas = 52,272 sq ft (1.20 Acres or ~4,856.23 sq m on AnyROR 7/12 records).",
    localDocumentNote:
      "AnyROR 7/12 and 8A extracts in Gujarat report official rural land area in Hectare-Are-Sq Meter; 1 Hectare equals approximately 6.178 standard 16-Guntha Vighas.",
    legalCaveat:
      "Some Saurashtra and Kutch regions historically used larger or smaller local Vigha subdivisions (e.g., 24-Guntha Vigha). Verify the exact Guntha/Sq Meter figure on your AnyROR 7/12 extract.",
    faqs: [
      {
        question: "How many Gunthas make 1 Vigha in Gujarat?",
        answerText:
          "Under the standard Gujarat convention, 1 Vigha equals 16 Gunthas (16 × 1,089 = 17,424 sq ft, or 0.40 Acre).",
      },
      {
        question: "How many Vighas equal 1 Acre in Gujarat?",
        answerText:
          "At 17,424 sq ft per Vigha (16 Gunthas), 1 Acre (40 Gunthas) equals exactly 2.5 Gujarat Vighas.",
      },
      {
        question: "How do I convert Hectare on a Gujarat 7/12 to Vigha?",
        answerText:
          "Multiply Hectares by 6.1776 (for standard 16-Guntha Vighas), or enter Hectares directly in the calculator above to see Sq Ft, Guntha, and Vigha simultaneously.",
      },
    ],
  },
  {
    slug: "guntha-to-sq-ft-maharashtra",
    title: "Guntha to Sq Ft in Maharashtra & Karnataka",
    metaTitle: "Guntha to Sq Ft Converter – 1 Guntha = 1,089 Sq Ft",
    metaDescription:
      "Convert Guntha (Gunta) to Sq Ft, Sq Meters, Acre & Hectare. 1 Guntha = 1,089 sq ft (40 Guntha = 1 Acre). Ideal for Maharashtra 7/12 & Karnataka plots.",
    h1: "Guntha (Gunta) to Square Feet Converter",
    badge: "Maharashtra / Karnataka / Telangana",
    regionLabel: "Deccan & West India Standard",
    fromUnit: "guntha",
    toUnit: "sqft",
    highlightUnits: ["sqft", "sqm", "acre", "hectare"],
    defaultInput: "1",
    leadSummary:
      "1 Guntha (or Gunta) equals exactly 1,089 square feet (a 33 ft × 33 ft square, 121 sq yd, or ~101.17 sq m). Exactly 40 Gunthas make 1 Acre (43,560 sq ft).",
    workedExampleTitle: "Worked Pune / Satara Plot Example: 3.5 Guntha Residential NA Plot",
    workedExampleBody:
      "A 3.5-Guntha NA plot around Pune or Kolhapur measures 3.5 × 1,089 = 3,811.5 sq ft (~354.10 sq m). On a Maharashtra Satbara (7/12) extract printed in Hectare-Are, this reads as ~0.0354 Hectares (3.54 Ares).",
    localDocumentNote:
      "On Maharashtra 7/12 (Satbara) and Karnataka RTC Pahani extracts, survey areas are printed in Hectare-Are (`He.Are`); 1 Are = 100 sq m ≈ 1,076.39 sq ft (very close to, though 1.17% smaller than, 1 Guntha = 101.17 sq m).",
    legalCaveat:
      "Never treat 1 Are (100 sq m) and 1 Guntha (101.17 sq m) as identical on large subdivisions—over 100 Ares (1 Hectare), the difference equals ~1.16 Gunthas (~1,263 sq ft).",
    faqs: [
      {
        question: "How many square feet is 1 Guntha in Maharashtra and Pune?",
        answerText:
          "1 Guntha equals exactly 1,089 square feet (33 ft × 33 ft), or approximately 101.17 square meters.",
      },
      {
        question: "Is 1 Are on a 7/12 Satbara equal to 1 Guntha?",
        answerText:
          "Almost, but slightly smaller: 1 Are is 100 sq m (1,076.39 sq ft), whereas 1 Guntha is 101.17 sq m (1,089 sq ft)—a difference of ~12.61 sq ft per unit.",
      },
      {
        question: "How many Gunthas equal 1 Acre?",
        answerText: "1 Acre equals exactly 40 Gunthas (40 × 1,089 = 43,560 sq ft).",
      },
    ],
  },
  {
    slug: "cent-to-sq-ft-kerala-tamil-nadu",
    title: "Cent to Sq Ft in Kerala, Tamil Nadu & AP",
    metaTitle: "Cent to Sq Ft Converter – 1 Cent = 435.6 Square Feet",
    metaDescription:
      "Convert Cent (Dismil) to Sq Ft, Grounds, Acres & Sq Meters. 1 Cent = 435.6 sq ft (100 Cents = 1 Acre). Built for Kerala, Tamil Nadu & AP plots.",
    h1: "Cent (and Dismil) to Square Feet Converter",
    badge: "Kerala / Tamil Nadu / AP / KA",
    regionLabel: "South India & Dismil Standard",
    fromUnit: "cent",
    toUnit: "sqft",
    highlightUnits: ["sqft", "sqm", "ground", "acre"],
    defaultInput: "10",
    leadSummary:
      "1 Cent equals 1/100th of an Acre—exactly 435.6 square feet (48.4 square yards or ~40.47 square meters). The identical unit is called Dismil or Decimal in East India.",
    workedExampleTitle: "Worked Kerala / Coimbatore House Plot: 7.5 Cents",
    workedExampleBody:
      "A 7.5-Cent house plot in Kochi, Thrissur, or Coimbatore equals 7.5 × 435.6 = 3,267 sq ft (363 sq yd or ~303.51 sq m = 3.035 Ares on Kerala Thandapper deeds).",
    localDocumentNote:
      "Residential plots across Kerala and Tamil Nadu are frequently quoted in Cents (e.g., 5 Cents = 2,178 sq ft, 10 Cents = 4,356 sq ft) alongside official Ares/Sq Meters on Patta and Thandapper deeds.",
    legalCaveat:
      "Plot usability depends on setback and FSI/FAR rules from your local municipality or panchayat, not raw Cent area alone.",
    faqs: [
      {
        question: "How many square feet is 1 Cent of land?",
        answerText:
          "1 Cent equals exactly 435.6 square feet (about 40.47 square meters). A 5-Cent residential plot measures 2,178 sq ft.",
      },
      {
        question: "How many Cents equal 1 Ground in Tamil Nadu?",
        answerText:
          "Since 1 Ground = 2,400 sq ft and 1 Cent = 435.6 sq ft, 1 Ground equals approximately 5.51 Cents.",
      },
      {
        question: "How many Cents equal 1 Guntha?",
        answerText: "1 Guntha (1,089 sq ft) equals exactly 2.5 Cents (2.5 × 435.6 = 1,089 sq ft).",
      },
    ],
  },
  {
    slug: "ground-to-sq-ft-tamil-nadu",
    title: "Ground to Sq Ft in Chennai & Tamil Nadu",
    metaTitle: "Ground to Sq Ft Converter – 1 Ground = 2,400 Sq Ft",
    metaDescription:
      "Convert Tamil Nadu Grounds to Sq Ft, Cents, Acres & Sq Meters. 1 Ground = 2,400 sq ft (40 × 60 plot = ~5.51 Cents). Includes 1–100 conversion table.",
    h1: "Ground to Square Feet Converter (Tamil Nadu)",
    badge: "Chennai / Tamil Nadu",
    regionLabel: "Tamil Nadu Urban Standard",
    fromUnit: "ground",
    toUnit: "sqft",
    highlightUnits: ["sqft", "cent", "sqm", "acre"],
    defaultInput: "1",
    leadSummary:
      "In Chennai and urban Tamil Nadu real estate, 1 Ground equals exactly 2,400 square feet—typically laid out as a 40 ft × 60 ft rectangular house plot (~5.51 Cents or 222.97 sq m).",
    workedExampleTitle: "Worked Chennai Layout Check: 1.5 Grounds Corner Plot",
    workedExampleBody:
      "A 1.5-Ground plot (60 ft × 60 ft) in Velachery or Anna Nagar measures 1.5 × 2,400 = 3,600 sq ft, equal to ~8.264 Cents or 334.45 sq m on CMDA layout drawings.",
    localDocumentNote:
      "CMDA approvals, EC records, and Tamil Nadu Patta/Chitta transfers express official site area in Square Meters or Hectares/Ares (2,400 sq ft ≈ 222.97 sq m).",
    legalCaveat:
      "Always verify undivided share (UDS) separately from Ground plot area when buying flats in Chennai.",
    faqs: [
      {
        question: "How many square feet is 1 Ground?",
        answerText: "1 Ground equals 2,400 square feet (approx. 222.97 square meters or 266.67 sq yd).",
      },
      {
        question: "What are the dimensions of a 1 Ground plot?",
        answerText: "A standard 1 Ground plot commonly measures 40 ft width × 60 ft depth = 2,400 sq ft.",
      },
      {
        question: "How many Grounds equal 1 Acre?",
        answerText: "1 Acre (43,560 sq ft) equals 18.15 Grounds (43,560 ÷ 2,400 = 18.15).",
      },
    ],
  },
  {
    slug: "ankanam-to-sq-ft-andhra-pradesh",
    title: "Ankanam to Sq Ft in Andhra Pradesh",
    metaTitle: "Ankanam to Sq Ft Converter – 1 Ankanam = 72 Sq Ft",
    metaDescription:
      "Convert Ankanam to Square Feet, Cents, Square Yards & Acres. Standard Nellore/Tirupati 1 Ankanam = 72 sq ft (60.5 Ankanams ≈ 10 Cents). Includes chart.",
    h1: "Ankanam to Square Feet Converter (AP & Telangana)",
    badge: "Andhra Pradesh / Telangana",
    regionLabel: "Nellore / Tirupati Standard (72 sq ft)",
    fromUnit: "ankanam",
    toUnit: "sqft",
    highlightUnits: ["sqft", "cent", "sqyd", "acre"],
    defaultInput: "10",
    leadSummary:
      "Under the widely used Nellore, Tirupati, and Chittoor standard in Andhra Pradesh, 1 Ankanam equals 72 square feet (8 square yards / Gaj, or 6.689 sq m).",
    workedExampleTitle: "Worked Tirupati / Nellore Example: 30 Ankanam House Plot",
    workedExampleBody:
      "A 30-Ankanam residential site (36 ft × 60 ft) in Tirupati or Nellore equals 30 × 72 = 2,160 sq ft (240 sq yd / Gaj), or ~4.959 Cents (just under 5 Cents).",
    localDocumentNote:
      "Plot buyers in Nellore and Tirupati commonly compare Ankanam prices against Cents (1 Cent = 435.6 sq ft = 6.05 Ankanams).",
    legalCaveat:
      "Certain rural parts of Andhra Pradesh or border zones historically define a local Ankanam differently (e.g., 36 sq ft). Always verify the Square Yards / Square Meters column on the AP Registration IGRS document.",
    faqs: [
      {
        question: "How many square feet is 1 Ankanam?",
        answerText: "Under the Nellore and Tirupati standard, 1 Ankanam equals 72 square feet (8 square yards).",
      },
      {
        question: "How many Ankanams make 1 Cent?",
        answerText: "Since 1 Cent = 435.6 sq ft and 1 Ankanam = 72 sq ft, 1 Cent equals 6.05 Ankanams.",
      },
      {
        question: "How many Ankanams equal 1 Acre?",
        answerText: "1 Acre (43,560 sq ft) equals 605 Ankanams at 72 sq ft per Ankanam.",
      },
    ],
  },
  {
    slug: "kanal-to-marla-sq-ft-punjab-haryana",
    title: "Kanal & Marla to Sq Ft in Punjab & Haryana",
    metaTitle: "Kanal & Marla to Sq Ft Converter – 1 Kanal = 20 Marla",
    metaDescription:
      "Convert Kanal and Marla to Square Feet, Gaj, Acres & Hectares for Punjab, Haryana, HP & J&K. 1 Kanal = 5,445 sq ft (20 Marlas; 8 Kanals = 1 Acre).",
    h1: "Kanal & Marla to Square Feet Converter",
    badge: "Punjab / Haryana / J&K / HP",
    regionLabel: "North-West India Standard",
    fromUnit: "kanal",
    toUnit: "marla",
    highlightUnits: ["marla", "sqft", "sqyd", "acre"],
    defaultInput: "1",
    leadSummary:
      "In standardized Jamabandi revenue settlements across Punjab, Haryana, Himachal Pradesh, and Jammu & Kashmir, 1 Kanal equals 5,445 square feet (20 Marlas of 272.25 sq ft each, or 605 sq yd / Gaj).",
    workedExampleTitle: "Worked Mohali / Ludhiana Example: 1 Kanal Residential Kothi",
    workedExampleBody:
      "One full Kanal measures 20 Marlas = 605 sq yd (Gaj) = 5,445 sq ft (~505.86 sq m). Half of that—10 Marlas—equals 2,722.5 sq ft (302.5 Gaj).",
    localDocumentNote:
      "Jamabandi Fard records show agricultural holdings in Kanal-Marla (8 Kanals = 160 Marlas = 1 Acre / Killa).",
    legalCaveat:
      "In some older urban residential layouts in Chandigarh/Haryana, developers quote plot sizes directly in Square Yards (Marla plots rounded to 225 or 250 sq ft in older custom layouts). Verify against registered Square Yards.",
    faqs: [
      {
        question: "How many square feet and Marlas make 1 Kanal?",
        answerText:
          "1 standard Kanal equals 20 Marlas, 5,445 square feet, or 605 square yards (Gaj). 1 Marla equals 272.25 sq ft (30.25 sq yd).",
      },
      {
        question: "How many Kanals equal 1 Acre (Killa)?",
        answerText: "1 Acre equals exactly 8 Kanals (8 × 5,445 = 43,560 sq ft) or 160 Marlas.",
      },
      {
        question: "How many Gaj is a 10 Marla plot?",
        answerText: "At standard settlement measurement (1 Marla = 30.25 sq yd), 10 Marlas equal 302.5 Gaj (2,722.5 sq ft).",
      },
    ],
  },
  {
    slug: "katha-to-sq-ft-west-bengal-assam",
    title: "Katha to Sq Ft in West Bengal & Assam",
    metaTitle: "Katha to Sq Ft Converter – 1 WB Katha = 720 Sq Ft",
    metaDescription:
      "Convert West Bengal & Assam Katha to Square Feet, Bigha, Dismil & Acres. 1 WB Katha = 720 sq ft (20 Katha = 1 WB Bigha). Includes quick conversion chart.",
    h1: "Katha to Square Feet Converter (West Bengal & Assam)",
    badge: "West Bengal / Assam",
    regionLabel: "Eastern India (720 sq ft Std)",
    fromUnit: "katha_wb",
    toUnit: "sqft",
    highlightUnits: ["sqft", "bigha_wb", "cent", "acre"],
    defaultInput: "1",
    leadSummary:
      "In West Bengal and Assam, 1 Katha equals 720 square feet (80 square yards or ~66.89 square meters), and 20 Kathas make 1 local Bigha (14,400 sq ft).",
    workedExampleTitle: "Worked Kolkata / Guwahati Example: 4 Katha Urban Plot",
    workedExampleBody:
      "A 4-Katha residential plot in Salt Lake, Rajarhat, or Guwahati measures 4 × 720 = 2,880 sq ft (320 sq yd), which equals ~6.612 Decimals/Dismil.",
    localDocumentNote:
      "For residential plots in Kolkata, Howrah, and Guwahati, buyers regularly convert Kathas to Decimals (1 Katha ≈ 1.6529 Dismil/Cent) and Square Feet.",
    legalCaveat:
      "Note that Bihar and Jharkhand frequently use a larger Katha (~1,361.25 sq ft under the 27,225 sq ft Bigha ÷ 20 system). This page specifically uses the West Bengal/Assam 720 sq ft standard.",
    faqs: [
      {
        question: "How many square feet is 1 Katha in West Bengal?",
        answerText: "1 West Bengal / Assam Katha equals 720 square feet (80 sq yd or ~66.89 sq m).",
      },
      {
        question: "Is Bihar Katha the same as West Bengal Katha?",
        answerText:
          "No. In Bihar, 1 standard Katha is commonly 1,361.25 sq ft (1/20th of a 27,225 sq ft Pucca Bigha), whereas West Bengal Katha is 720 sq ft.",
      },
      {
        question: "How many Kathas equal 1 Acre in West Bengal?",
        answerText: "1 Acre (43,560 sq ft) equals 60.5 West Bengal Kathas (43,560 ÷ 720).",
      },
    ],
  },
  {
    slug: "acre-to-guntha-cent-sq-ft-india",
    title: "Acre to Guntha, Cent & Sq Ft in India",
    metaTitle: "Acre Converter India – 1 Acre in Sq Ft, Guntha & Cent",
    metaDescription:
      "Convert Acres to Square Feet, Guntha, Cent, Gaj, Hectare & Bigha across India. 1 Acre = 43,560 sq ft = 40 Guntha = 100 Cents = 4,840 Gaj.",
    h1: "Acre to Sq Ft, Guntha & Cent Converter",
    badge: "Pan-India Agricultural & Plot Std",
    regionLabel: "Pan-India Standardized Acre",
    fromUnit: "acre",
    toUnit: "sqft",
    highlightUnits: ["sqft", "guntha", "cent", "hectare"],
    defaultInput: "1",
    leadSummary:
      "An Acre is standardized nationwide at 43,560 square feet (4,840 square yards / Gaj or ~4,046.86 square meters). It divides neatly into exactly 40 Gunthas or 100 Cents (Dismil).",
    workedExampleTitle: "Worked Pan-India Comparison: Splitting a 2 Acre Parcel",
    workedExampleBody:
      "A 2-Acre parcel equals 87,120 sq ft nationwide—translating to 80 Gunthas in Maharashtra, 200 Cents in Kerala/AP, 16 Kanals in Punjab, or ~0.8094 Hectares on revenue abstracts.",
    localDocumentNote:
      "Because an Acre never changes between Indian states, it serves as the cleanest universal bridge when comparing plots across regional units like Bigha, Kanal, Ground, or Guntha.",
    legalCaveat:
      "In official Hectare-based revenue records, 1 Hectare equals ~2.47105 Acres (never 2.5 exact Acres).",
    faqs: [
      {
        question: "How many square feet, Gunthas, and Cents are in 1 Acre?",
        answerText:
          "1 Acre equals 43,560 square feet, 40 Gunthas, 100 Cents (or Dismil), 4,840 Square Yards (Gaj), and 8 Kanals.",
      },
      {
        question: "How many Hectares equal 1 Acre?",
        answerText: "1 Acre equals approximately 0.404686 Hectare (4,046.86 square meters).",
      },
      {
        question: "How many Acres is a 10,000 sq ft plot?",
        answerText: "10,000 sq ft equals 0.2296 Acre (about 22.96 Cents or 9.18 Gunthas).",
      },
    ],
  },
  {
    slug: "gaj-to-sq-ft-delhi-ncr-north-india",
    title: "Gaj (Square Yard) to Sq Ft Converter",
    metaTitle: "Gaj to Sq Ft Converter – 1 Gaj = 9 Square Feet (India)",
    metaDescription:
      "Convert Gaj (Square Yards) to Sq Ft, Sq Meters & Acres. 1 Gaj = 9 sq ft (100 Gaj = 900 sq ft). Built for Delhi NCR, Noida, Gurgaon & North India.",
    h1: "Gaj (Square Yard) to Square Feet Converter",
    badge: "Delhi NCR / Haryana / UP / Punjab",
    regionLabel: "North India Residential Plot Standard",
    fromUnit: "sqyd",
    toUnit: "sqft",
    highlightUnits: ["sqft", "sqm", "acre", "guntha"],
    defaultInput: "100",
    leadSummary:
      "Across Delhi NCR, Noida, Gurgaon, Haryana, Punjab, and Rajasthan residential colonies, 1 Gaj equals 1 Square Yard—exactly 9 square feet (e.g., a 100 Gaj plot measures 900 sq ft, and a 200 Gaj plot measures 1,800 sq ft).",
    workedExampleTitle: "Worked Delhi NCR Builder-Floor Check: 150 Gaj vs 200 Gaj",
    workedExampleBody:
      "In Rohini, Dwarka, or Gurugram builder-floor colonies, a 150 Gaj plot equals 1,350 sq ft (~125.42 sq m) and a 200 Gaj plot equals 1,800 sq ft (~167.23 sq m).",
    localDocumentNote:
      "Residential sale deeds and RERA registry quotes convert Gaj to Square Meters at 1 Gaj = 0.836127 sq m (e.g., 100 Gaj = 83.61 sq m).",
    legalCaveat:
      "Built-up floor area vs. ground plot area can differ when multiple floors are constructed on a 100 Gaj or 200 Gaj plot.",
    faqs: [
      {
        question: "How many square feet is a 100 Gaj plot?",
        answerText:
          "1 Gaj equals 9 square feet, so a 100 Gaj plot equals 900 square feet (typically 20 ft × 45 ft or 18 ft × 50 ft) and ~83.61 square meters.",
      },
      {
        question: "Is 1 Gaj always equal to 1 Square Yard?",
        answerText: "Yes, in Indian real estate and plot sales, 1 Gaj equals 1 Square Yard (3 ft × 3 ft = 9 sq ft).",
      },
      {
        question: "How many Gaj are in 1 Acre?",
        answerText: "1 Acre equals 4,840 Gaj (Square Yards).",
      },
    ],
  },
  {
    slug: "hectare-to-acre-guntha-india",
    title: "Hectare to Acre, Guntha & Sq Ft in India",
    metaTitle: "Hectare to Acre Converter – 1 Hectare = 2.47 Acres",
    metaDescription:
      "Convert Hectares on 7/12 extracts & revenue records to Acres, Guntha, Cent, Bigha & Sq Ft. 1 Hectare = 10,000 sq m = 2.471 Acres = 98.84 Gunthas.",
    h1: "Hectare to Acre, Guntha & Square Feet Converter",
    badge: "Government Land & 7/12 Extracts",
    regionLabel: "DILRMP / Statutory Metric Standard",
    fromUnit: "hectare",
    toUnit: "acre",
    highlightUnits: ["acre", "guntha", "sqft", "sqm"],
    defaultInput: "1",
    leadSummary:
      "1 Hectare is the metric base unit used on statutory Indian land records (7/12 Satbara, Khatauni, RTC, Patta). It equals 10,000 square meters, 1,07,639.10 square feet, ~2.47105 Acres, or ~98.842 Gunthas.",
    workedExampleTitle: "Worked 7/12 Revenue Extract Check: Reading `1.25.00 Ha` (He.Are)",
    workedExampleBody:
      "An extract reading 1.25 Hectares equals 12,500 sq m = 1,34,548.88 sq ft, which converts to ~3.0888 Acres or ~123.55 Gunthas (~308.88 Cents).",
    localDocumentNote:
      "Because state records divide Hectares into 100 Ares (where 1 Are = 100 sq m ≈ 1,076.39 sq ft), enter decimal Hectares directly (e.g., 0.40 ha for 40 Are) to read exact Acres, Gunthas, and Sq Ft.",
    legalCaveat:
      "Never round 1 Hectare to '2.5 Acres' or '100 Gunthas' during legal valuation—the true metric equivalent is 2.471 Acres (98.842 Gunthas).",
    faqs: [
      {
        question: "How many Acres and Gunthas equal 1 Hectare?",
        answerText:
          "1 Hectare equals approximately 2.47105 Acres, 98.842 Gunthas, 247.105 Cents, or 1,07,639.10 square feet.",
      },
      {
        question: "How many square feet is 0.40 Hectare (40 Are) on a 7/12 extract?",
        answerText:
          "0.40 Hectare equals 4,000 sq m, or 43,055.64 square feet—which is 39.537 Gunthas (approx. 0.9884 Acre).",
      },
      {
        question: "How many Pucca Bighas equal 1 Hectare?",
        answerText:
          "At 27,225 sq ft per UP/Rajasthan Pucca Bigha, 1 Hectare equals approximately 3.9537 Pucca Bighas.",
      },
    ],
  },
];

export function getRegionalLandSpec(slug: string): RegionalLandSpec | undefined {
  return REGIONAL_LAND_PAGES.find((p) => p.slug === slug);
}
