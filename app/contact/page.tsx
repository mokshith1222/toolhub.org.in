import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact – Feedback & Suggestions",
  description:
    "Get in touch with the creator of ToolHub. Send feedback, suggest new calculators or conversion utilities, or report an issue.",
  path: "/contact",
  noindex: true,
  ogTitle: "Contact ToolHub – Feedback & Inquiries",
  ogDescription:
    "Send feedback, tool suggestions, or bug reports directly to the creator of ToolHub.",
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact`,
  url: `${SITE_URL}/contact`,
  name: "Contact ToolHub",
  description:
    "Send feedback, calculator suggestions, or bug reports to Mokshith Naik.",
  inLanguage: "en-IN",
  mainEntity: {
    "@type": "Organization",
    name: "ToolHub",
    url: SITE_URL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "mokshithnaik67@gmail.com",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          items={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        />

        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">
            Contact Us
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-base">
            Have an idea for a new utility? Found a bug? Or have a suggestion
            for improving ToolHub? We welcome your feedback.
          </p>
        </div>

        {/* Direct email card */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className="text-3xl p-3 bg-blue-950/60 border border-blue-800/40 rounded-xl"
              aria-hidden="true"
            >
              ✉️
            </span>
            <div>
              <div className="text-xs uppercase font-semibold text-gray-400 tracking-wider">
                Primary Contact Email
              </div>
              <a
                href="mailto:mokshithnaik67@gmail.com"
                className="text-white hover:text-blue-400 transition-colors font-mono font-semibold text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                mokshithnaik67@gmail.com
              </a>
            </div>
          </div>
          <a
            href="mailto:mokshithnaik67@gmail.com?subject=ToolHub%20Inquiry"
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Email Directly →
          </a>
        </div>

        {/* Interactive Form */}
        <ContactForm />

        <div className="mt-8 text-center text-xs text-gray-400">
          ToolHub is an independent personal project. Messages sent by email are
          reviewed by Mokshith Naik.
        </div>
      </div>
    </>
  );
}
