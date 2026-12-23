"use client";
import { useEffect } from "react";

// Builds the RP cursors from the logo, so no extra image files are needed.
export default function Cursor() {
  useEffect(() => {
    const logo = new Image();
    let style: HTMLStyleElement | null = null;
    logo.onload = () => {
      const make = (pointer: boolean) => {
        const c = document.createElement("canvas");
        c.width = c.height = 32;
        const x = c.getContext("2d")!;
        const h = pointer ? 20 : 28;
        const w = (logo.width / logo.height) * h;
        const tint = (color: string) => {
          const t = document.createElement("canvas");
          t.width = t.height = 32;
          const y = t.getContext("2d")!;
          y.drawImage(logo, (32 - w) / 2, (32 - h) / 2, w, h);
          y.globalCompositeOperation = "source-in";
          y.fillStyle = color;
          y.fillRect(0, 0, 32, 32);
          return t;
        };
        if (pointer) {
          x.arc(16, 16, 15, 0, Math.PI * 2);
          x.fillStyle = "#000";
          x.fill();
          x.strokeStyle = "#fff";
          x.lineWidth = 2;
          x.stroke();
          x.drawImage(tint("#fff"), 0, 0);
        } else {
          const edge = tint("#fff");
          for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) x.drawImage(edge, dx, dy);
          x.drawImage(tint("#000"), 0, 0);
        }
        return c.toDataURL();
      };
      style = document.createElement("style");
      style.textContent =
        "html{cursor:url(" + make(false) + ") 6 4,auto}" +
        "a,button,[role=button],label,select,summary,.btn,.chip,.stc{cursor:url(" + make(true) + ") 16 16,pointer !important}" +
        "button:disabled{cursor:not-allowed !important}";
      document.head.appendChild(style);
    };
    logo.src = "/images/image-4.png";
    return () => style?.remove();
  }, []);
  return null;
}
