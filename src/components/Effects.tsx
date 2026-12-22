"use client";
import { useEffect } from "react";
import { portfolio } from "@/data/portfolio";
import { site } from "@/data/site";

// Loads the animation and form scripts, in order, after the page has rendered.
export default function Effects() {
  useEffect(() => {
    const win = window as any;
    if (win.RP) return;
    win.RP = { portfolio, whatsapp: site.whatsapp };
    for (let i = 1; i <= 11; i++) {
      const s = document.createElement("script");
      s.src = `/scripts/script-${i}.js`;
      s.async = false;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
