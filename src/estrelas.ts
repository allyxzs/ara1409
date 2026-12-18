// Star Chart Maker core: sidereal time + altitude/azimuth for bright stars.
// Fixed J2000 catalogue coordinates; no precession/refraction (honest limits).

export interface Star { name: string; raHours: number; decDeg: number; mag: number }
export interface Input { latitude: number; longitude: number; date: string; hourUtc: number }
export interface PlacedStar {
  name: string; mag: number; altitudeDeg: number; azimuthDeg: number;
  compass: string; chartX: number; chartY: number; visible: boolean;
}
export interface Chart {
  latitude: number; longitude: number; date: string; hourUtc: number;
  julianDate: number; lstHours: number; visibleCount: number;
  stars: PlacedStar[]; notes: string[];
}

export const CATALOG: Star[] = [
  { name: "Sirius", raHours: 6.752, decDeg: -16.72, mag: -1.46 },
  { name: "Canopus", raHours: 6.399, decDeg: -52.70, mag: -0.74 },
  { name: "Arcturus", raHours: 14.261, decDeg: 19.18, mag: -0.05 },
  { name: "Vega", raHours: 18.616, decDeg: 38.78, mag: 0.03 },
  { name: "Capella", raHours: 5.278, decDeg: 45.99, mag: 0.08 },
  { name: "Rigel", raHours: 5.242, decDeg: -8.20, mag: 0.13 },
  { name: "Procyon", raHours: 7.655, decDeg: 5.22, mag: 0.34 },
  { name: "Betelgeuse", raHours: 5.919, decDeg: 7.41, mag: 0.42 },
  { name: "Achernar", raHours: 1.629, decDeg: -57.24, mag: 0.46 },
  { name: "Hadar", raHours: 14.064, decDeg: -60.37, mag: 0.61 },
  { name: "Altair", raHours: 19.846, decDeg: 8.87, mag: 0.76 },
  { name: "Acrux", raHours: 12.443, decDeg: -63.10, mag: 0.76 },
  { name: "Aldebaran", raHours: 4.599, decDeg: 16.51, mag: 0.86 },
  { name: "Antares", raHours: 16.490, decDeg: -26.43, mag: 0.96 },
  { name: "Spica", raHours: 13.420, decDeg: -11.16, mag: 0.97 },
  { name: "Pollux", raHours: 7.755, decDeg: 28.03, mag: 1.14 },
  { name: "Fomalhaut", raHours: 22.961, decDeg: -29.62, mag: 1.16 },
  { name: "Deneb", raHours: 20.690, decDeg: 45.28, mag: 1.25 },
];

const rad = (d: number): number => (d * Math.PI) / 180;
const deg = (r: number): number => (r * 180) / Math.PI;
const round2 = (x: number): number => Math.round(x * 100) / 100;

/** Julian date for a YYYY-MM-DD date plus fractional UTC hour. */
export function julianDate(date: string, hourUtc: number): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!m) throw new Error("date must be YYYY-MM-DD");
  let [, ys, ms, ds] = m;
  let y = Number(ys); let mo = Number(ms); const d = Number(ds) + hourUtc / 24;
  if (mo <= 2) { y -= 1; mo += 12; }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (mo + 1)) + d + b - 1524.5;
}

/** Greenwich mean sidereal time in hours. */
export function gmstHours(jd: number): number {
  const t = (jd - 2451545.0) / 36525;
  let g = 280.46061837 + 360.98564736629 * (jd - 2451545.0)
    + 0.000387933 * t * t - (t * t * t) / 38710000;
  g = ((g % 360) + 360) % 360;
  return g / 15;
}

export function compassPoint(azimuthDeg: number): string {
  const points = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return points[Math.round((((azimuthDeg % 360) + 360) % 360) / 45) % 8];
}

/** Altitude/azimuth of one star for an observer. Azimuth from north, eastward. */
export function altAz(star: Star, latitude: number, lstHours: number): { altitudeDeg: number; azimuthDeg: number } {
  const ha = rad((lstHours - star.raHours) * 15);
  const dec = rad(star.decDeg);
  const lat = rad(latitude);
  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
  const cosAz = (Math.sin(dec) - Math.sin(alt) * Math.sin(lat)) / (Math.cos(alt) * Math.cos(lat) || 1e-9);
  let az = deg(Math.acos(Math.max(-1, Math.min(1, cosAz))));
  if (Math.sin(ha) > 0) az = 360 - az;
  return { altitudeDeg: deg(alt), azimuthDeg: az };
}

export function makeChart(input: Input): Chart {
  const { latitude, longitude, date, hourUtc } = input;
  if (!(latitude >= -90 && latitude <= 90)) throw new Error("latitude out of range -90..90");
  if (!(longitude >= -180 && longitude <= 180)) throw new Error("longitude out of range -180..180");
  if (!(hourUtc >= 0 && hourUtc < 24)) throw new Error("hourUtc out of range 0..24");
  const jd = julianDate(date, hourUtc);
  const lst = (((gmstHours(jd) + longitude / 15) % 24) + 24) % 24;
  const stars: PlacedStar[] = CATALOG.map((s) => {
    const { altitudeDeg, azimuthDeg } = altAz(s, latitude, lst);
    const r = Math.max(0, (90 - altitudeDeg) / 90); // zenith-centred radius 0..1
    const theta = rad(azimuthDeg);
    return {
      name: s.name, mag: s.mag,
      altitudeDeg: round2(altitudeDeg), azimuthDeg: round2(azimuthDeg),
      compass: compassPoint(azimuthDeg),
      chartX: round2(r * Math.sin(theta)), chartY: round2(-r * Math.cos(theta)),
      visible: altitudeDeg > 0,
    };
  }).sort((a, b) => b.altitudeDeg - a.altitudeDeg);
  const visibleCount = stars.filter((s) => s.visible).length;
  return {
    latitude, longitude, date, hourUtc,
    julianDate: Math.round(jd * 10000) / 10000,
    lstHours: round2(lst), visibleCount, stars,
    notes: [
      "Chart x/y: zenith at (0,0), horizon at radius 1, north up, east right (print and hold overhead, flipped)",
      "Fixed J2000 coordinates; no precession or refraction — finder-chart accuracy",
    ],
  };
}

export const DEMO_INPUT: Input = { latitude: -23.55, longitude: -46.63, date: "2026-12-18", hourUtc: 1 };
