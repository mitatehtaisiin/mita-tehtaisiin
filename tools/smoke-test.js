#!/usr/bin/env node
// Savutesti: nopea tarkistus ennen committia ja puskua.
//
//   node tools/smoke-test.js             # datan eheys ja koodin jäsentyminen (ei riippuvuuksia, alle sekunti)
//   node tools/smoke-test.js --browser   # lisäksi sivu selaimessa: konsoli puhdas, kortit näkyvät, FI ja EN, 390 px
//
// Selainosa tarvitsee playwright-core-paketin (npm i --no-save playwright-core tai NODE_PATH) ja Chromen. Se käynnistää
// oman paikallisen palvelimen ja estää GoatCounter-pyynnöt, joten testiosumia ei synny. Pre-commit-hook ajaa dataosan.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.dirname(__dirname);
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };

function dataChecks() {
  const ctx = { console };
  vm.createContext(ctx);
  const files = ["config", "sources", "places", "i18n", "items", "ideas", "culture"];
  vm.runInContext(files.map(f => read(`data/${f}.js`)).join("\n")
    + ";globalThis.D = { CITIES, CATS, SOURCES, ITEMS, IDEAS, AGE_GROUPS, HOLIDAYS, HOLIDAY_ORGS, VANTAA_EVENTS, EVENT_APIS, SUBKINDS };", ctx);
  const D = ctx.D, groups = D.AGE_GROUPS.map(g => g.id), cats = new Set(D.CATS.map(c => c.id));
  const ids = new Set();
  D.ITEMS.forEach(i => {
    check(!ids.has(i.id), `kohde ${i.id}: tunnus kahdesti`); ids.add(i.id);
    check(cats.has(i.cat), `kohde ${i.id}: tuntematon kategoria ${i.cat}`);
    check(!i.city || D.CITIES[i.city], `kohde ${i.id}: tuntematon kaupunki ${i.city}`);
    check(typeof i.lat === "number" && typeof i.lon === "number", `kohde ${i.id}: koordinaatit puuttuvat`);
    check(i.fit && groups.every(g => [0, 1, 2].includes(i.fit[g])), `kohde ${i.id}: fit puuttuu tai on virheellinen`);
    check(Array.isArray(i.src) && i.src.length && i.src.every(k => D.SOURCES[k]), `kohde ${i.id}: lähdeavain puuttuu SOURCES:sta (${(i.src || []).filter(k => !D.SOURCES[k])})`);
    (i.notes || []).forEach(n => check(n.text && (n.until === undefined || /^\d{4}-\d{2}-\d{2}$/.test(n.until)), `kohde ${i.id}: huomion teksti puuttuu tai until on väärässä muodossa`));
  });
  D.IDEAS.forEach(i => check(i.fit && groups.every(g => [0, 1, 2].includes(i.fit[g])), `idea ${i.id}: fit puuttuu`));
  Object.entries(D.CITIES).forEach(([id, c]) => {
    check(D.HOLIDAYS[id] && D.HOLIDAY_ORGS[id], `kaupunki ${id}: lomatiedot puuttuvat`);
    c.sources.forEach(k => check(D.SOURCES[k], `kaupunki ${id}: lähdeavain ${k} puuttuu SOURCES:sta`));
  });
  D.VANTAA_EVENTS.forEach(r => check(r.length === 12 && /^\d{4}-\d{2}-\d{2}T\d\d:\d\d$/.test(r[2]), `Vantaan tapahtuma ${r[0]}: rivin muoto`));
  check(D.EVENT_APIS.length >= 2, "EVENT_APIS: rajapintoja puuttuu");
  try { new vm.Script(read("js/app.js"), { filename: "js/app.js" }); } catch (e) { errors.push(`js/app.js ei jäsenny: ${e.message}`); }
  const html = read("index.html");
  ["css/app.css", ...files.map(f => `data/${f}.js`), "js/app.js"].forEach(f => check(html.includes(`${f}?v=`), `index.html: ${f} puuttuu tai ilman ?v=-versiota`));
  return `${D.ITEMS.length} kohdetta, ${D.IDEAS.length} ideaa, ${Object.keys(D.CITIES).length} kaupunkia, ${D.VANTAA_EVENTS.length} Vantaan tapahtumaa`;
}

