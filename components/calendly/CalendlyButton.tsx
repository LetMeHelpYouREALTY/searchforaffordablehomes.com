"use client";

import "./types";
import { CALENDLY } from "@/lib/calendly";

interface CalendlyButtonProps {
  url?: string;
  text?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Calendly popup widget trigger — uses globally loaded Calendly script from layout.
 */
export default function CalendlyButton({
  url = CALENDLY.buyerConsultation,
  text = "Schedule time with me",
  className = "inline-flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors no-underline hover:no-underline",
  children,
}: CalendlyButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url });
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <a href={url} onClick={handleClick} className={className}>
      {children || text}
    </a>
  );
}
