import { test } from "node:test";
import assert from "node:assert/strict";
import { handler, PORTA } from "../src/servidor.ts";

function call(method: string, url: string, body?: string): Promise<{ status: number; text: string }> {
  return new Promise((resolve) => {
    const listeners: Record<string, Function> = {};
    const req: any = { method, url, on: (ev: string, fn: Function) => { listeners[ev] = fn; } };
    const res: any = {
      status: 0, text: "",
      writeHead(status: number) { this.status = status; },
      end(text: string) { this.text = text; resolve({ status: this.status, text }); },
    };
    handler(req, res);
    if (body !== undefined) { listeners["data"]?.(body); listeners["end"]?.(); }
  });
}

test("health endpoint", async () => {
  const r = await call("GET", "/api/health");
  assert.equal(r.status, 200);
  const body = JSON.parse(r.text);
  assert.equal(body.agente, "ara1409");
  assert.equal(body.porta, PORTA);
});

test("demo and chart endpoints", async () => {
  const demo = await call("GET", "/api/demo");
  assert.equal(JSON.parse(demo.text).stars.length, 18);
  const chart = await call("POST", "/api/chart",
    JSON.stringify({ latitude: 40, longitude: -3.7, date: "2026-12-18", hourUtc: 22 }));
  assert.equal(chart.status, 200);
  assert.ok(JSON.parse(chart.text).visibleCount >= 0);
});

test("index serves trilingual page", async () => {
  const r = await call("GET", "/");
  assert.equal(r.status, 200);
  assert.ok(r.text.includes("Star Chart Maker"));
});
