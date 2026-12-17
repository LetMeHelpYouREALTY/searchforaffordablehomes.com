import Image from "next/image";

type TopicPhotoProps = {
  src: string;
  alt: string;
  /** Shorter banner for a section that already has a page hero photo. */
  compact?: boolean;
};

/**
 * Photo matched to a page or section heading.
 * Full width under an H1; compact under an inner H2.
 */
export default function TopicPhoto({ src, alt, compact = false }: TopicPhotoProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl ${
        compact ? "mb-8 aspect-[21/9]" : "mb-12 aspect-[16/9]"
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 1100px"
        priority={false}
      />
    </div>
  );
}
