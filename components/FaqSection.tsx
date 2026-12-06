import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";

export interface FaqEntry {
  question: string;
  answerText: string;
  answerNode?: ReactNode;
}

export default function FaqSection({
  title = "Frequently Asked Questions",
  items,
}: {
  title?: string;
  items: FaqEntry[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answerText,
      },
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>
        <div className="space-y-6">
          {items.map((item) => (
            <div key={item.question}>
              <h3 className="text-base font-semibold text-white mb-1.5">
                {item.question}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.answerNode ?? item.answerText}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
