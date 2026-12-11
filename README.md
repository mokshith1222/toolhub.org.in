# ToolHub India Website

Free, client-side Indian online calculators, regional unit converters, and practical guides at [toolhub.org.in](https://toolhub.org.in).

## Stack
- Next.js 16 (App Router + Turbopack)
- React 19 + TypeScript (strict)
- Tailwind CSS v4
- Vercel (hosting)

## Hosted Utilities (`/tools`)
- `/tools/fuel-cost-calculator` — Indian Fuel Cost & Mileage Calculator (Petrol, Diesel, CNG, EV, 6 Highway Route Pages under `/tools/fuel-cost-calculator/[route]` & WhatsApp Share)
- `/tools/land-area-converter` — Indian Land Area Converter (15 units + 12 State/Regional Landing Pages under `/tools/land-area-converter/[pair]`)
- `/tools/cgpa-to-percentage` — University CGPA to Percentage Converter (CBSE, VTU, JNTU, Mumbai Univ, SPPU, Anna Univ, Reverse `% → CGPA` + 6 University Pages under `/tools/cgpa-to-percentage/[university]`)
- `/tools/age-calculator` — Exact Chronological Age & Govt Exam Eligibility Calculator (UPSC, SSC, IBPS, RRB cut-offs + Category Age Relaxation Checker)
- `/tools/gst-calculator` — Indian GST Calculator (Exclusive / Inclusive Reverse Math, CGST+SGST, IGST)
- `/tools/loan-emi-calculator` — Indian Loan EMI & Yearly Amortization Calculator
- `/tools/sip-calculator` — Mutual Fund SIP & Annual Step-Up SIP Calculator (`₹`)
- `/tools/word-character-counter` — Word, Character, Reading/Speaking Time & Case Counter
- `/tools/speed-converter` — Speed Unit Converter (`km/h`, `mph`, `m/s`, `knots`, `ft/s`, `Mach`)
- `/tools/speed-distance-time` — Speed, Distance & Time Calculator
- Companion Subdomain: [speedometer.toolhub.org.in](https://speedometer.toolhub.org.in/) (Online GPS Speedometer)

## Guides (`/guides`)
- `/guides/car-running-cost-per-km-india` — Car Running Cost Per KM in India
- `/guides/land-area-units-india-bigha-guntha-cent` — Indian Land Measurement Units Guide
- `/guides/cgpa-to-percentage-india-vtu-jntu-cbse` — CGPA to Percentage Formulas Guide
- `/guides/petrol-cost-for-100-km` — 100 km Petrol Trip Cost Guide

## Trust & Technical SEO Routes
- `/about` (indexed E-E-A-T overview)
- `/contact`, `/privacy-policy`, `/terms-of-service` (`HTTP 200` crawlable for users & AdSense bots, marked `noindex, follow` and omitted from `sitemap.xml`)
- `/sitemap.xml` (`app/sitemap.ts`, 42 canonical indexable URLs), `/robots.txt` (`app/robots.ts`), `/manifest.webmanifest` (`app/manifest.ts`)
- `proxy.ts` (single-hop `www.toolhub.org.in` -> `https://toolhub.org.in` canonical redirect)
- `/ads.txt` (`public/ads.txt`)

## Running Locally & Verifying
```bash
npm install
npm test
npx tsc --noEmit
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) when running `npm run dev` or `npm run start`.

## Deployment
Hosted on Vercel (`toolhub.org.in`), deploying from the `main` branch only upon explicit owner approval.
