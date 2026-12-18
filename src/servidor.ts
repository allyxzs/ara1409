import { createServer } from "node:http";
import { makeChart, DEMO_INPUT, type Input } from "./estrelas.ts";
import { pagina } from "./pagina.ts";

export const PORTA = 14090;

function json(res: any, status: number, body: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

export function handler(req: any, res: any): void {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  if (url.pathname === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(pagina);
    return;
  }
  if (url.pathname === "/api/health") return json(res, 200, { ok: true, agente: "ara1409", porta: PORTA });
  if (url.pathname === "/api/demo") return json(res, 200, makeChart(DEMO_INPUT));
  if (url.pathname === "/api/chart" && req.method === "POST") {
    let data = "";
    req.on("data", (chunk: any) => { data += chunk; });
    req.on("end", () => {
      try {
        const input = JSON.parse(data || "{}") as Input;
        json(res, 200, makeChart(input));
      } catch (err) {
        json(res, 400, { error: String((err as Error).message || err) });
      }
    });
    return;
  }
  json(res, 404, { error: "not found" });
}

export function serve(): void {
  createServer(handler).listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 1409 Star Chart Maker at http://127.0.0.1:${PORTA}`);
  });
}
