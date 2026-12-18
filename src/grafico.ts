import { makeChart, DEMO_INPUT } from "./estrelas.ts";

/** Deterministic planisphere SVG of the demo chart. */
export function graficoSvg(): string {
  const chart = makeChart(DEMO_INPUT);
  const cx = 450, cy = 300, radius = 240;
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620" font-family="sans-serif">`,
    `<rect width="900" height="620" fill="#0b1020"/>`,
    `<text x="40" y="46" fill="#e8ecf8" font-size="24" font-weight="bold">Star chart — lat ${chart.latitude}, ${chart.date} ${chart.hourUtc}h UTC</text>`,
    `<text x="40" y="74" fill="#9aa7c7" font-size="16">LST ${chart.lstHours}h · ${chart.visibleCount} bright stars above horizon · zenith centre, north up</text>`,
  ];
  for (const r of [radius, radius * 2 / 3, radius / 3]) {
    parts.push(`<circle cx="${cx}" cy="${cy + 20}" r="${r.toFixed(1)}" fill="none" stroke="#facc15" stroke-opacity="0.45" stroke-width="2"/>`);
  }
  parts.push(`<text x="${cx}" y="${cy + 20 - radius - 10}" fill="#facc15" font-size="18" font-weight="bold" text-anchor="middle">N</text>`);
  parts.push(`<text x="${cx}" y="${cy + 20 + radius + 26}" fill="#facc15" font-size="18" font-weight="bold" text-anchor="middle">S</text>`);
  parts.push(`<text x="${cx + radius + 14}" y="${cy + 26}" fill="#facc15" font-size="18" font-weight="bold">E</text>`);
  parts.push(`<text x="${cx - radius - 30}" y="${cy + 26}" fill="#facc15" font-size="18" font-weight="bold">W</text>`);
  for (const s of chart.stars) {
    if (!s.visible) continue;
    const x = cx + s.chartX * radius;
    const y = cy + 20 + s.chartY * radius;
    const r = Math.max(2.5, 7 - s.mag * 2.2);
    parts.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fef9c3"/>`);
    parts.push(`<text x="${(x + 10).toFixed(1)}" y="${(y + 4).toFixed(1)}" fill="#fde68a" font-size="14">${s.name}</text>`);
  }
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}
