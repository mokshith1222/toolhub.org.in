import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Read the ToolHub Terms of Service. Clear terms governing the use of our free web calculators, unit converters, and informational resources.",
  path: "/terms-of-service",
  noindex: true,
  ogTitle: "Terms of Service | ToolHub",
  ogDescription:
    "Terms of service governing the usage of ToolHub conversion tools, calculators, and informational resources.",
});

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Terms of Service" }]}
      />

      <h1 className="text-4xl font-extrabold text-white mb-2">
        Terms of Service
      </h1>
      <p className="text-gray-400 text-sm mb-10">
        Effective Date: December 6, 2026
      </p>

      <div className="space-y-8 text-gray-300 leading-relaxed text-sm md:text-base">
        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            1. Agreement to Terms
          </h2>
          <p>
            By accessing or using{" "}
            <strong className="text-white">toolhub.org.in</strong> (referred to
            as &quot;ToolHub&quot;, &quot;the Service&quot;), you acknowledge
            that you have read, understood, and agree to be bound by these Terms
            of Service. If you do not agree to these terms, please discontinue
            use of the website and its utilities.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            2. Description of Utilities
          </h2>
          <p>
            ToolHub is an independent personal software project created and
            operated by Mokshith Naik in India. The platform provides
            browser-based utilities across finance and tax calculations (such as
            Indian GST, Loan EMI, and SIP &amp; Step-Up SIP wealth estimators),
            regional Indian land area conversions, education and exam utilities
            (such as CGPA to Percentage converters and Age &amp; Govt Exam
            Eligibility calculators), writing and text analysis counters, and
            speed, distance, time, and fuel cost calculators—alongside
            educational reference guides—free of charge for informational,
            educational, and general estimation purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            3. Permitted &amp; Prohibited Uses
          </h2>
          <p>
            You agree to use ToolHub only for lawful purposes. You agree not to:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-gray-400 mt-2">
            <li>
              Engage in automated scraping, denial-of-service attacks, or
              excessive querying that impairs server availability
            </li>
            <li>
              Attempt to reverse-engineer, exploit vulnerabilities, or inject
              malicious scripts into the platform
            </li>
            <li>
              Misrepresent the outputs of our calculations for fraudulent or
              safety-critical engineering certifications
            </li>
            <li>
              Use the site in violation of any applicable local, state,
              national, or international regulations
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            4. Mathematical Accuracy &amp; Utility Disclaimer
          </h2>
          <p>
            While we take care to ensure our calculation algorithms and unit
            conversion constants (such as km/h to mph conversion factors,
            reducing-balance EMI formulas, and standard survey land units)
            reflect accepted mathematical and SI definitions:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-gray-400 mt-2">
            <li>
              All tools, equations, and outputs are provided on an{" "}
              <strong className="text-white">&quot;as is&quot;</strong> and{" "}
              <strong className="text-white">&quot;as available&quot;</strong>{" "}
              basis for informational, educational, and general estimation
              purposes.
            </li>
            <li>
              Financial, tax, and property outputs (including GST splits, loan
              EMI projections, and regional land units like Bigha or Guntha) are
              illustrative estimates and should be verified against official
              lender schedules, tax filings, or local revenue records prior to
              formal transactions.
            </li>
            <li>
              <strong className="text-gray-200">
                SIP &amp; Mutual Fund Return Projections:
              </strong>{" "}
              Outputs from the SIP &amp; Step-Up SIP Calculator are purely
              illustrative mathematical projections based on user-entered
              assumed annualized return rates compounded monthly. ToolHub does
              not provide SEBI-registered investment advice, portfolio
              recommendations, or guaranteed returns. Mutual fund investments
              are subject to market risks, and projections do not deduct fund
              expense ratios (TER), exit loads, inflation, or STCG/LTCG capital
              gains taxes.
            </li>
            <li>
              <strong className="text-gray-200">
                Grade/CGPA &amp; Govt Exam Age Relaxation Disclaimers:
              </strong>{" "}
              Academic CGPA-to-percentage conversions (including CBSE, VTU,
              JNTU, Mumbai University, SPPU, and general 10-point formulas) and
              Govt Exam Age / Category Relaxation eligibility checks are
              indicative reference estimates only. Grading scales may vary by
              batch, regulation, or autonomous department, and public
              examination agencies enforce specific inclusive/exclusive date
              boundary rules and category relaxation criteria. Always verify
              official university circulars, grade transcripts, and official
              UPSC, SSC, IBPS, Railways RRB, or State PSC gazette notifications
              before submitting formal applications.
            </li>
            <li>
              ToolHub utilities are not certified instruments and should not be
              used as primary reference tools for safety-critical aviation,
              commercial automotive calibration, structural engineering,
              medical, or life-critical applications.
            </li>
            <li>
              For satellite-based speedometers linked via subdomains, speed
              readings depend on external hardware, satellite lock, atmospheric
              conditions, and mobile device sensors.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            5. Intellectual Property
          </h2>
          <p>
            The original website design, layout, component code, brand markings,
            and educational explanations are the intellectual property of
            Mokshith Naik / ToolHub. You may not republish, mirror, or
            repackage our code or content without prior written permission,
            except for normal personal, non-commercial use.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            6. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law, in no event shall
            ToolHub, its creator, or affiliates be liable for any indirect,
            punitive, incidental, special, or consequential damages arising out
            of or in any way connected with the use or inability to use this
            website, even if advised of the possibility of such damages.
          </p>
          <p className="mt-2 font-medium text-gray-200">
            Nothing in these Terms of Service shall limit or exclude any
            liability that cannot be legally excluded or limited under
            applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            7. Governing Law &amp; Jurisdiction
          </h2>
          <p>
            These Terms shall be governed by and construed in accordance with
            the laws of the Republic of India. Any legal dispute, claim, or
            controversy arising out of or relating to these Terms or the use of
            ToolHub shall be subject to the jurisdiction of the competent courts
            in India.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            8. Contact Information
          </h2>
          <p>
            If you have questions regarding these Terms of Service, please
            contact:{" "}
            <a
              href="mailto:mokshithnaik67@gmail.com"
              className="text-blue-400 hover:underline font-mono rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              mokshithnaik67@gmail.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
