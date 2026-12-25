"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";

export function CaseStudyReadTracker({ slug }: { slug: string }) {
  const firedRef = useRef(false);

  useEffect(() => {
    firedRef.current = false;

    const checkScroll = () => {
      if (firedRef.current) return;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight <= 0) return;
      const progress = (window.scrollY + window.innerHeight) / docHeight;
      if (progress >= 0.75) {
        firedRef.current = true;
        try {
          track("case_study_read", { slug });
        } catch {
          // Ignore analytics errors in blocked or local environments
        }
      }
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, [slug]);

  return null;
}
