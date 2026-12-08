"use client";

import { useEffect } from "react";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700;800&display=swap";

export function NonBlockingFonts() {
  useEffect(() => {
    const existing = document.querySelector(
      `link[href="${GOOGLE_FONTS_URL}"]`
    );
    if (existing) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = GOOGLE_FONTS_URL;
    document.head.appendChild(link);
  }, []);

  return (
    <noscript>
      <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
    </noscript>
  );
}
