"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: object[];
  }
}

/** One AdSense unit. Its height is held open so the page does not jump when the ad arrives. */
export function AdUnit({ client, slot }: { client: string; slot: string }) {
  const asked = useRef(false);

  useEffect(() => {
    // Each unit is asked for once; a second request for the same one is an error.
    if (asked.current) return;
    asked.current = true;
    try {
      (window.adsbygoogle ??= []).push({});
    } catch {
      // Blocked or unavailable ad script must not break the article page.
    }
  }, []);

  return (
    <ins
      className="adsbygoogle block min-h-[17.5rem]"
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
