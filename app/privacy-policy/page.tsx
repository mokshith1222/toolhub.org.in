import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the ToolHub Privacy Policy. Transparent information on client-side processing, localStorage convenience history, cookies, and hosting logs.",
  path: "/privacy-policy",
  noindex: true,
  ogTitle: "Privacy Policy | ToolHub",
  ogDescription:
    "Transparent disclosures regarding client-side data handling, local browser storage, hosting logs, and advertising integrations.",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]}
      />

      <h1 className="text-4xl font-extrabold text-white mb-2">
        Privacy Policy
      </h1>
      <p className="text-gray-400 text-sm mb-10">
        Effective Date: December 6, 2026
      </p>

      <div className="space-y-8 text-gray-300 leading-relaxed text-sm md:text-base">
        <section>
          <h2 className="text-xl font-bold text-white mb-3">1. Introduction</h2>
          <p>
            This Privacy Policy applies to the website{" "}
            <strong className="text-white">toolhub.org.in</strong> (referred to
            as &quot;ToolHub&quot;, &quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;), founded and maintained by Mokshith Naik in India.
          </p>
          <p className="mt-2">
            We are committed to operating our web utilities with transparency,
            data minimization, and user privacy as core design principles.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            2. Client-Side Tool Processing &amp; Local History
          </h2>
          <p>
            The calculators, counters, and conversion utilities hosted on
            ToolHub—including the{" "}
            <strong className="text-gray-200">Fuel Cost Calculator</strong>{" "}
            (and highway route calculators),{" "}
            <strong className="text-gray-200">Land Area Converter</strong>{" "}
            (and regional state land pages),{" "}
            <strong className="text-gray-200">GST Calculator</strong>,{" "}
            <strong className="text-gray-200">Loan EMI Calculator</strong>,{" "}
            <strong className="text-gray-200">
              SIP &amp; Step-Up SIP Calculator
            </strong>
            ,{" "}
            <strong className="text-gray-200">
              Word &amp; Character Counter
            </strong>
            ,{" "}
            <strong className="text-gray-200">
              CGPA to Percentage Converter
            </strong>{" "}
            (and dedicated university pages),{" "}
            <strong className="text-gray-200">
              Age &amp; Exam Cutoff Calculator
            </strong>{" "}
            (including Govt Exam Eligibility and category relaxation options),{" "}
            <strong className="text-gray-200">Speed Converter</strong>, and{" "}
            <strong className="text-gray-200">
              Speed Distance Time Calculator
            </strong>
            —execute entirely inside your local web browser using client-side
            JavaScript.
          </p>
          <p className="mt-2">
            The numerical values, dates, grades, text inputs, conversion
            selections, and calculation parameters you enter into these tools
            are processed locally on your device. We do not transmit, record,
            intercept, or store your calculation inputs on any server or
            database.
          </p>
          <p className="mt-2">
            <strong className="text-gray-200">
              Local Convenience History (localStorage):
            </strong>{" "}
            To improve navigation, ToolHub optionally saves up to 4 recently
            opened tool names strictly inside your browser&apos;s local{" "}
            <code className="text-gray-200">localStorage</code> so we can display
            a &ldquo;Recently Used Tools&rdquo; quick-launch strip on the
            homepage and tools directory. This local list contains only tool
            identifiers—never your calculation inputs—is never sent to any
            server, and can be removed at any time by clearing site data in your
            browser settings.
          </p>
          <p className="mt-2">
            <strong className="text-gray-200">
              Shareable Calculation Links (URL Parameters):
            </strong>{" "}
            When you use numeric or unit converters (such as Fuel Cost, Land
            Area, CGPA, SIP, GST, Loan EMI, or Speed calculators), optional
            non-personal calculation inputs may be mirrored into your
            browser&apos;s address bar query parameters (for example{" "}
            <code className="text-gray-200">?v=100&amp;u=kmh</code>) so you can
            bookmark or share pre-filled calculations. For your privacy,{" "}
            <strong className="text-gray-200">
              personal Dates of Birth in the Age Calculator and pasted text in
              the Word &amp; Character Counter are strictly excluded from URL
              query parameters and share links.
            </strong>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            3. Geolocation &amp; Speedometer Companion
          </h2>
          <p>
            ToolHub links to our independent companion utility, the Online GPS
            Speedometer located at <em>speedometer.toolhub.org.in</em>. That
            separate utility requests access to your device&apos;s location via
            the browser Geolocation API to compute speed metrics directly on
            your device. ToolHub itself does not collect, receive, or store your
            geolocation coordinates.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            4. Information Collected Automatically
          </h2>
          <p>
            When you visit ToolHub, our cloud hosting infrastructure provider
            (Vercel Inc.) may automatically record standard technical connection
            metadata in routine edge server logs. This may include:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-400 mt-2">
            <li>Internet Protocol (IP) address</li>
            <li>Browser type, engine version, and operating system</li>
            <li>HTTP referrer headers and request timestamps</li>
            <li>Requested URLs and server response codes</li>
          </ul>
          <p className="mt-2">
            These logs are collected strictly for system reliability, network
            performance monitoring, distributed denial-of-service (DDoS)
            protection, and security compliance.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            5. User Inquiries &amp; Communications
          </h2>
          <p>
            The contact form on this website does not transmit information to a
            ToolHub backend or database. Instead, it prepares a draft message in
            your device&apos;s default email program via a standard mailto link
            or allows you to copy the formatted text. We only collect personal
            details (such as your name, email address, and message content) if
            you choose to send an email to <em>mokshithnaik67@gmail.com</em>.
          </p>
          <p className="mt-2">
            We use this information solely to review your message and reply to
            your inquiry. We do not sell, rent, or trade personal email
            correspondence.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            6. Cookies, Local Storage &amp; Tracking Technologies
          </h2>
          <p>
            ToolHub does not deploy first-party profiling cookies or user
            tracking databases. As noted in Section 2, the only first-party
            browser storage used is your browser&apos;s local{" "}
            <code className="text-gray-200">localStorage</code>, which
            optionally saves up to 4 recently opened tool names strictly on your
            device for the homepage convenience shortcut strip (never sent to
            any server). However, third-party services—including our cloud
            hosting platform (for edge security and traffic management) and
            advertising integrations (such as Google AdSense)—may utilize
            cookies or similar technologies as detailed below.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            7. Advertising Disclosures (Google AdSense Integration)
          </h2>
          <p>
            ToolHub integrates Google AdSense to help support free access to our
            utilities. Active ad serving and the display of advertisements
            depend on AdSense publisher settings and account configuration.
          </p>
          <p className="mt-2">
            When Google AdSense or authorized third-party ad networks are active:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-gray-400 mt-2">
            <li>
              Third-party vendors, including Google, use cookies and similar
              technologies to serve ads based on a user&apos;s prior visits to
              this website or other websites on the Internet.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its
              partners to serve ads to users based on their visit to our site
              and/or other sites on the Internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Google Ads Settings
              </a>{" "}
              or by visiting{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            8. Regional Privacy Rights (GDPR &amp; US State Privacy)
          </h2>
          <p>
            Depending on your geographic location, data protection regulations
            provide specific privacy rights:
          </p>
          <div className="space-y-3 mt-3 text-xs md:text-sm text-gray-400">
            <div>
              <strong className="text-white">
                European Economic Area (EEA) &amp; United Kingdom (GDPR):
              </strong>{" "}
              Users in the EEA and UK have the right to request access to,
              rectification of, or erasure of any personal information they have
              voluntarily provided to us (such as email communications), or to
              restrict its processing. To exercise these rights, you may contact
              us at <em>mokshithnaik67@gmail.com</em>.
            </div>
            <div>
              <strong className="text-white">
                California &amp; US State Privacy (CPRA / CCPA):
              </strong>{" "}
              Residents of California and other applicable US states have
              statutory rights to request information regarding personal data
              collection and request deletion. ToolHub does not sell personal
              contact information for monetary compensation. Third-party
              advertising partners (such as Google AdSense) may process online
              identifiers and cookies for advertising purposes as described in
              their policies. Users can manage ad personalization directly
              through{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Google Ads Settings
              </a>{" "}
              and browser cookie controls.
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            9. Third-Party Links
          </h2>
          <p>
            Our website may contain hyperlinks to third-party websites or
            services (including external reference sources or our independent
            speedometer utility). We do not control and are not responsible for
            the privacy practices or content of external websites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            10. Children&apos;s Online Privacy
          </h2>
          <p>
            ToolHub provides general-audience utility tools and is not directed
            to children under 13 years of age. We do not knowingly collect
            personal identifiable information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-3">
            11. Policy Updates &amp; Contact
          </h2>
          <p>
            We may update this Privacy Policy periodically to reflect changes in
            our tools, technology, advertising status, or legal requirements.
            Updates will be published on this page with an updated effective
            date.
          </p>
          <p className="mt-2">
            For questions regarding this policy, please reach out to:{" "}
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
