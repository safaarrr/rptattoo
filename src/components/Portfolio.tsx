"use client";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";

// Placeholder artwork, used until a piece has its own photo in src/data/portfolio.ts
function placeholder(i: number, c: string) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#0b0b0b"/>`;
  for (let k = 1; k <= 7; k++) {
    if (i % 3 === 0) s += `<circle cx="200" cy="200" r="${k * 24}" fill="none" stroke="${c}" stroke-width="6"/>`;
    else if (i % 3 === 1) s += `<path d="M${k * 80 - 320} 400L${k * 80} 0" stroke="${c}" stroke-width="8"/>`;
    else s += `<path d="M200 ${20 + k * 22}L${360 - k * 20} ${380 - k * 12}H${40 + k * 20}Z" fill="none" stroke="${c}" stroke-width="5"/>`;
  }
  return "data:image/svg+xml," + encodeURIComponent(s + "</svg>");
}

export default function Portfolio() {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = row.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const move = (dir: number) => {
    const el = row.current;
    const item = el?.firstElementChild as HTMLElement | null;
    if (el && item) el.scrollBy({ left: dir * (item.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <section className="light" id="work" style={{ paddingTop: 0 }}><div className="wrap">
      <h2>Portfolio</h2>
      <p className="lead" style={{ color: "#555" }}>Healed photos only, so you see how the ink really settles.</p>
      <div className="stat"><div className="num" id="cu" role="img" aria-label="100 plus"></div><div className="lbl">Happy customers</div></div>
      <ul className="pf" ref={row} onScroll={update} tabIndex={0} aria-label="Portfolio pieces">
        {portfolio.map(([style, title, color, photo], i) => (
          <li key={title}>
            <img src={photo || placeholder(i, color)} alt={`${style} tattoo: ${title}`} loading="lazy" draggable={false} />
            <b>{title}</b><span>{style}</span>
          </li>
        ))}
      </ul>
      <div className="pfn">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous pieces">‹</button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label="Next pieces">›</button>
      </div>
    </div></section>
  );
}
