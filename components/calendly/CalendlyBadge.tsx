"use client";

import { useEffect } from "react";
import "./types";
import { CALENDLY } from "@/lib/calendly";

interface CalendlyBadgeProps {
  url?: string;
  text?: string;
  color?: string;
  textColor?: string;
  branding?: boolean;
}

/**
 * Floating Calendly badge — site-wide low-friction market strategy booking.
 * Relies on Calendly script loaded once in root layout.
 */
export default function CalendlyBadge({
  url = CALENDLY.marketStrategy,
  text = "Free Market Strategy Call",
  color = "#1e4fd6",
  textColor = "#ffffff",
  branding = true,
}: CalendlyBadgeProps) {
  useEffect(() => {
    let cancelled = false;
    let attempts = 0;

    const initBadge = () => {
      if (cancelled || !window.Calendly) return false;
      window.Calendly.initBadgeWidget({
        url,
        text,
        color,
        textColor,
        branding,
      });
      return true;
    };

    if (initBadge()) return;

    const timer = setInterval(() => {
      attempts += 1;
      if (initBadge() || attempts > 50) clearInterval(timer);
    }, 200);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [url, text, color, textColor, branding]);

  return null;
}
