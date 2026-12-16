import { headers } from "next/headers";
import SchemaScript from "@/components/SchemaScript";
import { generateFAQSchema } from "@/lib/schema";
import { resolveSeoRouteContext } from "@/lib/seo-route-context";
import AeoQuickAnswersSection from "./AeoQuickAnswersSection";
import AuthorityLinks from "./AuthorityLinks";
import GeoLocalEntitySection from "./GeoLocalEntitySection";
import InternalLinkHub from "./InternalLinkHub";

const SKIP = new Set(["/security-policy"]);

/**
 * Path-aware SEO / GEO / AEO footer blocks for every marketing page.
 * Insert once per page before &lt;Footer /&gt; (or rely on layout injection pattern).
 */
export default function RouteSeoDiscovery() {
  const pathname = headers().get("x-pathname") || "/";
  const normalized = pathname.replace(/\/$/, "") || "/";

  if (SKIP.has(normalized)) {
    return null;
  }

  const ctx = resolveSeoRouteContext(normalized);
  const faqSchema = generateFAQSchema(ctx.faqs);

  return (
    <>
      {ctx.showAeoBlock ? (
        <SchemaScript schema={faqSchema} id={`route-aeo-schema-${ctx.id}`} />
      ) : null}
      <GeoLocalEntitySection
        headline={ctx.geoHeadline}
        lead={ctx.geoLead}
        serviceAreas={ctx.serviceAreas}
        pathname={ctx.pathname}
      />
      {ctx.showAeoBlock ? <AeoQuickAnswersSection faqs={ctx.faqs} /> : null}
      {ctx.showLinkHub ? (
        <InternalLinkHub
          title={ctx.linkHubTitle}
          subtitle={ctx.linkHubSubtitle}
          links={ctx.links}
        />
      ) : null}
      {ctx.showAuthority ? <AuthorityLinks /> : null}
    </>
  );
}
