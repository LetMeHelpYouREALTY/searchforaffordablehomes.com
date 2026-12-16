"use client";

import { useEffect, useRef } from "react";
import "./types";
import { CALENDLY } from "@/lib/calendly";

interface CalendlyWidgetProps {
  url?: string;
  minWidth?: string;
  height?: string;
}

export default function CalendlyWidget({
  url = CALENDLY.buyerConsultation,
  minWidth = "320px",
  height = "700px",
}: CalendlyWidgetProps) {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initWidget = () => {
      if (
        typeof window === "undefined" ||
        !window.Calendly ||
        !widgetRef.current
      ) {
        return;
      }

      widgetRef.current.innerHTML = "";

      const widgetDiv = document.createElement("div");
      widgetDiv.className = "calendly-inline-widget";
      widgetDiv.setAttribute("data-url", url);
      widgetDiv.style.minWidth = minWidth;
      widgetDiv.style.height = height;
      widgetDiv.style.width = "100%";

      widgetRef.current.appendChild(widgetDiv);

      window.Calendly.initInlineWidget({
        url,
        parentElement: widgetDiv,
      });
    };

    if (window.Calendly) {
      initWidget();
      return;
    }

    const checkCalendly = setInterval(() => {
      if (window.Calendly) {
        clearInterval(checkCalendly);
        initWidget();
      }
    }, 100);

    const timeout = setTimeout(() => clearInterval(checkCalendly), 10000);
    return () => {
      clearInterval(checkCalendly);
      clearTimeout(timeout);
    };
  }, [url, minWidth, height]);

  return <div ref={widgetRef} style={{ minWidth, height, width: "100%" }} />;
}