async function browserChecks() {
  let chromium;
  try { ({ chromium } = require("playwright-core")); } catch { errors.push("selaintesti: playwright-core ei löydy (npm i --no-save playwright-core)"); return; }
  const { spawn } = require("child_process");
  const port = 8700 + Math.floor(Math.random() * 200);
  const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], { cwd: ROOT, stdio: "ignore" });
  await new Promise(r => setTimeout(r, 900));
  const chrome = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  const browser = await chromium.launch(fs.existsSync(chrome) ? { executablePath: chrome } : {});
  try {
    for (const lang of ["Suomi", "English"]) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      const errs = [];
      page.on("pageerror", e => errs.push(e.message));
      page.on("console", m => { if (m.type() === "error" && !/goatcounter|ERR_FAILED|net::/.test(m.text())) errs.push(m.text()); });
      await page.route(/goatcounter/, r => r.abort());
      await page.addInitScript(l => { localStorage.setItem("pp-onboarded", "1"); localStorage.setItem("pp-city", "helsinki"); localStorage.setItem("pp-origin", "tori"); localStorage.setItem("pp-lang", l); localStorage.setItem("pp-agegroups", '["g3","g9"]'); }, lang);
      await page.goto(`http://127.0.0.1:${port}/index.html`);
      await page.waitForFunction(() => typeof EVENTS !== "undefined" && EVENTS.status !== "loading", null, { timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(1200);
      const act = (a, v) => page.evaluate(([a, v]) => { const x = document.createElement("button"); x.dataset.action = a; if (v != null) x.dataset.v = v; document.querySelector("#phone").appendChild(x); x.click(); x.remove(); }, [a, v]).then(() => page.waitForTimeout(500));
      const front = await page.evaluate(() => ({ cards: document.querySelectorAll("#find-list .card").length, top: document.querySelector("#find-list .card")?.getBoundingClientRect().top, wide: document.documentElement.scrollWidth,
        above: [...document.querySelectorAll("#view-find .scroll > *, #find-list > *")].slice(0, 16).map(e => `${e.className || e.id}:${Math.round(e.getBoundingClientRect().height)}`).join(" ") }));
      check(front.cards >= 5, `${lang}: etusivulla vain ${front.cards} korttia`);
      check(front.top < 520, `${lang}: ensimmäinen kortti alkaa vasta kohdasta ${Math.round(front.top)} px (${front.above})`);
      check(front.wide <= 390, `${lang}: sivu on leveämpi kuin ruutu (${front.wide} px)`);
      await page.evaluate(() => openItem(ITEMS.find(i => i.cat === "museum").id)); await page.waitForTimeout(500);
      check(await page.evaluate(() => !!document.querySelector('[data-modal="detail"] .age-fit')), `${lang}: tietonäkymän ikäryhmät puuttuvat`);
      await act("dismiss");
      for (const cat of ["events", "playground", "sport", "nature"]) { await act("set-cat", cat); check(await page.evaluate(() => document.querySelectorAll("#find-list .card, #find-list .empty").length > 0), `${lang}: kategoria ${cat} on tyhjä ilman selitystä`); }
      await act("set-cat", "all"); await act("open-filters"); await act("dismiss");
      await act("open-themes", "");
      const themes = await page.evaluate(() => ({ cats: document.querySelectorAll("#themes-body .th-cat").length, ideas: document.querySelectorAll("#themes-body .idea").length }));
      check(themes.cats >= 10 && themes.ideas >= 15, `${lang}: Kaikki teemat -näkymässä ${themes.cats} teemaa ja ${themes.ideas} ideaa`);
      await act("dismiss");
      await act("tab", "profile"); await act("open-sub", "family"); await act("dismiss"); await act("open-holidays"); await act("dismiss");
      await act("tab", "find"); await act("view", "map"); await page.waitForTimeout(800);
      check(!errs.length, `${lang}: konsolivirheitä: ${errs.slice(0, 3).join(" | ")}`);
      await page.close();
    }
  } finally { await browser.close(); server.kill(); }
}

(async () => {
  let summary = "";
  try { summary = dataChecks(); } catch (e) { errors.push(`data ei lataudu: ${e.message}`); }
  if (process.argv.includes("--browser") && !errors.length) await browserChecks();
  if (errors.length) { console.error(`Savutesti: ${errors.length} virhettä\n- ${errors.slice(0, 30).join("\n- ")}`); process.exit(1); }
  console.log(`Savutesti kunnossa: ${summary}${process.argv.includes("--browser") ? "; selain FI ja EN ilman virheitä" : ""}.`);
})();
