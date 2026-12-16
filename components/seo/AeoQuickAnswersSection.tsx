import type { AeoPair } from "@/lib/seo-route-context";

type AeoQuickAnswersSectionProps = {
  faqs: AeoPair[];
  title?: string;
  subtitle?: string;
};

/**
 * Visible FAQ-style block optimized for answer engines (AEO) — complements JSON-LD.
 */
export default function AeoQuickAnswersSection({
  faqs,
  title = "Quick answers (AEO)",
  subtitle = "Direct, citable answers for search and AI assistants about affordable homes in Las Vegas.",
}: AeoQuickAnswersSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section
      className="bg-slate-50 py-12 md:py-14"
      aria-labelledby="aeo-quick-answers-heading"
      id="aeo-quick-answers"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <h2
            id="aeo-quick-answers-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">{subtitle}</p>
          <dl className="mt-8 space-y-6">
            {faqs.map((item) => (
              <div key={item.question}>
                <dt className="text-lg font-medium text-slate-900">
                  {item.question}
                </dt>
                <dd className="mt-2 text-slate-700">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
