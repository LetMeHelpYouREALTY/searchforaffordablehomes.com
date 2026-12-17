import { CALENDLY } from "@/lib/calendly";

interface CalendlyBadgeProps {
  url?: string;
  text?: string;
  color?: string;
  textColor?: string;
  branding?: boolean;
}

/**
 * Fixed booking link. A plain link avoids loading Calendly, Stripe, and the
 * badge script on every page view. The scheduler opens on calendly.com.
 */
export default function CalendlyBadge({
  url = CALENDLY.marketStrategy,
  text = "Free Market Strategy Call",
}: CalendlyBadgeProps) {
  return (
    <a
      href={url}
      className="fixed bottom-4 right-4 z-40 max-w-[16rem] rounded-full bg-[#1e4fd6] px-4 py-3 text-center text-sm font-semibold text-white shadow-lg"
    >
      {text}
    </a>
  );
}
