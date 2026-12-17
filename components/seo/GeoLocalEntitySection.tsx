import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { agentInfo, officeInfo } from "@/lib/site-config";
import { businessInfo } from "@/lib/gbp-schema";
import { PRIMARY_HOST } from "@/lib/seo-links";

type GeoLocalEntitySectionProps = {
  headline: string;
  lead: string;
  serviceAreas: string[];
  pathname: string;
};

/**
 * Visible GEO block: NAP + service area for generative/local engines.
 */
export default function GeoLocalEntitySection({
  headline,
  lead,
  serviceAreas,
  pathname,
}: GeoLocalEntitySectionProps) {
  const pageUrl = `${PRIMARY_HOST}${pathname === "/" ? "" : pathname}`;

  return (
    <section
      className="border-t border-slate-200 bg-white py-12 md:py-14"
      aria-labelledby="geo-local-heading"
      id="local-geo-nap"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2
            id="geo-local-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
          >
            {headline}
          </h2>
          <p className="mt-3 text-base text-slate-600">{lead}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Office, phone, and email
              </h3>
              <p className="mt-2 font-medium text-slate-900">
                {businessInfo.name}
              </p>
              <p className="text-slate-700">{agentInfo.name}, REALTOR®</p>
              <p className="mt-1 text-sm text-slate-600">
                Open {businessInfo.hoursLabel}, Sunday–Saturday
              </p>
              <p className="mt-2 flex items-start gap-2 text-slate-700">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1e4fd6]" />
                <span>{officeInfo.address.full}</span>
              </p>
              <p className="mt-2 flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#1e4fd6]" />
                <a
                  href={agentInfo.phoneTel}
                  className="font-medium text-[#1e4fd6] hover:underline"
                >
                  {agentInfo.phone}
                </a>
              </p>
              <p className="mt-2 flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#1e4fd6]" />
                <a
                  href={`mailto:${agentInfo.email}`}
                  className="font-medium text-[#1e4fd6] hover:underline break-all"
                >
                  {agentInfo.email}
                </a>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                <Link
                  href="/google-business"
                  className="text-[#1e4fd6] hover:underline"
                >
                  Hours, photos, and reviews
                </Link>
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Areas we serve
              </h3>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-700">
                {serviceAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-600">
                This page:{" "}
                <a
                  href={pageUrl}
                  className="text-[#1e4fd6] hover:underline break-all"
                >
                  {pageUrl}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
