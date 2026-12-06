import type { FaqEntry } from "@/components/FaqSection";
import type { CgpaSchemeId } from "@/lib/calculators";

export interface CgpaUniversitySpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  shortName: string;
  schemeId: CgpaSchemeId;
  officialRuleSummary: string;
  circularGuidance: string;
  heroSummary: string;
  sampleCgpas: number[];
  faqs: FaqEntry[];
}

export const CGPA_UNIVERSITY_PAGES: CgpaUniversitySpec[] = [
  {
    slug: "cbse",
    title: "CBSE CGPA to Percentage Converter",
    metaTitle: "CBSE CGPA to Percentage Calculator (× 9.5)",
    metaDescription:
      "Convert CBSE Class 10 and Class 12 CGPA to Percentage using the official × 9.5 multiplier, reverse % to CGPA mode, and complete grade reference chart.",
    badge: "National Board · ×9.5",
    shortName: "CBSE (×9.5)",
    schemeId: "cbse",
    officialRuleSummary: "Percentage = CGPA × 9.5 · Subject Indicative Marks = Grade Point × 9.5",
    circularGuidance:
      "Under CBSE's Class X grading system, the indicative overall percentage is calculated by multiplying the overall CGPA by 9.5 (and subject-wise indicative marks by multiplying individual Grade Points by 9.5). A perfect 10.0 CGPA corresponds to an indicative 95% ceiling rather than 100%.",
    heroSummary:
      "Instantly convert CBSE Class 10 CGPA to indicative percentage marks using the official 9.5 multiplier, switch to reverse percentage-to-CGPA mode, and inspect grade point tables.",
    sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.2, 8.5, 9.0, 9.5, 10.0],
    faqs: [
      {
        question: "Why does CBSE use 9.5 to convert CGPA to percentage?",
        answerText:
          "CBSE analyzed the average marks scored by candidates achieving grades between A1 and A2 across board examinations and established 9.5 as the uniform indicative equivalence factor.",
      },
      {
        question: "What is 9.2 CGPA in percentage in CBSE?",
        answerText:
          "Using the official CBSE factor, 9.2 × 9.5 = 87.40%. Similarly, 8.5 CGPA equals 80.75% and 10.0 CGPA equals 95.00%.",
      },
      {
        question: "Can 97% be converted back to CBSE CGPA above 10?",
        answerText:
          "No. Because CBSE caps its indicative CGPA formula at 10 × 9.5 = 95%, numeric percentages above 95% fall at or above the 10-point CGPA ceiling.",
      },
      {
        question: "Does CBSE Class 12 also use CGPA × 9.5?",
        answerText:
          "Most recent CBSE Class 12 mark sheets report actual marks directly out of 100 per subject; where historical CGPA scores are converted for admission forms, CBSE × 9.5 applies only if specified on the statement.",
      },
    ],
  },
  {
    slug: "jntu",
    title: "JNTU CGPA to Percentage Converter",
    metaTitle: "JNTU CGPA to Percentage Calculator (R16–R22)",
    metaDescription:
      "Convert JNTUH, JNTUK, and JNTUA CGPA to Percentage using the official (CGPA − 0.5) × 10 rule with Class classification, inverse mode, and grade table.",
    badge: "AP & Telangana · (CGPA − 0.5) × 10",
    shortName: "JNTU (R16–R22)",
    schemeId: "jntu",
    officialRuleSummary: "Percentage = (CGPA − 0.5) × 10 (For JNTUH, JNTUK & JNTUA 10-Pt Systems)",
    circularGuidance:
      "Across Jawaharlal Nehru Technological Universities (JNTUH Hyderabad, JNTUK Kakinada, and JNTUA Anantapuramu) under R16, R18, R20, and R22 10-point grading regulations, the standard equivalence equation is Percentage = (CGPA − 0.5) × 10. Always check the printed formula on the reverse of your Provisional Certificate or Consolidated Marks Memo (CMM).",
    heroSummary:
      "Convert JNTUH, JNTUK, and JNTUA B.Tech, M.Tech, B.Pharm, and MBA CGPA scores to Percentage marks using the standard (CGPA − 0.5) × 10 formula and check First Class cut-offs.",
    sampleCgpas: [5.5, 6.0, 6.5, 7.0, 7.25, 7.5, 8.0, 8.5, 9.0, 9.5],
    faqs: [
      {
        question: "What is the official JNTU CGPA to percentage formula?",
        answerText:
          "For JNTUH, JNTUK, and JNTUA 10-point R16/R18/R20/R22 regulations, Percentage = (CGPA − 0.5) × 10. For example, 8.0 CGPA = (8.0 − 0.5) × 10 = 75.00%.",
      },
      {
        question: "How much percentage is 7.5 CGPA in JNTUH?",
        answerText:
          "Under (CGPA − 0.5) × 10, a 7.5 CGPA equals (7.5 − 0.5) × 10 = 70.00%. Verify your consolidated memo back-side before submitting TCS, Infosys, or GATE forms.",
      },
      {
        question: "How does JNTU classify First Class with Distinction?",
        answerText:
          "In common JNTU B.Tech regulations, CGPA ≥ 8.0 (or equivalent 75% without subject failures depending on regulation batch) typically aligns with First Class with Distinction, while ≥ 6.5–7.0 aligns with First Class.",
      },
      {
        question: "How do I convert percentage back to JNTU CGPA?",
        answerText:
          "Using our reverse Percentage → CGPA tab, JNTU follows CGPA = (Percentage ÷ 10) + 0.5. For example, 70% converts back to (70 ÷ 10) + 0.5 = 7.50 CGPA.",
      },
    ],
  },
  {
    slug: "vtu",
    title: "VTU CGPA to Percentage Converter",
    metaTitle: "VTU CGPA to Percentage Calculator (CBCS & 2021)",
    metaDescription:
      "Convert VTU CGPA to Percentage for 2015–2018 CBCS ((CGPA − 0.75) × 10) and 2021 NEP (CGPA × 10) schemes with official circular rules and grade table.",
    badge: "Karnataka · CBCS & 2021",
    shortName: "VTU (CBCS & 2021)",
    schemeId: "vtu_cbcs",
    officialRuleSummary:
      "2015 / 2018 CBCS: (CGPA − 0.75) × 10 · 2021 & Revised Scheme: CGPA × 10",
    circularGuidance:
      "Visvesvaraya Technological University (VTU Belagavi) students under the 2015 and 2018 CBCS schemes apply Percentage = (CGPA − 0.75) × 10, whereas the 2021 / 2022 NEP direct schemes use Percentage = CGPA × 10. Confirm which scheme matches your USN admission cohort on VTU registrar circulars.",
    heroSummary:
      "Instantly calculate VTU CGPA to Percentage for Karnataka B.E., B.Tech, and MCA degrees — supporting both 2015/2018 CBCS ((CGPA − 0.75) × 10) and 2021 (× 10) schemes.",
    sampleCgpas: [5.75, 6.25, 6.75, 7.0, 7.5, 7.75, 8.0, 8.5, 9.0, 9.5],
    faqs: [
      {
        question: "Which VTU formula should I use: −0.75 × 10 or × 10?",
        answerText:
          "Students admitted under VTU 2015 and 2018 CBCS schemes generally use (CGPA − 0.75) × 10, whereas revised VTU 2021 scheme regulations specify CGPA × 10. Select the matching scheme chip above.",
      },
      {
        question: "What is 7.75 CGPA in VTU percentage (CBCS)?",
        answerText:
          "Under VTU 2015/2018 CBCS, (7.75 − 0.75) × 10 = 70.00%, qualifying cleanly at the 70% First Class with Distinction boundary.",
      },
      {
        question: "Does VTU convert 6.75 CBCS CGPA to 60%?",
        answerText:
          "Yes. Under (CGPA − 0.75) × 10, a 6.75 CGPA equals (6.75 − 0.75) × 10 = 60.00%, which corresponds to First Class in placement and postgraduate applications.",
      },
      {
        question: "Can I obtain an official VTU percentage equivalence certificate?",
        answerText:
          "Yes. For foreign universities or strict PSU document verification, VTU Belagavi issues an official conversion certificate quoting your exact scheme regulation.",
      },
    ],
  },
  {
    slug: "mumbai-university",
    title: "Mumbai University CGPA to Percentage",
    metaTitle: "Mumbai University CGPA to Percentage (7.1× + 11)",
    metaDescription:
      "Convert Mumbai University 10-point CBCS CGPA to Percentage with the official 7.1 × CGPA + 11 circular formula, reverse mode, and class reference table.",
    badge: "Maharashtra · 7.1× + 11",
    shortName: "Mumbai Univ",
    schemeId: "mumbai_cbcs",
    officialRuleSummary: "Percentage = (7.1 × CGPA) + 11 (Mumbai University 10-Pt Circular UG/101)",
    circularGuidance:
      "Per University of Mumbai's 10-point grading circular for CBCS Engineering and Choice Based Degree programs, Percentage is computed using the linear equation (7.1 × CGPA) + 11. Because 10.0 CGPA produces 82.00% and 0 CGPA starts at 11.00%, valid inverse percentages map inside 11%–82%.",
    heroSummary:
      "Convert Mumbai University 10-point CBCS CGPA / CGPI scores into official percentages using Percentage = 7.1 × CGPA + 11, complete with inverse lookup and conversion charts.",
    sampleCgpas: [5.0, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0, 9.5, 10.0],
    faqs: [
      {
        question: "Why does Mumbai University multiply CGPA by 7.1 and add 11?",
        answerText:
          "Mumbai University's Academic Council adopted the linear equation 7.1 × CGPI + 11 to calibrate 10-point CBCS grades onto its traditional percentage distribution scale.",
      },
      {
        question: "What is 8.5 CGPA in Mumbai University percentage?",
        answerText:
          "Applying the formula: (7.1 × 8.5) + 11 = 60.35 + 11 = 71.35%.",
      },
      {
        question: "Why does 10 CGPA equal 82% in Mumbai University?",
        answerText:
          "At maximum 10.0 CGPI, (7.1 × 10) + 11 equals exactly 82.00%. Applicants seeking older 7-point CBSGS conversions should check their specific faculty circular.",
      },
      {
        question: "How do I reverse percentage back to Mumbai University CGPA?",
        answerText:
          "Switch to the Percentage → CGPA tab to compute (Percentage − 11) ÷ 7.1 across the valid 11%–82% 10-point output window.",
      },
    ],
  },
  {
    slug: "anna-university",
    title: "Anna University CGPA to Percentage",
    metaTitle: "Anna University CGPA to Percentage Calculator",
    metaDescription:
      "Convert Anna University, NIT, and standard 10-point engineering CGPA to Percentage (CGPA × 10) with reverse percentage calculation and distinction table.",
    badge: "Tamil Nadu · CGPA × 10",
    shortName: "Anna Univ (×10)",
    schemeId: "direct_10",
    officialRuleSummary: "Percentage = CGPA × 10 (Anna University & Standard 10-Point Scales)",
    circularGuidance:
      "Anna University Chennai (including affiliated Tamil Nadu engineering colleges under Regulation 2017 and Regulation 2021) directly relates 10-point CGPA to percentage via CGPA × 10 for placement, GATE, and employment equivalency unless a specific recruiter circular mandates otherwise.",
    heroSummary:
      "Convert Anna University B.E., B.Tech, and M.E. CGPA directly to Percentage marks using CGPA × 10, check Tamil Nadu campus placement thresholds, and convert back anytime.",
    sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 8.8, 9.0, 9.5, 10.0],
    faqs: [
      {
        question: "What formula does Anna University use for CGPA to percentage?",
        answerText:
          "Anna University commonly applies the direct 10-point scaling CGPA × 10 when an equivalent percentage is required (e.g., 8.4 CGPA = 84.00%).",
      },
      {
        question: "What CGPA is First Class with Distinction in Anna University?",
        answerText:
          "Under standard Anna University regulations, candidates typically need a minimum CGPA of 8.50 (85%) passed in the first appearance within stipulated duration for First Class with Distinction.",
      },
      {
        question: "How is 7.5 CGPA converted for Anna University campus placements?",
        answerText:
          "Under CGPA × 10, 7.5 CGPA corresponds to 75.00%, satisfying the 60%–70% cutoffs set by major IT and core engineering recruiters.",
      },
      {
        question: "Does this calculator also work for AKTU, NITs, and BITS 10-point scales?",
        answerText:
          "Yes. Direct CGPA × 10 matches the standard 10-point scaling convention used by Anna University, AKTU, and several autonomous Indian technical institutes.",
      },
    ],
  },
  {
    slug: "sppu-pune-university",
    title: "SPPU Pune CGPA to Percentage Converter",
    metaTitle: "SPPU Pune CGPA to Percentage Converter (× 8.8)",
    metaDescription:
      "Estimate Savitribai Phule Pune University (SPPU) CGPA to Percentage using the 8.8 multiplier with reverse calculation and transcript verification notes.",
    badge: "Maharashtra · ×8.8",
    shortName: "SPPU Pune (×8.8)",
    schemeId: "sppu",
    officialRuleSummary: "Indicative Equivalence: Percentage = CGPA × 8.8 (Verify Transcript Grade Band)",
    circularGuidance:
      "Savitribai Phule Pune University (SPPU) students commonly use the 8.8 indicative multiplier (CGPA × 8.8) for placement portals and general estimations, while official Pune University transcripts may specify piecewise grade-band equations depending on Engineering vs. Arts/Science faculty ordinance.",
    heroSummary:
      "Estimate Savitribai Phule Pune University (SPPU) CGPA in percentage using the standard 8.8 multiplier, run inverse percentage-to-CGPA conversions, and check transcript rules.",
    sampleCgpas: [6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 8.8, 9.0, 9.5, 10.0],
    faqs: [
      {
        question: "How do I convert SPPU Pune University CGPA to percentage?",
        answerText:
          "Many SPPU degree applications use the indicative equation Percentage = CGPA × 8.8 (e.g., 8.5 CGPA = 74.80%). Always check the specific piecewise formula printed on your SPPU marksheet.",
      },
      {
        question: "What is 8.0 CGPA in SPPU percentage?",
        answerText:
          "Using the 8.8 multiplier, 8.0 × 8.8 equals 70.40%.",
      },
      {
        question: "Why does SPPU have piecewise formulas in some official circulars?",
        answerText:
          "Some SPPU Engineering (2015/2019 pattern) ordinances map individual SGPA/CGPA bands using offset-plus-slope formulas to mirror literal absolute mark distributions. Check your final transcript table for official university filings.",
      },
      {
        question: "Can I convert SPPU percentage back to CGPA?",
        answerText:
          "Yes — select the Percentage → CGPA tab above to reverse-calculate Percentage ÷ 8.8 for quick estimates up to 88%.",
      },
    ],
  },
];

export function getCgpaUniversityBySlug(slug: string): CgpaUniversitySpec | undefined {
  return CGPA_UNIVERSITY_PAGES.find((spec) => spec.slug === slug);
}
