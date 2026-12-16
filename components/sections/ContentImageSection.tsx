import Image from "next/image";
import SectionExtras from "@/components/brand/SectionExtras";
import BrandPortrait from "@/components/brand/BrandPortrait";
import type { PageImageKey } from "@/lib/page-images";
import { PAGE_IMAGES } from "@/lib/page-images";

type ContentImageSectionProps = {
  h2: string;
  lead: string;
  /** Optional H3 blocks under the lead */
  blocks?: Array<{ h3: string; body: string }>;
  imageKey?: PageImageKey;
  imageSrc?: string;
  imageAlt?: string;
  /** Image on left (default) or right */
  imageSide?: "left" | "right";
  tone?: "light" | "dark";
  calendlyHeadline?: string;
  calendlyUrl?: string;
  showPortrait?: boolean;
  children?: React.ReactNode;
};

/**
 * One-job content section: H2 + lead + optional H3s + supporting photo.
 */
export default function ContentImageSection({
  h2,
  lead,
  blocks,
  imageKey = "houseDetail",
  imageSrc,
  imageAlt,
  imageSide = "left",
  tone = "light",
  calendlyHeadline,
  calendlyUrl,
  showPortrait = true,
  children,
}: ContentImageSectionProps) {
  const img = imageSrc
    ? { src: imageSrc, alt: imageAlt || h2 }
    : PAGE_IMAGES[imageKey];
  const isDark = tone === "dark";
  const imageFirst = imageSide === "left";

  return (
    <section
      className={`py-16 md:py-20 ${isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"}`}
    >
      <div className="container mx-auto px-4">
        <div
          className={`mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 ${
            imageFirst ? "" : ""
          }`}
        >
          <div
            className={`relative aspect-[4/3] overflow-hidden ${
              imageFirst ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
          </div>

          <div className={imageFirst ? "lg:order-2" : "lg:order-1"}>
            {showPortrait && (
              <div className="mb-4">
                <BrandPortrait
                  size="sm"
                  className={isDark ? "ring-offset-slate-900" : undefined}
                />
              </div>
            )}
            <h2
              className={`mb-4 font-serif text-3xl font-semibold md:text-4xl ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {h2}
            </h2>
            <p
              className={`mb-6 text-lg leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {lead}
            </p>

            {blocks && blocks.length > 0 && (
              <div className="space-y-5">
                {blocks.map((b) => (
                  <div key={b.h3}>
                    <h3
                      className={`mb-1 text-lg font-semibold ${
                        isDark ? "text-amber-200/90" : "text-[#1e4fd6]"
                      }`}
                    >
                      {b.h3}
                    </h3>
                    <p
                      className={`text-base leading-relaxed ${
                        isDark ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {b.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {children}

            {(calendlyHeadline || calendlyUrl) && (
              <SectionExtras
                tone={isDark ? "dark" : "light"}
                headline={calendlyHeadline}
                url={calendlyUrl}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
