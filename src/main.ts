#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { makeChart, DEMO_INPUT } from "./estrelas.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

const args: string[] = [];
let lang = "en";
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang") { lang = process.argv[++i] || ""; continue; }
  args.push(process.argv[i]);
}
if (!["en", "pt", "es"].includes(lang)) {
  console.error("invalid --lang, use en|pt|es");
  process.exit(2);
}
const cmd = args[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1409 1.0.0");
  else if (cmd === "demo") console.log(JSON.stringify(makeChart(DEMO_INPUT), null, 2));
  else if (cmd === "chart") {
    if (!args[1]) throw new Error("usage: ara1409 chart exemplo/observacao.json");
    console.log(JSON.stringify(makeChart(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    if (args[1]) { writeFileSync(args[1], graficoSvg()); console.log("wrote " + args[1]); }
    else process.stdout.write(graficoSvg());
  } else if (cmd === "serve") serve();
  else { console.error("commands: demo | chart <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]"); process.exit(2); }
} catch (err) {
  console.error("error:", (err as Error).message);
  process.exit(1);
}
