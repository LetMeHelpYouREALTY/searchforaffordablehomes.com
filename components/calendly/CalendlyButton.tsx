"use client";

import "./types";
import { CALENDLY } from "@/lib/calendly";
import { loadCalendly } from "./loadCalendly";

interface CalendlyButtonProps {
  url?: string;
  text?: string;
  className?: string;
  children?: React.ReactNode;
}

/** Popup booking. The Calendly script loads on click, not with the page. */
export default function CalendlyButton({
  url = CALENDLY.buyerConsultation,
  text = "Schedule time with me",
  className = "inline-flex items-center justify-center bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors no-underline hover:no-underline",
  children,
}: CalendlyButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    void loadCalendly().then(() => {
      if (window.Calendly) {
        window.Calendly.initPopupWidget({ url });
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    });
  };

  return (
    <a href={url} onClick={handleClick} className={className}>
      {children || text}
    </a>
  );
}
