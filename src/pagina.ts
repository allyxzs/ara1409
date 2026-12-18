// Trilingual (EN/PT/ES) dark-premium interface.
export const pagina = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Star Chart Maker · ARA 1409</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;background:#070a14;color:#e8ecf8;min-height:100vh}
.wrap{max-width:1080px;margin:0 auto;padding:20px 16px 40px}
header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
.brand{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.logo{width:54px;height:54px;border-radius:16px;background:linear-gradient(135deg,#facc15,#1e293b);display:grid;place-items:center;font-weight:800;color:#0b0f1c;font-size:15px}
h1{margin:0;font-size:clamp(22px,4vw,34px)} .sub{color:#9aa7c7;margin:2px 0 0;max-width:620px}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);padding:5px;border-radius:999px;border:1px solid rgba(255,255,255,.12)}
.langs button{border:0;background:transparent;color:#cbd5f5;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#facc15;color:#0b0f1c}
.hero{margin:20px 0;border-radius:24px;padding:22px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.13);backdrop-filter:blur(10px);overflow:hidden}
.hero .tag{color:#facc15;font-weight:800;letter-spacing:.14em;text-transform:uppercase;font-size:12px}
.hero svg{width:100%;height:auto;display:block;margin-top:10px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}
.card{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.11);border-radius:20px;padding:18px;backdrop-filter:blur(8px)}
.card h2{margin:0 0 14px;font-size:17px}
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;color:#aebadd;font-size:13px;font-weight:600}
input{background:#0d1326;border:1px solid rgba(255,255,255,.16);color:#fff;border-radius:12px;padding:11px 12px;font-size:15px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
.btn{border:0;border-radius:999px;padding:12px 20px;font-weight:800;cursor:pointer;background:#facc15;color:#0b0f1c}
.btn.ghost{background:transparent;color:#facc15;border:1px solid #facc15}
.big{font-size:52px;font-weight:900;color:#facc15;line-height:1}
pre{white-space:pre-wrap;word-break:break-word;background:#0a0f20;border-radius:14px;padding:14px;font-size:12.5px;max-height:420px;overflow:auto}
footer{color:#7c89ab;font-size:13px;margin-top:22px;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between}
.pill{display:inline-block;padding:4px 11px;border-radius:999px;border:1px solid #facc15;color:#facc15;font-size:12px;font-weight:700}
</style></head><body><div class="wrap">
<header><div class="brand"><div class="logo">1409</div><div>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div></div>
<nav class="langs" aria-label="language">
<button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<section class="hero"><span class="tag" data-i18n="hero"></span><svg viewBox="0 0 900 240" role="img" aria-label="planisphere wheel"><circle cx="450" cy="120" r="105" fill="rgba(250,204,21,.07)" stroke="#facc15" stroke-width="3"/><circle cx="450" cy="120" r="72" fill="none" stroke="#facc15" stroke-width="2" opacity=".65"/><circle cx="450" cy="120" r="40" fill="none" stroke="#facc15" stroke-width="2" opacity=".45"/><line x1="450" y1="15" x2="450" y2="225" stroke="#facc15" opacity=".35"/><line x1="345" y1="120" x2="555" y2="120" stroke="#facc15" opacity=".35"/><circle cx="505" cy="72" r="6" fill="#fef9c3"/><circle cx="408" cy="88" r="4" fill="#fde68a"/><circle cx="470" cy="165" r="5" fill="#fef9c3"/><circle cx="392" cy="150" r="3.5" fill="#fde68a"/><text x="450" y="30" fill="#facc15" font-size="15" font-weight="bold" text-anchor="middle">N</text><text x="450" y="222" fill="#facc15" font-size="15" font-weight="bold" text-anchor="middle">S</text><text x="562" y="125" fill="#facc15" font-size="15" font-weight="bold">E</text><text x="322" y="125" fill="#facc15" font-size="15" font-weight="bold">W</text></svg></section>
<div class="grid">
<section class="card"><h2 data-i18n="inputs"></h2>
<label class="field"><span data-i18n="f_latitude"></span><input id="latitude" type="number" step="any" value="-23.55"></label>
<label class="field"><span data-i18n="f_longitude"></span><input id="longitude" type="number" step="any" value="-46.63"></label>
<label class="field"><span data-i18n="f_date"></span><input id="date" type="text" value="2026-12-18"></label>
<label class="field"><span data-i18n="f_hourUtc"></span><input id="hourUtc" type="number" step="any" value="1"></label>

<div class="actions"><button class="btn" id="run" data-i18n="run"></button>
<button class="btn ghost" id="demo" data-i18n="demo"></button></div></section>
<section class="card"><h2 data-i18n="result"></h2>
<div class="big" id="score">–</div><p><span class="pill" data-i18n="score"></span>
<span class="pill" id="health" data-i18n="health"></span></p>
<pre id="out"></pre></section></div>
<footer><span data-i18n="footer"></span><span>127.0.0.1:14090 · ARA 1409</span></footer>
</div><script>
const I18N = {"en": {"title": "Star Chart Maker", "subtitle": "Printable star-chart data for your latitude, date and hour: which bright stars are up, and where.", "hero": "Planisphere wheel", "run": "Make my chart", "demo": "Run demo", "result": "Result", "inputs": "Observer", "footer": "Local-first · no data leaves this machine", "health": "local server", "score": "bright stars above horizon", "waiting": "Set latitude, date and hour, then make your chart — or load the demo.", "lang": "Language", "f_latitude": "Latitude (°)", "f_longitude": "Longitude (°)", "f_date": "Date (YYYY-MM-DD)", "f_hourUtc": "Hour (UTC, 0–24)"}, "pt": {"title": "Star Chart Maker", "subtitle": "Dados de carta celeste imprimível para sua latitude, data e hora: quais estrelas brilhantes estão no céu, e onde.", "hero": "Roda do planisfério", "run": "Montar minha carta", "demo": "Rodar demonstração", "result": "Resultado", "inputs": "Observador", "footer": "Local e privado · nenhum dado sai desta máquina", "health": "servidor local", "score": "estrelas brilhantes acima do horizonte", "waiting": "Defina latitude, data e hora e monte sua carta — ou carregue a demonstração.", "lang": "Idioma", "f_latitude": "Latitude (°)", "f_longitude": "Longitude (°)", "f_date": "Data (AAAA-MM-DD)", "f_hourUtc": "Hora (UTC, 0–24)"}, "es": {"title": "Star Chart Maker", "subtitle": "Datos de carta celeste imprimible para tu latitud, fecha y hora: qué estrellas brillantes están arriba, y dónde.", "hero": "Rueda del planisferio", "run": "Crear mi carta", "demo": "Ejecutar demo", "result": "Resultado", "inputs": "Observador", "footer": "Local y privado · ningún dato sale de esta máquina", "health": "servidor local", "score": "estrellas brillantes sobre el horizonte", "waiting": "Define latitud, fecha y hora y crea tu carta — o carga la demo.", "lang": "Idioma", "f_latitude": "Latitud (°)", "f_longitude": "Longitud (°)", "f_date": "Fecha (AAAA-MM-DD)", "f_hourUtc": "Hora (UTC, 0–24)"}};
const FIELDS = ["latitude", "longitude", "date", "hourUtc"];
const NUMERIC = ["latitude", "longitude", "hourUtc"];
let lang = localStorage.getItem("ara1409-lang") || "en";
if (!I18N[lang]) lang = "en";
function apply(l){ lang = l; localStorage.setItem("ara1409-lang", l);
  document.documentElement.lang = l === "pt" ? "pt-BR" : l;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = I18N[l][el.dataset.i18n] || el.dataset.i18n; });
  document.querySelectorAll(".langs button").forEach(b => b.classList.toggle("on", b.dataset.lang === l));
  if (!document.getElementById("out").textContent) document.getElementById("out").textContent = I18N[l].waiting;
}
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));
function show(data){ document.getElementById("out").textContent = JSON.stringify(data, null, 2);
  const s = data.score ?? data.visibleCount ?? data.passesPerDay ?? data.nextScore;
  document.getElementById("score").textContent = (s === undefined || s === null) ? "–" : String(Math.round(s * 10) / 10); }
async function post(path, body){ const r = await fetch(path, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(body||{})}); show(await r.json()); }
document.getElementById("run").addEventListener("click", () => { const body = {};
  FIELDS.forEach(id => { const v = document.getElementById(id).value; body[id] = NUMERIC.includes(id) ? Number(v) : v; });
  post("/api/chart", body); });
document.getElementById("demo").addEventListener("click", async () => { const r = await fetch("/api/demo"); show(await r.json()); });
fetch("/api/health").then(r => r.json()).then(h => { document.getElementById("health").textContent = "● " + h.agente + " :" + h.porta; }).catch(()=>{});
apply(lang);
</script></body></html>
`;
