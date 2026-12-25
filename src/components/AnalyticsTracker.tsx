"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

function safeTrack(name: string, props: Record<string, string>) {
  try {
    track(name, props);
  } catch {
    // Ignore analytics errors in blocked or local environments
  }
}

export function AnalyticsTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const el = target?.closest?.("a, button");
      if (!el) return;

      const resumeLoc = el.getAttribute("data-analytics-resume");
      if (resumeLoc) {
        safeTrack("resume_open", { location: resumeLoc });
        return;
      }

      const caseSlug = el.getAttribute("data-analytics-case");
      if (caseSlug) {
        safeTrack("case_study_open", { slug: caseSlug });
        return;
      }

      const contactChannel = el.getAttribute("data-analytics-contact");
      if (contactChannel) {
        safeTrack("contact_click", { channel: contactChannel });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
