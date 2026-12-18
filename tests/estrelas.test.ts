import { test } from "node:test";
import assert from "node:assert/strict";
import { CATALOG, julianDate, gmstHours, compassPoint, altAz, makeChart, DEMO_INPUT } from "../src/estrelas.ts";
import { graficoSvg } from "../src/grafico.ts";

test("catalog has 18 bright stars", () => {
  assert.equal(CATALOG.length, 18);
  assert.equal(CATALOG[0].name, "Sirius");
});

test("julian date of J2000 epoch", () => {
  assert.ok(Math.abs(julianDate("2000-01-01", 12) - 2451545.0) < 0.001);
});

test("gmst at J2000 is about 18.697h", () => {
  assert.ok(Math.abs(gmstHours(2451545.0) - 18.697) < 0.01);
});

test("compass points", () => {
  assert.equal(compassPoint(0), "N");
  assert.equal(compassPoint(90), "E");
  assert.equal(compassPoint(181), "S");
  assert.equal(compassPoint(315), "NW");
});

test("star on meridian at equator culminates high", () => {
  const sirius = CATALOG[0];
  const { altitudeDeg } = altAz(sirius, 0, sirius.raHours);
  assert.ok(Math.abs(altitudeDeg - (90 - 16.72)) < 0.5);
});

test("demo chart is sane and deterministic", () => {
  const a = makeChart(DEMO_INPUT);
  const b = makeChart(DEMO_INPUT);
  assert.deepEqual(a, b);
  assert.ok(a.visibleCount >= 5 && a.visibleCount <= 18);
  assert.equal(a.stars.length, 18);
  for (const s of a.stars) {
    assert.ok(s.altitudeDeg >= -90 && s.altitudeDeg <= 90);
    assert.ok(s.azimuthDeg >= 0 && s.azimuthDeg < 360);
  }
});

test("validation rejects bad input", () => {
  assert.throws(() => makeChart({ latitude: 100, longitude: 0, date: "2026-12-18", hourUtc: 1 }));
  assert.throws(() => makeChart({ latitude: 0, longitude: 0, date: "18/12/2026", hourUtc: 1 }));
});

test("grafico is deterministic svg with stars", () => {
  const svg = graficoSvg();
  assert.equal(svg, graficoSvg());
  assert.ok(svg.includes("<svg") && svg.includes("Star chart"));
});
