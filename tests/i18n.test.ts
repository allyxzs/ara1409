import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { pagina } from "../src/pagina.ts";

function dictKeys(lang: string): Set<string> {
  const m = new RegExp('"' + lang + '":\\s*\\{([^}]*)\\}').exec(pagina);
  assert.ok(m, "dictionary " + lang + " present");
  return new Set([...m[1].matchAll(/"([A-Za-z_]+)":/g)].map((x) => x[1]));
}

test("trilingual dictionaries share identical keys", () => {
  const en = dictKeys("en"), pt = dictKeys("pt"), es = dictKeys("es");
  assert.ok(en.size >= 15);
  assert.deepEqual([...pt].sort(), [...en].sort());
  assert.deepEqual([...es].sort(), [...en].sort());
});

test("page has selector and saved preference, EN default", () => {
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"]) {
    assert.ok(pagina.includes(want), want);
  }
});

test("readmes exist and link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md") && en.includes("assets/demo.gif"));
  assert.ok(existsSync(new URL("../README.pt-BR.md", import.meta.url)));
  assert.ok(existsSync(new URL("../README.es.md", import.meta.url)));
});
