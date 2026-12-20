    const GC_ON = !!GOATCOUNTER_CODE && /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/.test(location.hostname);
    if (GC_ON) {
      const gc = document.createElement("script");
      gc.async = true;
      gc.src = "https://gc.zgo.at/count.js";
      gc.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
      document.head.appendChild(gc); // sivulataus lasketaan kerran, kun skripti latautuu
    }
    // Kaikki seurantakutsut kulkevat tämän kautta. Ei tee mitään, jos GoatCounter ei latautunut (esim. mainosesto), eikä
    // koskaan kaada sivua. Sama polku lähetetään enintään kerran 10 sekunnissa. Polkuun ei koskaan laiteta hakusanoja,
    // koordinaatteja, perheen tietoja eikä lasten tarkkoja ikiä.
    const TRACKED = new Map();
    function track(path) {
      try {
        if (!GC_ON || !window.goatcounter || typeof window.goatcounter.count !== "function") return;
        const now = Date.now();
        if (now - (TRACKED.get(path) || 0) < 1e4) return;
        TRACKED.set(path, now);
        window.goatcounter.count({ path, title: path, event: true });
      } catch (error) { /* seuranta ei saa vaikuttaa sivuun */ }
    }
    const plain = text => text.replace(/&shy;/g, "");
    POOL_KINDS.forEach(kind => { kind.match = item => (item.pool || []).includes(kind.id); });
    const staffedRegion = item => (item.muni === "Kirkkonummi" ? "kirkkonummi" : item.city === "espoo" ? "espoo" : "helsinki");
    // Ohjattu toiminta tauolla (staffedPaused = viimeinen taukopäivä): kohde on Ohjatut-ryhmässä, mutta ohjelmalaatikkoa ja ohjelmaideoita ei näytetä.
    const staffedPaused = item => !!item.staffedPaused && new Date() < new Date(dateOf(item.staffedPaused).getTime() + 864e5);
    const CAFE_WD = [null, ["ma", "Mon"], ["ti", "Tue"], ["ke", "Wed"], ["to", "Thu"], ["pe", "Fri"]];
    function staffedHTML(item) {
      if (!item.staffed || staffedPaused(item)) return "";
      const [fi, en] = STAFFED_INFO[staffedRegion(item)], label = lx("Viikko-ohjelma", "Weekly programme");
      const cafe = item.cafe ? `<p><span aria-hidden="true">☕ </span>${lx(`Tänään tavataan -kahvila ${CAFE_WD[item.cafe[0]][0]} klo ${item.cafe[1]}`, `Meet-up café for families who speak other languages: ${CAFE_WD[item.cafe[0]][1]} ${item.cafe[1].replace("–", ":00–")}:00`)}</p>` : "";
      return `<div class="staffed-info" data-notr><p>${lx(fi, en)}</p>${cafe}${item.weekly ? `<a class="hours-link" href="${item.weekly}" target="_blank" rel="noopener noreferrer" aria-label="${label} (${NEW_TAB()})">🗓️ ${label} ↗</a>` : ""}</div>`;
    }
    // Lomaviikon huomio Helsingin ohjattuihin leikkipuistoihin syys- ja talvilomalla (sama HOLIDAYS-kalenteri kuin lomasivulla).
    // Espoon asukaspuistoille ei lisätä: lähteen mukaan koululaistoimintaa ei ole loma-aikoina eikä lomaohjelmaa mainita.
    function holidayNote(item) {
      if (!item.staffed || staffedPaused(item) || staffedRegion(item) !== "helsinki") return "";
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const on = HOLIDAYS.helsinki.years.some(([, list]) => list.some(([, name, from, to]) => (name === "Syysloma" || name === "Talviloma") && today >= dateOf(from) && today <= dateOf(to)));
      return on ? `<p class="ev-range note-row" data-notr><span aria-hidden="true">📌 </span>${lx("Lomaviikolla osassa puistoista maksutonta lomaohjelmaa, katso puiston sivu.", "During the school holiday week some playgrounds run a free holiday programme – check the playground's own page.")}</p>` : "";
    }
    // Tänään tavataan -kahvila: vain arkipäivinä ja kouluvuoden aikana (ei kesä–heinäkuussa).
    const cafeDay = () => { const d = new Date(), wd = d.getDay(), m = d.getMonth() + 1; return wd >= 1 && wd <= 5 && m !== 6 && m !== 7; };
    const lunchOf = item => (item.lunch && LUNCH[item.city === "espoo" ? "espoo" : "helsinki"]) || null;
    const lunchRange = item => { const l = lunchOf(item); return l && [dateOf(item.lunchFrom || l.from), dateOf(item.lunchUntil || l.until)]; };
    const lunchOn = item => { const r = lunchRange(item); if (!r) return false; const now = new Date(); return now >= r[0] && now < new Date(r[1].getTime() + 864e5); };
    function lunchNote(item) {
      if (!lunchOn(item)) return "";
      const l = lunchOf(item), part = item.lunchFrom || item.lunchUntil, [a, b] = lunchRange(item);
      const range = `${a.getDate()}.${a.getMonth() + 1}.–${b.getDate()}.${b.getMonth() + 1}.`;
      const text = isEN() ? (part ? l.partEn : l.en) : (part ? l.part : l.fi);
      return `<p class="ev-range note-row" data-notr><span aria-hidden="true">🍲 </span>${text.replace("{range}", range)}</p>`;
    }
    const subKind = id => (SUBKINDS[S.cat] || []).find(kind => kind.id === id);
    // Tekemisen ideat: jokainen idea johtaa sopiviin kohteisiin.
    const extrasText = i => `${i.name} ${(i.extras || []).join(" ")} ${(i.poolNotes || []).join(" ")}`;
    function ideaGuideHTML() {
      const idea = S.idea && ideaOf(S.idea), g = idea && (isEN() ? { ...IDEA_GUIDES[idea.id], ...IDEA_GUIDES_EN[idea.id] } : IDEA_GUIDES[idea.id]);
      if (!g) return "";
      const list = items => `<ul>${items.map(text => `<li>${text}</li>`).join("")}</ul>`;
      if (g.kind === "try") return tryGuideHTML(idea, g, list);
      const rentTypes = { skate: ["skate"], ski: ["ski", "snowshoe"], sled: ["sled"] }[idea.id];
      const label = isEN() ? trEN(idea.label) : idea.label;
      return `<section class="guide" data-notr aria-label="Idea: ${label}">
        <div class="g-head"><span class="ie" aria-hidden="true">${idea.emoji}</span><div><h3>${label}</h3><p class="${S.guideMore ? "" : "clamp"}" id="g-desc">${g.desc}</p><button class="g-more" type="button" data-action="guide-more" aria-expanded="${S.guideMore}" aria-controls="g-desc" hidden>${S.guideMore ? lx("Näytä vähemmän", "Show less") : lx("Lue lisää", "Read more")}</button></div>
          <button class="g-close" type="button" data-action="set-idea" data-v="${idea.id}" aria-label="${lx("Sulje idea", "Close idea")} ${label}">${ico("x")}</button></div>
        <div class="g-facts ${S.guideMore ? "" : "clamp"}"><span>⏱ ${g.time}</span><span>👧 ${lx("Kivointa", "Best for")}: ${g.age}</span></div>
        ${(g.links || (g.link ? [g.link] : [])).map(([label, url]) => `<p class="g-link"><a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} (${NEW_TAB()})">${label} ↗</a></p>`).join("")}
        ${g.gear.length ? `<details><summary>${lx("Mitä mukaan", "What to bring")}</summary>${list(g.gear)}</details>` : ""}
        ${g.tips.length ? `<details><summary>${lx("Näin onnistutte", "Tips for success")}</summary>${list(g.tips)}<p class="g-src g-src-in">${lx("Vinkit perustuvat vanhempien kokemuksiin ja järjestöjen ohjeisiin", "Tips are based on parents' experiences and organisations' advice")}: ${g.src.map(key => `<a href="${S_[key][1]}" target="_blank" rel="noopener noreferrer">${S_[key][0]} ↗</a>`).join(" · ")}</p></details>` : ""}
        ${g.season && g.season.months.includes(new Date().getMonth() + 1) ? `<details class="g-season"><summary>${g.season.title}</summary>${list(g.season.tips)}<p class="g-src g-src-in">${lx("Lähteet", "Sources")}: ${g.season.src.map(key => `<a href="${S_[key][1]}" target="_blank" rel="noopener noreferrer">${S_[key][0]} ↗</a>`).join(" · ")}</p></details>` : ""}
        ${idea.id === "story" && !ideaItems("story").some(i => i.liveEvent && i.tc !== "later") ? `<p class="fine">${lx("Satutunnit näkyvät, kun kirjastot ovat julkaisseet ne.", "Story times appear once libraries have published them.")}</p>` : ""}
        ${rentTypes ? rentalsHTML(rentTypes) : ""}
      </section>`;
    }
    // Kokeile uutta lajia -kortti (sama pohja kaikille lajeille).
    function tryGuideHTML(idea, g, list) {
      const label = isEN() ? trEN(idea.label) : idea.label;
      const near = ideaItems(idea.id).slice(0, 5);
      const rows = near.map(i => `<button class="he-row" type="button" data-action="open-item" data-id="${i.id}"><span aria-hidden="true">${i.emoji[0]}</span><span><strong>${i.name}</strong><small>${[shownPlace(i) || itemCity(i), fmtDist(i.dist), trackSnow(i) ? lx("lumen alla", "under snow") : ""].filter(Boolean).join(" · ")}</small></span></button>`).join("");
      return `<section class="guide try-guide" data-notr aria-label="${lx("Kokeile uutta lajia", "Try a new sport")}: ${label}">
        <div class="g-head"><span class="ie" aria-hidden="true">${idea.emoji}</span><div><h3>${label}</h3></div>
          <button class="g-close" type="button" data-action="set-idea" data-v="${idea.id}" aria-label="${lx("Sulje idea", "Close idea")} ${label}">${ico("x")}</button></div>
        <div class="g-facts"><span>👧 ${g.age}</span><span>💶 ${lx("Maksuton", "Free")}</span><span>❄️ ${lx("Lumettomana aikana", "When there's no snow")}</span></div>
        <h4>${lx("Mitä se on", "What is it?")}</h4><p>${g.desc}</p>
        <h4>${lx("Mitä tarvitset", "What you need")}</h4>${list(g.need)}
        <h4>${lx("Vinkki aloittajalle", "Tip for beginners")}</h4><p>${g.tip}</p>
        ${g.extra ? `<p class="try-extra">${g.extra[0]} <a href="${g.extra[1][1]}" target="_blank" rel="noopener noreferrer" aria-label="${g.extra[1][0]} (${NEW_TAB()})">${g.extra[1][0]} ↗</a></p>` : ""}
        <h4>${lx("Lähimmät paikat", "Nearest places")}</h4>${rows || `<p class="fine">${lx("Ei paikkoja tällä seudulla.", "No places in this region.")}</p>`}
        <p class="g-link"><a href="${g.link[1]}" target="_blank" rel="noopener noreferrer" aria-label="${g.link[0]} (${NEW_TAB()})">${g.link[0]} ↗</a></p>
      </section>`;
    }
    const FIRE_WARNING = ["Ilmatieteen laitos: varoitukset", "https://www.ilmatieteenlaitos.fi/varoitukset"];

    // ages = [ikä alin, ikä ylin]; ev.in = minuuttia alkuun (negatiivinen = käynnissä).
    const UIRAS_URL = "https://iot.fvh.fi/opendata/uiras/uiras_latest.geojson";
    const WATER = { status: "loading", at: 0, data: {} };
    // 695 tekojää, 406 luistelukenttä, 407 luistelureitti, 191 latu (samat palvelut kuin ulkoliikunta.fi:ssä).
    const SPORT_URL = "https://api.hel.fi/servicemap/v2/unit/?service=695,406,407,191&include=observations&only=name,location,municipality,observations,services,address_zip&page_size=1000";
    const SPORT = { status: "loading", at: 0 };
    ITEMS.forEach(item => { item.city = item.city || "helsinki"; });

    // Toistuvat näytökset (sched): seuraava näytös lasketaan laitteen kellosta.
    // days = viikonpäivät (0 = su), seasons = [["kk-pv", "kk-pv"]], dates = yksittäiset päivät.
    const WD = ["Su", "Ma", "Ti", "Ke", "To", "Pe", "La"];
    const pad2 = n => String(n).padStart(2, "0");
    function nextShow(sched, now) {
      for (let d = 0; d < 21; d++) {
        const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
        const md = `${pad2(day.getMonth() + 1)}-${pad2(day.getDate())}`;
        const ok = sched.dates ? sched.dates.includes(`${day.getFullYear()}-${md}`)
          : sched.days.includes(day.getDay()) && !(sched.skip || []).includes(md)
            && sched.seasons.some(([from, to]) => from <= to ? md >= from && md <= to : md >= from || md <= to);
        if (!ok) continue;
        const [h, m] = sched.from.split(":").map(Number);
        const start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
        if (start.getTime() + sched.dur * 6e4 <= now.getTime()) continue;
        return { start, offset: d };
      }
      return null;
    }
    // Yksittäisinä päivinä (dates) olevilla näytöksillä on loppu: kun viimeinenkin on ohi, kohde ei näy listassa eikä kartalla.
    // Kausittain toistuvilla (days + seasons) on aina tuleva kausi.
    const schedEnded = (sched, now) => !!sched.dates && !sched.dates.some(iso => {
      const [h, m] = sched.from.split(":").map(Number);
      const [y, mo, d] = iso.split("-").map(Number);
      return new Date(y, mo - 1, d, h, m).getTime() + sched.dur * 6e4 > now.getTime();
    });
    function applySchedules() {
      const now = new Date();
      const fmt = date => `${WD[date.getDay()]} ${date.getDate()}.${date.getMonth() + 1}. klo ${pad2(date.getHours())}.${pad2(date.getMinutes())}`;
      ITEMS.filter(item => item.sched).forEach(item => {
        const next = nextShow(item.sched, now);
        if (schedEnded(item.sched, now)) item.ev = { day: "later", ended: true, when: "Näytökset ovat päättyneet" };
        else if (!next) item.ev = { day: "later", when: "Ei näytöksiä lähiaikoina" };
        else if (next.offset === 0) item.ev = { day: "today", in: Math.round((next.start - now) / 6e4), dur: item.sched.dur, when: fmt(next.start), start: next.start };
        else if (next.offset <= 7 && (next.start.getDay() === 0 || next.start.getDay() === 6)) item.ev = { day: "weekend", when: fmt(next.start), dur: item.sched.dur, start: next.start };
        else if (next.offset === 1) item.ev = { day: "tomorrow", when: fmt(next.start), dur: item.sched.dur, start: next.start };
        else item.ev = { day: "later", when: fmt(next.start), start: next.start };
      });
    }
    applySchedules();

    const MAP_SVG = `
      <svg viewBox="0 0 390 780" width="390" height="780" aria-hidden="true">
        <rect width="390" height="780" fill="#d6e8f5"/>
        <path d="M44 0H390V205L338 224L306 262L288 300L266 322L248 348L270 374L252 396L232 424L198 436L172 414L150 394L126 372L112 342L100 304L84 282L60 266L44 246L36 200L34 120Z" fill="#f4f0e8"/>
        <ellipse cx="296" cy="406" rx="22" ry="12" fill="#f4f0e8"/>
        <ellipse cx="352" cy="251" rx="24" ry="13" fill="#f4f0e8"/>
        <ellipse cx="138" cy="226" rx="24" ry="14" fill="#d6e8f5"/>
        <ellipse cx="236" cy="402" rx="28" ry="14" fill="#dcebd3"/>
        <ellipse cx="80" cy="256" rx="22" ry="14" fill="#dcebd3"/>
        <ellipse cx="196" cy="122" rx="42" ry="52" fill="#dcebd3"/>
        <ellipse cx="108" cy="70" rx="30" ry="72" fill="#dcebd3"/>
        <ellipse cx="296" cy="406" rx="12" ry="6" fill="#dcebd3"/>
        <ellipse cx="352" cy="251" rx="14" ry="7" fill="#dcebd3"/>
        <g fill="none" stroke="#fff" stroke-linecap="round">
          <path d="M170 0C176 100 158 200 165 262S190 330 205 362" stroke-width="6"/>
          <path d="M96 292L250 332" stroke-width="5"/>
          <path d="M150 318L318 286" stroke-width="5"/>
          <path d="M258 0C256 100 246 200 250 296" stroke-width="5"/>
          <path d="M60 180L260 160" stroke-width="3"/>
          <path d="M120 360L240 356" stroke-width="3"/>
          <path d="M140 250L204 236" stroke-width="3"/>
          <path d="M215 150C225 200 215 260 205 300" stroke-width="3"/>
        </g>
        <g font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#9690a6">
          <text x="112" y="190">Töölö</text><text x="228" y="150">Kallio</text><text x="126" y="338">Kamppi</text>
          <text x="248" y="290">Kruununhaka</text><text x="190" y="428">Kaivopuisto</text>
        </g>
        <text x="112" y="231" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#6fa3c6">Töölönlahti</text>
      </svg>`;

    const MAPS = {
      helsinki: MAP_SVG,
      espoo: `
        <svg viewBox="0 0 390 780" width="390" height="780" aria-hidden="true">
        <rect width="390" height="780" fill="#f4f0e8"/>
        <path d="M-195 434L39 411L97 434L156 442L226 395L312 349L343 286L265 255L281 177L429 161L429 879L-195 879Z" fill="#d6e8f5"/>
        <ellipse cx="195" cy="302" rx="26" ry="18" fill="#dcebd3"/>
        <ellipse cx="140" cy="372" rx="30" ry="14" fill="#dcebd3"/>
        <ellipse cx="296" cy="193" rx="22" ry="26" fill="#dcebd3"/>
        <g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="M136 -18L176 177L195 333L164 411" stroke-width="6"/><path d="M-195 239L39 255L195 271L429 224" stroke-width="5"/><path d="M39 317L218 286L304 208" stroke-width="3"/></g>
        <g font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#9690a6"><text x="230" y="282">Tapiola</text><text x="296" y="197">Otaniemi</text><text x="58" y="333">Niittykumpu</text><text x="97" y="392">Haukilahti</text></g>
        <g font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="#6fa3c6"><text x="195" y="489">Suomenlahti</text><text x="343" y="224">Laajalahti</text></g>
        </svg>`
    };

    // Lucide-kuvakkeet (lucide.dev, ISC-lisenssi) inline-SVG:nä: vain kuvakkeen sisältö, ico() lisää kehyksen.
    const ICONS = {
      "compass": '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
      "gem": '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
      "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      "heart": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
      "user": '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      "search": '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
      "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
      "sliders-horizontal": '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
      "locate": '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/>',
      "map": '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
      "list": '<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
      "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      "chevron-left": '<path d="m15 18-6-6 6-6"/>',
      "chevron-right": '<path d="m9 18 6-6-6-6"/>',
      "share": '<path d="M12 2v13"/><path d="m16 6-4-4-4 4"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>',
      "navigation": '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/>',
      "layout-grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
      "calendar": '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
      "ferris-wheel": '<circle cx="12" cy="12" r="2"/><path d="M12 2v4"/><path d="m6.8 15-3.5 2"/><path d="m20.7 7-3.5 2"/><path d="M6.8 9 3.3 7"/><path d="m20.7 17-3.5-2"/><path d="m9 22 3-8 3 8"/><path d="M8 22h8"/><path d="M18 18.7a9 9 0 1 0-12 0"/>',
      "trees": '<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
      "bike": '<path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17"/><circle cx="16" cy="5" r="1" fill="currentColor"/><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/>',
      "ship": '<path d="M12 2v2"/><path d="M12 9.189V13"/><path d="M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"/><path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
      "waves": '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 19q2.5 2 5 0t5 0 5 0 5 0"/><path d="M2 5q2.5 2 5 0t5 0 5 0 5 0"/>',
      "umbrella": '<path d="M12 13v7a2 2 0 0 0 4 0"/><path d="M12 2v2"/><path d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"/>',
      "book-open": '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
      "paw-print": '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"/>',
      "landmark": '<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
      "castle": '<path d="M10 5V3"/><path d="M14 5V3"/><path d="M15 21v-3a3 3 0 0 0-6 0v3"/><path d="M18 3v8"/><path d="M18 5H6"/><path d="M22 11H2"/><path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9"/><path d="M6 3v8"/>',
      "toy-brick": '<rect width="18" height="12" x="3" y="8" rx="1"/><path d="M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3"/><path d="M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3"/>',
      "binoculars": '<path d="M10 10h4"/><path d="M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"/><path d="M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"/><path d="M22 16H2"/><path d="M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"/><path d="M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"/>',
      "baby": '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M15 12h.01"/><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/><path d="M9 12h.01"/>',
      "tornado": '<path d="M21 4H3"/><path d="M18 8H6"/><path d="M19 12H9"/><path d="M16 16h-6"/><path d="M11 20H9"/>',
      "tree-palm": '<path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>',
      "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
      "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      "flame": '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
      "footprints": '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"/><path d="M16 17h4"/><path d="M4 13h4"/>',
      "snowflake": '<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>',
      "ice-skate": '<path d="M12 3 6.45 4.585A2 2 0 0 0 5 6.51V16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2 3 3 0 0 0-1.8-2.8L12 11l-3 1"/><path d="M12 2v9"/><path d="M12 7 9 8"/><path d="M16 18v4"/><path d="M3 22h14c2.1 0 3.9-1.1 5-2.7"/><path d="M8 18v4"/>',
      "mountain-snow": '<path d="m8 3 4 8 5-5 5 15H2z"/><path d="M4.14 15.08q3.93-2.355 7.86.42c2.74 1.94 5.49 2 8.23.19"/>',
      "person-standing": '<path d="M12 8v6"/><path d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21"/><path d="M5 6s3.5 2 7 2 7-2 7-2"/><circle cx="12" cy="4" r="1" fill="currentColor"/>',
      "fish": '<path d="M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/><path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"/><path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"/>',
      "rabbit": '<path d="M13 16a3 3 0 0 1 2.24 5"/><path d="M18 12h.01"/><path d="M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3"/><path d="M20 8.54V4a2 2 0 1 0-4 0v3"/><path d="M7.612 12.524a3 3 0 1 0-1.6 4.3"/>',
      "fence": '<path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"/><path d="M6 8h4"/><path d="M6 18h4"/><path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"/><path d="M14 8h4"/><path d="M14 18h4"/><path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z"/>',
      "puzzle": '<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
      "palette": '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
      "train-front": '<path d="M8 3.1V7a4 4 0 0 0 8 0V3.1"/><path d="m9 15-1-1"/><path d="m15 15 1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"/><path d="m8 19-2 3"/><path d="m16 19 2 3"/>',
      "building-2": '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
      "book-open-text": '<path d="M12 5v16"/><path d="M16 13h2"/><path d="M16 9h2"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/><path d="M6 13h2"/><path d="M6 9h2"/>',
      "drama": '<path d="M10 11h.01"/><path d="M14 6h.01"/><path d="M18 6h.01"/><path d="M6.5 13.1h.01"/><path d="M22 5c0 9-4 12-6 12s-6-3-6-12q0-3 6-3c6 0 6 1 6 3"/><path d="M17.4 9.9c-.8.8-2 .8-2.8 0"/><path d="M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7"/><path d="M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4"/>',
      "party-popper": '<path d="M10 2.015a3 3 0 0 1 .836 3.216"/><path d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2"/><path d="M15 2h.01"/><path d="M21 16h.01"/><path d="M22 11.764a3 3 0 0 0-4.246.247"/><path d="M22 7h.01"/><path d="M3.828 15.828 8.13 20.13"/><path d="m5.46 11.462 7.001 7"/><path d="M6 3h.01"/><path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z"/>',
      "music": '<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
      "scissors": '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
      "leaf": '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>',
      "film": '<rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 3v18" /><path d="M3 7.5h4" /><path d="M3 12h18" /><path d="M3 16.5h4" /><path d="M17 3v18" /><path d="M17 7.5h4" /><path d="M17 16.5h4" />',
      "clapperboard": '<path d="m12.296 3.464 3.02 3.956" /><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" /><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="m6.18 5.276 3.1 3.899" />',
      "gamepad-2": '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"/>',
      "mountain": '<path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"/>',
      "circle-dot": '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="10"/>',
      "land-plot": '<path d="m12 8 6-3-6-3v10"/><path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"/><path d="m6.49 12.85 11.02 6.3"/><path d="M17.51 12.85 6.5 19.15"/>',
      "crosshair": '<circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/>',
      "car-front": '<path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/>',
      "roller-coaster": '<path d="M6 19V5"/><path d="M10 19V6.8"/><path d="M14 19v-7.8"/><path d="M18 5v4"/><path d="M18 19v-6"/><path d="M22 19V9"/><path d="M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65"/>'
    };
    const ico = (name, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
    // Alatyyppien ja tapahtumien aiheiden kuvakkeet; väri tulee kategoriasta.
    const SUB_ICON = {
      events: { baby: "baby", story: "book-open-text", music: "music", show: "drama", film: "clapperboard", craft: "scissors", move: "person-standing" },
      playground: { gem: "gem", staffed: "users" },
      pool: { outdoor: "sun", spa: "tree-palm", slide: "tornado", kids: "baby" },
      nature: { hub: "house", fire: "flame", trail: "footprints", winter: "snowflake" },
      sport: { skate: "ice-skate", ski: "mountain-snow", try: "person-standing" },
      animals: { zoo: "fish", farm: "rabbit", pasture: "fence" },
      museum: { kids: "puzzle", art: "palette", history: "train-front" },
      fun: { park: "roller-coaster", jump: "person-standing", climb: "mountain", bowl: "circle-dot", minigolf: "land-plot", laser: "crosshair", kart: "car-front", cinema: "film" }
    };
    // Uimapaikoissa allastyyppi valitaan tässä järjestyksessä: lastenallas on lähes kaikissa, joten se ratkaisee vasta viimeisenä.
    const SUB_ORDER = { pool: ["outdoor", "spa", "slide", "kids"], playground: ["gem"] }; // ohjattu leikkipuisto pitää leikkipuiston kuvakkeen
    const TOPIC_ICON = { satutunti: "book-open-text", teatteri: "drama", tanssi: "party-popper", musiikki: "music", kädentaidot: "scissors", luonto: "leaf", pelit: "gamepad-2" };
    function iconOf(item) {
      if (item.topic && TOPIC_ICON[item.topic]) return TOPIC_ICON[item.topic];
      const kinds = SUBKINDS[item.cat];
      if (kinds) {
        const order = SUB_ORDER[item.cat] || kinds.map(kind => kind.id);
        const hit = order.map(id => kinds.find(kind => kind.id === id)).find(kind => kind && kind.match(item));
        if (hit) return SUB_ICON[item.cat][hit.id];
      }
      return CAT[item.cat].icon;
    }
    // Värineliö: kategorian väri, tumma kuvake. Merkitys on aina tekstissä, joten neliö on aria-hidden.
    const square = (color, icon, cls = "") => `<span class="sq${cls ? ` ${cls}` : ""}" style="--c:${color}" aria-hidden="true">${ico(icon, "sq-i")}</span>`;

    const S = {
      tab: "find", time: "now", cat: "all", quick: new Set(), ages: new Set(), sort: "fit", city: "helsinki", origin: "tori", radius: 3000,
      query: "", saved: new Set(), selected: null, lang: "Suomi",
      idea: null, guideMore: false, poolKind: null, car: false, more: new Set(), onboarded: false,
      // Perhe ja budjetti: määrää koko perheen hinnan. on = käyttäjä on asettanut perheen.
      family: { adults: 2, counts: {}, budget: 0, on: false },
      geo: null, fixed: null
    };
    const reach = () => S.car ? REACH.car : REACH.nocar;
    // Ulkoasu: dark (oletus), light tai auto (laitteen mukaan). Ensimmäinen asetus tehdään jo <head>-osassa.
    const THEMES = [["dark", "Tumma (oletus)"], ["light", "Vaalea"], ["auto", "Laitteen mukaan"]];
    const LIGHT_MQ = window.matchMedia ? matchMedia("(prefers-color-scheme: light)") : null;
    function themePref() { try { return localStorage.getItem("pp-theme") || "dark"; } catch (error) { return "dark"; } }
    const themeNow = () => document.documentElement.dataset.theme;
    const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    function applyTheme() {
      const pref = themePref();
      const theme = pref === "light" || (pref === "auto" && LIGHT_MQ && LIGHT_MQ.matches) ? "light" : "dark";
      const changed = themeNow() !== theme;
      document.documentElement.dataset.theme = theme;
      $('meta[name="theme-color"]').setAttribute("content", theme === "light" ? "#ffffff" : "#0e1626");
      const value = $("#theme-value");
      if (value) value.textContent = { dark: "Tumma", light: "Vaalea", auto: "Laitteen mukaan" }[pref];
      if (changed) restyleMap();
    }
    function setTheme(pref) {
      try { localStorage.setItem("pp-theme", pref); } catch (error) { /* ei haittaa */ }
      track(`ulkoasu/${pref}`);
      applyTheme();
    }
    if (LIGHT_MQ) LIGHT_MQ.addEventListener("change", () => { if (themePref() === "auto") applyTheme(); });
    S.radius = reach();
    // Klo 20–24 avataan Huomenna-välilehti ja klo 0–5 Tänään-välilehti. Käyttäjän oma valinta säilyy istunnon ajan.
    const isEvening = (d = new Date()) => d.getHours() >= 20 || d.getHours() < 5;
    const defaultTime = (d = new Date()) => (d.getHours() >= 20 ? "tomorrow" : d.getHours() < 5 ? "today" : "now");
    S.time = (() => { try { return sessionStorage.getItem("pp-time"); } catch (error) { return null; } })() || defaultTime();
    // Päivä, jona käyttäjä valitsi ajan itse (myös tallennettu valinta tältä selainistunnolta). Päivän vaihtuessa
    // aikavalinta palaa oletukseen, ellei aikaa ole valittu jo uutena päivänä.
    let timePickedDay = S.time !== defaultTime() ? "start" : null; // "start" = valittu ennen sivun latausta; ei vastaa mitään uutta päivää
    const TABS = ["find", "map", "saved", "profile"];
    // Alapalkin välilehdet: kartta on Löydä-näkymän toinen esitystapa, ei oma välilehti.
    const NAV_TABS = ["find", "saved", "profile"];
    const navTab = tab => (tab === "map" ? "find" : tab);
    const SORTS = ["fit", "distance"];
    const SORT_LABELS = { fit: "✨ Sopivimmat", distance: "🚶 Lähimmät" };
    const sortLabel = () => SORT_LABELS[nearestFirst() ? "distance" : S.sort];
    const city = () => CITIES[S.city];
    // Oma sijainti: S.origin === "gps" ja koordinaatit vain muistissa (S.geo), niitä ei tallenneta eikä lähetetä minnekään.
    // S.fixed = viimeisin kiinteä lähtöpaikka "kaupunki:lähtöpaikka", johon palataan, jos sijaintia ei saada.
    const origin = () => S.origin === "gps" && S.geo ? { label: "Oma sijainti", lat: S.geo.lat, lon: S.geo.lon, gps: true } : city().origins[S.origin] || Object.values(city().origins)[0];
    // Alue: Helsinki ja Espoo (sis. Vantaa, Kauniainen, Kirkkonummi) muodostavat pääkaupunkiseudun (pks).
    // Saman alueen kohteet näytetään etäisyyden perusteella kaupunkikentästä riippumatta. S.city on lähtöpaikan kaupunki
    // (sää, lomat, vinkkilinkki ja varakartta seuraavat sitä).
    const regionOf = id => CITIES[id].region || id;
    const regionCities = () => Object.keys(CITIES).filter(id => regionOf(id) === regionOf(S.city));
    const inRegion = item => regionOf(item.city) === regionOf(S.city);
    // Sää: Open-Meteon ennuste (CC BY 4.0) valitulle ajalle: Nyt, Tänään, Huomenna tai Viikonloppuna.
    // Jos ennustetta ei ole (haku epäonnistui tai ajalle ei ole päiviä), weatherFor palauttaa null: säätä ei näytetä
    // aikavälilehdillä eikä se vaikuta järjestykseen.
    const WX = { status: "loading", at: 0, data: {} };
    const WMO = [[[0], "☀️", "selkeää"], [[1, 2], "🌤️", "puolipilvistä"], [[3], "🌥️", "pilvistä"], [[45, 48], "🌫️", "sumuista"],
      [[51, 53, 55, 56, 57], "🌦️", "tihkusadetta"], [[61, 63, 65, 66, 67, 80, 81, 82], "🌧️", "sateista"],
      [[71, 73, 75, 77, 85, 86], "🌨️", "lumisadetta"], [[95, 96, 99], "⛈️", "ukkosta"]];
    const wmo = code => { const w = WMO.find(([codes]) => codes.includes(code)) || WMO[2]; return { icon: w[1], label: w[2] }; };
    const dayOffset = n => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
    const isoDay = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
    // Kuluva viikonloppu on ohi sunnuntaina klo 20 jälkeen tai päivän viimeisen tapahtuman jälkeen (WEEKEND.lastEnd:
    // tänään ladattujen tapahtumien myöhäisin päättymisaika). Silloin "Viikonloppu" tarkoittaa seuraavaa la–su.
    const WEEKEND = { lastEnd: 0 };
    function weekendOver(now = new Date()) {
      if (now.getDay() !== 0) return false;
      if (now.getHours() >= 20) return true;
      const last = WEEKEND.lastEnd;
      return !!last && isoDay(new Date(last)) === isoDay(now) && last <= now.getTime();
    }
    const weekendLabel = () => (weekendOver() ? "Ensi viikonloppu" : "Viikonloppu");
    // Ajan ikkuna [alku, loppu): viikonloppu on tuleva la–su (sunnuntaina vain tämä päivä, illalla ensi viikonloppu).
    function timeWindow(t) {
      const now = new Date();
      if (t === "tomorrow") return [dayOffset(1), dayOffset(2)];
      if (t === "weekend") {
        const dow = now.getDay(), sat = dayOffset(weekendOver(now) ? 6 : dow === 0 ? -1 : (6 - dow + 7) % 7);
        return [sat < now ? now : sat, new Date(sat.getFullYear(), sat.getMonth(), sat.getDate() + 2)];
      }
      return [now, dayOffset(1)];
    }
    function weatherFor(key, t) {
      const fc = WX.data[key];
      if (!fc) return null;
      if (t === "now") return { ...wmo(fc.current.code), temp: Math.round(fc.current.temp) };
      const [from, to] = timeWindow(t);
      const days = fc.days.filter(d => d.date >= isoDay(from) && d.date < isoDay(to));
      if (!days.length) return null;
      const one = d => ({ ...wmo(d.code), temp: Math.round(d.max), pop: d.pop, code: d.code });
      if (days.length === 1) return one(days[0]);
      // Viikonloppu: järjestys määräytyy huonomman päivän mukaan, otsikossa näkyvät molemmat.
      const [a, b] = days.map(one);
      const worse = isRain(b.code) && !isRain(a.code) ? b : isRain(a.code) ? a : a.temp <= b.temp ? a : b;
      return { ...worse, temp: Math.min(a.temp, b.temp), label: `la ${a.label}, su ${b.label}`, both: [a, b] };
    }
    // Lumitilanne pulkkamäille (sled): Open-Meteon lumensyvyys kaupungin keskipisteessä. snowOverride "ok" | "none" ohittaa arvion
    // (esim. tykkilumi). Palauttaa null, jos kohde ei ole lumikohde tai lumitietoa ei saatu.
    const SNOW_FLAGS = ["sled"];
    const snowCm = () => { const fc = WX.data[S.city]; return fc && fc.snow != null ? fc.snow : null; };
    function snowState(item) {
      // Varsinainen pulkkamäki (luontokohde, jolla talvikausi) aina; muut sled-kohteet (leikkipuistot, Malminkartanonhuippu) vain Pulkkamäki-idean listassa.
      if (item.ev || !SNOW_FLAGS.some(f => item[f])) return null;
      if (!(item.cat === "nature" && item.season) && S.idea !== "sled") return null;
      if (item.snowOverride) return { state: item.snowOverride === "none" ? "none" : "ok", manual: true };
      const cm = snowCm();
      if (cm == null) return null;
      return { state: cm >= 5 ? "ok" : cm >= 1 ? "low" : "none", cm: Math.round(cm) };
    }
    // Kokeile-lajien radat (pumptrack, frisbeegolf, skeittipuisto): lunta yli 1 cm = rata lumen alla. viaIdea-paikoille aina,
    // muille (esim. nuorisopuisto, liikuntapuisto) vain, kun Kokeile-idea on valittu: puiston muu käyttö ei riipu lumesta.
    function trackSnow(item) {
      if (item.indoor || item.ev || item.live) return false;
      const idea = S.idea && ideaOf(S.idea);
      if (!item.viaIdea && !(idea && idea.group === "try" && ideaOk(item))) return false;
      const cm = snowCm();
      return cm != null && cm > 1;
    }
    function snowLine(item) {
      const sn = snowState(item);
      return sn && sn.state === "ok" && !sn.manual ? `<span class="meta snow">❄️ Lunta n. ${sn.cm} cm (arvio)</span>` : "";
    }
    const isRain = code => code >= 51 && code <= 67 || code >= 80 && code <= 82 || code >= 95;
    const weather = () => weatherFor(S.city, S.time);
    const isCold = () => { const w = weather(); return !!w && w.temp <= 5; };
    const isWet = () => { const w = weather(); return !!w && (w.code !== undefined ? isRain(w.code) : /sat|tihku|ukko/.test(w.label)); };
    const CLEAR = /selkeä|aurinkoista|puolipilvistä/;
    // Ilman ennustetta null (ei tiedossa): ei sakkoa järjestyksessä eikä peruutusvaroitusta.
    const isClear = () => { const w = weather(); return !w ? null : w.both ? w.both.every(d => CLEAR.test(d.label)) : CLEAR.test(w.label); };
    // Otsikon "N sopii nyt · M myöhemmin" ja rivin "Ei auki nyt" aikasana sekä fits-osion otsikko.
    const WHEN_LOW = { now: "nyt", today: "tänään", tomorrow: "huomenna", get weekend() { return weekendOver() ? "ensi viikonloppuna" : "viikonloppuna"; } };
    const FIT_TITLE = { now: "Sopii nyt", today: "Sopii tänään", tomorrow: "Sopii huomenna", get weekend() { return weekendOver() ? "Sopii ensi viikonloppuna" : "Sopii viikonloppuna"; } };
    const lowerFirst = text => text.charAt(0).toLocaleLowerCase("fi") + text.slice(1);
    const WHEN_WORD = { now: "Nyt", today: "Tänään", tomorrow: "Huomenna", get weekend() { return weekendOver() ? "Ensi viikonloppuna" : "Viikonloppuna"; } };
    async function loadWeather(quiet = false) {
      const keys = Object.keys(CITIES);
      const pts = keys.map(k => CITIES[k].center || Object.values(CITIES[k].origins)[0]);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${pts.map(p => p.lat).join(",")}&longitude=${pts.map(p => p.lon).join(",")}`
        + "&current=temperature_2m,weather_code&hourly=snow_depth&daily=weather_code,temperature_2m_max,precipitation_probability_max&timezone=Europe%2FHelsinki&forecast_days=8";
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(String(response.status));
        const json = await response.json();
        [].concat(json).forEach((r, i) => {
          const hour = (r.current.time || "").slice(0, 13), hi = r.hourly ? r.hourly.time.findIndex(t => t.slice(0, 13) === hour) : -1;
          const depth = hi >= 0 ? r.hourly.snow_depth[hi] : null;
          WX.data[keys[i]] = {
            current: { temp: r.current.temperature_2m, code: r.current.weather_code },
            snow: depth == null ? null : Math.round(depth * 1000) / 10, // cm, Open-Meteon arvio kaupungin keskipisteelle
            days: r.daily.time.map((date, j) => ({ date, code: r.daily.weather_code[j], max: r.daily.temperature_2m_max[j], pop: r.daily.precipitation_probability_max[j] }))
          };
        });
        WX.status = "ok"; WX.at = Date.now();
      } catch (error) {
        WX.status = "error";
      }
      if (!quiet) refresh();
    }
    const SORT_FN = {
      fit: (a, b) => fitCost(a) - fitCost(b) || a.dist - b.dist,
      distance: (a, b) => a.dist - b.dist
    };

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const WIDE = window.matchMedia("(min-width: 1024px)");
    const isWide = () => WIDE.matches;
    const norm = text => text.toLocaleLowerCase("fi");

    try {
      S.saved = new Set(JSON.parse(localStorage.getItem("pp-saved") || "[]"));
      // Lasten iät: ikäryhmien tunnukset (AGE_GROUPS ja AGE_TEEN). Vanha valinta (pp-ages: 0-2, 3-5, 6-9, 10-12, 13+) muunnetaan kerran.
      const OLD_AGES = { "0-2": ["g0", "g1"], "3-5": ["g3"], "6-9": ["g6"], "10+": ["g9"], "10-12": ["g9"], "13+": ["g13"] };
      const savedGroups = localStorage.getItem("pp-agegroups");
      S.ages = new Set((savedGroups ? JSON.parse(savedGroups) : JSON.parse(localStorage.getItem("pp-ages") || "[]").flatMap(id => OLD_AGES[id] || []))
        .filter(id => [...AGE_GROUPS, AGE_TEEN].some(g => g.id === id)));
      const savedCity = localStorage.getItem("pp-city");
      if (CITIES[savedCity]) {
        const savedOrigin = localStorage.getItem("pp-origin");
        S.city = savedCity; S.origin = CITIES[savedCity].origins[savedOrigin] ? savedOrigin : Object.keys(CITIES[savedCity].origins)[0];
        const [fixedCity, fixedOrigin] = (localStorage.getItem("pp-fixed") || "").split(":");
        if (savedOrigin === "gps") {
          S.wantGeo = true;
          if (CITIES[fixedCity]?.origins[fixedOrigin]) { S.city = fixedCity; S.origin = fixedOrigin; }
        }
      }
      S.car = localStorage.getItem("pp-car") === "1";
      if (!CAT[S.cat]) S.cat = "all"; // poistunut kategoriatunnus palaa Kaikkiin
      if (!SORTS.includes(S.sort)) S.sort = "fit"; // poistetut järjestykset (rating, start) palautuvat oletukseen
      S.onboarded = localStorage.getItem("pp-onboarded") === "1";
      // Ensikäynnillä (ei omaa valintaa) kieli selaimesta: muu kuin suomi → englanti. Oma valinta (pp-lang) voittaa aina.
      const savedLang = localStorage.getItem("pp-lang");
      if (savedLang === "English" || (!savedLang && !/^fi\b/i.test((navigator.languages && navigator.languages[0]) || navigator.language || "fi"))) S.lang = "English";
      S.radius = S.car ? REACH.car : REACH.nocar;
      const savedRadius = Number(localStorage.getItem("pp-radius"));
      if (RADII.includes(savedRadius)) S.radius = savedRadius; // valittu hakusäde säilyy
      if (localStorage.getItem("pp-stroller") === "1") S.quick.add("stroller"); // Rattaat-kytkin säilyy
      S.quick.forEach(id => { if (!QUICK.some(q => q.id === id) && id !== "budget") S.quick.delete(id); }); // poistettu pikasuodatin (baby) ohitetaan
      const fam = JSON.parse(localStorage.getItem("pp-family") || "null");
      if (fam) {
        S.family = { ...S.family, adults: fam.adults || 2, counts: fam.counts || {}, budget: fam.budget || 0, on: !!fam.on };
        // Vanha malli (lasten tarkat iät, kids) muunnetaan kerran ikäryhmiksi ja määriksi; iät ovat nyt yhdessä paikassa (Lasten iät).
        (fam.kids || []).forEach(age => { const g = [...AGE_GROUPS, AGE_TEEN].find(x => age >= x.lo && age <= x.hi); if (g) { S.ages.add(g.id); S.family.counts[g.id] = (S.family.counts[g.id] || 0) + 1; } });
      }
    } catch (error) { /* tallennus ei ole käytössä */ }
    function persist() {
      try {
        localStorage.setItem("pp-saved", JSON.stringify([...S.saved]));
        localStorage.setItem("pp-agegroups", JSON.stringify([...S.ages]));
        localStorage.removeItem("pp-ages");
        localStorage.setItem("pp-city", S.city);
        localStorage.setItem("pp-origin", S.origin);
        if (S.origin !== "gps") localStorage.setItem("pp-fixed", `${S.city}:${S.origin}`);
        localStorage.setItem("pp-family", JSON.stringify(S.family));
        localStorage.setItem("pp-car", S.car ? "1" : "0");
        localStorage.setItem("pp-radius", String(S.radius));
        localStorage.setItem("pp-stroller", S.quick.has("stroller") ? "1" : "0");
      } catch (error) { /* ei haittaa */ }
    }

    // Selaimen paikannus. Kaupunki valitaan lähimmän lähtöpaikan mukaan; yli GEO_MAX kaikista alueista → lähtöpaikka pysyy.
    // silent = käynnistyksessä tallennetun valinnan palautus: ilmoitus vain, jos sijaintia ei saada.
    const GEO_MAX = 60000;
    function locate(silent = false) {
      const fallback = text => {
        if (S.origin === "gps") { const [c, o] = (S.fixed || "").split(":"); if (CITIES[c]?.origins[o]) { S.city = c; S.origin = o; } else S.origin = Object.keys(city().origins)[0]; S.geo = null; persist(); refresh(); }
        toast(text);
      };
      if (!("geolocation" in navigator) || !window.isSecureContext) {
        fallback(location.protocol === "file:" ? "Sijaintia ei voi käyttää tiedostosta avatulla sivulla. Valitse lähtöpaikka listasta." : "Selain ei tue paikannusta. Valitse lähtöpaikka listasta.");
        return;
      }
      if (!silent) toast("📍 Haetaan sijaintia…");
      navigator.geolocation.getCurrentPosition(pos => {
        const p = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        let near = null;
        Object.entries(CITIES).forEach(([id, c]) => Object.values(c.origins).forEach(o => { const d = meters(p, o); if (!near || d < near.d) near = { id, d }; }));
        if (near.d > GEO_MAX) { if (!silent) track("sijainti/virhe"); (silent ? fallback : toast)("Sijaintisi on yli 60 km pääkaupunkiseudulta. Lähtöpaikka pysyy ennallaan."); return; }
        if (S.origin !== "gps") S.fixed = `${S.city}:${S.origin}`;
        const cityChanged = near.id !== S.city;
        if (cityChanged) { S.city = near.id; S.selected = null; S.cat = "all"; }
        S.geo = p; S.origin = "gps"; persist(); refresh();
        if (cityChanged && SPORT.status === "ok") loadOpenings();
        if (ML.state === "ready" && mapVisible()) ML.map.easeTo({ center: [p.lon, p.lat], duration: mapAnim(450) });
        if (!silent) { toast(`📍 Oma sijainti käytössä (${CITIES[near.id].label})`); track("sijainti/onnistui"); }
      }, err => {
        if (!silent) track(err.code === 1 ? "sijainti/kielletty" : "sijainti/virhe");
        fallback(location.protocol === "file:" ? "Sijaintia ei voi käyttää tiedostosta avatulla sivulla. Valitse lähtöpaikka listasta." : err.code === 1 ? "Sijaintilupaa ei annettu. Valitse lähtöpaikka listasta." : "Sijaintia ei saatu. Valitse lähtöpaikka listasta.");
      }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 5 * 6e4 });
    }
    function meters(a, b) {
      const rad = Math.PI / 180;
      const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
      const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
      return 12742000 * Math.asin(Math.sqrt(h));
    }
    function fmtDist(m) {
      return m < 995 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toLocaleString("fi-FI", { maximumFractionDigits: 1 })} km`;
    }
    // Kävellen alle 20 min. Muuten autolla, jos käyttäjällä on auto, ja muuten joukkoliikenteellä.
    const travelMode = m => Math.round(m * 1.3 / 80) <= 20 ? "walk" : S.car ? "car" : "bus";
    function travelMin(m) {
      const mode = travelMode(m);
      if (mode === "walk") return Math.max(1, Math.round(m * 1.3 / 80));
      return mode === "car" ? Math.round(5 + m / 1000 * 1.4) : Math.round(6 + m / 1000 * 2.5);
    }
    function travel(m) {
      return `${{ walk: "🚶", bus: "🚌", car: "🚗" }[travelMode(m)]} n. ${travelMin(m)} min`;
    }
    // "Sopii nyt": arvioitu vaiva minuutteina (matka + odotus + sakot). Pienin ensin.
    function fitCost(item) {
      const trip = travelMin(item.dist);
      let cost = trip;
      if (item.ev) {
        const e = item.ev;
        if (S.time === "tomorrow" || S.time === "weekend" || e.day !== "today") cost += inWindow(item, S.time === "now" ? "today" : S.time) ? 0 : 600;
        else if (e.in > 0) cost += Math.max(0, e.in - trip);
        else if (e.in + e.dur < trip + 20) cost += 60;
      } else if (S.time === "now") cost += { open: 0, unknown: 20, closed: 120 }[openState(item)]; // varmasti auki ensin
      if ((isCold() || isWet()) && !item.indoor) cost += isWet() ? 35 : 25;
      if (item.clear && isClear() === false) cost += 45;
      if (!inSeason(item)) cost += 300;
      if (item.dist > reach()) cost += 240; // tavoittavuuden ulkopuoliset viimeiseksi
      if (newlyOpened(item)) cost -= 45; // kausi alkoi juuri: nostetaan ensimmäisen kuukauden ajan
      if (item.live && !item.open.now) cost += 200;
      return cost;
    }
    function inSeason(item) {
      if (item.closedUntil && new Date() < new Date(item.closedUntil)) return false; // esim. remontti: kuin kauden ulkopuolella
      if (item.closedFrom && new Date() >= dateOf(item.closedFrom)) return false; // suljettu, avautumispäivä ei tiedossa
      if (!item.season) return true;
      const month = new Date().getMonth() + 1;
      const [from, to] = item.season;
      return from <= to ? month >= from && month <= to : month >= from || month <= to;
    }
    const extrasNow = item => (item.extras || []).filter(x => { const s = item.cat === "playground" && EXTRA_SEASONS.find(([re]) => re.test(x)); return !s || inSeason({ season: s[1] }); });
    const fmtEur = n => `${n.toLocaleString("fi-FI", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })} €`;
    // Hintatiedot: fee = { a: aikuinen, c: lapsi, free: ikä, jota nuoremmat ilmaiseksi, fam: perheliput }.
    // Jos tarkkaa hinnastoa ei ole, oletetaan sama hinta kaikille yli 2-vuotiaille (arvio).
    function feeOf(item) {
      if (item.price === 0) return { a: 0, c: 0, free: 99 };
      if (item.fee) return item.fee;
      const n = parseFloat(String(item.price).replace(",", "."));
      return isNaN(n) ? null : { a: n, c: n, free: 2, guess: true };
    }
    // Perheen lapset hintaa varten: valitut ikäryhmät (Lasten iät) ja lasten määrä ryhmässä (oletus 1). Hinta lasketaan ryhmän
    // edustavalla iällä, joten ikärajan kohdalla (esim. 6–8 v ja alle 7 v ilmaiseksi) se on arvio ylöspäin.
    const FAM_AGE = { g0: 0, g1: 2, g3: 5, g6: 7, g9: 11, g13: 15 };
    const famGroups = () => [...AGE_GROUPS, AGE_TEEN].filter(g => S.ages.has(g.id));
    const famKids = () => famGroups().flatMap(g => Array.from({ length: S.family.counts[g.id] || 1 }, () => ({ age: FAM_AGE[g.id], label: g.id === AGE_TEEN.id ? "13+ v" : g.ages })));
    const ageList = kids => [...new Set(kids.map(k => k.label))].join(", ");
    function familyCost(item) {
      if (item.cat === "events" || item.liveEvent) return null; // tapahtumille ei lasketa perhehintaa: kortissa compactPrice, tietonäkymässä alkuperäinen teksti
      const fee = feeOf(item);
      if (!fee) return null;
      const { adults } = S.family, kids = famKids();
      const cMax = fee.cMax ?? 17;
      const paying = kids.filter(k => k.age >= fee.free && k.age <= cMax), freeKids = kids.filter(k => k.age < fee.free), teens = kids.filter(k => k.age > cMax);
      const lines = [[`${adults} ${adults === 1 ? "aikuinen" : "aikuista"} × ${fmtEur(fee.a)}`, adults * fee.a]];
      if (teens.length) lines.push([`${teens.length === 1 ? "Nuori" : `${teens.length} nuorta`} (${ageList(teens)}) aikuisen hinnalla × ${fmtEur(fee.a)}`, teens.length * fee.a]);
      if (paying.length) lines.push([`${paying.length === 1 ? "Lapsi" : `${paying.length} lasta`} (${ageList(paying)}) × ${fmtEur(fee.c)}`, paying.length * fee.c]);
      if (freeKids.length) lines.push([`${freeKids.length === 1 ? "Lapsi" : `${freeKids.length} lasta`} (${ageList(freeKids)}): alle ${fee.free} v ilmaiseksi`, 0]);
      const separate = Math.round(lines.reduce((sum, [, value]) => sum + value, 0) * 100) / 100;
      const deal = (fee.fam || []).filter(f => adults <= f.a && paying.length <= f.k && f.p < separate).sort((x, y) => x.p - y.p)[0] || null;
      return { total: deal ? deal.p : separate, separate, lines, deal, fee };
    }
    const dateOf = iso => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
    function extraEN(s) {
      const m = s.match(/^(\S+)\s+(.+)$/), [emoji, text] = m && !/[\p{L}\d]/u.test(m[1]) ? [m[1] + " ", m[2]] : ["", s];
      if (EXTRAS_EN[text] !== undefined) return emoji + EXTRAS_EN[text];
      if (!emoji) return null; // avainsanat vain lisätietoriveille (alkavat emojilla), ei muuhun käyttöliittymätekstiin
      const parts = [];
      let t = EXTRAS_KW.reduce((x, [re, en]) => x.replace(re, () => `\u0001${parts.push(en) - 1}\u0001`), text);
      if (!parts.length || /\p{Ll}{2,}/u.test(t.replace(/\u0001\d+\u0001/g, ""))) return null; // suomea jäi: ei käännöstä
      t = t.replace(/\u0001(\d+)\u0001/g, (x, i) => parts[i]).replace(/(\d),(\d)/g, "$1.$2");
      return emoji + t.charAt(0).toUpperCase() + t.slice(1);
    }
    // Suomalaiset päivämäärät englantilaiseen muotoon: 21.12.2026 → 21 Dec 2026, 24.–26.12. → 24–26 Dec. Kellonajat (9–16, 18.30) säilyvät.
    const datesEN = t => t.replace(/(\d{1,2}\.\d{1,2}\.(?:\d{4})?)(?= [A-ZÅÄÖ])/g, "$1§") // virkkeen loppu säilyy
      .replace(/(?<![\d.])(\d{1,2})\.–(\d{1,2})\.(\d{1,2})\.(\d{4})?/g, (m, a, b, mo, y) => (+mo >= 1 && +mo <= 12 ? `${a}–${b} ${MON_EN[mo - 1]}${y ? ` ${y}` : ""}` : m))
      .replace(/(?<![\d.])(\d{1,2})\.(\d{1,2})\.(\d{4})?/g, (m, d, mo, y) => (+mo >= 1 && +mo <= 12 ? `${d} ${MON_EN[mo - 1]}${y ? ` ${y}` : ""}` : m))
      .replace(/(\d{4}|\b[A-Z][a-z]{2})–(\d)/g, "$1 – $2").replace(/§/g, ".");
    const wordsEN = t => t
      .replace(/\b(ma|ti|ke|to|pe|la|su)–(ma|ti|ke|to|pe|la|su)\b/g, (m, a, b) => `${WD_FI_EN[a]}–${WD_FI_EN[b]}`)
      .replace(/\b(ma|ti|ke|to|pe|la|su)\b(?= \d)/gi, m => WD_FI_EN[m.toLowerCase()])
      .replace(/ ja /g, " and ").replace(/\bklo (\d+) asti\b/g, "until $1").replace(/\bklo /g, "");
    const EN_OK = /^(Closed|closed|Open|open|daily|also|until|Week|of|Christmas|holiday|and|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/;
    function hoursEN(t) {
      const out = wordsEN(HOURS_FI.reduce((x, [re, en]) => x.replace(re, en), t));
      return (out.match(/[A-Za-zÅÄÖåäö]+/g) || []).every(w => EN_OK.test(w)) ? out : null;
    }
    function noteEN(text) {
      if (NOTES_EN[text]) return NOTES_EN[text];
      const t = datesEN(text), rule = NOTE_RULES.find(([re]) => re.test(t));
      return rule ? wordsEN(t.replace(rule[0], rule[1])) : hoursEN(t);
    }
    // Päivätty huomio { text, until } on voimassa until-päivän loppuun asti; season: [alku, loppu] = näytetään vain näinä kuukausina.
    const activeNotes = list => (list || []).filter(n => (!n.until || new Date() < new Date(dateOf(n.until).getTime() + 864e5)) && (!n.season || inSeason({ season: n.season })));
    // Nostot: päättymässä oleva erityinen asia (huomio, jolla on ends-otsikko ja until enintään SPECIAL_DAYS päivän päässä)
    // tai juuri avautunut kohde, jonka avautumispäivä on tarkka (opens). Ei arvioita kiinnostavuudesta.
    const SPECIAL_DAYS = 14, SPECIAL_MAX = 3;
    // Kertaluonteinen esitys tai konsertti: ei sarjan osa (rajapinnan super_event tai Vantaan kertojen määrä), nimi ei toistu
    // haetuissa tapahtumissa eikä viittaa viikoittaiseen toimintaan. Koko tai laatu ei ole tiedossa, joten nosto kertoo vain syyn.
    const ROUTINE_NAME = /satutu|satuhetk|loru|muskari|kahvila|kerho|lukukoira|vauva|taapero|pienten aamu|peli|askart|paja|leff|elokuv|kino|läksy|avoin|ohjattu|viikoittai|kurssi/i;
    function oneOff(item) {
      if (!item.ev || !item.single || !["show", "music"].includes(item.evKind) || ROUTINE_NAME.test(item.name)) return false;
      const stem = item.name.toLowerCase().split(/[:–(]/)[0].trim();
      return ITEMS.filter(other => other.ev && other.name.toLowerCase().split(/[:–(]/)[0].trim() === stem).length === 1;
    }
    function specialOf(item) {
      if (item.ev) return oneOff(item) && item.ev.day !== "later" ? { title: null, why: ["Kertaluonteinen", "One-off"], when: item.ev.when, rank: 50, event: true } : null;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const note = activeNotes(item.notes).filter(n => n.ends && n.until).map(n => ({ n, days: Math.round((dateOf(n.until) - today) / 864e5) })).filter(x => x.days <= SPECIAL_DAYS).sort((a, b) => a.days - b.days)[0];
      if (note) {
        const day = fmtDay(dateOf(note.n.until));
        const why = note.days <= 0 ? (note.n.once ? ["Vain tänään", "Today only"] : ["Viimeinen päivä tänään", "Last day today"])
          : note.n.once ? [`Vain ${day}`, `Only on ${day}`]
          : note.days === 1 ? ["Päättyy huomenna", "Ends tomorrow"] : [`Päättyy ${day}`, `Ends ${day}`];
        return { title: note.n.ends, why, rank: note.days };
      }
      const opened = item.opens && !item.live && inSeason(item) && newlyOpened(item); // kentät ja ladut ovat jo omalla rivillään
      if (opened && (Date.now() - opened.getTime()) / 864e5 < SPECIAL_DAYS) return { title: null, why: [`Avautui ${fmtDay(opened)}`, `Opened ${fmtDay(opened)}`], rank: 100 };
      return null;
    }
    function specialsHTML(list) {
      const found = list.filter(item => item.dist <= reach()).map(item => ({ item, sp: specialOf(item) })).filter(x => x.sp)
        .sort((a, b) => a.sp.rank - b.sp.rank || (a.item.ev && b.item.ev ? a.item.ev.start - b.item.ev.start : 0) || a.item.dist - b.item.dist);
      // Enintään kolme: päättyvät ensin, mutta yksi paikka jää kertaluonteiselle tapahtumalle, jos sellainen on.
      const evs = found.filter(x => x.sp.event), rest0 = found.filter(x => !x.sp.event);
      const rows = [...rest0.slice(0, evs.length ? SPECIAL_MAX - 1 : SPECIAL_MAX), ...evs].slice(0, SPECIAL_MAX);
      if (!rows.length) return "";
      // Oletuksena yksi rivi, jotta ensimmäinen kortti pysyy ylhäällä; loput avautuvat napista.
      const open = S.more.has("specials"), rest = rows.length - 1;
      const row = ({ item, sp }) => `<button class="refcard special" type="button" data-action="open-item" data-id="${item.id}" data-notr><span class="rc-e" aria-hidden="true">${item.emoji[0]}</span><span class="rc-t"><strong>${sp.title ? `${sp.title} · ${item.name}` : item.name}</strong><small>${lx("Nyt erityistä", "Special now")} · <span class="sp-why">${lx(...sp.why)}</span>${sp.when ? ` · ${sp.when}` : ""} · ${fmtDist(item.dist)}</small></span>${ico("chevron-right")}</button>`;
      if (!rest) return row(rows[0]);
      if (open) return rows.map(row).join("") + `<button class="sp-less" type="button" data-action="toggle-more" data-v="specials" aria-expanded="true" data-notr>${lx("− Vähemmän", "− Less")}</button>`;
      return `<div class="sp-wrap">${row(rows[0])}<button class="sp-more" type="button" data-action="toggle-more" data-v="specials" aria-expanded="false" aria-label="${lx(`Näytä ${rest} muuta erityistä`, `Show ${rest} more`)}" data-notr>＋${rest}</button></div>`;
    }
    const notesHTML = list => activeNotes(list).map(n => `<p class="ev-range note-row" data-notr><span aria-hidden="true">📌 </span>${isEN() ? noteEN(n.text) || n.text : n.text}</p>`).join("");
    // HOLIDAY_ORGS-merkintä osiin; null = vanhentunut.
    function orgEntry([who, what, ...rest]) {
      const meta = rest.find(x => !Array.isArray(x)) || {};
      const links = rest.filter(Array.isArray), notes = activeNotes(meta.notes);
      if (meta.until && !activeNotes([{ until: meta.until }]).length) return null;
      if (!what && !notes.length) return null;
      return { who, what, links, notes };
    }
    // Jos loman loppua ei ole julkaistu (kesäloma), oletetaan noin 9 viikkoa.
    const holidayEnd = (from, to) => to ? dateOf(to) : new Date(dateOf(from).getTime() + 65 * 864e5);
    function fmtRange(from, to) {
      const a = dateOf(from);
      if (!to) return S.lang === "English" ? `from ${a.getDate()}.${a.getMonth() + 1}.${a.getFullYear()}` : `${a.getDate()}.${a.getMonth() + 1}.${a.getFullYear()} alkaen`;
      const b = dateOf(to);
      if (a.getFullYear() !== b.getFullYear()) return `${a.getDate()}.${a.getMonth() + 1}.${a.getFullYear()}–${b.getDate()}.${b.getMonth() + 1}.${b.getFullYear()}`;
      if (a.getMonth() !== b.getMonth()) return `${a.getDate()}.${a.getMonth() + 1}.–${b.getDate()}.${b.getMonth() + 1}.${b.getFullYear()}`;
      return `${a.getDate()}.–${b.getDate()}.${b.getMonth() + 1}.${b.getFullYear()}`;
    }
    // Lomat ja juhlapyhät -sivun merkinnät seuraaville 12 kuukaudelle, lähin ensin: koululomat (HOLIDAYS), pyhät ja vapaapäivät
    // (publicHolidays) sekä perinteet (CULTURE). Saman päivän pyhä ja perinne yhdistetään yhdeksi merkinnäksi.
    // { key, kinds: ["loma" | "pyha" | "perinne"], emoji, fi, en, from, to, range?: [from, to] (iso), parts, cult }
    function holidayEntries(cityId = S.city) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const until = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
      const out = [];
      for (const [, list] of HOLIDAYS[cityId].years) for (const [emoji, name, from, to] of list) {
        const a = dateOf(from), b = holidayEnd(from, to);
        if (b < today || a > until) continue;
        const summer = a.getMonth() >= 4 && a.getMonth() <= 7;
        out.push({ key: `loma-${from}`, kinds: ["loma"], emoji, fi: name, en: trEN(name), from: a, to: b, range: [from, to], parts: [], cult: null, ideas: summer ? ["cat:beach", "cat:boat"] : ["cat:indoor", "cat:pool"] });
      }
      const byDay = new Map();
      const add = (d, part) => {
        if (!d || d < today || d > until) return;
        const k = isoDay(d), e = byDay.get(k) || { key: `d-${k}`, kinds: [], from: d, to: d, parts: [] };
        e.parts.push(part); if (!e.kinds.includes(part.kind)) e.kinds.push(part.kind);
        byDay.set(k, e);
      };
      [today.getFullYear(), today.getFullYear() + 1].forEach(year => {
        publicHolidays(year).forEach(([d, fi, en, key]) => add(d, { kind: "pyha", fi, en, cult: CULTURE.find(c => c.key === key) }));
        flagDays(year).forEach(([d, fi, en, key]) => add(d, { kind: "liputus", fi, en, cult: CULTURE.find(c => c.key === key) }));
        CULTURE.filter(c => c.date && !c.season).forEach(c => add(c.date(year), { kind: "perinne", fi: c.fi, en: c.en, cult: c, own: true }));
        // Kausiperinne (season: [alkukuukausi, loppukuukausi]) on aikaväli, ei päivä: se näkyy käynnissä koko kauden.
        CULTURE.filter(c => c.season).forEach(c => {
          const a = new Date(year, c.season[0], 1), b = new Date(year, c.season[1] + 1, 0);
          if (b >= today && a <= until) out.push({ key: `c-${c.key}-${year}`, kinds: ["perinne"], emoji: c.emoji, fi: c.fi, en: c.en, from: a, to: b, season: true, cult: c, parts: [{ kind: "perinne", fi: c.fi, en: c.en, cult: c, own: true }] });
        });
      });
      byDay.forEach(e => {
        const names = [];
        e.parts.forEach(p => { if (!names.some(n => n[0] === p.fi)) names.push([p.fi, p.en]); });
        const own = e.parts.find(p => p.own);
        e.cult = (own || e.parts[0]).cult;
        e.emoji = e.cult ? e.cult.emoji : "📅";
        e.fi = names.map(n => n[0]).join(" · "); e.en = names.map(n => n[1]).join(" · ");
        e.kinds.sort((a, b) => ["pyha", "liputus", "perinne"].indexOf(a) - ["pyha", "liputus", "perinne"].indexOf(b));
        out.push(e);
      });
      return out.sort((a, b) => a.from - b.from || (a.kinds[0] === "loma" ? -1 : 1));
    }
    const HOL_KIND = { loma: ["Koululoma", "School holiday"], pyha: ["Pyhä", "Public holiday"], liputus: ["Liputuspäivä", "Flag day"], perinne: ["Perinne", "Tradition"] };
    function holWhen(e) {
      if (e.range) return fmtRange(...e.range);
      if (e.season) return lx(...e.cult.when);
      return `${fmtDayW(e.from)}${e.from.getFullYear() !== new Date().getFullYear() ? e.from.getFullYear() : ""}`;
    }
    function holLeft(e) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const days = Math.round((e.from - today) / 864e5);
      if (days <= 0 && e.to >= today) return e.range || e.season ? lx("Nyt", "Now") : lx("Tänään", "Today");
      if (days === 1) return lx("Huomenna", "Tomorrow");
      return lx(`${days} pv`, `${days} days`);
    }
    const holOngoing = e => { const t = new Date(); t.setHours(0, 0, 0, 0); return e.from <= t && e.to >= t; };
    // Seuraava tai käynnissä oleva loma valitussa kaupungissa.
    function nextHoliday(cityId = S.city) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      for (const [year, list] of HOLIDAYS[cityId].years) {
        for (const [emoji, name, from, to] of list) {
          const end = holidayEnd(from, to);
          if (end >= today) {
            const days = Math.round((dateOf(from) - today) / 864e5);
            return { emoji, name, from, to, year, days, ongoing: days <= 0 };
          }
        }
      }
      return null;
    }
    // Profiilin rivillä seuraava tai käynnissä oleva loma, pyhä tai juhla (ei kausiperinteitä, kuten pikkujouluja).
    function holidaySummary() {
      const e = holidayEntries().find(x => !x.season);
      if (!e) return "";
      const name = lx(e.fi.split(" · ")[0], e.en.split(" · ")[0]);
      if (holOngoing(e)) return `${name} ${e.range ? lx("nyt", "now") : lx("tänään", "today")}`;
      return `${name} ${e.from.getDate()}.${e.from.getMonth() + 1}.`;
    }
    function famSummary() {
      const f = S.family;
      if (!f.on) return "Ei asetettu";
      const n = famKids().length;
      return `${f.adults} aik. + ${n} ${n === 1 ? "lapsi" : "lasta"}${f.budget ? ` · ${f.budget} €` : ""}`;
    }
    function radiusLabel(r) { return r < 1000 ? `${r} m` : `${r / 1000} km`; }
    function startKey(item) {
      if (!item.ev) return 1e6 + item.dist;
      if (item.ev.day === "today") return item.ev.in;
      const start = evStart(item);
      return start ? (start - Date.now()) / 6e4 : 5e5 + item.dist;
    }
    // Tapahtuman alkuaika: livedatassa ja aikataulutetuissa valmiina, muuten luetaan tekstistä "La 21.11. klo 12.00".
    function evStart(item) {
      const e = item.ev;
      if (e.start) return e.start;
      if (e.day === "today" && e.in !== undefined) return new Date(Date.now() + e.in * 6e4);
      const m = /(\d{1,2})\.(\d{1,2})\.(?:\d{4})? klo (\d{1,2})\.(\d{2})/.exec(e.when || "");
      if (!m) return null;
      const now = new Date();
      let year = now.getFullYear();
      if (+m[2] < now.getMonth() + 1 - 6) year++;
      return new Date(year, +m[2] - 1, +m[1], +m[3], +m[4]);
    }
    function inWindow(item, t) {
      const start = evStart(item);
      if (!start) return item.ev.day === (t === "weekend" ? "weekend" : "today");
      const [from, to] = timeWindow(t);
      const end = start.getTime() + (item.ev.dur || 60) * 6e4;
      return start < to && end > from;
    }

    // Aukiolotila: "open" (aina auki -kohde kaudellaan tai rajapinnan kunto ok), "closed" (kausi ohi tai kunto suljettu)
    // tai "unknown" (ei oikeaa aukiolodataa: ei tilamerkkiä, tietonäkymässä linkki kohteen sivulle).
    // Viikoittainen aukiolo, tila lasketaan laitteen kellosta. Kaksi muotoa:
    //   week = { days: [1, 2, 3, 4, 5] (0 = su), from: "09:00", to: "16:00" }   (samat ajat joka aukiolopäivä)
    //   week = { ma: ["7:00", "21:00"], ti: [...], ... }                          (päiväkohtaiset, puuttuva päivä = suljettu)
    // except = { "2026-12-11": ["9:00", "12:00"], "2026-12-24": null } poikkeuspäivät (null = suljettu); toimii myös ilman weekiä.
    // Yleisinä vapaapäivinä ilman poikkeusmerkintää tila on "Tarkista aukiolo".
    const WEEKDAY = ["su", "ma", "ti", "ke", "to", "pe", "la"];
    const clockMin = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
    const clockTxt = t => { const [h, m] = t.split(":").map(Number); return m ? `${h}.${pad2(m)}` : String(h); };
    const holidayCache = {};
    const isHoliday = d => (holidayCache[d.getFullYear()] ||= new Set(publicHolidays(d.getFullYear()).map(([h]) => isoDay(h)))).has(isoDay(d));
    // Oikeat aukiolot tiedostosta data/hours.json (tools/update-hours.py, päivitetään kerran vuorokaudessa):
    //   days = { "2026-12-06": [["09:00", "16:00"]], ... } Haukista päiväkohtaisesti ([] = kiinni, null = epäselvä)
    //   week = { ma: [["09:00", "17:00"]], ... } OpenStreetMapista, ph = "off" (pyhinä kiinni), off = ["12-24", ...] (kiinni joka vuosi)
    // Jos lataus epäonnistuu tai tiedosto on yli 10 päivää vanha, tietoja ei käytetä (tila "Tarkista aukiolo").
    const HOURS = { status: "loading", items: {}, fetched: null };
    const HOURS_MAX_AGE = 10 * 864e5;
    const HOURS_LATE = 3 * 864e5; // yli 3 päivää vanha tiedosto: päivitysajo on luultavasti pysähtynyt (Lähteet-sivun huomautus)
    async function loadHours(quiet = false) {
      try {
        const res = await fetch("data/hours.json", { cache: "no-cache" });
        if (!res.ok) throw new Error(res.status);
        const data = await res.json(), at = new Date(data.fetched);
        HOURS.fetched = at > 0 ? at : null;
        if (!HOURS.fetched || Date.now() - at > HOURS_MAX_AGE) HOURS.status = "stale";
        else { HOURS.items = data.items || {}; HOURS.status = "ok"; }
      } catch (error) { HOURS.status = "failed"; }
      if (quiet) return;
      renderResults();
      renderSaved();
    }
    // Aina auki -kohteissa (leikkipuistot) Haukin aika on henkilökunnan aika: tila pysyy "Aina auki".
    const hoursOf = item => (HOURS.status === "ok" && HOURS.items[item.id]) || null;
    const stateHours = item => (item.always ? null : hoursOf(item));
    const hasHours = item => !!(item.week || item.except || stateHours(item));
    const asRanges = h => (h == null ? null : Array.isArray(h[0]) ? h : [h]);
    const sameRanges = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    // Pyhäpäivä, jonka ajat ovat Haukissa samat kuin saman viikonpäivän arkena: poikkeusta ei luultavasti ole kirjattu.
    function holidayUnmarked(days, date) {
      const today = days[isoDay(date)];
      if (!today || !today.length) return false;
      return Object.entries(days).some(([key, r]) => key !== isoDay(date) && dateOf(key).getDay() === date.getDay() && !isHoliday(dateOf(key)) && sameRanges(r, today));
    }
    // Päivän aukiolo: { hours: [[from, to], ...] | null (kiinni) } tai { unknown: true } (pyhä tai ei tietoa).
    // Kausikohtainen viikko: weeks = [{ months: [6, 7], week: {...} }] korvaa weekin niinä kuukausina.
    const weekOf = (item, date) => ((item.weeks || []).find(x => x.months.includes(date.getMonth() + 1)) || {}).week || item.week;
    function dayHours(item, date) {
      const key = isoDay(date), h = stateHours(item), iw = weekOf(item, date);
      if (item.except && key in item.except) return { hours: asRanges(item.except[key]) };
      if (h && h.days) {
        const r = h.days[key];
        if (r == null || (isHoliday(date) && holidayUnmarked(h.days, date))) return { unknown: true };
        return { hours: r.length ? r : null };
      }
      const w = iw || (h && h.week);
      if (!w) return { unknown: true };
      if (!iw && h.off && h.off.includes(key.slice(5))) return { hours: null }; // esim. "Dec 24-25 off"
      if (isHoliday(date)) return !iw && h.ph === "off" ? { hours: null } : { unknown: true };
      if (w.days) return { hours: w.days.includes(date.getDay()) ? [[w.from, w.to]] : null };
      return { hours: asRanges(w[WEEKDAY[date.getDay()]] || null) };
    }
    // Palauttaa { open: true | false | null, text } tai null, jos tilaa ei voi laskea (ei weekiä eikä poikkeusta tälle päivälle).
    function weekState(item, now = new Date()) {
      const mins = now.getHours() * 60 + now.getMinutes(), today = dayHours(item, now);
      if (today.unknown) return item.week || stateHours(item) ? { open: null, text: "Tarkista aukiolo", check: true } : null;
      const cur = (today.hours || []).find(([a, b]) => mins >= clockMin(a) && mins < clockMin(b));
      if (cur) return { open: true, text: cur[0] === "00:00" && cur[1] === "24:00" ? "Auki koko päivän" : `Auki klo ${clockTxt(cur[1])} asti` };
      const next = nextOpening(item, now);
      return { open: false, text: next ? next.text : "Kiinni" };
    }
    // Seuraava aukeaminen hetkestä from alkaen (enintään 14 päivää): { at, text } tai null. Teksti suhteessa tähän päivään.
    function nextOpening(item, from = new Date()) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      for (let i = 0; i < 14; i++) {
        const day = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i), dh = dayHours(item, day);
        if (dh.unknown) return null; // seuraavan aukeamisen päivä ei varma
        const mins = i === 0 ? from.getHours() * 60 + from.getMinutes() : 0;
        const next = (dh.hours || []).find(([a]) => (i === 0 && mins ? clockMin(a) > mins : true));
        if (!next) continue;
        const diff = Math.round((day - today) / 864e5);
        const when = diff <= 0 ? "" : diff === 1 ? "huomenna " : `${WEEKDAY[day.getDay()]} `;
        return { at: new Date(day.getTime() + clockMin(next[0]) * 6e4), text: `Avautuu ${when}klo ${clockTxt(next[0])}` };
      }
      return null;
    }
    // Paikan tila muulla kuin Nyt-välilehdellä: aukioloaika valittuna päivänä tai seuraava aukeaminen.
    function windowStatus(item, t = S.time) {
      const [from, to] = timeWindow(t), cls = timeClass(item, t);
      if (cls === "later") { const next = nextOpening(item, from); return { now: false, text: next ? next.text : "Kiinni", tone: "closed" }; }
      if (cls !== "fits") return null;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      for (let d = new Date(from.getFullYear(), from.getMonth(), from.getDate()); d < to; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
        const dh = dayHours(item, d), r = (dh.hours || []).filter(([a, b]) => d.getTime() + clockMin(b) * 6e4 > from);
        if (dh.unknown || !r.length) continue;
        const diff = Math.round((d - today) / 864e5), day = diff === 0 ? "Tänään" : diff === 1 ? "Huomenna" : `${WD[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.`;
        return { now: true, text: `${day} klo ${r.map(([a, b]) => `${clockTxt(a)}–${clockTxt(b)}`).join(", ")}`, tone: "ok" };
      }
      return null;
    }
    // Tietonäkymän rivi: aukiolon lähde, tämän päivän ajat ja hakupäivä.
    function hoursSrcLine(item) {
      const h = hoursOf(item);
      if (!h) return "";
      // Samat säännöt kuin tilassa: pyhänä ilman kirjattua poikkeusta tai epäselvänä päivänä aikoja ei näytetä.
      const now = new Date(), d = HOURS.fetched, dh = dayHours({ ...item, always: false, week: null, except: null }, now);
      const shown = dh.unknown ? "" : dh.hours ? ` tänään klo ${dh.hours.map(([a, b]) => `${clockTxt(a)}–${clockTxt(b)}`).join(", ")}` : " tänään kiinni";
      const label = item.always ? `Ohjattu toiminta (${h.src === "hauki" ? "Hauki" : "OpenStreetMap"})` : `Aukiolo ${h.src === "hauki" ? "Haukissa" : "OpenStreetMapissa"}`;
      return `<p class="fine hours-src">🕒 ${label}${shown} · haettu ${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}</p>`;
    }
    function openState(item) {
      if (item.live) return item.open.now ? "open" : "closed";
      if (!inSeason(item)) return "closed";
      const w = hasHours(item) && weekState(item);
      if (w) return w.open === true ? "open" : w.open === false ? "closed" : "unknown";
      return item.always ? "open" : "unknown";
    }
    function statusOf(item) {
      if (!item.ev) {
        if (item.live) return item.open;
        if (longClosed(item)) return { now: false, text: `Suljettu, aukeaa ${reopenPhrase(item)}`, tone: "closed" };
        if (trackSnow(item)) return { now: false, text: (item.viaIdea || S.idea) === "skate" || S.idea === "skatepark" ? "Lumen alla" : "Rata lumen alla", tone: "closed" };
        const sn = inSeason(item) && snowState(item);
        if (sn && sn.state === "none") return { now: false, text: "Ei lunta – pulkkamäki ei ole käytössä", tone: "closed" };
        if (sn && sn.state === "low") return { now: null, text: `Lunta vain vähän (n. ${sn.cm} cm) – mäki voi olla huonossa kunnossa`, tone: "info" };
        if (S.time !== "now" && inSeason(item) && hasHours(item)) { const ws = windowStatus(item); if (ws) return ws; }
        const state = openState(item);
        const w = hasHours(item) && inSeason(item) && weekState(item);
        if (w) return { now: w.open, text: w.text, tone: w.open ? "ok" : w.open === false ? "closed" : "info", check: w.check };
        if (state === "open") return { now: true, text: "Aina auki", tone: "info" };
        if (state === "closed") return item.open || { now: false, text: "Kiinni kauden ulkopuolella", tone: "closed" };
        return null;
      }
      const e = item.ev;
      if (e.start) return evStatus(e, new Date(e.start));
      if (e.day !== "today") return { text: e.when, tone: "info" };
      if (e.in <= 0) return { text: `Käynnissä · ${e.in + e.dur} min jäljellä`, tone: "ok" };
      if (e.in < 60) return { text: `Alkaa ${e.in} min päästä`, tone: "soon" };
      const h = Math.floor(e.in / 60), m = e.in % 60;
      return { text: `Alkaa ${h} h${m ? ` ${m} min` : ""} päästä`, tone: "info" };
    }
    // Tapahtuman tila kellonaikana. rel = suhteellinen osa, joka jätetään pois, jos kortin tilamerkkiin ei mahdu.
    const hm = d => `${pad2(d.getHours())}.${pad2(d.getMinutes())}`;
    const dayNum = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    const evEnd = (e, start) => (e.dur && !e.noEnd ? new Date(start.getTime() + e.dur * 6e4) : null);
    function evStatus(e, start) {
      const now = new Date(), end = evEnd(e, start);
      if (start <= now) return end ? { text: `Käynnissä · päättyy klo ${hm(end)}`, tone: "ok" } : { text: `Käynnissä · alkoi klo ${hm(start)}`, tone: "ok" };
      const days = Math.round((dayNum(start) - dayNum(now)) / 864e5), mins = Math.ceil((start - now) / 6e4);
      if (days === 0 && mins < 60) return { text: `Alkaa klo ${hm(start)}`, rel: `${mins} min päästä`, tone: "soon" };
      if (days === 0) return { text: `Tänään klo ${hm(start)}`, tone: "info" };
      if (days === 1) return { text: `Huomenna klo ${hm(start)}`, tone: "info" };
      return { text: `${WD[start.getDay()]} ${start.getDate()}.${start.getMonth() + 1}. klo ${hm(start)}`, tone: "info" };
    }
    // Koko aikaväli tietonäkymään: "Su 6.12. klo 19.30–20.00", tai pelkkä alkamisaika, jos kestoa ei tiedetä.
    function evRange(item) {
      if (!item.ev || !item.ev.start) return "";
      const start = new Date(item.ev.start), end = evEnd(item.ev, start);
      return `${WD[start.getDay()]} ${start.getDate()}.${start.getMonth() + 1}. klo ${hm(start)}${end ? `–${hm(end)}` : ""}`;
    }
    const statusInner = st => `<i></i><span class="st-t">${st.text}</span>${st.rel ? `<span class="rel"> · ${st.rel}</span>` : ""}`;
    // Ikäryhmät (AGE_GROUPS, data/config.js): fit = { g0, g1, g3, g6, g9 }, 2 = paras, 1 = käy, 0 = ei.
    // Kiinteillä kohteilla ja ideoilla fit on datassa, live-kohteilla oletus (FIT_DEFAULTS) ja tapahtumilla ikätiedosta (evFit).
    // Tapahtuma ilman ikätietoa: ei fitiä, joten se näkyy kaikille eikä saa ikämerkkiä.
    const AGE_CHOICES = [...AGE_GROUPS, AGE_TEEN];
    const ageOfHeight = cm => (HEIGHT_AGE.find(([h]) => h >= cm) || [0, 13])[1];
    function fitOf(item) {
      if (item.fit) return item.fit;
      if (item.ev || item.liveEvent || item.cat === "events") return item.evFit || null;
      if (!("autoFit" in item)) {
        const d = FIT_DEFAULTS.find(([match]) => { try { return match(item); } catch { return false; } });
        item.autoFit = d ? Object.fromEntries(AGE_GROUPS.map((g, k) => [g.id, d[1][k]])) : null;
      }
      return item.autoFit;
    }
    // Isommalle nolo: oletuksena, kun g9 ≤ 1 ja kohde on paras 3–5- tai 6–8-vuotiaille.
    const childish13 = (item, f) => item.childish13 ?? (f.g9 <= 1 && (f.g3 === 2 || f.g6 === 2));
    // Ryhmän arvo kovien rajojen jälkeen: minAge ja minHeight (pituus iäksi HEIGHT_AGE:lla) nollaavat ryhmän, jonka
    // vanhinkin on rajan alla. 13+ johdetaan g9:stä: childish13 → 0, min13 → 2. min13-kohde on muille ryhmille 0.
    function groupFit(item, id) {
      const f = fitOf(item);
      if (!f) return null;
      if (id === AGE_TEEN.id) return item.min13 ? 2 : childish13(item, f) ? 0 : f.g9;
      if (item.min13) return 0;
      const g = AGE_GROUPS.find(x => x.id === id), min = Math.max(item.minAge || 0, item.minHeight ? ageOfHeight(item.minHeight) : 0);
      return g.hi < min ? 0 : f[id];
    }
    const ageSel = () => (S.ageAll ? [] : AGE_CHOICES.filter(g => S.ages.has(g.id)).map(g => g.id));
    // Sisarussääntö: vähintään "käy" jokaiselle valitulle ryhmälle ja "paras" ainakin yhdelle. Ilman valintaa kaikki käyvät.
    function ageMatch(item, sel = ageSel()) {
      if (!sel.length || !fitOf(item)) return true;
      const v = sel.map(id => groupFit(item, id));
      return v.every(x => x >= 1) && v.some(x => x === 2);
    }
    const bestCount = (item, sel) => sel.filter(id => groupFit(item, id) === 2).length;
    // Kortin merkki: vierekkäiset paras-ryhmät yhdeksi väliksi ("Paras 3–8 v"), paras vähintään 4 ryhmälle → "Koko perheelle".
    function fitLabel(item) {
      if (!fitOf(item)) return "";
      const best = AGE_GROUPS.map((g, k) => ({ ...g, k })).filter(g => groupFit(item, g.id) === 2);
      if (!best.length) return "";
      if (best.length >= 4) return lx("Koko perheelle", "All ages");
      const runs = [];
      best.forEach(g => { const last = runs[runs.length - 1]; if (last && last.k === g.k - 1) Object.assign(last, { hi: g.hi, k: g.k }); else runs.push({ lo: g.lo, hi: g.hi, k: g.k }); });
      if (runs.length === 1 && runs[0].hi === 0) return lx("Paras vauvalle", "Best for babies");
      const txt = runs.map(r => (r.lo === r.hi ? `${r.lo}` : `${r.lo}–${r.hi}`)).join(", ");
      return lx(`Paras ${txt} v`, `Best for ages ${txt}`);
    }
    // Käytännön ohjeet (howto): miten paikassa toimitaan 1–2 lapsen kanssa (avoimet pelit, varusteet, varaus). Tekstit ovat
    // paikan omilta sivuilta; vanhempien kokemukset on merkitty tekstissä erikseen.
    function howtoBlock(item) {
      if (!item.howto || !item.howto.length) return "";
      const title = lx("Näin se toimii 1–2 lapsen kanssa", "How it works with one or two kids");
      return `<section class="info-block" aria-label="${title}" data-notr><h3>${title}</h3><ul class="howto">${item.howto.map(x => `<li>${x}</li>`).join("")}</ul></section>`;
    }
    // Tietonäkymä: rivi ryhmää kohden (paras, käy, ei) ja kovat rajat erikseen.
    function ageBlock(item) {
      if (!fitOf(item)) return "";
      const word = v => (v === 2 ? lx("Paras", "Best") : v === 1 ? lx("Käy", "OK") : lx("Ei", "No"));
      const groups = S.ages.has(AGE_TEEN.id) ? AGE_CHOICES : AGE_GROUPS;
      const rows = groups.map(g => { const v = groupFit(item, g.id); return `<li class="af-${v}"><span>${lx(g.label, trEN(g.label))} <small>${g.id === AGE_TEEN.id ? "" : lx(g.ages, g.ages.replace(/ v$/, " y"))}</small></span><b>${word(v)}</b></li>`; }).join("");
      const limits = [item.minAge ? lx(`Ikäraja ${item.minAge} v`, `Minimum age ${item.minAge}`) : "", item.minHeight ? lx(`Pituusraja ${item.minHeight} cm`, `Height limit ${item.minHeight} cm`) : ""].filter(Boolean);
      return `<section class="info-block age-fit" aria-label="${lx("Ikäryhmät", "Age groups")}" data-notr><h3>${lx("Ikäryhmät", "Age groups")}</h3><ul class="age-rows">${rows}</ul>${limits.length ? `<p class="age-limit">📏 ${limits.join(" · ")}</p>` : ""}</section>`;
    }
    // Aikavalinta järjestää ja merkitsee kohteita, mutta ei piilota niitä. Jokainen tulos kuuluu yhteen luokkaan:
    //   soon    = tapahtuma valitussa aikaikkunassa (Nyt: alkaa 3 tunnin sisällä tai on käynnissä)
    //   fits    = paikka, joka on aukiolon mukaan auki valittuna aikana, tai aina auki
    //   unknown = aukiolo ei tiedossa ("Tarkista aukiolo")
    //   later   = varmasti kiinni valittuna aikana (seuraava aukeaminen tiedossa), kauden ulkopuolella, rajapinnan mukaan
    //             suljettu tai tapahtuma aikaikkunan jälkeen
    // null = tapahtuma on jo päättynyt (ei näytetä).
    const NOW_WINDOW = 180; // min
    function evSoon(item, t = S.time) {
      const e = item.ev;
      if (t === "tomorrow" || t === "weekend") return e.day !== "later" && inWindow(item, t);
      if (t === "today") return e.day === "today" && (e.in === undefined || e.in + (e.dur || 60) > 0);
      return e.day === "today" && e.in <= NOW_WINDOW && e.in + (e.dur || 60) > 0;
    }
    function evPast(item) {
      if (item.ev.ended) return true;
      const start = evStart(item);
      if (start) return start.getTime() + (item.ev.dur || 60) * 6e4 <= Date.now();
      return item.ev.day === "today" && item.ev.in !== undefined && item.ev.in + (item.ev.dur || 60) <= 0;
    }
    // Onko paikka auki jossain kohtaa aikaikkunaa: true, false tai null (ei tiedossa).
    function openIn(item, t = S.time) {
      if (!hasHours(item)) return item.always ? true : null;
      if (t === "now") { const w = weekState(item); return w && w.open !== null ? w.open : item.always ? true : null; }
      const [from, to] = timeWindow(t);
      let unknown = false;
      for (let d = new Date(from.getFullYear(), from.getMonth(), from.getDate()); d < to; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
        const dh = dayHours(item, d);
        if (dh.unknown) { unknown = true; continue; }
        if ((dh.hours || []).some(([a, b]) => d.getTime() + clockMin(b) * 6e4 > from && d.getTime() + clockMin(a) * 6e4 < to)) return true;
      }
      return unknown ? (item.always ? true : null) : false;
    }
    function timeClass(item, t = S.time) {
      if (item.ev) return evSoon(item, t) ? "soon" : evPast(item) ? null : "later";
      if (item.live) return item.open.now ? "fits" : "later";
      if (!inSeason(item)) return "later";
      if (trackSnow(item)) return "later";
      const sn = snowState(item);
      if (sn && sn.state === "none") return "later";
      if (sn && sn.state === "low") return "unknown";
      const open = openIn(item, t);
      return open === true ? "fits" : open === false ? "later" : "unknown";
    }
    // Myöhemmin-kohteiden järjestysavain: tapahtuman alku tai paikan seuraava aukeaminen (ms), tuntemattomat viimeiseksi.
    function laterKey(item) {
      if (item.ev) { const start = evStart(item); return start ? start.getTime() : 9e15; }
      // Järjestys: seuraava ajankohta tiedossa, ei tiedossa, rajapinnan mukaan suljettu, pitkä sulku viimeisenä.
      if (item.live) return 6e15;
      if ((snowState(item) || {}).state === "none" || trackSnow(item)) return 6.5e15; // ei lunta / rata lumen alla: listan loppuun
      if (longClosed(item)) return 7e15 + reopenDate(item).getTime();
      if (!inSeason(item)) { const d = reopenDate(item); return d ? d.getTime() : 5e15; }
      const next = nextOpening(item, S.time === "now" ? new Date() : timeWindow(S.time)[0]);
      return next ? next.at.getTime() : 5e15;
    }
    // Ryhmät valitun ajan mukaan. soon alkamisjärjestyksessä, fits ja unknown valitussa järjestyksessä, later seuraavan ajankohdan mukaan.
    function groupByTime(list) {
      const g = { soon: [], fits: [], unknown: [], later: [] };
      list.forEach(item => { if (item.tc) g[item.tc].push(item); });
      g.soon.sort((a, b) => startKey(a) - startKey(b));
      const keys = new Map(g.later.map(item => [item.id, laterKey(item)]));
      g.later.sort((a, b) => keys.get(a.id) - keys.get(b.id) || a.dist - b.dist);
      // Rattaat- ja vessasuodatin: kohteet, joissa tieto on varmasti true, ennen niitä, joissa tieto puuttuu.
      const known = ["stroller", "wc"].filter(id => S.quick.has(id));
      if (known.length) {
        const unknownCount = item => known.filter(id => item[id] !== true).length;
        Object.keys(g).forEach(k => { g[k] = g[k].map((item, i) => [item, i]).sort((a, b) => unknownCount(a[0]) - unknownCount(b[0]) || a[1] - b[1]).map(([item]) => item); });
      }
      if (S.cat === "playground") Object.keys(g).forEach(k => { g[k] = [...g[k].filter(item => item.gem), ...g[k].filter(item => !item.gem)]; }); // helmet ensin
      // Lasten iät: ensin kohteet, jotka ovat parhaita useimmille valituista ryhmistä, sitten entinen järjestys.
      // Yhdelläkin ryhmällä ikätiedottomat tapahtumat (ei fitiä) jäävät ikätiedollisten jälkeen.
      const sel = ageSel();
      if (sel.length) Object.keys(g).forEach(k => { g[k] = g[k].map((item, i) => [item, i, bestCount(item, sel)]).sort((a, b) => b[2] - a[2] || a[1] - b[1]).map(([item]) => item); });
      return g;
    }
    // Tiedossa oleva avautuminen kiinni olevalle kohteelle: closedUntil (esim. remontti) tai seuraavan kauden alku.
    function reopenDate(item) {
      const now = new Date();
      if (item.closedUntil && now < new Date(item.closedUntil)) return dateOf(item.closedUntil);
      if (item.season && !inSeason(item)) {
        const m = item.season[0];
        return new Date(now.getFullYear() + (m <= now.getMonth() + 1 ? 1 : 0), m - 1, 1);
      }
      return null;
    }
    // Pitkä sulku: avautuminen yli 30 päivän päässä. Ilman rajausta kohde ei näy; rajauksella se on listan viimeisenä himmeänä.
    const LONG_CLOSED_DAYS = 30;
    const longClosed = item => { const d = reopenDate(item); return !!d && d - Date.now() > LONG_CLOSED_DAYS * 864e5; };
    const MONTH_IN = ["tammikuussa", "helmikuussa", "maaliskuussa", "huhtikuussa", "toukokuussa", "kesäkuussa", "heinäkuussa", "elokuussa", "syyskuussa", "lokakuussa", "marraskuussa", "joulukuussa"];
    // Avautumisen ajankohta: kohteen oma tieto ("kesällä 2027", "8.6.2027"), muuten kauden alkukuukausi.
    function reopenPhrase(item) {
      const d = reopenDate(item), m = item.open && /(?:avautuu|aukeaa)(?: yleisölle)? (.+)$/i.exec(item.open.text);
      return m && /\d{4}/.test(m[1]) ? m[1] : `${MONTH_IN[d.getMonth()]} ${d.getFullYear()}`;
    }
    function reopenEN(phrase) {
      const [word, ...rest] = phrase.split(" ");
      if (SEASON_EN[word]) return [SEASON_EN[word], ...rest].join(" ");
      if (MONTH_IN.includes(word)) return [`in ${MONTH_EN[MONTH_IN.indexOf(word)]}`, ...rest].join(" ");
      return /^\d/.test(phrase) ? `on ${phrase}` : phrase;
    }
    // Ajankohta lauseen sisään: "huomenna klo 9" / "tomorrow at 9", "ti 8.12. klo 19" / "Tue 8.12. at 19".
    function whenPhrase(d) {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const diff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - today) / 864e5), t = clockTxt(`${d.getHours()}:${d.getMinutes()}`);
      if (diff <= 0) return [`tänään klo ${t}`, `today at ${t}`];
      if (diff === 1) return [`huomenna klo ${t}`, `tomorrow at ${t}`];
      return [`${WD[d.getDay()].toLowerCase()} ${d.getDate()}.${d.getMonth() + 1}. klo ${t}`, `${WD_EN[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}. at ${t}`];
    }
    // Seuraava mahdollisuus kohteessa: { at, fi, en } tai null (ei tiedossa).
    function nextChance(item) {
      if (item.ev) { const start = evStart(item); return start ? { at: start, ...pair(whenPhrase(start)) } : null; }
      if (item.live) return null;
      const reopen = reopenDate(item);
      if (reopen) { const p = reopenPhrase(item); return { at: reopen, fi: p, en: reopenEN(p) }; }
      const next = nextOpening(item, S.time === "now" ? new Date() : timeWindow(S.time)[0]);
      return next ? { at: next.at, ...pair(whenPhrase(next.at)) } : null;
    }
    const pair = ([fi, en]) => ({ fi, en });
    const restricted = () => S.cat !== "all" || !!S.idea || !!S.query.trim() || !!S.poolKind;
    function quickOk(item) {
      for (const id of S.quick) {
        if (id === "free" && item.price !== 0) return false;
        if (id === "indoor" && !item.indoor) return false;
        if (id === "outdoor" && item.indoor) return false;
        // stroller ja wc: true, false tai puuttuu (ei tiedossa). Suodatin piilottaa vain varmasti sopimattomat (false);
        // varmat (true) näytetään aikaryhmän sisällä ennen tuntemattomia (groupByTime).
        if (id === "stroller" && item.stroller === false) return false;
        if (id === "wc" && item.wc === false) return false;
        if (id === "budget") {
          // Tapahtuma: piilotetaan vain, jos jo halvin lippu ylittää budjetin; muuten (hinta ei laskettavissa) näytetään.
          if (item.cat === "events" || item.liveEvent) { const n = item.price === 0 ? [0] : priceAmounts(item.priceRaw || ""); if (n.length && Math.min(...n) > S.family.budget) return false; }
          else { const cost = familyCost(item); if (!cost || cost.total > S.family.budget) return false; }
        }
      }
      return true;
    }
    const ideaOf = id => IDEAS.find(idea => idea.id === id);
    // Idean kausi; seasonEnd "KK-PP" jatkaa kautta seuraavan vuoden alkuun (esim. jouluvalot loppiaiseen).
    function ideaInSeason(idea) {
      if (!idea.season || inSeason(idea)) return true;
      if (!idea.seasonEnd) return false;
      const [m, d] = idea.seasonEnd.split("-").map(Number), now = new Date();
      return now.getMonth() + 1 === m && now.getDate() <= d;
    }
    // Kauden alku: liikuntapaikoilla avautumispäivä kuntohistoriasta, kausikohteilla opens-päivä tai kauden ensimmäisen kuukauden 1. päivä.
    const NEW_DAYS = 30;
    function seasonStart(item) {
      if (item.live) return item.openedAt || null;
      if (!item.season || !inSeason(item)) return null;
      const now = new Date();
      const [mm, dd] = item.opens ? item.opens.split("-").map(Number) : [item.season[0], 1];
      let start = new Date(now.getFullYear(), mm - 1, dd);
      if (start > now) start = new Date(now.getFullYear() - 1, mm - 1, dd);
      return start;
    }
    // Palauttaa avautumispäivän, jos kausi alkoi alle 30 päivää sitten ja kohde on auki.
    function newlyOpened(item) {
      const start = seasonStart(item);
      if (!start || (item.live && !item.open.now)) return null;
      const days = (Date.now() - start.getTime()) / 864e5;
      return days >= 0 && days < NEW_DAYS ? start : null;
    }
    const fmtDay = date => `${date.getDate()}.${date.getMonth() + 1}.`;
    // Ajankohtainen nyt = kausi on päällä, kuntotieto ei ole suljettu eikä tapahtuma ole vasta myöhemmin.
    const usableNow = item => inSeason(item) && (!item.live || item.open.now) && !(item.ev && item.ev.day === "later");
    // Kausisana kauden ulkopuolisille: "Kesällä", "Talvella" tai muu.
    function seasonWord(items) {
      const months = new Set();
      items.forEach(item => {
        if (!item.season) return;
        const [from, to] = item.season;
        for (let m = from; ; m = m % 12 + 1) { months.add(m); if (m === to) break; }
      });
      if (months.has(7)) return "Kesällä";
      if (months.has(1)) return "Talvella";
      if (months.has(9)) return "Syksyllä";
      if (items.some(item => item.live)) return "Ei auki nyt";
      return "Myöhemmin";
    }
    const regionItems = () => ITEMS.filter(inRegion);
    // Kohde kuuluu kategoriaan; liikuntaharrastuksen kokeilukerta (tapahtuma) on myös Liikunta-kategoriassa.
    const inCat = (item, id) => item.cat === id || (id === "sport" && item.liveEvent && item.sport === "try");
    const catNow = id => id === "all" || regionItems().some(item => inCat(item, id) && usableNow(item));
    const catWhen = id => seasonWord(regionItems().filter(item => inCat(item, id)));
    // Jakaa listan ajankohtaisiin ja myöhempiin; valittu pysyy aina näkyvissä.
    function splitNow(list, isNow, isSelected) {
      const now = [], later = [];
      list.forEach(entry => (isNow(entry) || isSelected(entry) ? now : later).push(entry));
      return [now, later];
    }
    function ideaOk(item, idea = S.idea) { return !idea || !!ideaOf(idea).anywhere || !!ideaOf(idea).match(item); }
    function poolOk(item) { const kind = S.poolKind && subKind(S.poolKind); return !kind || kind.match(item); }
    // Haku ohittaa iät. min13-kohteet näkyvät vain, kun 13+ on valittu.
    function ageOk(item) { return searching() || ((!item.min13 || S.ages.has(AGE_TEEN.id)) && ageMatch(item)); }
    // Kun hakukentässä on tekstiä, haetaan kaikista kohteista: säde ja seutu ohitetaan, ja tulokset järjestetään etäisyyden mukaan.
    const searching = () => !!S.query.trim();
    // Haku ja Helmet-suodatin ohittavat etäisyyssäteen: tulokset lähin ensin.
    const nearestFirst = () => searching() || S.poolKind === "gem";
    // Haku: nimi (myös englanniksi, nimet ovat suomeksi), kuvaus, osoite, kaupunginosa ja osa-alue, kaupunki, kategoria, lisätiedot, perustelu (why) ja ideat, joihin kohde sopii.
    // Ei kirjainkoko- eikä diakriittiherkkä (paasiainen = pääsiäinen). Vähintään 6-kirjaimisista sanoista verrataan alkua,
    // jotta taivutus löytyy (laskiainen → laskiaisen, tapiola → Tapiolan). Englanniksi mukana myös EN-tekstit.
    const fold = text => text.toLocaleLowerCase("fi").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const queryStems = q => fold(q).split(/\s+/).filter(Boolean).map(w => (w.length >= 6 ? w.slice(0, Math.max(5, w.length - 3)) : w));
    const SEARCH_TEXT = new Map();
    function searchText(item) {
      const key = `${item.id}|${S.lang}|${item.name}`;
      if (SEARCH_TEXT.has(key)) return SEARCH_TEXT.get(key);
      const ideas = IDEAS.filter(idea => { try { return !idea.anywhere && idea.match(item); } catch { return false; } }).map(idea => idea.label);
      const cat = plain(CAT[item.cat].label);
      const kinds = (SUBKINDS[item.cat] || []).filter(kind => { try { return kind.match(item); } catch { return false; } }).map(kind => kind.label);
      if (item.gem) kinds.push("Helmi");
      const parts = [item.name, item.blurb, item.area, placeOf(item), item.district, item.subdistrict, itemCity(item), cat, ...kinds, ...(item.extras || []), ...(item.poolNotes || []), item.why, ...ideas];
      if (isEN()) parts.push(trEN(cat), ...kinds.map(trEN), item.gem ? "Gem" : "", item.why_en, ...ideas.map(trEN));
      const text = fold(parts.filter(Boolean).join(" "));
      SEARCH_TEXT.set(key, text);
      return text;
    }
    function queryOk(item) {
      const stems = queryStems(S.query.trim());
      if (!stems.length) return true;
      const text = searchText(item);
      return stems.every(w => text.includes(w));
    }
    function withDist(list) {
      return list.map(item => ({ ...item, dist: meters(origin(), item) }));
    }
    // Kauden ulkopuoliset kohteet näytetään vain, kun niiden kategoria on valittu.
    // Myös valittu idea (esim. Pulkkamäki) näyttää kauden ulkopuoliset kohteensa.
    function seasonOk(item) { return inSeason(item) || searching() || S.cat === item.cat || (S.idea && !ideaOf(S.idea).anywhere && ideaOk(item)); }
    // Ulkoliikunta.fi-kohteita on satoja: suljetut näytetään vain Liikunta-kategoriassa tai valitussa ideassa
    // (esim. Luistelemaan), jolloin ne ovat Myöhemmin-ryhmässä tilatekstillään. Ilman rajausta ne pysyvät piilossa.
    function liveOk(item, idea = S.idea) { return !item.live || item.open.now || S.cat === "sport" || (!!idea && !ideaOf(idea).anywhere); }
    function baseOk(item, idea = S.idea, anyTime = false) {
      return (inRegion(item) || searching()) && (!item.viaIdea || searching() || (!!idea && ideaOf(idea).group === "try" && ideaOk(item, idea))) && liveOk(item, idea) && (anyTime || timeClass(item) !== null) && (S.cat === "all" || inCat(item, S.cat)) && quickOk(item) && ageOk(item) && queryOk(item) && ideaOk(item, idea) && poolOk(item);
    }
    // Kartan ryhmä, jonka kohteet ovat samassa pisteessä: lista rajataan niihin, kunnes suodattimet, aika tai lähtöpaikka vaihtuvat.
    const spotKeyNow = () => `${fitKeyNow()}|${S.cat}|${S.time}|${S.query}|${[...S.quick].join()}|${S.idea}|${S.poolKind}`;
    function spotOk(item) {
      if (!S.spot) return true;
      if (S.spot.key !== spotKeyNow()) { S.spot = null; return true; }
      return S.spot.ids.has(item.id);
    }
    function matches(item) { return (item.dist <= S.radius || nearestFirst()) && baseOk(item) && spotOk(item); }
    // Idean kohteet nykyisillä suodattimilla säteestä riippumatta, lähin ensin, aikaluokan kanssa (tc).
    // Sama joukko kuin listassa idean valinnan jälkeen (säteen sisällä): ideakortin teksti ja lista eivät voi erota.
    function ideaItems(id) {
      return withDist(ITEMS).filter(item => baseOk(item, id)).map(item => Object.assign(item, { tc: timeClass(item) })).sort((a, b) => a.dist - b.dist);
    }
    // Kaikki osumat ryhmäjärjestyksessä (soon, fits, unknown, later); item.tc = aikaluokka.
    function results() {
      const limited = restricted();
      const list = withDist(ITEMS).filter(item => matches(item) && seasonOk(item) && (limited || !longClosed(item))).sort(SORT_FN[S.sort]);
      list.forEach(item => { item.tc = timeClass(item); });
      if (nearestFirst()) return list.sort((a, b) => a.dist - b.dist);
      const g = groupByTime(list);
      return [...g.soon, ...g.fits, ...g.unknown, ...g.later];
    }
    const resultsKey = list => list.map(item => item.id + item.tc).join();
    // Tilannekuvan rivi Linked Events -muotoon, jotta eventItem käsittelee sen kuten rajapinnan tapahtuman. Kuvaus on kalenterin
    // oma; tilannekuvan päivä näkyy tietonäkymän "Tiedot tarkistettu" -rivillä (checked), ei kuvauksessa.
    function vantaaEvent([id, name, start, endHm, place, lat, lon, price, count, last, desc, zip]) {
      const end = `${start.slice(0, 11)}${endHm}`;
      const eur = price.replace(/\./g, ",").replace("-", "–");
      const [sd, sm, sy] = VANTAA_SNAPSHOT.split(".").map(Number);
      return {
        checked: `${sy}-${pad2(sm)}-${pad2(sd)}`,
        id: `vantaa-${id}`, name: { fi: name }, start_time: start, end_time: end > start ? end : null,
        location: { name: { fi: place }, address_locality: { fi: "vantaa" }, postal_code: zip || null, position: { coordinates: [lon, lat] } },
        offers: [price === "0" ? { is_free: true } : { is_free: false, price: { fi: `${eur} €` } }],
        info_url: { fi: `https://tapahtumat.vantaa.fi/fi-FI/page/${id}` },
        short_description: { fi: desc || "" },
        super_event: Number(count) > 1 ? { series: true } : null
      };
    }
    const FAMILY_KW = new Set(["yso:p4354", "yso:p13050", "yso:p15937", "yso:p20513", "yso:p6915", "kulke:105", "espoo:a1"]); // lapset, lapsiperheet, vauvat, vauvaperheet, leikki-ikäiset, Kulttuurikeskusten lastentapahtumat, Espoon lapsiperheet
    // Verkkotapahtumat, muualla kuin Espoossa pidettävät ja senioreille suunnatut pois, ellei mukana ole myös lapsiavainsanaa.
    const SKIP_KW = new Set(["espoo:p63", "espoo:p62", "espoo:a4", "yso:p2433"]); // online, muu kuin Espoo, seniorit, ikääntyneet
    function skipEvent(e) {
      const kw = (e.keywords || []).map(k => k.id);
      return kw.some(k => SKIP_KW.has(k)) && !kw.some(k => FAMILY_KW.has(k));
    }
    // Tapahtuman aihe avainsanoista; ohjaa kortin kuvaketta.
    const TOPIC_KW = { "yso:p14710": "satutunti", "yso:p2625": "teatteri", "yso:p1278": "tanssi", "yso:p1808": "musiikki", "yso:p8630": "kädentaidot", "yso:p13084": "luonto", "yso:p6062": "pelit" };
    // Tapahtuman tyyppi (EVENT_KINDS): vauvasanat ensin, sitten rajapinnan aihe, sitten nimen ja avainsanojen sanat. Ensimmäinen osuva.
    const EV_KIND = [
      ["baby", [], /vauva|taapero|baby|bebis|värikylpy|perhekahvila|perhekerho|avoin päiväkoti/],
      ["story", ["satutunti"], /satu|loru|kirja|lukeminen|tarina|lukukoira/],
      ["music", ["musiikki", "tanssi"], /musiik|konsert|laul|muskari|tanssi|disko|bändi/],
      ["film", [], /elokuv|kino|leffa|\bfilm|movie/],
      ["show", ["teatteri"], /teatter|nukke|sirkus|esitys|näytös|taikur/],
      ["craft", ["kädentaidot"], /askart|askarr|työpaja|taide|maalaa|piirt|kädentai|paja\b/],
      ["move", ["pelit"], /liikun|jumppa|temppu|pallo|peli|minecraft|lego|robot|uinti|luistel|hiiht|parkour/]
    ];
    function evKindOf(topic, text, sportTry) {
      if (EV_KIND[0][2].test(text)) return "baby";
      if (EV_KIND.find(([id]) => id === "film")[2].test(text)) return "film"; // elokuva nimessä tai avainsanoissa menee aiheen (esim. kirjaston satutunti) edelle
      const byTopic = topic && EV_KIND.find(([, topics]) => topics.includes(topic));
      if (byTopic) return byTopic[0];
      if (sportTry) return "move";
      const hit = EV_KIND.find(([, , re]) => re.test(text));
      return hit ? hit[0] : null;
    }
    const TOPIC_EMOJI = { satutunti: ["📚", "🐻"], teatteri: ["🎭", "🎪"], tanssi: ["💃", "🎶"], musiikki: ["🎶", "🎵"], kädentaidot: ["🎨", "✂️"], luonto: ["🌲", "🍂"], pelit: ["🎮", "🧩"] };
    function familyEvent(e) {
      const name = fiText(e.name), kw = (e.keywords || []).map(k => k.id);
      if (kw.some(k => FAMILY_KW.has(k)) || (e.audience_min_age != null && e.audience_min_age <= 10)) return true;
      if (/\((16|18)\)/.test(name) || /\bDoc\b|dokumentti/i.test(name) || kw.includes("kulke:734") || kw.includes("kulke:354")) return false; // K16+, dokumentit, nuorille, senioreille
      return /\((S|7)\)/.test(name) || /perhe|lapsi|lasten|muskari|joulupuk|lucia|satu|nukke|sirkus/i.test(`${name} ${fiText(e.short_description)}`); // (12) ei riitä lastentapahtumaksi
    }
    // Elokuvahaku (avainsana elokuvat): mukaan vain lapsille tai vauvaperheille suunnatut näytökset.
    const FILM_KW = "keyword=yso:p1235";
    function filmEvent(e) {
      const text = `${fiText(e.name)} ${fiText(e.short_description)}`;
      if (/aikuisten (päivä)?leff/i.test(fiText(e.name))) return false;
      return familyEvent(e) || /vauvakino|babykino|koululais/i.test(text);
    }
    // status: loading → ok / error. failed = rajapinnat (base), joiden lapsihaku epäonnistui viimeksi.
    const EVENTS = { status: "loading", at: 0, count: 0, failed: new Set(), capped: [] };
    const EVENT_CITY = { helsinki: EVENT_APIS[0], espoo: EVENT_APIS[1] };
    const LOCALITY = { helsinki: "helsinki", vantaa: "helsinki", espoo: "espoo", kauniainen: "espoo" };
    const EV_EMOJI = [
      [/satu|loru|kirja|lukeminen/, ["📚", "🐻"]], [/vauva|taapero/, ["🍼", "🎵"]], [/musiik|konsert|laul/, ["🎶", "🎵"]],
      [/teatter|nukke|sirkus|esitys/, ["🎭", "🎪"]], [/elokuv|kino/, ["🎬", "🍿"]], [/askarr|työpaja|taide|maalaa|piirt/, ["🎨", "✂️"]],
      [/uinti|ui |uima/, ["🏊", "💦"]], [/liikun|tanssi|jumppa|temppu|pallo/, ["🤸", "⚽"]], [/peli|minecraft|lego|robot/, ["🎮", "🧩"]],
      [/luonto|ulko|metsä|retki/, ["🌲", "🍂"]], [/joulu|tonttu|piparkak/, ["🎄", "🍪"]], [/museo|näyttely/, ["🖼️", "🔍"]]
    ];
    const strip = html => String(html || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const fiText = obj => obj ? (obj.fi || obj.en || obj.sv || "") : "";
    function nameBest(name) {
      const n = name.toLowerCase();
      let m = /(\d{1,2})(?:[,.]\d)?\s*(kk|v)?\s*[–-]\s*(\d{1,2})\s*(kk|-?\s*v\b|-?\s*vuot)/.exec(n); // "1,5–3-vuotiaille" → 1–3
      if (m && (m[2] === "kk" || m[4] === "kk")) {
        const lo = m[2] === "kk" || (!m[2] && m[4] === "kk") ? Math.floor(Number(m[1]) / 12) : Number(m[1]);
        const hi = m[4] === "kk" ? Math.ceil(Number(m[3]) / 12) : Number(m[3]);
        return { best: [lo, Math.max(lo, hi)], rule: `nimen ikä (${m[0].trim()})` };
      }
      if (m) return { best: [Number(m[1]), Math.min(15, Number(m[3]))], rule: `nimen ikä (${m[0].trim()})` };
      m = /alle (\d{1,2})\s*-?\s*v/.exec(n);
      if (m) return { best: [0, Math.max(0, Number(m[1]) - 1)], rule: `nimen ikä (${m[0]})` };
      m = /(\d)\.\s*[–-]\s*(\d)\.\s*-?\s*luokk/.exec(n);
      if (m) return { best: [Number(m[1]) + 6, Math.min(15, Number(m[2]) + 6)], rule: `luokka-asteet (${m[0]})` };
      m = /(\d{1,2})\s*\+|yli (\d{1,2})\s*-?\s*v/.exec(n);
      if (m) return { best: [Number(m[1] || m[2]), 12], rule: `nimen ikä (${m[0]})` };
      m = /(\d{1,2})\s*-?vuotiaille/.exec(n);
      if (m) return { best: [Number(m[1]), Number(m[1])], rule: `nimen ikä (${m[0]})` };
      if (/kaikenikäisille|kaiken ikäisille/.test(n)) return { best: [0, 15], rule: "nimen ikä (kaikenikäisille)" };
      const w = AGE_WORDS.find(([re]) => re.test(n));
      return w ? { best: w[1], rule: `sana: ${w[2]}` } : null;
    }
    // Tiedossa oleva hinnanmuutos (fee.next = { from, a, c, price }): uudet hinnat käyttöön from-päivästä alkaen.
    ITEMS.forEach(item => { const n = item.fee && item.fee.next; if (n && new Date() >= dateOf(n.from)) { if (n.a != null) item.fee.a = n.a; if (n.c != null) item.fee.c = n.c; if (n.price) item.price = n.price; } });
    // Tapahtuman fit: rajapinnan audience_min_age / audience_max_age (0–0 = ei annettu), nimen ikä tai ikäsana (nameBest),
    // sitten kuvauksen kohdeyleisölause (descBest), muuten avainsanojen ikäsana. Jos sekä teksti että rajapinta antavat välin,
    // käytetään kapeampaa. Kuvauksesta luetaan vain lause, joka kertoo kenelle tapahtuma on (sopii, suunnattu, tarkoitettu, ikäsuositus).
    // Ilman ikätietoa ei fitiä: tapahtuma näkyy kaikille ilman ikämerkkiä.
    // Väli ryhmiksi: ryhmä kokonaan välillä → 2, osittain → 1, ei lainkaan → 0. Kun yläraja on 3 tai alle (vauvat ja
    // taaperot), osittain osuvaa vanhempaa ryhmää ei oteta mukaan (vauvaohjelma 0–1 v → vain g0).
    const rangeFit = ([lo, hi]) => Object.fromEntries(AGE_GROUPS.map(g => [g.id, g.lo >= lo && g.hi <= hi ? 2 : g.lo <= hi && g.hi >= lo && !(hi <= 3 && g.hi > hi) ? 1 : 0]));
    const DESC_TARGET = /(sopi\w*|suunnattu|tarkoitettu|suositell\w*|ikäsuositus|suositusikä|kohderyhmä\w*)\s*:?\s*([^.!?]{0,70})/gi;
    const DESC_WORDS = [
      [/kaikkein pienimmille|perheen pienimmille|pienimmille lapsille|alle kouluikäis/, [0, 6], "alle kouluikäiset"],
      [/päiväkoti- ja alakouluikäis/, [3, 12], "päiväkoti- ja alakouluikäiset"],
      [/alakouluikäis|alakoululais/, [7, 12], "alakouluikäiset"],
      [/päiväkoti-ikäis|leikki-ikäis/, [3, 6], "leikki-ikäiset"]
    ];
    function descBest(desc) {
      const text = String(desc || "").toLowerCase();
      const nums = [], words = [];
      let everyone = false; // "koko perheelle", "kaikenikäisille": ikäsanaa ei tulkita rajaukseksi
      for (const m of text.matchAll(DESC_TARGET)) {
        const seg = m[2];
        if (/\bei\b|ettei/.test(seg)) continue;
        if (/koko perhee|kaikenikäis|kaiken ikäis/.test(seg)) everyone = true;
        const w = DESC_WORDS.find(([re]) => re.test(seg));
        if (w) { words.push(w); continue; }
        const n = nameBest(seg);
        if (n && /^nimen|^luokka/.test(n.rule) && !/kaikenikäis/.test(n.rule)) nums.push(n.best);
        else if (n && /vauva|taapero/.test(n.rule)) words.push([null, n.best, n.rule.replace("sana: ", "")]);
      }
      if (nums.length) return { best: [Math.min(...nums.map(r => r[0])), Math.max(...nums.map(r => r[1]))], rule: "kuvauksen ikä", numeric: true };
      return words.length && !everyone ? { best: words[0][1], rule: `kuvaus: ${words[0][2]}` } : null;
    }
    // Vain päiväkoti- tai kouluryhmille tarkoitettu tapahtuma: perhe ei voi tulla itse, joten sitä ei näytetä.
    function groupOnly(name, desc) {
      if (/\(\s*(päiväkodit|koulut|esiopetus|varhaiskasvatus)|^pulpettikino/i.test(name)) return true;
      const hit = /(suunnattu|tarkoitettu|maksuton|varattu)\s([^.!?]{0,45}?)(päiväkotiryhm|päiväkodeille|varhaiskasvatusryhm|koululaisryhm|kouluryhm|koululuok)/i.exec(String(desc || ""));
      return !!hit && !/\bei\b|ettei|perheille|myös/i.test(hit[2]);
    }
    function eventFit(name, kwNames, min, max, desc) {
      const hasMax = max != null && max > 0, api = min || hasMax ? [Math.max(0, min || 0), Math.min(15, Math.max(min || 0, hasMax ? max : 15))] : null;
      const apiReal = api && !(api[0] === 0 && api[1] === 15);
      const byDesc = descBest(desc);
      let byName = nameBest(name) || (byDesc && !(byDesc.numeric && apiReal) ? byDesc : null) || (() => { const k = nameBest(kwNames); return k && !/^nimen|^luokka/.test(k.rule) ? { ...k, rule: `avainsana, ${k.rule}` } : null; })();
      // Nimen numeroikä rajataan vauva- tai taaperosanalla: "Taaperotapaaminen yli 1-vuotiaille" → 1–3 v, ei 1–12 v.
      const word = AGE_WORDS.find(([re]) => re.test(name.toLowerCase()));
      if (byName && word && word[1][1] <= 3 && byName.best[1] > word[1][1]) {
        const lo = Math.max(byName.best[0], word[1][0]), hi = word[1][1];
        byName = lo <= hi ? { best: [lo, hi], rule: `${byName.rule} + sana: ${word[2]}` } : { best: word[1], rule: `sana: ${word[2]}` };
      }
      const width = r => r[1] - r[0];
      const pick = byName && api ? (width(api) < width(byName.best) ? [api, "rajapinta (kapeampi)"] : [byName.best, byName.rule]) : api ? [api, "rajapinta"] : byName ? [byName.best, byName.rule] : null;
      return pick ? { evFit: rangeFit(pick[0]), evAge: pick[0], ageWhy: pick[1] } : {};
    }
    // Harrastusryhmä (kausimaksullinen kurssi tai kerho). Palauttaa syyn tai null. Tämän viikon datan perusteella (7.12.2026):
    // Espoon rajapinnan hobby_categories ja avainsana "harrastukset" merkitsevät ryhmät luotettavasti; type_id on Espoossa tyhjä
    // ja Helsingissä aina General. Kausisanat luetaan vain hintatiedoista, koska kuvauksissa "kerho", "kurssi" ja "syyskausi"
    // esiintyvät myös avoimissa kirjasto- ja leikkipuistotapahtumissa. Sarjatieto (super_event) ei erottele: lähes kaikki
    // Helsingin viikko-ohjelmat ovat sarjoja.
    const offerText = e => (e.offers || []).map(o => `${fiText(o.price)} ${strip(fiText(o.description))}`).join(" ");
    const SEASON_FEE = /(?<!\p{L})(lukukau|kevätkau|syyskau|kesäkau|kausimaksu|kausi(?!\p{L})|kaude)|jäsenmaksu|lisenssi/iu;
    function courseReason(e) {
      const name = fiText(e.name), offer = (e.offers || [])[0], paid = offer && !offer.is_free;
      if (e.type_id === "Course") return "tyyppi Course";
      if ((e.hobby_categories || []).length) return "harrastusluokka (hobby_categories)";
      if ((e.keywords || []).some(k => k.id === "yso:p2901")) return "avainsana harrastukset";
      if (SEASON_FEE.test(offerText(e))) return "kausi- tai jäsenmaksu hinnassa";
      if (paid && /kurssi|(?<!perhe)kerho/i.test(name)) return "maksullinen kurssi tai kerho";
      return null;
    }
    // Kertamaksu tai kokeilu: { label } (esim. "Kokeilukerta 10 €") tai null.
    const TRIAL = /kertamaksu|kertakäyn|kertahin|kokeilukert|tutustumiskert|tutustumistun|voi tulla kokeilemaan|drop-?in|ilman (ennakko)?ilmoittautumista|ei (ennakko)?ilmoittautumista|ei tarvitse ilmoittautua/i;
    function trialOf(e) {
      const text = `${offerText(e)} ${strip(fiText(e.short_description))} ${strip(fiText(e.description))}`.replace(/&nbsp;/g, " ");
      if (!TRIAL.test(text)) return null;
      const m = /(?:kertamaksu|kertakäynti|kertahinta|kokeilukerta|tutustumiskerta)\D{0,15}?(\d+(?:[,.]\d{1,2})?)\s*(?:€|e\b|eur)/i.exec(text);
      if (m) return { label: `Kokeilukerta ${m[1].replace(".", ",")} €` };
      if ((e.offers || []).every(o => o.is_free)) return { label: "Kokeilukerta" }; // tapahtuma on jo merkitty ilmaiseksi
      if (/(ilmai|maksut)\w*\s+(\w+\s+)?(kokeilu|tutustumis)|(kokeilu|tutustumis)\w*\s+(on\s+|ovat\s+)?(ilmai|maksut)/i.test(text)) return { label: "Kokeilukerta maksuton" };
      return { label: "Kokeilukerta" };
    }
    // Lajikokeiluihin (Liikunta) vain liikuntaharrastukset; muut kokeilukerrat näkyvät Tapahtumissa.
    const SPORT_COURSE = /urheil|voimistel|jump|tanssi|pallo|hockey|kiekko|ringette|uinti|uinnin|tennis|temppu|liikunta|sirkus|parkour|salibandy|töpin|luistel|hiihto|kiipeil|judo|karate|paini/i;
    const COURSE_LOG = new Map(); // id → { name, reason, shown, price } raporttia varten
    function eventItem(e, api, now, todayEnd) {
      const loc = e.location || {};
      const pos = loc.position && loc.position.coordinates;
      const name = fiText(e.name).trim();
      if (!pos || !name || e.event_status === "EventCancelled" || /^peruttu|^cancelled/i.test(name)) return null;
      const locality = fiText(loc.address_locality).toLowerCase();
      const city = LOCALITY[locality] || (locality ? null : pos[0] < 24.86 ? "espoo" : "helsinki");
      if (!city) return null;
      const start = new Date(e.start_time), end = e.end_time ? new Date(e.end_time) : new Date(start.getTime() + 60 * 6e4);
      const dur = Math.round((end - start) / 6e4);
      if (!(dur > 0) || dur > 8 * 60 || end <= now) return null; // monipäiväiset näyttelyt ja kurssit pois
      const text = `${name} ${(e.keywords || []).map(k => fiText(k.name)).join(" ")}`.toLowerCase();
      const kwIds = (e.keywords || []).map(k => k.id);
      const topic = TOPIC_KW[Object.keys(TOPIC_KW).find(k => kwIds.includes(k))] || null;
      const rating = (name.match(/\((7|12|16|18)\)/) || [])[1]; // elokuvan ikäraja nimessä, esim. "(12)"
      const min = Math.max(e.audience_min_age || 0, rating ? Number(rating) : 0) || e.audience_min_age, max = e.audience_max_age;
      if (min != null && min > 12) return null; // K12 asti mukaan, ikäraja näkyy kortissa
      // Vauva-avainsanoilla tulee myös vanhempien omia ryhmiä (ensisynnyttäjät, vertaisryhmät, synnytysvalmennus): ne eivät ole lasten retkiä.
      if (/ensisynnytt|vertaisryhm|vertaistuki|synnytysvalmenn|odottav/i.test(name)) return null;
      const fullDesc = `${strip(fiText(e.short_description))} ${strip(fiText(e.description))}`;
      if (groupOnly(name, fullDesc)) return null;
      // Harrastusryhmä näkyy vain, jos siihen voi tulla kertamaksulla tai kokeilemaan.
      const course = courseReason(e), trial = course && trialOf(e);
      const offer = (e.offers || [])[0];
      const free = !offer || offer.is_free;
      // Kortissa tiivis hinta rajapinnan tekstistä (compactPrice); tietonäkymässä alkuperäinen teksti kokonaan.
      const rawPrice = free ? "" : (fiText(offer.price) || "").replace(/\s+/g, " ").trim();
      const seasonFee = SEASON_FEE.test(offerText(e));
      const priceText = free ? 0 : seasonFee ? "Kausimaksu" : compactPrice(rawPrice);
      if (course) COURSE_LOG.set(e.id, { name, reason: course, shown: !!trial, price: trial ? priceText : "", trial: trial ? trial.label : "" });
      if (course && !trial) return null;
      const fmt = d => `${WD[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}. klo ${pad2(d.getHours())}.${pad2(d.getMinutes())}`;
      const tomorrowEnd = new Date(todayEnd.getTime() + 864e5);
      const noEnd = !e.end_time; // kesto on silloin arvio (60 min), joten päättymisaikaa ei näytetä
      const ev = start <= todayEnd ? { day: "today", in: Math.round((start - now) / 6e4), dur, noEnd, when: fmt(start), start }
        : { day: start <= tomorrowEnd && start.getDay() !== 6 && start.getDay() !== 0 ? "tomorrow" : "weekend", when: fmt(start), dur, noEnd, start };
      const key = `le-${e.id}`;
      SOURCES[key] = ["Tapahtuman sivu (kaupungin tapahtumakalenteri)", fiText(e.info_url) || api.page(e.id)];
      const blurb = strip(fiText(e.short_description)) || strip(fiText(e.description)).slice(0, 180);
      return {
        id: key, liveEvent: true, city, cat: "events", name, area: fiText(loc.name) || fiText(loc.street_address) || "",
        // Listakortin paikannimi kuten kiinteillä kohteilla: postinumero (Paavo), varalla rajapinnan osa-alue. muni, kun
        // paikkakunta on muu kuin kaupungin nimi (Vantaa ja Kauniainen Helsingin ja Espoon alla), jotta postinumeron kuntatarkistus toimii.
        zip: loc.postal_code || undefined, district: fiText(((loc.divisions || []).find(d => d.type === "sub_district" || d.type === "neighborhood") || {}).name) || undefined,
        muni: locality && CITIES[city] && locality !== city ? locality.charAt(0).toUpperCase() + locality.slice(1) : undefined,
        lat: pos[1], lon: pos[0], topic, single: !e.super_event, evKind: evKindOf(topic, text, !!(trial && (SPORT_COURSE.test(`${name} ${text}`) || kwIds.includes("yso:p916")))), emoji: TOPIC_EMOJI[topic] || (EV_EMOJI.find(([re]) => re.test(text)) || [0, ["🎈", "🧸"]])[1],
        price: priceText, priceRaw: rawPrice, ...eventFit(name, (e.keywords || []).map(k => fiText(k.name)).join(" "), min, max, fullDesc), kwNames: (e.keywords || []).map(k => fiText(k.name)).join(", "), indoor: !/ulko|metsä|luonto|retki|puisto/.test(text),
        ...(/vauva|taapero/.test(text) || min === 0 ? { baby: true } : {}), ev, // rattaat ja wc: ei tiedossa
        blurb, web: SOURCES[key][1], src: [key], ...(e.checked ? { checked: e.checked } : {}), // kuvaus vain lähteen omin sanoin; tyhjä, jos sitä ei ole
        ...(trial ? { course: true, extras: [`🧪 ${trial.label}`], ...(SPORT_COURSE.test(`${name} ${text}`) || kwIds.includes("yso:p916") ? { sport: "try" } : {}) } : {})
      };
    }
    // Tapahtuman hinta kortissa: euromäärät poimitaan tekstistä. Summa = luku tai luvut ("23/14/6/3", "250 - 430"), joita
    // seuraa €, eur tai euroa. Vuosiluvut, kellonajat, päivämäärät ja ikärajat eivät ole summia, koska niiden perässä ei ole
    // valuuttaa. Lisämaksut (tilaus-, palvelu- ja jäsenmaksu) jätetään pois. Yksi summa "6 €", useita "pienin–suurin €";
    // ei summia mutta "ilmainen" tai "vapaa pääsy" → 0 (Ilmainen); muuten "Katso hinta".
    const EUR_GROUP = /(\d+(?:[,.]\d{1,2})?(?:\s*[\/–-]\s*\d+(?:[,.]\d{1,2})?)*)\s*(?:€|e\b|eur(?:oa|o)?\b)/gi;
    const fmtAmount = n => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(".", ","));
    function priceAmounts(raw) {
      const text = raw || "", out = [];
      if (/^\d+(?:[,.]\d{1,2})?(?:\s*[\/–-]\s*\d+(?:[,.]\d{1,2})?)*$/.test(text.trim())) return text.trim().split(/\s*[\/–-]\s*/).map(x => parseFloat(x.replace(",", ".")));
      for (const m of text.matchAll(EUR_GROUP)) {
        if (/(tilaus|palvelu|toimitus|käsittely|jäsen)maksu[^;€]{0,25}$/i.test(text.slice(Math.max(0, m.index - 40), m.index))) continue;
        if (/\d\s*%/.test(text.slice(m.index, m.index + m[0].length + 2))) continue;
        m[1].split(/\s*[\/–-]\s*/).forEach(x => { const n = parseFloat(x.replace(",", ".")); if (Number.isFinite(n)) out.push(n); });
      }
      return out;
    }
    function compactPrice(raw) {
      const nums = priceAmounts(raw);
      if (!nums.length) return /ilmai|vapaa pääsy|maksuton/i.test(raw || "") ? 0 : "Katso hinta";
      const lo = Math.min(...nums), hi = Math.max(...nums);
      return lo === hi ? `${fmtAmount(lo)} €` : `${fmtAmount(lo)}–${fmtAmount(hi)} €`;
    }
    // Sivutus: meta.next seurataan enintään EVENT_PAGES sivua aikaväliä kohden. capped = haut, joissa raja tuli vastaan.
    const EVENT_PAGES = 5;
    async function fetchPages(url) {
      const data = [];
      let next = url;
      for (let page = 0; next && page < EVENT_PAGES; page++) {
        const r = await fetch(next);
        if (!r.ok) throw new Error(String(r.status));
        const json = await r.json();
        data.push(...(json.data || []));
        next = json.meta && json.meta.next;
      }
      if (next) EVENTS.capped.push(url);
      return { data };
    }
    async function loadEvents(quiet = false) {
      EVENTS.capped = [];
      const now = new Date();
      const day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const todayEnd = new Date(day0.getTime() + 864e5 - 1);
      const toSat = (6 - now.getDay() + 7) % 7; // la tai su: tämä viikonloppu
      const nextWeekend = weekendOver(now);
      const sat = new Date(day0.getFullYear(), day0.getMonth(), day0.getDate() + (nextWeekend ? 6 : now.getDay() === 0 ? -1 : toSat));
      const sun = new Date(sat.getFullYear(), sat.getMonth(), sat.getDate() + 1);
      const iso = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
      const tomorrow = new Date(day0.getFullYear(), day0.getMonth(), day0.getDate() + 1);
      const windows = [`start=now&end=today`, `start=${iso(sat)}&end=${iso(sun)}`];
      if (tomorrow < sat || tomorrow > sun) windows.push(`start=${iso(tomorrow)}&end=${iso(tomorrow)}`); // sunnuntaina huominen on maanantai
      const query = (api, filter, w) => `${api.base}/event/?${filter}&${w}&super_event_type=none&include=location,keywords&sort=start_time&page_size=100`;
      const urls = [
        ...EVENT_APIS.flatMap(api => windows.map(w => ({ api, url: query(api, api.kw, w) }))),
        ...EVENT_PLACES.flatMap(p => windows.map(w => ({ api: p.api, place: true, url: query(p.api, `location=${p.location}${p.publisher ? `&publisher=${p.publisher}` : ""}`, w) }))),
        ...EVENT_APIS.flatMap(api => windows.map(w => ({ api, place: true, film: true, url: query(api, FILM_KW, w) })))
      ];
      try {
        const results = await Promise.allSettled(urls.map(({ api, place, film, url }) => fetchPages(url).then(json => ({ api, place, film, json }))));
        const ok = results.filter(r => r.status === "fulfilled").map(r => r.value);
        EVENTS.failed = new Set(urls.filter((u, i) => !u.place && results[i].status === "rejected").map(u => u.api.base));
        if (!ok.length) throw new Error("no events");
        const seen = new Set(), items = [];
        ok.forEach(({ api, place, film, json }) => (json.data || []).forEach(e => {
          if ((film ? !filmEvent(e) : place && !familyEvent(e)) || skipEvent(e)) return;
          const item = eventItem(e, api, now, todayEnd);
          if (!item) return;
          const dup = `${item.name}|${item.area}|${item.ev.when}`.toLowerCase();
          if (seen.has(e.id) || seen.has(dup)) return;
          seen.add(e.id); seen.add(dup); items.push(item);
        }));
        // Vantaan tilannekuva: samat aikaikkunat kuin rajapintahauissa (tänään, viikonloppu ja huominen).
        const days = new Set([iso(day0), iso(sat), iso(sun), iso(tomorrow)]);
        VANTAA_EVENTS.filter(row => days.has(row[2].slice(0, 10))).forEach(row => {
          const item = eventItem(vantaaEvent(row), EVENT_APIS[0], now, todayEnd);
          if (item) items.push(item);
        });
        // Aiemmat rajapintatapahtumat korvataan uusilla. Aikataulutetut (esim. Ursa) eivät ole liveEvent-kohteita.
        for (let i = ITEMS.length - 1; i >= 0; i--) if (ITEMS[i].liveEvent) ITEMS.splice(i, 1);
        ITEMS.push(...items);
        EVENTS.status = "ok"; EVENTS.at = Date.now(); EVENTS.count = items.length; EVENTS.weekendNext = nextWeekend;
        const ends = items.filter(item => item.ev.day === "today").map(item => item.ev.start.getTime() + (item.ev.dur || 60) * 6e4);
        if (ends.length) WEEKEND.lastEnd = Math.max(WEEKEND.lastEnd, ...ends);
      } catch (error) {
        EVENTS.status = "error";
        EVENTS.failed = new Set(EVENT_APIS.map(api => api.base));
      }
      if (quiet) return;
      renderControls();
      renderResults();
      renderSaved();
    }
    // Minuutin välein: tapahtumien tilatekstit päivitetään paikallaan. Päättyneet poistetaan, ja lista piirretään
    // uudelleen vain, jos sen sisältö muuttui (esim. tapahtuma päättyi tai tuli Nyt-ikkunaan).
    let renderedIds = "";
    function tickEvents() {
      const now = Date.now();
      if (EVENTS.status === "ok" && weekendOver() !== !!EVENTS.weekendNext) { EVENTS.status = "loading"; loadEvents(); }
      applySchedules();
      for (let i = ITEMS.length - 1; i >= 0; i--) {
        const e = ITEMS[i].ev;
        if (!e || !e.start) continue;
        e.in = Math.round((e.start - now) / 6e4);
        if (ITEMS[i].liveEvent && e.start.getTime() + (e.dur || 60) * 6e4 <= now) ITEMS.splice(i, 1);
      }
      // Käännös heti (ei vasta MutationObserverin seuraavassa ruudussa), jotta suomenkielinen teksti ei välähdä.
      if (resultsKey(results()) !== renderedIds) { renderResults(); renderSaved(); applyLang(); return; }
      $$("[data-st]").forEach(el => {
        const item = ITEMS.find(entry => entry.id === el.dataset.st);
        if (!item || !item.ev) return;
        const st = statusOf(item);
        el.classList.remove("ok", "soon", "info", "closed");
        el.classList.add(st.tone);
        if (el.classList.contains("st-card")) el.classList.toggle("has-rel", !!st.rel);
        el.innerHTML = statusInner(st);
        applyLang(el);
      });
    }
    const MUNI = { helsinki: ["helsinki", "Helsinki"], vantaa: ["helsinki", "Vantaa"], espoo: ["espoo", "Espoo"], kauniainen: ["espoo", "Kauniainen"] };
    async function loadSports(quiet = false) {
      try {
        const response = await fetch(SPORT_URL);
        if (!response.ok) throw new Error(String(response.status));
        const json = await response.json();
        for (let i = ITEMS.length - 1; i >= 0; i--) if (ITEMS[i].live) ITEMS.splice(i, 1);
        json.results.forEach(unit => {
          const obsList = unit.observations || [];
          const obs = obsList.find(o => /condition/.test(o.property)) || obsList.find(o => o.primary);
          const muni = MUNI[unit.municipality];
          if (!obs || !muni || !unit.location || !unit.name) return;
          const ski = /ski/.test(obs.property);
          const time = new Date(obs.time);
          // Yli kaksi viikkoa vanha "jäädytetty" tai "hyvä" on todennäköisesti viime kaudelta, joten sitä ei näytetä aukiolona.
          const stale = Date.now() - time.getTime() > 14 * 864e5;
          const ok = !stale && (obs.quality === "good" || obs.quality === "satisfactory");
          const notice = obsList.find(o => o.property === "notice");
          const noticeText = notice && notice.value && notice.value.fi ? notice.value.fi.trim() : "";
          const label = obs.name && obs.name.fi ? obs.name.fi : obs.value;
          ITEMS.push({
            id: `lp-${unit.id}`, live: true, zip: unit.address_zip || undefined, muni: muni[1] !== CITIES[muni[0]].label ? muni[1] : undefined, sport: ski ? "ski" : "skate", city: muni[0], cat: "sport", route: !ski && (unit.services || []).some(sv => (sv.id ?? sv) === 407),
            name: unit.name.fi, area: `${muni[1]} · kuntotieto ulkoliikunta.fi`, lat: unit.location.coordinates[1], lon: unit.location.coordinates[0],
            emoji: ski ? ["⛷️", "❄️"] : ["⛸️", "❄️"], price: 0, indoor: false,
            open: { now: ok, text: `${label} (${time.getDate()}.${time.getMonth() + 1}.${stale ? ", vanha tieto" : ""})`, tone: ok ? "ok" : obs.quality === "unusable" ? "closed" : "info" },
            cond: { label, time, notice: noticeText },
            blurb: ski ? "Kaupungin ylläpitämä latu. Kunto päivittyy ylläpitäjän ilmoituksista." : "Kaupungin ylläpitämä luistelupaikka. Kunto päivittyy ylläpitäjän ilmoituksista.",
            src: ["ulkoliikunta"]
          });
          placeOf(ITEMS[ITEMS.length - 1]);
        });
        SPORT.status = "ok";
        SPORT.at = Date.now();
        loadOpenings();
      } catch (error) {
        SPORT.status = "error";
      }
      if (quiet) return;
      renderControls();
      renderResults();
      renderSaved();
    }
    const HISTORY_URL = (unit, prop) => `https://api.hel.fi/servicemap/v2/observation/?unit=${unit}&property=${prop}&page_size=40`;
    const UNUSABLE = /closed|freezing|snowless|snowmaking|event|unusable/;
    // Historia uusin ensin: avautuminen = vanhin yhtäjaksoinen käyttökelpoinen merkintä. Yli 60 päivän tauko katkaisee kauden.
    function openingDate(list) {
      let start = null, prev = null;
      for (const obs of list) {
        const time = new Date(obs.time);
        if (UNUSABLE.test(String(obs.value))) break;
        if (prev && prev - time > 60 * 864e5) break;
        start = time; prev = time;
      }
      return start;
    }
    async function loadOpenings() {
      const open = withDist(ITEMS).filter(item => item.live && item.open.now && inRegion(item) && item.openedAt === undefined)
        .sort((a, b) => a.dist - b.dist).slice(0, 40);
      if (!open.length) return;
      await Promise.all(open.map(async item => {
        const target = ITEMS.find(entry => entry.id === item.id);
        try {
          const response = await fetch(HISTORY_URL(item.id.slice(3), item.sport === "ski" ? "ski_trail_condition" : "ice_skating_field_condition"));
          if (!response.ok) throw new Error(String(response.status));
          target.openedAt = openingDate((await response.json()).results);
        } catch (error) {
          target.openedAt = null;
        }
      }));
      renderControls();
      renderResults();
      renderSaved();
    }
    function sportBlock(item) {
      if (item.cat !== "sport" || item.sport === "try") return "";
      if (item.live) {
        const c = item.cond;
        const old = Date.now() - c.time.getTime() > 3 * 864e5;
        return `<section class="info-block" aria-label="Kunto">
          <h3>${item.sport === "ski" ? "Ladun kunto" : item.route ? "Reitin kunto" : "Jään kunto"}</h3>
          ${item.route ? `<p class="ev-range">Reitin kunto: ${c.label} (ulkoliikunta.fi, päivitetty ${c.time.getDate()}.${c.time.getMonth() + 1}.)</p>` : ""}
          <div class="fact"><b>TILANNE</b><span>${c.label}</span><small>${item.openedAt ? `Auki ${fmtDay(item.openedAt)} alkaen. ` : ""}Päivitetty ${fmtWhen(c.time)}${old ? ". Tieto voi olla vanha, joten tarkista paikan päällä." : ""}${c.notice ? `<br>Ylläpitäjä: ”${c.notice}”` : ""}</small></div>
          <p class="credit">Kuntotiedot: Helsingin palvelukartan rajapinta (api.hel.fi), sama lähde kuin <a href="https://ulkoliikunta.fi" target="_blank" rel="noopener noreferrer">ulkoliikunta.fi</a>. Kattaa Helsingin, Espoon ja Vantaan.</p>
        </section>`;
      }
      if (item.statusLink) {
        const [label, url] = SOURCES[item.statusLink];
        return `<section class="info-block" aria-label="Kunto">
          <h3>${item.sport === "ski" ? "Ladun kunto" : "Jään kunto"}</h3>
          <div class="fact"><b>TILANNE</b><span>Tarkista ennen lähtöä</span><small>Tälle kaupungille ei ole vielä avointa kuntotietorajapintaa sovelluksessa.</small>
            <ul class="sources"><li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li></ul></div>
        </section>`;
      }
      return "";
    }
    function sportSummary() {
      if (!(S.cat === "sport" || S.idea === "skate" || S.idea === "ski")) return "";
      if (regionOf(S.city) !== "pks") return "";
      if (SPORT.status === "loading") return `<div>❄️ Haetaan latujen ja jäiden kuntoa…</div>`;
      if (SPORT.status === "error") return `<div>❄️ Kuntotietoja ei saatu haettua. Tarkista ulkoliikunta.fi.</div>`;
      const near = withDist(ITEMS).filter(item => item.live && inRegion(item) && item.dist <= S.radius);
      const count = sport => { const all = near.filter(item => item.sport === sport); return `${all.filter(item => item.open.now).length}/${all.length}`; };
      return `<div>⛸️ Luistelupaikkoja auki ${count("skate")} · ⛷️ latuja auki ${count("ski")} hakualueella (ulkoliikunta.fi)</div>`;
    }

    /* ---------- Veden lämpötila (UiRaS) ja sinilevä ---------- */
    async function loadWater(quiet = false) {
      try {
        const response = await fetch(UIRAS_URL, { cache: "no-store" });
        if (!response.ok) throw new Error(String(response.status));
        const json = await response.json();
        const data = {};
        json.features.forEach(feature => {
          const props = feature.properties;
          const m = props.measurement;
          data[props.name] = { temp: m && typeof m.temp_water === "number" ? m.temp_water : null, time: m ? m.time : null, location: props.location };
        });
        WATER.data = data;
        WATER.status = "ok";
        WATER.at = Date.now();
      } catch (error) {
        if (!WATER.at) WATER.status = "error";
      }
      if (quiet) return;
      renderResults();
      renderSaved();
      refreshWaterBlock();
    }
    function waterReading(item) {
      if (!item.sensor) return null;
      if (WATER.status === "loading") return { state: "loading" };
      if (WATER.status === "error") return { state: "error" };
      const rec = WATER.data[item.sensor];
      if (!rec || rec.temp === null) return { state: "none" };
      const time = new Date(rec.time);
      return { state: Date.now() - time.getTime() > 864e5 ? "old" : "ok", temp: rec.temp, time, location: rec.location };
    }
    function fmtTemp(value) {
      return `${value.toLocaleString("fi-FI", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} °C`;
    }
    function fmtWhen(date) {
      const hm = date.toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit" }).replace(":", ".");
      return date.toDateString() === new Date().toDateString() ? `tänään klo ${hm}` : `${date.getDate()}.${date.getMonth() + 1}. klo ${hm}`;
    }
    function waterLine(item) {
      if (item.cat !== "beach" || !item.sensor) return "";
      const w = waterReading(item);
      if (w.state === "loading") return `<span class="meta water">🌡️ Haetaan veden lämpötilaa…</span>`;
      if (w.state === "error") return "";
      if (w.state === "none") return `<span class="meta water">🌡️ Veden lämpötila: ei mittausta</span>`;
      return `<span class="meta water">🌡️ Vesi ${fmtTemp(w.temp)}${w.state === "old" ? " (vanha mittaus)" : ""}</span>`;
    }
    // Paikan tietonäkymässä rajapinnan tulevat tapahtumat samassa paikassa (alle 150 m), esim. kirjaston satutunnit.
    function eventsHereBlock(item) {
      if (item.ev) return "";
      const list = ITEMS.filter(e => e.liveEvent && meters(item, e) < 150 && !evPast(e)).sort((a, b) => a.ev.start - b.ev.start);
      if (!list.length) return "";
      const rows = list.slice(0, 6).map(e => `<li><button class="linkrow" type="button" data-action="open-item" data-id="${e.id}"><span><span data-notr>${e.name}</span><small>${e.ev.when}${fitLabel(e) ? ` · ${fitLabel(e)}` : ""}</small></span>${ico("chevron-right")}</button></li>`).join("");
      return `<section class="info-block" aria-label="Tulevat tapahtumat täällä"><h3>Tulevat tapahtumat täällä</h3><ul class="ev-here">${rows}</ul>${list.length > 6 ? `<p class="fine" style="padding:0">+ ${list.length - 6} muuta tapahtumaa</p>` : ""}</section>`;
    }
    function waterBlock(item) {
      if (item.cat !== "beach") return "";
      const month = new Date().getMonth() + 1;
      const inSeason = month >= 6 && month <= 8;
      const w = waterReading(item);
      let temp;
      if (!w) temp = `<span>Ei anturia</span><small>Tälle rannalle ei ole veden lämpötila-anturia.</small>`;
      else if (w.state === "loading") temp = `<span>Haetaan…</span>`;
      else if (w.state === "error") temp = `<span>Ei saatavilla</span><small>Tietoa ei saatu haettua. Tarkista verkkoyhteys.</small>`;
      else if (w.state === "none") temp = `<span>Ei mittausta</span><small>Lähin anturi (${item.sensor}) ei ole raportoinut lämpötilaa juuri nyt.</small>`;
      else temp = `<span>${fmtTemp(w.temp)}</span><small>Mitattu ${fmtWhen(w.time)} · anturi: ${item.sensor}${w.location ? ` (${w.location})` : ""}${w.state === "old" ? " · mittaus on yli vuorokauden vanha" : ""}</small>`;
      const links = CITIES[item.city].algae.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join("");
      return `<section class="water-block" id="water-block" aria-label="Uimavesi">
        <h3>Uimavesi</h3>
        <div class="fact"><b>VEDEN LÄMPÖTILA</b>${temp}</div>
        <div class="fact"><b>SINILEVÄTILANNE</b><span>Ei tietoa tässä sovelluksessa</span>
          <small>${inSeason ? "Sinilevän määrä voi muuttua nopeasti." : "Uimakausi on päättynyt, ja levätilanne ilmoitetaan kesäkaudella."} Tarkista viimeisin tilanne ja uintisuositukset virallisesta lähteestä ennen uintia.</small>
          <ul class="sources" aria-label="Sinilevätietojen lähteet">${links}</ul></div>
        ${item.sensor ? `<p class="credit">Veden lämpötila: UiRaS, Forum Virium Helsinki (<a href="https://uiras.fvh.io/" target="_blank" rel="noopener noreferrer">uiras.fvh.io</a>), CC BY 4.0.</p>` : ""}
      </section>`;
    }
    function refreshWaterBlock() {
      const block = $("#water-block");
      const modal = $('[data-modal="detail"]');
      if (!block || modal.hidden || !S.detailId) return;
      const item = ITEMS.find(entry => entry.id === S.detailId);
      if (item) block.outerHTML = waterBlock(item);
    }

    const itemSquare = (item, cls = "") => square(CAT[item.cat].color, iconOf(item), cls);
    // price puuttuu (esim. Kirkkonummen uimahalli): hintaa ei näytetä lainkaan.
    function priceBadge(item) {
      if (item.price == null) return "";
      if (item.price === 0) return `<span class="badge price free">Ilmainen</span>`;
      const cost = S.family.on ? familyCost(item) : null;
      if (!cost) return `<span class="badge price">${item.price}</span>`;
      const over = S.family.budget && cost.total > S.family.budget;
      return `<span class="badge price ${over ? "over" : ""}" aria-label="Koko perheelle ${cost.fee.guess ? "noin " : ""}${fmtEur(cost.total)}${over ? ", yli budjetin" : ""}">👪 ${cost.fee.guess ? "n. " : ""}${fmtEur(cost.total)}</span>`;
    }
    const poolKind = id => POOL_KINDS.find(kind => kind.id === id);
    function tagLine(item) {
      const opened = newlyOpened(item);
      const base = tagLineBase(item);
      return opened ? `🆕 ${item.live ? "Avattu" : "Kausi alkoi"} ${fmtDay(opened)} · ${base}` : base;
    }
    function tagLineBase(item) {
      if (item.cat === "pool") return [fitLabel(item), ...(item.pool.length ? item.pool.map(id => `${poolKind(id).emoji} ${poolKind(id).short}`) : ["Perusuimahalli"])].filter(Boolean).join(" · ");
      const parts = [fitLabel(item), item.indoor ? "Sisällä" : "Ulkona"].filter(Boolean);
      if (item.clear) parts.push("☁️ Vain selkeällä säällä");
      else if (item.booking) parts.push("📅 Varaa ennakkoon");
      else if (extrasNow(item).length) parts.push(extrasNow(item)[0]);
      else if (item.baby && groupFit(item, "g0") === 1) parts.push("Vauvalle"); // paras vauvalle: ikämerkki kertoo saman
      else if (item.stroller) parts.push("Rattaille");
      return parts.join(" · ");
    }
    function poolBlock(item) {
      if (item.cat !== "pool") return "";
      const kinds = item.pool.map(poolKind);
      return `<section class="info-block" aria-label="Altaat lapsille">
        <h3>Altaat ja lasten jutut</h3>
        <div class="fact"><b>TYYPPI</b><span>${kinds.length ? kinds.map(kind => `${kind.emoji} ${kind.short}`).join(" · ") : "Perusuimahalli"}</span><small>${item.poolNotes.join(" · ")}</small></div>
        <p class="credit">Tarkista altaat ja perhevuorot uimalan sivuilta ennen lähtöä.</p>
      </section>`;
    }
    function starsBlock(item) {
      if (!item.obs) return "";
      const w = weatherFor(item.city, S.time);
      const sky = item.clear ? `<div class="fact"><b>SÄÄ</b><span>Vain selkeällä säällä</span><small>${w ? `Ennuste (${WHEN_WORD[S.time].toLocaleLowerCase("fi")}) ${CITIES[item.city].in}: ${w.icon} ${w.label}${isClear() ? "." : ", joten näytös voi peruuntua."} ` : ""}${item.obs.notice}</small></div>`
        : `<div class="fact"><b>SÄÄ</b><span>Myös pilvisellä</span><small>${item.obs.notice}</small></div>`;
      return `<section class="info-block" aria-label="Tähtinäytös">
        <h3>Tähtinäytös</h3>
        <div class="fact"><b>NÄYTÖKSET</b><span>${item.obs.when}</span><small>${item.ev && item.ev.when ? `Seuraava: ${item.ev.when}. ` : ""}${item.obs.season}</small></div>
        ${sky}
        <div class="fact"><b>HYVÄ TIETÄÄ</b><span>${item.booking ? "Varaa paikka ennakkoon" : "Pukeudu lämpimästi"}</span><small>${item.obs.tips}</small></div>
      </section>`;
    }
    function boatBlock(item) {
      if (!item.boat) return "";
      const b = item.boat;
      return `<section class="info-block" aria-label="Venematka">
        <h3>Venematka</h3>
        <div class="fact"><b>LÄHTÖ</b><span>⛴️ ${b.from}</span><small>${b.by}${b.dur ? ` · matka n. ${b.dur} min` : ""}</small></div>
        <div class="fact"><b>KULKEE</b><span>${b.season}</span><small>${b.freq}</small></div>
        <div class="fact"><b>LIPUT</b><span>${b.ticketHead}</span><small>${b.ticket}</small></div>
      </section>`;
    }
    function hubBlock(item) {
      if (!item.hub) return "";
      const month = new Date().getMonth() + 1;
      const winterNow = month >= 11 || month <= 3, summerNow = month >= 5 && month <= 9;
      const row = (title, list, now) => list && list.length ? `<div class="fact"><b>${title}${now ? " · NYT" : ""}</b><span>${list[0]}</span>${list.length > 1 ? `<small>${list.slice(1).join(" · ")}</small>` : ""}</div>` : "";
      const seasons = [["TALVELLA", item.hub.winter, winterNow], ["KESÄLLÄ", item.hub.summer, summerNow]].sort((a, b) => b[2] - a[2]);
      return `<section class="info-block" aria-label="Mitä täällä voi tehdä">
        <h3>Mitä täällä voi tehdä</h3>
        ${row("YMPÄRI VUODEN", item.hub.always)}${seasons.map(([title, list, now]) => row(title, list, now)).join("")}
        <p class="credit">Palvelut ja aukioloajat vaihtelevat. Tarkista lähteestä ennen lähtöä.</p>
      </section>`;
    }
    function fireBlock(item) {
      if (!item.fire) return "";
      return `<section class="info-block" aria-label="Tulenteko">
        <h3>Tulenteko</h3>
        <div class="fact"><b>METSÄPALOVAROITUS</b><span>Tarkista ennen lähtöä</span>
          <small>Kun metsäpalovaroitus on voimassa, avotulen teko on kielletty. Sovellus ei vielä hae varoitusta automaattisesti.</small>
          <ul class="sources"><li><a href="${FIRE_WARNING[1]}" target="_blank" rel="noopener noreferrer">${FIRE_WARNING[0]} ↗</a></li></ul></div>
        <div class="fact"><b>OTA MUKAAN</b><span>Makkarat ja paistotikut</span><small>Tulitikut, sytykkeet, vettä ja roskapussi. Polttopuista ei aina ole tietoa.</small></div>
      </section>`;
    }
    function heartButton(item) {
      const saved = S.saved.has(item.id);
      return `<button class="heart" type="button" data-action="toggle-save" data-id="${item.id}" aria-pressed="${saved}" aria-label="Tallenna ${item.name}">${ico("heart")}</button>`;
    }
    const itemCity = item => item.muni || CITIES[item.city || "helsinki"].label;
    function paavoPlace(zip) {
      const name = PAAVO[zip];
      if (!name) return null;
      let first = name.split(" - ")[0].trim().replace(PLACE_PREF, "");
      const m = first.match(/^([A-ZÅÄÖ][\wåäö]+)-([A-ZÅÄÖ].*)$/);
      if (m) first = m[1];
      return PAAVO_CLEAN[first] || first;
    }
    const zipOk = item => !item.zip || (ZIP_CITY[item.zip.slice(0, 2)] || []).includes(itemCity(item));
    let placeStems = null;
    function nameHasPlace(item) {
      if (!placeStems) {
        const names = new Set(PLACE_NAMES_EXTRA);
        const add = n => { if (!n) return; names.add(n); const base = n.replace(PLACE_PREF, ""); names.add(base); base.split("-").forEach(x => names.add(x)); };
        Object.values(PAAVO).forEach(v => v.split(" - ").forEach(add));
        ITEMS.forEach(i => { add(i.district); add(i.subdistrict); });
        const stem = n => n.slice(0, Math.max(5, n.length - (n.length >= 7 ? 2 : 1))); // ei alle 5 kirjaimen: Malmi → malmi osuu "Malmin"
        placeStems = [...names].filter(n => n.length >= 5 && /^[A-ZÅÄÖ]/.test(n)).map(n => stem(n).toLowerCase()).filter(n => n.length >= 5 && !PLACE_STEM_SKIP.includes(n));
      }
      const nm = " " + item.name.toLowerCase();
      return placeStems.some(st => [" ", "(", "-", "–", ",", "/"].some(c => nm.includes(c + st)));
    }
    // Lasketaan kerran: item.place on paikannimi (haku käyttää sitä aina), item.placeHidden piilottaa sen listakortista.
    function placeOf(item) {
      if (item.place !== undefined) return item.place;
      const fix = PLACE_FIX[item.id];
      if (fix !== undefined) { item.place = fix || item.district || ""; item.placeHidden = !fix; return item.place; }
      // District-varalla sama etuliitesääntö kuin Paavo-nimille (Taka-Töölö → Töölö), kun zip puuttuu tai ei ole Paavossa.
      item.place = (item.zip && zipOk(item) && paavoPlace(item.zip)) || (item.district || "").replace(PLACE_PREF, "");
      item.placeHidden = !!item.place && nameHasPlace(item);
      return item.place;
    }
    const shownPlace = item => (placeOf(item), item.placeHidden ? "" : item.place);
    ITEMS.forEach(placeOf);
    const userCity = () => (S.origin === "gps" ? null : city().label);
    function distLine(item) {
      const c = itemCity(item), own = shownPlace(item), place = own || c;
      const showCity = !!own && userCity() !== c;
      const dist = fmtDist(item.dist); // matka-aika näkyy avatussa kortissa (MATKA) ja kartalla
      // Dynaaminen kohde ilman postinumeroa tai nimessä jo paikannimi: omassa kaupungissa näkyy pelkkä matka.
      if ((item.live || item.placeHidden) && !own && userCity() === c) return `<span class="m-dist">${dist}</span>`;
      return `<span class="m-place" data-notr><span class="m-area">${place}</span>${showCity ? `<span class="m-city">, ${c}</span>` : ""}</span><span class="m-dist">&nbsp;· ${dist}</span>`;
    }
    function fitMeta(root = document) {
      root.querySelectorAll(".m-place").forEach(el => { const cityEl = el.querySelector(".m-city"); if (cityEl && el.scrollWidth > el.clientWidth + 1) cityEl.remove(); });
    }
    // Listarivikortti: värineliö, nimi, matka, tila ja merkit (hinta, ikä, Uusi, Kokeilukerta).
    function cardHTML(item) {
      const st = statusOf(item);
      const trial = (item.extras || []).find(x => /Kokeilukerta/.test(x));
      // Ikä: paras-ryhmät ("Paras 3–8 v", "Koko perheelle"); tapahtumalla ilman ikätietoa ei merkkiä.
      const age = fitLabel(item);
      const badges = [priceBadge(item), age ? `<span class="badge" data-notr>${age}</span>` : "", newlyOpened(item) ? `<span class="badge new">Uusi</span>` : "",
        item.booking ? `<span class="badge">Varaa ennakkoon</span>` : "", item.clear ? `<span class="badge">Vain selkeällä säällä</span>` : "", trial ? `<span class="badge">${trial}</span>` : ""].join("");
      return `<article class="card ${S.selected === item.id ? "is-sel" : ""}${!item.ev && longClosed(item) ? " is-dim" : ""}" data-card="${item.id}">
        <button class="card-main" type="button" data-action="open-item" data-id="${item.id}" aria-label="Avaa ${item.name}">
          ${itemSquare(item)}
          <span class="body">
            <strong class="title" data-notr>${item.name}${item.gem ? `<span class="gem-mark" title="${lx("Helmi", "Gem")}" aria-label="${lx("Helmi", "Gem")}">${ico("gem")}</span>` : ""}</strong>
            <span class="meta m-line">${distLine(item)}</span>
            ${item.why ? `<span class="meta why" data-notr>${lx(item.why, item.why_en || item.why)}</span>` : ""}
            ${st ? `<span class="status st-card ${st.tone}${st.rel ? " has-rel" : ""}" data-st="${item.id}">${statusInner(st)}</span>` : ""}
            ${S.idea === "stars" && item.stars && !item.ev ? `<span class="idea-note"><span aria-hidden="true">✨ </span>Pimeä taivas, ei näytöksiä</span>` : ""}
            ${waterLine(item)}${snowLine(item)}
            <span class="badges">${badges}</span>
          </span>
        </button>
        ${heartButton(item)}
      </article>`;
    }
    // Tapahtumaosion tila: ei rajapintaa, haku käynnissä, haku epäonnistui tai valitulle ajalle ei ole tapahtumia.
    function eventNote() {
      if (!(S.cat === "events" || (S.cat === "all" && !S.idea && !S.query.trim()))) return "";
      const box = (emoji, title, extra = "") => `<div class="ev-note"><span class="rc-e" aria-hidden="true">${emoji}</span><span class="rc-t"><strong>${title}</strong>${extra}</span></div>`;
      const apis = regionCities().map(id => EVENT_CITY[id]).filter(Boolean);
      if (!apis.length) return box("🗓️", "Tapahtumatietoja ei ole vielä saatavilla", `<a href="${city().ref[1]}" target="_blank" rel="noopener noreferrer" aria-label="${city().ref[0]} (avautuu uuteen välilehteen)">${city().ref[0]} ↗</a>`);
      if (EVENTS.status === "loading") return box("⏳", "Haetaan tapahtumia…");
      if (apis.some(api => EVENTS.failed.has(api.base))) return box("⚠️", "Tapahtumia ei saatu ladattua", `<button type="button" data-action="retry-events">Yritä uudelleen</button>`);
      if (regionItems().some(item => item.ev && timeClass(item) !== null)) return "";
      return box("🗓️", "Ei tapahtumia tälle ajalle");
    }
    // Ikä piilotti kaikki osumat: muut suodattimet antaisivat tuloksia ilman ikää.
    function ageHidAll() {
      const keep = S.ageAll; S.ageAll = true;
      const any = withDist(ITEMS).some(item => matches(item) && seasonOk(item) && (restricted() || !longClosed(item)));
      S.ageAll = keep; return any;
    }
    function ageEmptyHTML() {
      return `<div class="empty"><span class="big" aria-hidden="true">👶🔍</span><h3>Ei kohteita lasten ikäisille</h3><p>Lasten iät piilottavat kaikki osumat. Muilla suodattimilla löytyy kohteita muun ikäisille.</p><button class="btn primary" type="button" data-action="age-all">Näytä kaikenikäisten kohteet</button></div>`;
    }
    function emptyHTML() {
      return `<div class="empty"><span class="big" aria-hidden="true">🔍🧸</span><h3>Hmm, ei löytynyt mitään</h3><p>Kokeile ottaa joku suodatin pois tai katso laajemmin.</p><button class="btn primary" type="button" data-action="reset">Nollaa suodattimet</button></div>`;
    }

    // Ideat ajankohtaisuusjärjestyksessä: { idea, items, note, rank }. Sama lista ideanauhalle, kausiriville ja Kaikki teemat -näkymälle.
    function ratedIdeas() {
      const list = IDEAS.filter(idea => !idea.visible || idea.visible() || S.idea === idea.id).map(idea => ({ idea, items: idea.anywhere ? [] : ideaItems(idea.id) }))
        .filter(entry => (entry.idea.anywhere || entry.items.length || S.idea === entry.idea.id) && (ageMatch(entry.idea) || S.idea === entry.idea.id));
    // Ajankohtaisuus: 0 = lähellä nyt, 1 = auki kauempana, 2 = myöhemmin tänään tai viikonloppuna, 3 = ei nyt (kausi tai suljettu).
    const rated = list.map(({ idea, items }) => Object.assign((() => {
      if (idea.anywhere) {
        const off = idea.season && !ideaInSeason(idea);
        return { idea, note: off ? seasonWord([idea]) : (S.lang === "English" ? idea.where[1] : idea.where[0]), rank: off ? 3 : 1.5 };
      }
      if (idea.season && !ideaInSeason(idea)) return { idea, note: seasonWord([idea]), rank: 3 };
      if (idea.group === "try" && (snowCm() ?? 0) > 1) return { idea, note: "Lumen alla", rank: 3 }; // Kokeile-lajit: lunta yli 1 cm
      if (idea.cond === "snow" && snowCm() != null && snowCm() < 1 && !items.some(item => item.snowOverride && item.snowOverride !== "none")) return { idea, note: "Ei lunta", rank: 3 }; // sama raja kuin snowState: alle 1 cm = ei lunta
      // Säteen sisällä: sama joukko kuin lista idean valinnan jälkeen.
      const near = items.filter(item => item.dist <= S.radius), now = near.filter(item => item.tc !== "later");
      if (now.length) { const fresh = now.filter(newlyOpened).length; return { idea, note: fresh ? `🆕 ${fresh} juuri avattu` : `${now.length} lähellä`, rank: fresh ? -1 : 0 }; }
      if (near.length) {
        const first = groupByTime(near).later[0];
        if (first.ev) { const st = statusOf(first); return /^Ei /.test(st.text) ? { idea, note: st.text, rank: 3 } : { idea, note: `Seuraava ${lowerFirst(st.text.replace(/ klo .*/, ""))}`, rank: 2 }; }
        if (near.every(item => (snowState(item) || {}).state === "none")) return { idea, note: "Ei lunta", rank: 3 };
        if (near.every(trackSnow)) return { idea, note: "Lumen alla", rank: 3 };
        if (near.every(item => !inSeason(item))) return { idea, note: seasonWord(near) === "Kesällä" ? "Kesällä" : "Ei nyt kausi", rank: 3 };
        return { idea, note: `Ei auki ${WHEN_LOW[S.time]}`, rank: 3 };
      }
      const usable = items.filter(item => item.tc !== "later");
      if (usable.length) return { idea, note: `Lähin ${fmtDist(usable[0].dist)}`, rank: 1 };
      return { idea, note: seasonWord(items) === "Kesällä" ? "Kesällä" : "Ei nyt kausi", rank: 3 };
    })(), { items }));
    const month = new Date().getMonth() + 1;
    rated.forEach(entry => {
      const { idea } = entry;
      if (idea.follow) {
        const lead = rated.find(e => e.idea.id === idea.follow);
        if (!lead || lead.rank === 3) Object.assign(entry, { rank: 3, note: lead ? lead.note : seasonWord([idea]) });
        else entry.rank = Math.max(entry.rank, lead.rank);
      }
      if (idea.top && idea.top.includes(month) && entry.rank < 3) entry.rank = -2;
      if (idea.topEN && isEN() && entry.rank < 3) entry.rank = -3;
    });
    rated.sort((a, b) => a.rank - b.rank);
      return rated;
    }
    // Kausirivi etusivulla: otsikko vuodenajan mukaan (kalenterikuukaudet), sisältö olosuhteen mukaan.
    const SEASON_TITLES = [["Talven ideat", "Winter ideas"], ["Kevään ideat", "Spring ideas"], ["Kesän ideat", "Summer ideas"], ["Syksyn ideat", "Autumn ideas"]];
    const seasonTitle = () => SEASON_TITLES[Math.floor((new Date().getMonth() + 1) % 12 / 3)];
    const SEASON_MAX = 4;
    // Kauden ideat: vain kausi-ideat (season tai cond), jotka ovat nyt ajankohtaisia ja joiden olosuhde täyttyy.
    // Ympärivuotiset ideat (esim. Makkaranpaisto) eivät kuulu tähän. Lyhin kausi ensin; kuukauden kärki-idea (top) edelle.
    function seasonIdeas(rated = ratedIdeas()) {
      const month = new Date().getMonth() + 1, span = ([from, to]) => ((to - from + 12) % 12) + 1;
      const out = [];
      rated.forEach(({ idea, items, note, rank }) => {
        if (rank === 3 || idea.group === "try" || !(idea.season || idea.cond)) return;
        const near = items.filter(item => item.dist <= S.radius);
        let why = idea.anywhere ? "" : note, len = idea.season ? span(idea.season) : 4;
        if (idea.cond === "live") {
          const n = near.filter(item => item.live && item.open.now).length;
          if (!n) return;
          why = idea.id === "ski" ? lx(`${n} ${n === 1 ? "latu" : "latua"} kunnossa`, `${n} ski ${n === 1 ? "track" : "tracks"} open`) : lx(`${n} ${n === 1 ? "kenttä" : "kenttää"} kunnossa`, `${n} ${n === 1 ? "rink" : "rinks"} open`);
        } else if (idea.cond === "snow") {
          const cm = snowCm();
          if (cm == null || cm < 5) return; // sama raja kuin pulkkamäen lumitiedossa (snowState)
          why = lx(`lunta ${Math.round(cm)} cm`, `${Math.round(cm)} cm of snow`); len = 3;
        } else if (idea.cond === "season") {
          if (!near.some(item => item.season && usableNow(item))) return;
        }
        out.push({ idea, why, key: (idea.top && idea.top.includes(month) ? 0 : 100) + len });
      });
      return out.sort((x, y) => x.key - y.key).slice(0, SEASON_MAX);
    }
    // Kaikki teemat -näkymä: Tapahtumat, Paikat ja Ideat. Määrä = osumat, jotka valinta näyttäisi nykyisillä suodattimilla.
    function themesHTML() {
      const keep = { cat: S.cat, poolKind: S.poolKind, idea: S.idea };
      const count = (cat, kind = null) => { Object.assign(S, { cat, poolKind: kind, idea: null }); return results().length; };
      const n = value => `<span class="chip-n" data-notr>${value}</span>`;
      const catBlock = c => {
        const now = catNow(c.id), kinds = SUBKINDS[c.id] || [];
        const total = count(c.id), items = regionItems().filter(item => inCat(item, c.id));
        const chips = kinds.map(k => {
          const live = items.some(item => k.match(item) && usableNow(item));
          return `<button class="chip ${live ? "" : "is-later"}" type="button" data-action="pick-theme" data-v="cat:${c.id}:${k.id}">${square(c.color, SUB_ICON[c.id][k.id])}${k.label}${live ? ` ${n(count(c.id, k.id))}` : ` · ${seasonWord(items.filter(k.match))}`}</button>`;
        }).join("");
        return `<button class="th-cat ${now ? "" : "is-later"}" type="button" data-action="pick-theme" data-v="cat:${c.id}">${square(c.color, c.icon)}<strong>${plain(c.label)}</strong>${now ? n(total) : `<span class="chip-n">${catWhen(c.id)}</span>`}${ico("chevron-right")}</button>${chips ? `<div class="chips wrap th-kinds">${chips}</div>` : ""}`;
      };
      const events = catBlock(CAT.events);
      const places = CATS.filter(c => c.id !== "all" && c.id !== "events");
      const [nowCats, laterCats] = splitNow(places, c => catNow(c.id), () => false);
      const placesHtml = [...nowCats, ...laterCats].map(catBlock).join("");
      Object.assign(S, keep);
      const rated = ratedIdeas();
      const btn = ({ idea, note, rank }) => `<button class="idea ${rank === 3 ? "is-later" : ""}" type="button" data-action="pick-theme" data-v="idea:${idea.id}" aria-pressed="${S.idea === idea.id}"><span class="ie" aria-hidden="true">${idea.emoji}</span><span><strong>${idea.label}</strong><small>${note}</small></span></button>`;
      const ideaGroup = (title, list) => (list.length ? `<h3 class="th-sub">${title} ${n(list.length)}</h3><div class="th-ideas" role="group" aria-label="${title}">${list.map(btn).join("")}</div>` : "");
      const isTry = e => e.idea.group === "try" || e.idea.id === "try"; // lajikokeilut samaan ryhmään
      const trips = rated.filter(e => !e.idea.anywhere && !isTry(e)), tries = rated.filter(isTry), home = rated.filter(e => e.idea.anywhere);
      return `<p class="th-note" data-notr>${lx(`Määrät nykyisillä valinnoilla: ${WHEN_LOW[S.time]}, ${radiusLabel(S.radius)}.`, `Counts with the current selections: ${WHEN_EN[WHEN_LOW[S.time]]}, ${radiusLabel(S.radius)}.`)}</p>
        <div class="section">Tapahtumat</div>${events}
        <div class="section">Paikat</div>${placesHtml}
        <div class="section" id="themes-ideas">Ideat</div>
        ${ideaGroup("Retki-ideat", trips)}${ideaGroup("Kokeile uutta", tries)}${ideaGroup("Kotona ja lähellä", home)}`;
    }

    /* ---------- Renderöinti ---------- */
    const SCROLLERS = ["cats", "chips", "mini-cats"];
    const R = {
      time(el) {
        el.innerHTML = `<div class="seg" role="group" aria-label="Milloin">${[["now", "Nyt"], ["today", "Tänään"], ["tomorrow", "Huomenna"], ["weekend", weekendLabel()]]
          .map(([v, label]) => {
            const w = weatherFor(S.city, v);
            const aria = S.time === v && w ? ` aria-label="${label}: ${w.temp} astetta, ${w.label} (ennuste)"` : "";
            return `<button class="seg-btn" type="button" data-action="set-time" data-v="${v}" aria-pressed="${S.time === v}"${aria}>${label}${w ? `<small class="seg-wx">${w.both ? w.both.map(d => d.icon).join("") : w.icon} ${w.temp}°</small>` : ""}</button>`;
          }).join("")}</div>`;
      },
      cats(el) {
        // Kauden ulkopuoliset kategoriat (esim. uimarannat talvella) siirtyvät "Lisää"-painikkeen taakse.
        const mini = el.dataset.variant === "mini";
        const [now, later] = splitNow(CATS, c => catNow(c.id), c => S.cat === c.id);
        const open = S.more.has("cats");
        const tile = (c, when = "") => mini
          ? `<button class="mini-cat ${when ? "is-later" : ""}" type="button" data-action="set-cat" data-v="${c.id}" aria-pressed="${S.cat === c.id}">${square(c.color, c.icon)}${plain(c.label)}${when ? ` · ${when}` : ""}</button>`
          : `<button class="cat-tile ${when ? "is-later" : ""}" type="button" data-action="set-cat" data-v="${c.id}" aria-pressed="${S.cat === c.id}" aria-label="${plain(c.label)}${when ? `, ${when}` : ""}">${square(c.color, c.icon, "tile")}<span aria-hidden="true">${c.label}${when ? `<small class="when">${when}</small>` : ""}</span></button>`;
        const more = !later.length ? "" : mini
          ? `<button class="mini-cat more" type="button" data-action="toggle-more" data-v="cats" aria-expanded="${open}">${open ? "− Vähemmän" : `＋ Lisää (${later.length})`}</button>`
          : `<button class="cat-tile more" type="button" data-action="toggle-more" data-v="cats" aria-expanded="${open}" aria-label="${open ? "Näytä vähemmän kategorioita" : `Näytä ${later.length} kategoriaa, jotka eivät ole nyt ajankohtaisia`}"><span class="tile" aria-hidden="true">${open ? "−" : "＋"}</span><span aria-hidden="true">${open ? "Vähemmän" : `Lisää (${later.length})`}</span></button>`;
        // Isossa rivissä kauden ulkopuoliset ovat Kaikki teemat -näkymässä (kiinnitetty nappi rivin oikeassa reunassa).
        el.innerHTML = mini ? now.map(c => tile(c)).join("") + (open ? later.map(c => tile(c, catWhen(c.id))).join("") : "") + more : now.map(c => tile(c)).join("");
      },
      chips(el) {
        const quick = S.family.on && S.family.budget ? [...QUICK, { id: "budget", label: `Budjettiin (${S.family.budget} €)`, emoji: "💶" }] : QUICK;
        el.innerHTML = quick.map(q => `<button class="chip" type="button" data-action="toggle-quick" data-v="${q.id}" aria-pressed="${S.quick.has(q.id)}"><span aria-hidden="true">${q.emoji}</span>${q.label}</button>`).join("");
      },
      poolkinds(el) {
        const kinds = SUBKINDS[S.cat];
        if (!kinds) { el.innerHTML = ""; return; }
        const kind = subKind(S.poolKind);
        const catItems = regionItems().filter(item => inCat(item, S.cat));
        const [now, later] = splitNow(kinds, k => catItems.some(item => k.match(item) && usableNow(item)), k => S.poolKind === k.id);
        const open = S.more.has("kinds");
        // Määrä = osumat, jotka napin painallus näyttäisi nykyisillä suodattimilla (ikä, etäisyys, aika).
        const countOf = k => { const prev = S.poolKind; S.poolKind = k.id; const n = results().length; S.poolKind = prev; return n; };
        const chip = (k, when = "") => `<button class="chip ${when ? "is-later" : ""}" type="button" data-action="set-pool" data-v="${k.id}" aria-pressed="${S.poolKind === k.id}">${square(CAT[S.cat].color, SUB_ICON[S.cat][k.id])}${k.label}${when ? ` · ${when}` : ` <span class="chip-n" data-notr>${countOf(k)}</span>`}</button>`;
        const more = later.length ? `<button class="chip more" type="button" data-action="toggle-more" data-v="kinds" aria-expanded="${open}">${open ? "− Vähemmän" : `＋ Lisää (${later.length})`}</button>` : "";
        const label = { events: "Tapahtuman tyyppi", playground: "Leikkipaikan tyyppi", pool: "Uimapaikan tyyppi", nature: "Retkikohteen tyyppi", sport: "Lajin tyyppi", animals: "Eläinkohteen tyyppi", museum: "Museon tyyppi", fun: "Tekemisen tyyppi" }[S.cat];
        el.innerHTML = `<div class="chips${kinds.length > 6 ? " wrap" : ""}" role="group" aria-label="${label}">${now.map(k => chip(k)).join("")}${open ? later.map(k => chip(k, seasonWord(catItems.filter(k.match)))).join("") : ""}${more}</div>${kind ? `<p class="kind-hint" data-notr>${typeof kind.hint === "function" ? kind.hint() : kind.hint}</p>` : ""}`;
      },
      ideas(el) {
        const rated = ratedIdeas();
        // Etusivulla (Kaikki) yksi tiivis rivi kauden ideoita ja linkki kaikkiin ideoihin.
        if (S.cat === "all") {
          const season = seasonIdeas(rated), title = lx(...seasonTitle());
          const picked = S.idea && !season.some(x => x.idea.id === S.idea) ? rated.filter(x => x.idea.id === S.idea).map(x => ({ idea: x.idea, why: "" })) : [];
          const chip = ({ idea, why }) => `<button class="chip" type="button" data-action="set-idea" data-v="${idea.id}" aria-pressed="${S.idea === idea.id}"><span aria-hidden="true">${idea.emoji}</span>${idea.label}${why ? `<span class="chip-n" data-notr>${why}</span>` : ""}</button>`;
          el.innerHTML = !season.length && !picked.length ? "" : `<div class="season" role="group" aria-label="${title}"><span class="season-h" data-notr>${title}</span>${[...picked, ...season].map(chip).join("")}<button class="chip more" type="button" data-action="open-themes" data-v="ideas">Kaikki ideat<span aria-hidden="true"> →</span></button></div>`;
          return;
        }
        if (!IDEA_CATS.includes(S.cat) || !rated.length) { el.innerHTML = ""; return; }
        // Kokeile uutta lajia -ideat omalle rivilleen (myös "ei nyt" -tilassa, himmennettynä).
        const tried = rated.filter(entry => entry.idea.group === "try");
        const [now, later] = splitNow(rated.filter(entry => entry.idea.group !== "try"), entry => entry.rank < 3, entry => S.idea === entry.idea.id);
        const open = S.more.has("ideas");
        const btn = ({ idea, note, rank }) => `<button class="idea ${rank === 3 ? "is-later" : ""}" type="button" data-action="set-idea" data-v="${idea.id}" aria-pressed="${S.idea === idea.id}"><span class="ie" aria-hidden="true">${idea.emoji}</span><span><strong>${idea.label}</strong><small>${note}</small></span></button>`;
        const more = later.length ? `<button class="idea more" type="button" data-action="toggle-more" data-v="ideas" aria-expanded="${open}"><span><strong>${open ? "− Vähemmän" : `＋ Lisää (${later.length})`}</strong><small>${open ? "Piilota" : "Eivät ole nyt ajankohtaisia"}</small></span></button>` : "";
        const tryRow = tried.length ? `<div class="ideas-head">Kokeile uutta lajia</div><div class="ideas" role="group" aria-label="Kokeile uutta lajia">${tried.map(btn).join("")}</div>` : "";
        el.innerHTML = S.cat === "sport" ? tryRow
          : `<div class="ideas-head">Ideoita tekemiseen</div><div class="ideas" role="group" aria-label="Ideoita tekemiseen">${now.map(btn).join("")}${open ? later.map(btn).join("") : ""}${more}</div>`;
      },
      ages(el) {
        const label = el.dataset.variant === "profile" ? "" : `<span class="row-label">Lasten iät</span>`;
        el.innerHTML = `<div class="ages" role="group" aria-label="${lx("Lasten iät", "Children's ages")}">${label}${AGE_CHOICES.map(g => `<button class="age-btn" type="button" data-action="toggle-age" data-v="${g.id}" aria-pressed="${S.ages.has(g.id)}">${g.id === AGE_TEEN.id ? g.label : g.ages}</button>`).join("")}</div>`;
      },
      origins(el) {
        // Pääkaupunkiseudulla yksi ryhmitelty lista (Helsinki, Espoo, Vantaa); data-v = "kaupunki:lähtöpaikka".
        const groups = [];
        regionCities().forEach(cityId => Object.entries(CITIES[cityId].origins).forEach(([id, o]) => {
          const name = o.group || CITIES[cityId].label;
          let g = groups.find(entry => entry.name === name);
          if (!g) groups.push(g = { name, chips: [] });
          g.chips.push(`<button class="chip" type="button" data-action="set-origin" data-v="${cityId}:${id}" aria-pressed="${S.city === cityId && S.origin === id}">${o.label}</button>`);
        }));
        groups.sort((a, b) => regionCities().some(id => CITIES[id].label === b.name) - regionCities().some(id => CITIES[id].label === a.name)); // kaupungit ensin, Vantaa viimeisenä
        el.innerHTML = groups.length > 1
          ? groups.map(g => `<div class="og" role="group" aria-label="${g.name}"><span class="og-label" aria-hidden="true">${g.name}</span>${g.chips.join("")}</div>`).join("")
          : groups[0].chips.join("");
      },
      cities(el) {
        el.innerHTML = Object.entries(CITIES).map(([id, c]) => `<button class="chip" type="button" data-action="set-city" data-v="${id}" aria-pressed="${S.city === id}">${c.label}</button>`).join("")
          + `<button class="chip" type="button" data-action="other-city">Muu kaupunki…</button>`;
      },
      car(el) {
        el.innerHTML = [[false, "🚌 Ilman autoa · 10 km"], [true, "🚗 Autolla · 20 km"]]
          .map(([v, label]) => `<button class="chip" type="button" data-action="set-car" data-v="${v ? 1 : 0}" aria-pressed="${S.car === v}">${label}</button>`).join("");
      },
      sort(el) {
        el.innerHTML = SORTS.map(id => `<button class="chip" type="button" data-action="set-sort" data-v="${id}" aria-pressed="${S.sort === id}">${SORT_LABELS[id]}</button>`).join("");
      },
      radius(el) {
        el.innerHTML = RADII.map(r => `<button class="chip" type="button" data-action="set-radius" data-v="${r}" aria-pressed="${S.radius === r}">${radiusLabel(r)}</button>`).join("");
      }
    };
    const scrollerOf = el => SCROLLERS.some(name => el.classList.contains(name)) ? el : $(".ages, .ideas, .chips", el);

    function renderControls() {
      $$("[data-render]").forEach(el => {
        const before = scrollerOf(el);
        const left = before ? before.scrollLeft : 0;
        R[el.dataset.render](el);
        const after = scrollerOf(el);
        if (after) after.scrollLeft = left;
      });
      $("#loc-label").textContent = origin().label;
      $("#gps-btn").textContent = S.origin === "gps" ? "📍 Oma sijainti käytössä · päivitä" : "📍 Käytä sijaintiani";
      $("#gps-btn").setAttribute("aria-pressed", String(S.origin === "gps"));
      $("#loc-chip").setAttribute("aria-label", `Vaihda lähtöpaikkaa ja etäisyyttä. Nyt: ${origin().label}, ${city().label}, ${radiusLabel(S.radius)}`);
      $("#stroller-switch").setAttribute("aria-checked", String(S.quick.has("stroller")));
      $$('[data-action="toggle-car"]').forEach(el => el.setAttribute("aria-checked", String(S.car))); // profiili ja aloitusikkuna
      const filterCount = S.quick.size + (S.cat !== "all" ? 1 : 0) + (S.query.trim() ? 1 : 0) + (S.idea ? 1 : 0) + (S.poolKind ? 1 : 0);
      const badge = $("#filter-count");
      badge.hidden = !filterCount;
      badge.textContent = filterCount;
      $("#lang-value").textContent = S.lang;
      $("#lang-chip").textContent = isEN() ? "FI" : "EN";
      $("#fam-value").textContent = famSummary();
      $("#hol-value").textContent = holidaySummary();
      renderActive();
    }

    function activeFilters() {
      const list = [];
      if (S.cat !== "all") list.push({ k: "cat", v: S.cat, label: plain(CAT[S.cat].label) });
      if (subKind(S.poolKind)) list.push({ k: "pool", v: "", label: `${subKind(S.poolKind).emoji} ${subKind(S.poolKind).label}` });
      if (S.idea) list.push({ k: "idea", v: "", label: `${ideaOf(S.idea).emoji} ${ideaOf(S.idea).label}` });
      S.quick.forEach(id => list.push({ k: "quick", v: id, label: id === "budget" ? `Budjettiin (${S.family.budget} €)` : QUICK.find(q => q.id === id).label }));
      if (S.query.trim()) list.push({ k: "q", v: "", label: `“${S.query.trim()}”` });
      if (S.ageAll) list.push({ k: "ageall", v: "", label: "Kaikenikäisten kohteet" });
      return list;
    }
    function renderActive() {
      const row = $("#active-row");
      const list = activeFilters();
      const n = S.quick.size;
      const button = `<button class="filter-btn" type="button" data-action="open-filters" aria-label="Suodattimet${n ? `, ${n} käytössä` : ""}">${ico("sliders-horizontal")}Suodattimet${n ? `<span class="fcount" aria-hidden="true">${n}</span>` : ""}</button>`;
      // Lasten iät ovat pysyvä profiilitieto: yksi merkki, joka avaa suodattimet (ei poistoruksia).
      const ages = AGE_CHOICES.filter(g => S.ages.has(g.id)).map(g => (g.id === AGE_TEEN.id ? "13+" : lx(g.ages, g.ages.replace(/ v$/, " y")))).join(", ");
      const ageBadge = ages
        ? `<button class="age-badge" type="button" data-action="open-filters" id="age-badge" data-notr aria-label="${lx(`Lasten iät: ${ages}. Muuta suodattimista`, `Children's ages: ${ages}. Change in filters`)}">👶 ${ages}</button>`
        : `<button class="age-badge is-empty" type="button" data-action="open-filters" id="age-badge">👶 Lisää lapsen ikä</button>`;
      row.innerHTML = button + ageBadge + list.map(f => `<button class="achip" type="button" data-action="remove-filter" data-k="${f.k}" data-v="${f.v}" aria-label="Poista suodatin ${f.label}">${f.label}${ico("x")}</button>`).join("")
        + (list.length > 1 ? `<button class="clear-all" type="button" data-action="reset-filters">Poista kaikki</button>` : "");
    }

    const LIST_STEP = 20;
    function renderResults() {
      const list = results();
      renderedIds = resultsKey(list);
      const n = list.length, g = groupByTime(list), limited = restricted();
      const nowN = g.soon.length + g.fits.length + g.unknown.length;
      const title = limited ? `${n} ${n === 1 ? "osuma" : "osumaa"}` : `${nowN} sopii ${WHEN_LOW[S.time]} · ${g.later.length} myöhemmin`;
      $("#list-title").textContent = title;
      $("#sheet-title").textContent = title;
      $$(".sort-chip").forEach(btn => { btn.textContent = sortLabel(); btn.setAttribute("aria-label", `Järjestys: ${sortLabel().replace(/^\S+\s/, "")}. Avaa valinta`); });
      $("#filters-cta").textContent = `Näytä ${n} ${n === 1 ? "idea" : "ideaa"}`;
      // Listaan piirretään aluksi enintään LIST_STEP korttia ryhmää kohden; "Näytä lisää" lisää LIST_STEP kerrallaan.
      // Otsikon määrä ja kartta kattavat kaikki tulokset. Suodattimen, ajan tai lähtöpaikan vaihto palauttaa rajan.
      const listKey = `${spotKeyNow()}|${[...S.ages].join()}|${S.ageAll}|${S.sort}`;
      if (S.listKey !== listKey) { S.listKey = listKey; S.listMax = { ev: LIST_STEP, pl: LIST_STEP, pl2: LIST_STEP, lt: LIST_STEP, all: LIST_STEP }; }
      const cards = (items, g) => {
        const sel = items.findIndex(item => item.id === S.selected);
        if (sel >= S.listMax[g]) S.listMax[g] = sel + 1; // nastasta valittu kortti tuodaan näkyviin
        const shown = items.slice(0, S.listMax[g]), rest = items.length - shown.length;
        return shown.map(cardHTML).join("") + (rest > 0 ? `<button class="btn ghost wide more-cards" type="button" data-action="more-cards" data-v="${g}">Näytä lisää (${rest})</button>` : "");
      };
      const group = (title, items, g) => `<h3 class="group-title">${title} <span>${items.length}</span></h3>${cards(items, g)}`;
      const eventTitle = { now: "Alkaa pian", today: "Tapahtumat tänään", tomorrow: "Tapahtumat huomenna", weekend: weekendOver() ? "Ensi viikonlopun tapahtumat" : "Viikonlopun tapahtumat" }[S.time];
      const note = eventNote();
      let html;
      if (!n) html = note + (ageSel().length && ageHidAll() ? ageEmptyHTML() : emptyHTML());
      else if (limited) {
        // Rajauksella yksi lista: soon, fits, unknown, later. Huomautus vain, jos yksikään osuma ei sovi valittuun aikaan
        // (ei soon-, fits- eikä unknown-kohteita). Se kertoo koko listasta ja nimeää seuraavan mahdollisuuden;
        // kohdekohtainen syy (remontti, kausitauko) näkyy vain kohteen omassa kortissa ja tietonäkymässä.
        let head = "";
        if (!g.soon.length && !g.fits.length && !g.unknown.length) {
          const c = g.later.map(item => ({ item, next: nextChance(item) })).filter(x => x.next).sort((a, b) => a.next.at - b.next.at)[0];
          const evWhen = S.time === "now" ? ["juuri nyt", "right now"] : [WHEN_LOW[S.time], WHEN_EN[WHEN_LOW[S.time]]];
          const lead = S.cat === "events" ? lx(`Ei tapahtumia ${evWhen[0]}.`, `No events ${evWhen[1]}.`) : lx(`Mikään näistä ei ole auki ${WHEN_LOW[S.time]}.`, `None of these are open ${WHEN_EN[WHEN_LOW[S.time]]}.`);
          head = `<p class="list-note" data-notr><strong>${lead}</strong>${c ? ` ${lx("Seuraavaksi", "Next")}: ${c.item.name}, ${lx(c.next.fi, c.next.en)}.` : ""}</p>`;
        }
        html = head + cards(list, "all");
      } else {
        // Ilman rajausta osiot: Alkaa pian (soon), Sopii … (fits), Paikat lähellä (unknown) ja supistettu Myöhemmin (later).
        let evHtml = "";
        const nextEvents = g.soon.length ? [] : g.later.filter(item => item.ev).slice(0, 3);
        if (g.soon.length) evHtml = group(eventTitle, g.soon, "ev");
        else if (nextEvents.length && !note) {
          const target = ["today", "tomorrow", "weekend"].slice(["now", "today", "tomorrow", "weekend"].indexOf(S.time)).find(t => t !== S.time && evSoon(nextEvents[0], t));
          const label = target && (target === "weekend" ? weekendLabel() : WHEN_WORD[target]);
          evHtml = `<h3 class="group-title">Seuraavaksi</h3>${nextEvents.map(cardHTML).join("")}${target ? `<button class="btn ghost wide more-cards" type="button" data-action="set-time" data-v="${target}">${label}<span aria-hidden="true"> →</span></button>` : ""}`;
        }
        const shownNext = new Set(nextEvents.map(item => item.id));
        const later = g.later.filter(item => !shownNext.has(item.id));
        const open = S.more.has("later") || later.some(item => item.id === S.selected);
        const laterHtml = !later.length ? "" : `<button class="later-toggle" type="button" data-action="toggle-later" aria-expanded="${open}"><span>Myöhemmin <span class="lt-n">${later.length}</span></span>${ico("chevron-right")}</button>${open ? `<div class="later-list">${cards(later, "lt")}</div>` : ""}`;
        // Ulkoliikunta.fi:n auki olevat kentät ja ladut yhdeksi riviksi lajia kohden (vähintään 3): rivi avaa Liikunnan lajin.
        const liveRows = [];
        let fits = g.fits;
        [["skate", "⛸️", ["luistelupaikkaa auki", "skating rinks open"]], ["ski", "⛷️", ["latua kunnossa", "ski tracks open"]]].forEach(([sport, emoji, label]) => {
          const live = fits.filter(item => item.live && item.sport === sport && item.id !== S.selected);
          if (live.length < 3) return;
          const near = live.reduce((a, b) => (b.dist < a.dist ? b : a));
          fits = fits.filter(item => !live.includes(item));
          liveRows.push(`<button class="refcard" type="button" data-action="open-live" data-v="${sport}" data-notr><span class="rc-e" aria-hidden="true">${emoji}</span><span class="rc-t"><strong>${live.length} ${lx(...label)}</strong><small>${lx("Lähin", "Nearest")}: ${near.name}, ${fmtDist(near.dist)}</small></span>${ico("chevron-right")}</button>`);
        });
        html = specialsHTML(list) + (note ? `<h3 class="group-title">${eventTitle}</h3>${note}` : "") + evHtml
          + (g.fits.length ? `<h3 class="group-title">${FIT_TITLE[S.time]} <span>${g.fits.length}</span></h3>${liveRows.join("")}${cards(fits, "pl")}` : "")
          + (g.unknown.length ? group("Paikat lähellä", g.unknown, "pl2") : "")
          + laterHtml;
      }
      renderContext();
      const refCard = `<a class="refcard" href="${city().ref[1]}" target="_blank" rel="noopener noreferrer"><span class="rc-e" aria-hidden="true">🗓️</span><span class="rc-t"><strong>Etsitkö lisää ideoita?</strong><small>${city().ref[0]}</small></span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></a>`;
      const hol = nextHoliday();
      const holCard = hol && hol.days <= 45 ? `<button class="refcard" type="button" data-action="open-holiday" data-v="loma-${hol.from}"><span class="rc-e" aria-hidden="true">🎒</span><span class="rc-t"><strong>${hol.ongoing ? `${hol.name} on nyt` : `${hol.name} alkaa ${hol.days} päivän päästä`}</strong><small>Lomat ja lomaohjelmien järjestäjät</small></span>${ico("chevron-right")}</button>` : "";
      // Englanniksi "New to Finland?" heti ensimmäisten korttien jälkeen, suomeksi "Lomat ja juhlapyhät" listan lopussa.
      // Lähestyvä juhla (enintään 14 päivää) näkyy omana korttinaan ensimmäisten korttien jälkeen kummallakin kielellä.
      const cultCard = isEN()
        ? `<button class="refcard" type="button" data-action="open-holidays" data-v="" data-notr><span class="rc-e" aria-hidden="true">🇫🇮</span><span class="rc-t"><strong>New to Finland?</strong><small>Finnish holidays, traditions and what families do</small></span>${ico("chevron-right")}</button>`
        : `<button class="refcard" type="button" data-action="open-holidays" data-v=""><span class="rc-e" aria-hidden="true">🇫🇮</span><span class="rc-t"><strong>Lomat ja juhlapyhät</strong><small>Koululomat, juhlapyhät ja perinteet</small></span>${ico("chevron-right")}</button>`;
      // Lähin juhlapyhä tai perinne (ei koululoma eikä kausi) enintään 14 päivän päästä: avaa merkinnän auki.
      const today0 = new Date(); today0.setHours(0, 0, 0, 0);
      const fest = holidayEntries().find(e => !e.range && !e.season && e.from >= today0 && e.from - today0 <= 14 * 864e5);
      const festDays = fest && Math.round((fest.from - today0) / 864e5);
      const festCard = fest ? `<button class="refcard" type="button" data-action="open-holiday" data-v="${fest.key}" data-notr><span class="rc-e" aria-hidden="true">${fest.emoji}</span><span class="rc-t"><strong>${lx(fest.fi, fest.en)} ${fmtDayW(fest.from)}</strong><small>${festDays === 0 ? lx("Tänään", "Today") : festDays === 1 ? lx("Huomenna", "Tomorrow") : lx(`${festDays} päivän päästä`, `In ${festDays} days`)} · ${lx("Lomat ja juhlapyhät", "Holidays & traditions")}</small></span>${ico("chevron-right")}</button>`
        : "";
      const early = festCard + (isEN() ? cultCard : "");
      $("#find-list").innerHTML = html + holCard + refCard + (isEN() ? "" : cultCard);
      if (early) {
        // Lyhyessäkin listassa vähintään yksi kohdekortti ennen ajankohtaisia kortteja; jos kortteja ei ole, ne tulevat loppuun.
        const cards = $$("#find-list > .card"), anchor = cards[Math.min(EARLY_AFTER, cards.length) - 1];
        if (anchor) anchor.insertAdjacentHTML("afterend", early); else $("#find-list").insertAdjacentHTML("beforeend", early);
      }
      $("#sheet-list").innerHTML = `<div class="cards compact" style="padding:0">${html}</div>`;
      requestAnimationFrame(() => fitMeta());
      renderMap(list);
    }

    const EARLY_AFTER = 3; // ajankohtaiset kortit (lähestyvä juhla, New to Finland?) näin monen kohdekortin jälkeen
    function renderContext() {
      const parts = [];
      if (S.spot && S.spot.key === spotKeyNow()) parts.push(`<div>📍 ${S.spot.ids.size} kohdetta samassa paikassa<button type="button" data-action="clear-spot">Näytä kaikki</button></div>`);
      // Sään vaikutus järjestykseen näkyy heti aikavälilehtien alla.
      const wxHint = $("#wx-hint");
      const wxOn = S.sort === "fit" && (isCold() || isWet()) && !S.quick.has("outdoor");
      // Illalla Nyt-välilehdellä säävihjeen paikalla ohje huomisen ideoihin (yöllä klo 0–5 päivän ideoihin).
      const late = S.time === "now" && isEvening();
      wxHint.hidden = !wxOn && !late;
      wxHint.innerHTML = late ? (new Date().getHours() < 5
          ? `<span>On jo yö. Katso päivän ideat</span><button type="button" data-action="set-time" data-v="today">Tänään<span aria-hidden="true"> →</span></button>`
          : `<span>On jo ilta. Katso huomisen ideat</span><button type="button" data-action="set-time" data-v="tomorrow">Huomenna<span aria-hidden="true"> →</span></button>`)
        : wxOn ? `<span>${S.time === "now" ? "" : `${WHEN_WORD[S.time]} `}${weather().icon} ${weather().temp}° ja ${weather().label}: sisäpaikat ensin</span><button type="button" data-action="show-outdoor">Näytä ulkopaikat</button>` : "";
      // Kauden ulkopuoliset kohteet löytyvät kategorioiden ja ideoiden "Lisää"-painikkeen takaa, joten niistä ei muistuteta tässä.
      if (S.time === "now" && (S.cat === "pool" || S.cat === "boat" || S.idea === "boat")) {
        const boats = S.cat === "boat" || S.idea === "boat";
        const closed = withDist(ITEMS).filter(item => inRegion(item) && (boats ? item.boat : item.cat === "pool" && poolOk(item)) && !inSeason(item));
        if (closed.length) parts.push(`<div>${boats ? "⛴️" : "☀️"} <span data-notr>${closed.map(item => item.name).join(", ")}</span>: <span>${boats ? "vesibussit kulkevat vain kesällä" : "kiinni talvikaudella"}</span><button type="button" data-action="set-time" data-v="today">Näytä silti</button></div>`);
      }
      // Käynnissä oleva koululoma: linkki loman merkintään (lomaohjelmat).
      const holNow = nextHoliday();
      if (holNow && holNow.ongoing) parts.push(`<div data-notr>${holNow.emoji} ${lx(`${holNow.name} on nyt`, `${trEN(holNow.name)} is on now`)}<button type="button" data-action="open-holiday" data-v="loma-${holNow.from}">${lx("Katso lomaohjelmat", "See holiday programmes")}</button></div>`);
      const fresh = restricted() ? results().filter(newlyOpened).slice(0, 3) : []; // Kaikki-näkymässä live-kohteet ovat yhdellä rivillä
      if (fresh.length) parts.push(`<div>🆕 Kausi alkoi juuri: ${fresh.map(item => `${item.name} (${fmtDay(newlyOpened(item))})`).join(", ")}</div>`);
      const sportNote = sportSummary();
      if (sportNote) parts.push(sportNote);
      if (S.cat === "sport" && regionRentals().length) parts.push(`<div data-notr>🎿 ${lx("Välineitä voi vuokrata", "Equipment rental")}: ${regionRentals().map(r => `${r.name} (${lx(...r.what).split(",")[0].toLowerCase()})`).join(", ")}</div>`);
      $("#idea-guide").innerHTML = ideaGuideHTML();
      const gDesc = $("#g-desc"), gMore = $("#idea-guide .g-more");
      // Lue lisää näkyy, jos kuvaus tai jokin faktoista (aika, ikä) on katkaistu.
      const cut = el => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
      if (gDesc && gMore) gMore.hidden = !S.guideMore && !cut(gDesc) && !$$("#idea-guide .g-facts span").some(cut);
      const note = $("#context-note");
      note.hidden = !parts.length;
      note.innerHTML = parts.join("");
    }

    /* ---------- Kartta: MapLibre ja OpenFreeMap-pohja; varalla piirretty SVG-kartta ---------- */
    const ML_URL = "https://unpkg.com/maplibre-gl@6.19.0/dist/maplibre-gl.mjs";
    // Karttapohja teeman mukaan: tummassa OpenFreeMapin sininen fiord, vaaleassa positron.
    const mapStyle = () => `https://tiles.openfreemap.org/styles/${themeNow() === "light" ? "positron" : "fiord"}`;
    // state: idle → loading → ready, tai failed (ei WebGL:ää, kirjasto tai karttapohja ei latautunut → SVG-kartta).
    const ML = { state: "idle", lib: null, map: null, pins: new Map(), clusters: new Map(), byId: new Map(), pinKey: "", pinVersion: 0, me: null, label: null, fitKey: "", nav: null };
    let mapList = [];
    const mapAnim = ms => (reduceMotion() ? 0 : ms);
    const mapVisible = () => isWide() || S.tab === "map";
    const fitKeyNow = () => `${S.city}|${S.origin}|${S.origin === "gps" && S.geo ? `${S.geo.lat},${S.geo.lon}` : ""}|${S.radius}`;

    function renderMap(list) {
      mapList = list.filter(item => Number.isFinite(item.lat) && Number.isFinite(item.lon)); // ilman koordinaatteja ei nastaa
      if (ML.state === "ready") syncMap(mapList);
      else if (ML.state === "failed") { renderSvgMap(mapList); layoutSvgMap(); }
    }
    // Kutsutaan aina, kun kartta tulee näkyviin tai sen koko voi muuttua (näkymän vaihto, ikkunan koko, leveä/kapea).
    function mapShown() {
      if (!mapVisible()) return;
      if (ML.state === "idle") { ensureMap(); return; }
      if (ML.state === "failed") { layoutSvgMap(); return; }
      if (ML.state !== "ready") return;
      ML.map.resize();
      if (isWide()) { $("#mapwrap").style.removeProperty("--sheet-h"); $("#map-gps").hidden = false; }
      // Zoomauspainikkeet (ilman kompassia) vain leveällä näytöllä; puhelimella nipistys.
      if (isWide() && !ML.nav) { ML.nav = new ML.lib.NavigationControl({ showCompass: false }); ML.map.addControl(ML.nav, "top-right"); }
      else if (!isWide() && ML.nav) { ML.map.removeControl(ML.nav); ML.nav = null; }
      updateMapPadding();
      if (ML.fitKey !== fitKeyNow()) fitRadius(!ML.fitKey);
    }
    function hasWebGL() {
      try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (error) { return false; }
    }
    function mapFailed() {
      if (ML.state === "failed") return;
      ML.state = "failed";
      if (ML.map) { try { ML.map.remove(); } catch (error) { /* ei haittaa */ } }
      ML.map = null; ML.me = null; ML.label = null; ML.pins.clear();
      $("#mlmap").hidden = true;
      $("#canvas").hidden = false;
      renderSvgMap(mapList);
      layoutSvgMap();
    }
    // Kartta luodaan vasta, kun karttanäkymä näytetään ensimmäisen kerran, joten kirjasto ei hidasta listan ensilatausta.
    async function ensureMap() {
      if (ML.state !== "idle") return;
      if (!hasWebGL()) { mapFailed(); return; }
      ML.state = "loading";
      try { ML.lib = await import(ML_URL); } catch (error) { mapFailed(); return; }
      if (ML.state !== "loading") return;
      const lib = ML.lib, o = origin();
      $("#mlmap").hidden = false;
      let map;
      try {
        // Yhden sormen veto siirtää, nipistys zoomaa; kierto ja kallistus pois.
        map = new lib.Map({
          container: "mlmap", style: mapStyle(), center: [o.lon, o.lat], zoom: 13, maxZoom: CLUSTER.maxZoom, attributionControl: false, fadeDuration: reduceMotion() ? 0 : 300,
          dragRotate: false, pitchWithRotate: false, touchPitch: false, maxPitch: 0,
          // Ohjainten tekstit suomeksi; englanniksi ne vaihtuvat EN-sanaston kautta kuten muukin käyttöliittymä.
          locale: { "NavigationControl.ZoomIn": "Lähennä", "NavigationControl.ZoomOut": "Loitonna", "AttributionControl.ToggleAttribution": "Näytä tai piilota lähdemerkintä", "Map.Title": "Kartta" }
        });
      } catch (error) { mapFailed(); return; }
      ML.map = map;
      map.touchZoomRotate.disableRotation();
      map.keyboard.disableRotation();
      map.addControl(new lib.AttributionControl({ compact: true }), "bottom-left");
      // Virhe ennen tyylin latautumista (esim. tiles.openfreemap.org estetty) tai liian pitkä odotus: SVG-kartta.
      const timer = setTimeout(() => { if (ML.state === "loading") mapFailed(); }, 12000);
      map.on("error", () => { if (ML.state === "loading") { clearTimeout(timer); mapFailed(); } });
      map.on("load", () => {
        clearTimeout(timer);
        if (ML.state !== "loading") return;
        ML.state = "ready";
        $("#canvas").hidden = true;
        tintBaseMap();
        mapLabels();
        addRadiusLayers();
        addPinLayers();
        // Kun käyttäjä alkaa siirtää karttaa, puolikorkea paneeli laskeutuu pieneksi.
        map.on("dragstart", () => { if (!isWide() && S.tab === "map" && sheetState === "half") applySheet("peek"); });
        map.on("click", event => { if (colMode() && !event.originalEvent.target.closest(".pin, .maplibregl-ctrl")) dismiss(); });
        updateMapPadding();
        syncMap(mapList);
        mapShown();
      });
    }
    // Kartan alareunan täyte = alapaneelin korkeus, jotta valinta ja rajaus osuvat näkyvään osaan.
    // Täyte vaihdetaan niin, että näkymä ei hyppää: uusi keskipiste on se kohta, joka nyt näkyy uuden täytteen keskellä.
    function updateMapPadding() {
      if (ML.state !== "ready") return;
      const map = ML.map;
      const bottom = isWide() ? 0 : sheetState === "full" ? null : Math.max(0, mapH() - snapTop(sheetState));
      if (bottom === null || map.getPadding().bottom === bottom) return;
      const box = map.getContainer();
      const center = map.unproject([box.clientWidth / 2, Math.max(0, box.clientHeight - bottom) / 2]);
      map.jumpTo({ center, padding: { top: 0, left: 0, right: 0, bottom } });
    }
    // Pohjakartta sivun palettiin. Tasot tunnistetaan tyypin ja lähdetason perusteella, ei id:n.
    function tintBaseMap() {
      const map = ML.map;
      map.getStyle().layers.forEach(layer => {
        const src = layer["source-layer"], filter = JSON.stringify(layer.filter || "");
        const bg = cssVar("--map-bg"), water = cssVar("--map-water"), park = cssVar("--map-park");
        if (layer.type === "background") map.setPaintProperty(layer.id, "background-color", bg);
        else if (layer.type === "fill" && src === "water") map.setPaintProperty(layer.id, "fill-color", water);
        else if (layer.type === "line" && src === "waterway") map.setPaintProperty(layer.id, "line-color", water);
        else if (layer.type === "fill" && (src === "park" || (src === "landcover" && /"(wood|forest|grass)"/.test(filter)))) map.setPaintProperty(layer.id, "fill-color", park);
      });
    }
    // Paikannimet käyttöliittymän kielellä: nimitasot tunnistetaan siitä, että text-field lukee name-kenttää.
    function mapLabels() {
      if (ML.state !== "ready") return;
      const field = ["coalesce", ["get", isEN() ? "name:en" : "name:fi"], ["get", "name"]];
      ML.map.getStyle().layers.forEach(layer => {
        const tf = layer.type === "symbol" && layer.layout && layer.layout["text-field"];
        if (tf && /"name/.test(JSON.stringify(tf))) ML.map.setLayoutProperty(layer.id, "text-field", field);
      });
    }
    // Hakusäde 64 pisteen monikulmiona lähtöpaikan ympärillä.
    function radiusRing() {
      const o = origin(), r = S.radius, ring = [];
      const kx = 111320 * Math.cos(o.lat * Math.PI / 180), ky = 110574;
      for (let i = 0; i <= 64; i++) { const a = (i / 64) * 2 * Math.PI; ring.push([o.lon + r * Math.cos(a) / kx, o.lat + r * Math.sin(a) / ky]); }
      return ring;
    }
    const radiusData = () => ({ type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [radiusRing()] } });
    function addRadiusLayers() {
      const map = ML.map;
      const firstSymbol = map.getStyle().layers.find(layer => layer.type === "symbol")?.id;
      map.addSource("radius", { type: "geojson", data: radiusData() });
      map.addLayer({ id: "radius-fill", type: "fill", source: "radius", paint: { "fill-color": cssVar("--accent"), "fill-opacity": 0.07 } }, firstSymbol);
      map.addLayer({ id: "radius-line", type: "line", source: "radius", paint: { "line-color": cssVar("--accent"), "line-width": 2, "line-dasharray": [3.5, 3.5] } }, firstSymbol);
    }
    // Teeman vaihtuessa karttapohja vaihdetaan; tyylin mukana poistuneet omat tasot ja lähteet lisätään uudelleen.
    // SVG-varakartta seuraa teemaa CSS-muuttujien kautta.
    function restyleMap() {
      if (ML.state !== "ready") return;
      const map = ML.map;
      map.once("style.load", () => {
        tintBaseMap(); mapLabels(); addRadiusLayers(); addPinLayers();
        ML.pinKey = ""; syncMap(mapList);
      });
      map.setStyle(mapStyle(), { diff: false });
    }
    // Rajaus hakusäteeseen. Tehdään vain kaupungin, lähtöpaikan tai säteen muuttuessa, ei muiden suodattimien.
    function fitRadius(instant) {
      if (ML.state !== "ready" || !mapVisible()) return;
      ML.fitKey = fitKeyNow();
      const ring = radiusRing(), lons = ring.map(p => p[0]), lats = ring.map(p => p[1]);
      const top = isWide() ? 16 : ($(".map-top").offsetHeight || 0) + 8;
      ML.map.fitBounds([[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]],
        { padding: { top, bottom: 16, left: 16, right: 16 }, duration: instant ? 0 : mapAnim(700) });
    }
    const pinLabel = item => `${item.name}, ${plain(CAT[item.cat].label)}, ${fmtDist(item.dist)}`;
    // Ryhmittely: kohteet ovat GeoJSON-lähteessä "pins" (cluster: true), mutta sekä ryhmät että yksittäiset kohteet
    // piirretään HTML-nastoina (MapLibren esimerkki "Display HTML clusters with custom properties"). Valittu kohde on aina
    // oma nastansa: se jätetään lähteen ulkopuolelle. Kartan liikkuessa nastat vertaillaan: vain muuttuneet luodaan tai poistetaan.
    const CLUSTER = { radius: 56, maxZoom: 19 };
    const clusterKey = cat => `n_${cat}`;
    function pinSourceOptions() {
      const props = {};
      CATS.forEach(c => { props[clusterKey(c.id)] = ["+", ["case", ["==", ["get", "cat"], c.id], 1, 0]]; });
      props.n_later = ["+", ["get", "later"]]; // ryhmä himmeä vain, jos kaikki sen kohteet ovat myöhemmin
      // maxzoom yli clusterMaxZoomin: ryhmät lasketaan jokaisella sallitulla zoomilla, joten samassa pisteessä olevat pysyvät ryhmänä.
      return { type: "geojson", data: { type: "FeatureCollection", features: [] }, cluster: true, clusterRadius: CLUSTER.radius, clusterMaxZoom: CLUSTER.maxZoom, maxzoom: CLUSTER.maxZoom + 1, clusterProperties: props };
    }
    function addPinLayers() {
      const map = ML.map;
      map.addSource("pins", pinSourceOptions());
      // Näkymätön taso: lähde ladataan vain, jos jokin taso käyttää sitä. Nastat luetaan tämän tason piirretyistä kohteista
      // (queryRenderedFeatures): vain nykyisen zoomin tiilet ja näkyvä alue. querySourceFeatures palauttaisi myös edellisen
      // zoomin tiilien ryhmät, jolloin samoja kohteita näkyisi kahdesti.
      map.addLayer({ id: "pins-load", type: "circle", source: "pins", paint: { "circle-radius": 1, "circle-opacity": 0, "circle-stroke-width": 0 } });
      if (ML.pinEvents) return; // tapahtumat kiinnitetään vain kerran, vaikka tasot lisätään uudelleen teeman vaihtuessa
      ML.pinEvents = true;
      let queued = false, timer = 0;
      const frame = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; updatePins(); }); };
      const soon = () => { clearTimeout(timer); timer = setTimeout(updatePins, 40); };
      map.on("data", event => { if (event.sourceId === "pins") soon(); });
      map.on("move", frame);
      map.on("moveend", soon);
      map.on("idle", updatePins);
    }
    function pinMarker(item) {
      let marker = ML.pins.get(item.id);
      if (!marker) {
        const el = document.createElement("button");
        el.type = "button"; el.className = "pin"; el.dataset.action = "pin"; el.dataset.id = item.id;
        el.innerHTML = `<span class="pin-dot" aria-hidden="true">${ico(iconOf(item), "pin-i")}</span>`;
        marker = new ML.lib.Marker({ element: el }).setLngLat([item.lon, item.lat]);
        ML.pins.set(item.id, marker);
      }
      const el = marker.getElement();
      el.style.setProperty("--c", CAT[item.cat].color);
      el.classList.toggle("is-sel", S.selected === item.id);
      el.classList.toggle("is-later", item.tc === "later");
      if (el.dataset.label !== pinLabel(item)) { el.dataset.label = pinLabel(item); el.setAttribute("aria-label", pinLabel(item)); }
      return marker;
    }
    function clusterMarker(props, coords) {
      const key = `${ML.pinVersion}:${props.cluster_id}`;
      let marker = ML.clusters.get(key);
      if (!marker) {
        const top = CATS.reduce((best, c) => (props[clusterKey(c.id)] > (props[clusterKey(best.id)] || 0) ? c : best), CATS[0]);
        const el = document.createElement("button");
        el.type = "button"; el.className = "pin cluster"; el.dataset.action = "cluster"; el.dataset.cid = props.cluster_id; el.dataset.count = props.point_count;
        el.style.setProperty("--c", top.color);
        el.classList.toggle("is-later", props.n_later === props.point_count);
        el.setAttribute("aria-label", `${props.point_count} kohdetta, lähennä`);
        el.innerHTML = `<span class="pin-dot" aria-hidden="true">${props.point_count}</span>`;
        marker = new ML.lib.Marker({ element: el }).setLngLat(coords);
        ML.clusters.set(key, marker);
      }
      return [key, marker];
    }
    function updatePins() {
      if (ML.state !== "ready") return;
      const map = ML.map, want = new Set(), wantC = new Map();
      // Tiilten vaihtuessa MapLibre pitää edellisen zoomin tiilet näkyvissä, kunnes uudet ovat valmiit. Jos nykyisen zoomin
      // tiiliä on jo piirretty, käytetään vain niitä (GeoJSONFeature._z = tiilen zoom), muuten kaikkia.
      let feats = map.queryRenderedFeatures({ layers: ["pins-load"] });
      const ideal = Math.min(Math.floor(map.getZoom()), CLUSTER.maxZoom + 1);
      if (feats.some(f => f._z === ideal)) feats = feats.filter(f => f._z === ideal);
      feats.forEach(f => {
        const p = f.properties;
        if (p.cluster) { if (!wantC.has(p.cluster_id)) wantC.set(p.cluster_id, clusterMarker(p, f.geometry.coordinates)); }
        else want.add(p.id);
      });
      if (S.selected && ML.byId.has(S.selected)) want.add(S.selected);
      ML.pins.forEach((marker, id) => { if (!want.has(id) || !ML.byId.has(id)) { marker.remove(); if (!ML.byId.has(id)) ML.pins.delete(id); } });
      want.forEach(id => { const item = ML.byId.get(id); if (item) { const m = pinMarker(item); if (!m._map) m.addTo(map); } });
      const keep = new Set([...wantC.values()].map(([key]) => key));
      ML.clusters.forEach((marker, key) => { if (!keep.has(key)) { marker.remove(); ML.clusters.delete(key); } });
      wantC.forEach(([, marker]) => { if (!marker._map) marker.addTo(map); });
      placePinLabel();
    }
    function syncMap(list) {
      const { map, lib } = ML;
      ML.byId = new Map(list.map(item => [item.id, item]));
      const key = `${resultsKey(list)}|${S.selected || ""}`;
      if (key !== ML.pinKey) {
        ML.pinKey = key; ML.pinVersion++;
        map.getSource("pins").setData({ type: "FeatureCollection", features: list.filter(item => item.id !== S.selected).map(item => ({ type: "Feature", geometry: { type: "Point", coordinates: [item.lon, item.lat] }, properties: { id: item.id, cat: item.cat, later: item.tc === "later" ? 1 : 0 } })) });
      }
      ML.byId.forEach(item => { if (ML.pins.has(item.id)) pinMarker(item); }); // etäisyys ja valinta päivittyvät näkyviin nastoihin
      updatePins();
      const o = origin();
      if (!ML.me) {
        const me = document.createElement("span");
        me.className = "me"; me.setAttribute("role", "img"); me.setAttribute("aria-label", "Sinä olet tässä");
        ML.me = new lib.Marker({ element: me });
      }
      ML.me.setLngLat([o.lon, o.lat]).addTo(map);
      map.getSource("radius")?.setData(radiusData());
      placePinLabel();
      if (ML.fitKey !== fitKeyNow()) fitRadius(!ML.fitKey);
    }
    // Ryhmän napautus: lähennetään, kunnes ryhmä hajoaa. Jos kohteet ovat samassa pisteessä (ei hajoa suurimmallakaan
    // zoomilla), ne näytetään listana: leveässä vasemmassa sarakkeessa, kapeassa alapaneelissa.
    async function openCluster(el) {
      const src = ML.map.getSource("pins"), id = Number(el.dataset.cid), count = Number(el.dataset.count);
      const marker = [...ML.clusters.values()].find(m => m.getElement() === el);
      try {
        const zoom = await src.getClusterExpansionZoom(id);
        if (zoom <= ML.map.getMaxZoom()) { ML.map.easeTo({ center: marker.getLngLat(), zoom, duration: mapAnim(450) }); return; }
        const leaves = await src.getClusterLeaves(id, count, 0);
        S.spot = { ids: new Set(leaves.map(f => f.properties.id)), key: spotKeyNow() }; S.selected = null;
        refresh();
        if (isWide()) { if (layers.includes("detail")) dismiss(); go("find"); }
        else applySheet("half");
      } catch (error) { /* ryhmä vanheni (data vaihtui): seuraava päivitys piirtää uudet */ }
    }
    // Valittu kohde siirretään näkyviin vain, jos se on näkyvän alueen ulkopuolella. Zoom ei muutu.
    function revealOnMap(id) {
      if (ML.state !== "ready" || !mapVisible()) return;
      const item = mapList.find(entry => entry.id === id);
      if (!item) return;
      const map = ML.map, p = map.project([item.lon, item.lat]), pad = map.getPadding(), box = map.getContainer();
      const top = Math.max(pad.top, isWide() ? 0 : $(".map-top").offsetHeight || 0), m = 28;
      if (p.x < pad.left + m || p.x > box.clientWidth - pad.right - m || p.y < top + m || p.y > box.clientHeight - pad.bottom - m) {
        map.easeTo({ center: [item.lon, item.lat], duration: mapAnim(450) });
      }
    }
    // Valitun nastan nimilappu omana merkkinään nastan yläpuolella.
    function placePinLabel() {
      if (ML.state === "failed") { placeSvgPinLabel(); return; }
      if (ML.state !== "ready") return;
      // Nimilappu piirretään valitun nastan sisään: lappu ja valintakehys ovat aina samassa elementissä (lähde: S.selected).
      $$("#mlmap .pin-label").forEach(label => label.remove());
      const item = S.selected && mapList.find(entry => entry.id === S.selected);
      const pin = item && ML.pins.get(item.id)?.getElement();
      if (!pin) return;
      const el = document.createElement("span");
      el.className = "pin-label"; el.setAttribute("aria-hidden", "true");
      el.innerHTML = `<span data-notr>${item.name}</span><small>${travel(item.dist)}</small>`;
      pin.appendChild(el);
    }

    /* SVG-varakartta (ei WebGL:ää tai karttapohja ei latautunut): kaupungin piirretty kartta 390 × 780 -kankaalla. */
    function project(item) {
      const c = city().center;
      return { x: 195 + (item.lon - c.lon) * 3900, y: 390 - (item.lat - c.lat) * 7800 };
    }
    function renderSvgMap(list) {
      const start = project(origin());
      const radiusPx = S.radius / (111200 / 7800);
      const placed = [];
      const spread = point => {
        let q = point;
        for (let tries = 1; tries <= 14 && placed.some(o => Math.hypot(o.x - q.x, o.y - q.y) < 40); tries++) {
          q = { x: point.x + Math.cos(tries * 2.4) * (22 + tries * 4), y: point.y + Math.sin(tries * 2.4) * (22 + tries * 4) };
        }
        placed.push(q);
        return q;
      };
      const pins = list.map(item => {
        const p = spread(project(item));
        return `<button class="pin ${S.selected === item.id ? "is-sel" : ""} ${item.tc === "later" ? "is-later" : ""}" type="button" style="left:${p.x}px;top:${p.y}px;--c:${CAT[item.cat].color}" data-action="pin" data-id="${item.id}" aria-label="${pinLabel(item)}">${ico(iconOf(item), "pin-i")}</button>`;
      }).join("");
      $("#canvas").innerHTML = `${MAPS[S.city]}
        <svg viewBox="0 0 390 780" width="390" height="780" style="position:absolute;left:0;top:0;pointer-events:none" aria-hidden="true">
          <circle cx="${start.x}" cy="${start.y}" r="${radiusPx}" style="fill:color-mix(in srgb, var(--accent) 7%, transparent);stroke:var(--accent)" stroke-width="2" stroke-dasharray="7 7"/>
        </svg>
        <span class="me" style="left:${start.x}px;top:${start.y}px" role="img" aria-label="Sinä olet tässä"></span>${pins}`;
      placeSvgPinLabel();
    }
    // Nimilappu valitun nastan yläpuolelle; jos se menisi kankaan (390 × 780) reunan yli, alle tai sivulle.
    function placeSvgPinLabel() {
      $("#canvas .pin-label")?.remove();
      const pin = S.selected && $(`#canvas .pin[data-id="${CSS.escape(S.selected)}"]`);
      const item = pin && mapList.find(entry => entry.id === S.selected);
      if (!item) return;
      const label = document.createElement("span");
      label.className = "pin-label";
      label.setAttribute("aria-hidden", "true");
      label.innerHTML = `<span data-notr>${item.name}</span><small>${travel(item.dist)}</small>`;
      $("#canvas").appendChild(label);
      const x = parseFloat(pin.style.left), y = parseFloat(pin.style.top), w = label.offsetWidth, h = label.offsetHeight;
      const r = 28, gap = 6, W = 390, H = 780, edge = 4;
      let left = x - w / 2, top = y - r - gap - h;
      if (top < edge) top = y + r + gap;
      if (left < edge || left + w > W - edge) {
        top = y - h / 2;
        left = x - w / 2 < edge ? x + r + gap : x - r - gap - w;
      }
      label.style.left = `${Math.max(edge, Math.min(W - edge - w, left))}px`;
      label.style.top = `${Math.max(edge, Math.min(H - edge - h, top))}px`;
    }
    function layoutSvgMap() {
      const W = $("#mapwrap").clientWidth, H = $("#mapwrap").clientHeight;
      if (!isWide()) { $("#canvas").style.transform = `scale(${W / 390})`; return; }
      // Kangas peittää koko kartta-alueen, ja lähtöpaikka on keskellä niin pitkälle kuin reunat sallivat.
      const scale = Math.max(W / 390, H / 780), at = project(origin());
      const tx = Math.min(0, Math.max(W - 390 * scale, W / 2 - at.x * scale));
      const ty = Math.min(0, Math.max(H - 780 * scale, H / 2 - at.y * scale));
      $("#canvas").style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    }

    function renderSaved() {
      const saved = withDist(ITEMS).filter(item => S.saved.has(item.id)).sort((a, b) => !inRegion(a) - !inRegion(b));
      $("#saved-sub").textContent = saved.length ? `${saved.length} ${saved.length === 1 ? "suosikki" : "suosikkia"}` : "";
      $("#saved-list").innerHTML = saved.length
        ? saved.map(cardHTML).join("")
        : `<div class="empty" style="margin:0"><span class="big" aria-hidden="true">💛</span><h3>Täällä on vielä tyhjää</h3><p>Napauta sydäntä kortissa, niin paikka tallentuu tänne.</p><button class="btn primary" type="button" data-action="tab" data-v="find">Etsi tekemistä</button></div>`;
      requestAnimationFrame(() => fitMeta($("#saved-list")));
      const count = $("#saved-count");
      count.hidden = !S.saved.size;
      count.textContent = S.saved.size;
      count.setAttribute("aria-label", `${S.saved.size} tallennettua`);
    }

    function refresh() {
      renderControls();
      renderResults();
      renderSaved();
      if (S.tab === "map") applySheet(sheetState, false);
    }


    /* ---------- Välilehdet ---------- */
    const scrollTops = {};
    function go(tab) {
      if (tab === "map" && isWide()) tab = "find";
      const leaving = S.tab;
      const leavingScroll = $(".scroll", $(`#view-${leaving}`));
      if (leavingScroll) scrollTops[leaving] = leavingScroll.scrollTop;
      if (tab !== "profile" && layers.includes("sub")) dismiss();
      if (tab === "map" && leaving !== "map") track("nakyma/kartta");
      else if (tab === "find" && leaving === "map") track("nakyma/lista");
      S.tab = tab;
      TABS.forEach(name => { $(`#view-${name}`).hidden = name !== tab && !(name === "map" && isWide()); });
      $$('.tab[role="tab"]').forEach(btn => { // Teemat-nappi avaa ikkunan eikä ole välilehti
        const on = btn.dataset.v === navTab(tab);
        btn.setAttribute("aria-selected", String(on));
        btn.tabIndex = on ? 0 : -1;
      });
      renderPill();
      requestAnimationFrame(() => {
        const next = $(".scroll", $(`#view-${tab}`));
        if (next) { next.style.scrollBehavior = "auto"; next.scrollTop = scrollTops[tab] || 0; next.style.scrollBehavior = ""; }
        if (tab === "map") applySheet(sheetState, false);
        mapShown();
      });
    }
    // Pilleri näkyy Löydä- ja karttanäkymässä, kun mikään kerros ei ole auki. Kartassa se on alapaneelin yläpuolella.
    function renderPill(animate = true) {
      const pill = $("#view-pill");
      const onMap = S.tab === "map";
      pill.hidden = isWide() || !(S.tab === "find" || onMap) || layers.length > 0 || (onMap && sheetState === "full");
      pill.dataset.v = onMap ? "find" : "map";
      pill.innerHTML = onMap ? `${ico("list")}Lista` : `${ico("map")}Kartta`;
      applyLang(pill);
      pill.classList.toggle("no-anim", !animate);
      pill.style.bottom = onMap ? `calc(${Math.max(0, mapH() - snapTop(sheetState))}px + .9rem)` : "";
    }
    function reselect(tab) {
      if (tab === "profile" && layers.includes("sub")) { dismiss(); return; }
      if (tab === "map") { applySheet("half"); $("#sheet-list").scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" }); return; }
      const scroller = $(".scroll", $(`#view-${tab}`));
      if (scroller) scroller.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" });
    }

    let toastTimer;
    function toast(message) {
      const el = $("#toast");
      el.textContent = message;
      el.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
    }

    /* ---------- Kerrokset (sheetit, sivut) ja takaisin-käytös ---------- */
    const layers = [];
    let lastFocus = null;
    function pushLayer(name, url) {
      layers.push(name);
      history.pushState({ d: layers.length }, "", url);
      renderPill();
    }
    function dismiss() {
      if (layers.length) history.back();
    }
    window.addEventListener("popstate", event => {
      const depth = (event.state && event.state.d) || 0;
      while (layers.length > depth) closeTop();
    });
    function closeTop() {
      const name = layers.pop();
      if (name === "pane") hidePane();
      else if (name === "sub") hideSub();
      else if (name) hideModal(name);
      if (name === "onboard") markOnboarded();
      renderPill();
    }
    // Ensikäynnin ikäkysely on oma ikkunansa. Mikä tahansa sulkemistapa (Valmis, Ohita, taustan napautus, takaisin) kuittaa sen.
    function markOnboarded() {
      S.onboarded = true;
      try { localStorage.setItem("pp-onboarded", "1"); } catch (error) { /* ei haittaa */ }
    }
    function setInert(on) {
      $("#views").inert = on;
      $("#tabbar").inert = on;
    }
    function showModal(name, url) {
      lastFocus = document.activeElement;
      const overlay = $("#overlay");
      overlay.classList.remove("leaving");
      overlay.dataset.open = "";
      $$("[data-modal]").forEach(modal => {
        modal.hidden = modal.dataset.modal !== name;
        modal.classList.remove("leaving");
        modal.style.transform = "";
        modal.style.transition = "";
      });
      setInert(true);
      pushLayer(name, url);
      const modal = $(`[data-modal="${name}"]`);
      (modal.querySelector("[data-first]") || modal.querySelector("button"))?.focus();
    }
    function hideModal(name) {
      const modal = $(`[data-modal="${name}"]`);
      const overlay = $("#overlay");
      overlay.classList.add("leaving");
      modal.classList.add("leaving");
      setTimeout(() => {
        modal.hidden = true;
        modal.classList.remove("leaving");
        modal.style.transform = "";
        modal.style.transition = "";
        overlay.classList.remove("leaving");
        delete overlay.dataset.open;
        setInert(false);
        if (name === "detail") { overlay.classList.remove("col"); LEFT_VIEWS.forEach(view => { $(`#view-${view}`).inert = false; }); }
        if (lastFocus && lastFocus.isConnected) lastFocus.focus();
      }, reduceMotion() ? 0 : 240);
    }

    function showPane(title, bodyHTML, ctaHTML = "") {
      const pane = $("#pane");
      pane.innerHTML = `
        <header class="subhead"><button class="back" type="button" data-action="dismiss" aria-label="Takaisin"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><h2>${title}</h2></header>
        <div class="subbody">${bodyHTML}</div>${ctaHTML ? `<div class="cta-bar">${ctaHTML}</div>` : ""}`;
      pane.hidden = false;
      requestAnimationFrame(() => pane.classList.add("open"));
      pushLayer("pane");
      $(".back", pane).focus();
    }
    function hidePane() {
      const pane = $("#pane");
      if (!pane) return;
      pane.classList.remove("open");
      setTimeout(() => { pane.hidden = true; }, reduceMotion() ? 0 : 260);
    }

    function openItem(id) { openDetail(id); }
    // Kunnat, joiden nimi area-kentässä riittää Google-haun paikantamiseen.
    const MUNICIPALITIES = /(?<!\p{L})(Helsinki|Espoo|Vantaa|Kauniainen|Kirkkonummi|Tuusula|Sipoo|Järvenpää|Nurmijärvi|Vihti|Lohja|Tampere|Pirkkala|Turku)(?!\p{L})/u; // \b ei toimi ä-kirjaimen kanssa
    function googleUrl(item) {
      // Hakusana: nimi ja area-kentän osoite. Jos osoitteessa ei ole kunnan nimeä (esim. "Toinen linja 6, Kallio"),
      // loppuun lisätään kohteen kunta: muni, jos kohde on kaupunkinsa alueen naapurikunnassa (esim. Vantaa Helsingin alla;
      // kunta OpenStreetMapista), muuten kaupungin nimi. Ulkoliikunta.fi-kohteiden lisätieto " · kuntotieto ulkoliikunta.fi" jätetään pois.
      const area = item.area.split(" · ")[0];
      const query = encodeURIComponent(`${item.name}, ${area}${MUNICIPALITIES.test(area) ? "" : `, ${item.muni || CITIES[item.city || "helsinki"].label}`}`);
      return `https://www.google.com/maps/search/?api=1&query=${query}${item.gid ? `&query_place_id=${encodeURIComponent(item.gid)}` : ""}`;
    }
    function openDetail(id) {
      const item = withDist(ITEMS).find(entry => entry.id === id);
      if (item) track(item.liveEvent ? "kohde/tapahtuma" : `kohde/${item.id}`);
      const st = statusOf(item);
      const saved = S.saved.has(id);
      const tags = [item.indoor ? "🏠 Sisällä" : "🌳 Ulkona", ...extrasNow(item), item.baby ? "🍼 Sopii vauvalle" : "", item.stroller ? "🚸 Rattaillakin pääsee" : item.stroller == null && S.quick.has("stroller") ? "🚸 Rattaat: ei tietoa" : "", item.wc ? "🚼 Vessa / hoitopöytä" : item.wc == null && S.quick.has("wc") ? "🚼 Vessa: ei tietoa" : ""].filter(Boolean);
      const cost = S.family.on && item.price !== 0 ? familyCost(item) : null;
      const priceFact = item.price === 0 ? "<span>Ilmainen</span>"
        : cost ? `<span>👪 ${cost.fee.guess ? "n. " : ""}${fmtEur(cost.total)}</span><small>Koko perheelle${S.family.budget ? (cost.total > S.family.budget ? " · yli budjetin" : " · mahtuu budjettiin") : ""}</small>`
        : item.price === "Katso hinta" && item.web ? `<a href="${item.web}" target="_blank" rel="noopener noreferrer" aria-label="Katso hinta tapahtuman sivulta (avautuu uuteen välilehteen)">Katso hinta tapahtuman sivulta ↗</a>`
        : `<span>${item.price}</span>`;
      // Tapahtuman alkuperäinen hintateksti ehtoineen (esim. "+ jäsenmaksu 20 eur").
      const priceRaw = (item.priceRaw && item.priceRaw !== item.price ? `<small class="price-raw" data-notr>${item.priceRaw}</small>` : "")
        + (item.course ? `<small class="price-raw">Harrastusryhmä: tarkista ilmoittautuminen ja hinta järjestäjältä.</small>${item.web ? `<a href="${item.web}" target="_blank" rel="noopener noreferrer" aria-label="Tapahtuman sivu (avautuu uuteen välilehteen)">Tapahtuman sivu ↗</a>` : ""}` : "");
      // Kohteen tai tapahtuman oma sivu näkyy painikkeena, joten samaa osoitetta ei toisteta lähteissä.
      const links = item.src.filter(key => SOURCES[key][1] !== item.web).map(key => `<li><a href="${SOURCES[key][1]}" target="_blank" rel="noopener noreferrer">${SOURCES[key][0]} ↗</a></li>`).join("");
      const webLabel = item.ev ? "Tapahtuman sivu" : "Kohteen sivu";
      const extLinks = [
        item.ev ? "" : `<a class="cta ghost" data-track="google-arviot" href="${googleUrl(item)}" target="_blank" rel="noopener noreferrer" aria-label="Arviot Google Mapsissa (avautuu uuteen välilehteen)">Arviot Google Mapsissa ↗</a>`,
        item.web ? `<a class="cta ghost" data-track="kohteen-sivu" href="${item.web}" target="_blank" rel="noopener noreferrer" aria-label="${webLabel} (avautuu uuteen välilehteen)">${webLabel} ↗</a>` : ""
      ].join("");
      const price = priceBadge(item).replace('class="badge price', 'class="price');
      $('[data-modal="detail"]').innerHTML = `
        <div class="detail-top"><button class="back-btn" type="button" data-action="dismiss">${ico("chevron-left")}Takaisin</button><button class="close-x" type="button" data-action="dismiss" aria-label="Sulje kohteen tiedot">${ico("x")}</button></div>
        <div class="detail-scroll">
          <div class="dtop" style="--c:${CAT[item.cat].color}" data-dismiss>
            ${itemSquare(item)}${price}
            <span class="grabber" aria-hidden="true"></span>
            <button class="close-x art-close" type="button" data-action="dismiss" aria-label="Sulje kohteen tiedot" data-first>${ico("x")}</button>
          </div>
          <div class="detail-body">
            <h2 id="detail-title" tabindex="-1" data-notr>${item.name}</h2>
            <p class="meta" data-notr>${item.area}</p>${item.why ? `<p class="meta why-d" data-notr>💎 ${lx(item.why, item.why_en || item.why)}</p>` : ""}${item.liveEvent ? "" : `<p class="meta" data-notr>${item.subdistrict && item.subdistrict !== item.district ? `${item.subdistrict}, ` : ""}${item.district ? `${item.district}, ` : ""}${itemCity(item)}</p>`}
            ${st ? `<span class="status ${st.tone}" data-st="${item.id}">${statusInner(st)}</span>` : ""}${snowLine(item) ? `<p class="fine" style="padding:0;margin-top:.3rem">${snowLine(item)}</p>` : ""}
            ${item.hours ? `<p class="ev-range" data-notr>🕒 ${item.hours}</p>` : ""}
            ${item.program ? `<p class="ev-range"><span aria-hidden="true">🗓️ </span>Ohjelma: <a href="${item.program[1]}" target="_blank" rel="noopener noreferrer" data-notr>${item.program[0]} ↗</a></p><p class="ev-range note-row"><span aria-hidden="true">ℹ️ </span>Tapahtumat eivät päivity sovellukseen automaattisesti.</p>` : ""}
            ${notesHTML(item.notes)}${lunchNote(item)}${holidayNote(item)}
            ${hoursSrcLine(item)}
            ${longClosed(item) && item.open && item.open.text ? `<p class="ev-range"><span aria-hidden="true">ℹ️ </span>${item.open.text}</p>` : ""}
            ${(!st || st.check) && item.web ? `<a class="hours-link" href="${item.web}" target="_blank" rel="noopener noreferrer" aria-label="Tarkista aukiolo (avautuu uuteen välilehteen)">🕒 Tarkista aukiolo ↗</a>` : ""}
            ${evRange(item) ? `<p class="ev-range">🗓️ ${evRange(item)}</p>` : ""}
            ${newlyOpened(item) ? `<span class="status ok" style="margin-left:.4rem">🆕 ${item.live ? "Avattu" : "Kausi alkoi"} ${fmtDay(newlyOpened(item))}</span>` : ""}
            ${item.blurb ? `<p class="blurb" data-notr>${item.blurb}</p>` : ""}${staffedHTML(item)}
            ${isEN() ? `<p class="en-note" data-notr>ℹ️ In this prototype, place descriptions and details are in Finnish. Key labels are translated.</p>` : ""}
            <div class="info-grid">
              <div class="fact"><b>${inRegion(item) ? "MATKA" : "KAUPUNKI"}</b><span>${inRegion(item) ? `${travel(item.dist)} · ${fmtDist(item.dist)}` : CITIES[item.city].label}</span></div>
              ${item.price == null ? "" : `<div class="fact"><b>HINTA</b>${priceFact}${priceRaw}</div>`}
            </div>
            <div class="tags">${tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
            ${ageBlock(item)}
            ${howtoBlock(item)}
            ${item.price != null && item.price !== 0 ? `<button class="linkrow" type="button" data-action="tickets" data-id="${id}"><span>🎟️ Liput ja hinnat</span>${ico("chevron-right")}</button>` : ""}
            ${poolBlock(item)}
            ${sportBlock(item)}
            ${hubBlock(item)}
            ${boatBlock(item)}
            ${starsBlock(item)}
            ${fireBlock(item)}
            ${waterBlock(item)}
            ${eventsHereBlock(item)}
            ${links ? `<ul class="sources" aria-label="Lähteet">${links}</ul>` : ""}
            ${checkedLine(item)}
          </div>
        </div>
        <div class="cta-bar">
          ${extLinks ? `<div class="cta-links">${extLinks}</div>` : ""}
          <button class="cta ghost" type="button" data-action="toggle-save" data-id="${id}" aria-pressed="${saved}">${ico("heart")}<span class="lbl">${saved ? "Tallennettu" : "Tallenna"}</span></button>
          <a class="cta primary" data-track="reitti" href="${routeUrl(item)}" target="_blank" rel="noopener noreferrer" aria-label="Reitti: ${item.name}, Google Mapsissa (avautuu uuteen välilehteen)">${ico("navigation")}Reitti</a>
          <button class="cta ghost" type="button" data-action="share" data-id="${id}">${ico("share")}Jaa</button>
        </div>
        <div class="pane" id="pane" hidden></div>`;
      $('[data-modal="detail"]').setAttribute("aria-labelledby", "detail-title");
      $('[data-modal="detail"]').removeAttribute("aria-label");
      S.detailId = id;
      if (item.cat === "beach" && Date.now() - WATER.at > 3e5) loadWater();
      // Jo auki oleva kohdekortti vaihtaa vain sisältönsä (ei uutta historiamerkintää eikä listan välähdystä).
      if (layers[layers.length - 1] === "detail") {
        if (document.activeElement && document.activeElement.closest(".pin, .card")) lastFocus = document.activeElement;
        history.replaceState({ d: layers.length }, "", itemHash(id));
      } else showModal("detail", itemHash(id));
      applyDetailMode();
      if (isWide()) { select(id); $("#detail-title").focus(); }
    }
    // Avattu kohde osoitteessa (#kohde=<id>): suora linkki ja jakaminen.
    const itemHash = id => `#kohde=${encodeURIComponent(id)}`;
    const itemUrl = id => `${SITE_URL || location.href.split("#")[0]}${itemHash(id)}`;
    // Leveässä näkymässä kohdetiedot ovat vasemmassa sarakkeessa (kartta käytettävissä), kapeassa koko ruudun ikkunana.
    const LEFT_VIEWS = ["find", "saved", "profile"];
    const colMode = () => isWide() && layers.includes("detail");
    function applyDetailMode() {
      const open = layers.includes("detail"), col = open && isWide();
      const modal = $('[data-modal="detail"]');
      $("#overlay").classList.toggle("col", col);
      modal.setAttribute("role", col ? "region" : "dialog");
      if (col) modal.removeAttribute("aria-modal"); else modal.setAttribute("aria-modal", "true");
      if (!open) return;
      $("#views").inert = !col;
      $("#tabbar").inert = true;
      LEFT_VIEWS.forEach(name => { $(`#view-${name}`).inert = col; });
    }
    // Reittiohje Google Mapsissa: määränpää kohteen koordinaateilla, kulkutapa travelMode-arvion mukaan. Lähtöpaikkaa ei
    // lähetetä (oma sijainti pysyy selaimessa), joten Google Maps käyttää omaa sijaintiaan tai kysyy lähtöpaikan.
    // Toisen kaupungin kohteessa kulkutapaa ei anneta, koska matka-arvio lasketaan nykyisestä lähtöpaikasta.
    const ROUTE_MODE = { walk: "walking", bus: "transit", car: "driving" };
    const routeUrl = item => `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}${inRegion(item) ? `&travelmode=${ROUTE_MODE[travelMode(item.dist)]}` : ""}`;
    // Tarkistuspäivä (checked) ja lähde: palvelukartan yksikkö (unitId) tai OpenStreetMap-kohde (osmId).
    function checkedLine(item) {
      if (!item.checked) return "";
      const [y, m, d] = item.checked.split("-").map(Number);
      const src = item.unitId ? ["Palvelukartta", `https://palvelukartta.hel.fi/fi/unit/${item.unitId}`]
        : item.osmId ? ["OpenStreetMap", `https://www.openstreetmap.org/${item.osmId}`] : null;
      // Yli 12 kuukautta vanha tarkistus: varoitus tarkistuspäivän vieressä.
      const stale = new Date() > new Date(y + 1, m - 1, d, 23, 59, 59);
      return `<p class="fine checked-line">✓ Tiedot tarkistettu ${d}.${m}.${y}${stale ? `<span class="stale"> · <strong>Tiedot voivat olla vanhentuneita</strong></span>` : ""}${src ? ` · <a href="${src[1]}" target="_blank" rel="noopener noreferrer" aria-label="Lähde: ${src[0]} (avautuu uuteen välilehteen)">${src[0]} ↗</a>` : ""}</p>`;
    }
    function openTickets(id) {
      const item = withDist(ITEMS).find(entry => entry.id === id);
      const links = item.src.map(key => `<li><a href="${SOURCES[key][1]}" target="_blank" rel="noopener noreferrer">${SOURCES[key][0]} ↗</a></li>`).join("");
      const cost = familyCost(item);
      const fam = S.family;
      let body;
      if (cost && fam.on) {
        const rows = cost.deal
          ? `<li><span>${cost.deal.label}<small>Edullisempi kuin erilliset liput (${fmtEur(cost.separate)})</small></span><span>${fmtEur(cost.deal.p)}</span></li>`
            + cost.lines.filter(([, value]) => value === 0).map(([label]) => `<li><span>${label}</span><span>0 €</span></li>`).join("")
          : cost.lines.map(([label, value]) => `<li><span>${label}</span><span>${fmtEur(value)}</span></li>`).join("");
        const budget = !fam.budget ? ""
          : cost.total <= fam.budget ? `<p class="budget-note ok">✓ Mahtuu budjettiin (${fmtEur(fam.budget)})</p>`
          : `<p class="budget-note over">Ylittää budjetin ${fmtEur(Math.round((cost.total - fam.budget) * 100) / 100)} (budjetti ${fmtEur(fam.budget)})</p>`;
        body = `<p class="meta">${item.name} · koko perhe</p><p class="big-num">${cost.fee.guess ? "n. " : ""}${fmtEur(cost.total)}</p><ul class="cost-lines" aria-label="Hinnan erittely">${rows}</ul>${budget}`;
      } else {
        body = `<p class="meta">${item.name}</p><p class="big-num">${item.price}</p>${cost ? `<p class="meta" style="margin-top:.6rem">💡 Lisää perheesi kohdassa Profiili → Perhe ja budjetti, niin näet koko perheen hinnan.</p>` : ""}`;
      }
      const note = cost && cost.fee.checked ? `Hinnat: ${cost.fee.checked}. Tarkista alennukset ja muutokset lähteestä.`
        : cost && cost.fee.guess ? "Arvio: sama hinta kaikille yli 2-vuotiaille. Tarkista lasten hinnat lähteestä."
        : "Hinta kohteen tiedoista. Tarkista ajantasaiset liput ja alennukset lähteestä.";
      showPane("Liput ja hinnat", `
        ${body}
        <p class="meta" style="margin-top:.75rem">${note}</p>
        ${links ? `<ul class="sources" aria-label="Lähteet">${links}</ul>` : ""}`,
        item.web ? `<a class="cta primary" style="grid-column:1 / -1" href="${item.web}" target="_blank" rel="noopener noreferrer" aria-label="Kohteen sivu (avautuu uuteen välilehteen)">Kohteen sivu ↗</a>` : "");
    }

    /* ---------- Profiilin alasivut ---------- */
    let confirmClear = false;
    function subContent(name) {
      if (name === "settings") {
        return { title: "Asetukset", html: `
          <button class="btn danger" type="button" data-action="clear-saved" id="clear-saved">Tyhjennä tallennetut (${S.saved.size})</button>` };
      }
      if (name === "holidays" || name === "culture") {
        const h = HOLIDAYS[S.city], list = holidayEntries();
        const everyday = CULTURE.find(c => c.key === "everyday");
        const srcLinks = h.src.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join("");
        return { title: lx("Lomat ja juhlapyhät", "Holidays & traditions"), html: `<div data-notr>
          <p>${lx(`Koululomat ${city().in}, juhlapyhät ja perinteet seuraavat 12 kuukautta. Avaa merkintä, niin näet, mitä silloin tehdään ja mitä tekemistä on lähellä.`, `School holidays in ${city().label}, public holidays and traditions for the next 12 months. Open an entry to see what Finns do and what there is to do nearby.`)}</p>
          ${list.map(e => holEntryHTML(e, list)).join("")}
          ${everyday ? `<details class="hol-entry" id="hol-everyday"><summary><span class="he-e" aria-hidden="true">${everyday.emoji}</span><span class="he-t"><strong>${lx(everyday.fi, everyday.en)}</strong><small>${lx("Ympäri vuoden", "All year round")}</small></span></summary><div class="he-body"><p>${lx(...everyday.text)}</p><p class="kids">👨‍👩‍👧 ${lx(...everyday.kids)}</p>${cultSrcHTML(everyday)}</div></details>` : ""}
          ${h.missing ? `<p class="fine" style="padding-left:.25rem">${h.missing}</p>` : ""}
          <h3 style="margin-top:1.4rem">${lx("Loma-aikojen lähteet", "Sources for holiday dates")}</h3>
          <ul class="sources">${srcLinks}</ul>
          <p class="fine" style="padding-left:.25rem">${lx("Lukiot, esiopetus ja yksittäiset koulut voivat poiketa näistä. Kesäloma alkaa lukuvuoden viimeisen koulupäivän jälkeen.", "Upper secondary schools, pre-school and individual schools may differ. Summer holiday starts after the last school day.")}</p></div>` };
      }
      if (name === "family") {
        const f = S.family;
        const stepper = (label, value, minus, plus, minOff, maxOff) => `<div class="stepper" role="group" aria-label="${label}">
          <button type="button" data-action="fam" data-v="${minus}" aria-label="${label}: vähemmän" ${minOff ? "disabled" : ""}>−</button>
          <output aria-live="polite">${value}</output>
          <button type="button" data-action="fam" data-v="${plus}" aria-label="${label}: enemmän" ${maxOff ? "disabled" : ""}>+</button></div>`;
        const groups = famGroups();
        const kids = groups.map(g => { const n = f.counts[g.id] || 1, label = g.id === AGE_TEEN.id ? "13+ v" : g.ages; return `<div class="fam-row"><span>${label}</span>${stepper(`Lapsia, ${label}`, n, `cnt-:${g.id}`, `cnt+:${g.id}`, n <= 1, n >= 6)}</div>`; }).join("");
        const chips = `<div class="ages" role="group" aria-label="Lasten iät">${AGE_CHOICES.map(g => `<button class="age-btn" type="button" data-action="toggle-age" data-v="${g.id}" aria-pressed="${S.ages.has(g.id)}">${g.id === AGE_TEEN.id ? g.label : g.ages}</button>`).join("")}</div>`;
        return { title: "Perhe ja budjetti", html: `
          <p>Kerro, keitä on lähdössä, niin kohteissa näkyy koko perheen hinta. Lasten iät ovat samat kuin Lasten iät -valinnassa: ne rajaavat myös, mitkä kohteet sopivat. Budjetti ei rajaa tuloksia, ellet valitse sitä suodattimeksi.</p>
          <section class="panel" style="margin:.9rem 0 0"><h2>Lasten iät</h2>${chips}</section>
          <section class="panel" style="margin:.9rem 0 0"><h2>Keitä lähtee?</h2>
            <div class="fam-row"><span>Aikuiset</span>${stepper("Aikuisten määrä", f.adults, "adult-", "adult+", f.adults <= 1, f.adults >= 6)}</div>
            ${kids || `<p class="fine" style="padding:.4rem 1.25rem 0">Valitse lasten iät yltä, niin voit asettaa lasten määrän.</p>`}
          </section>
          <section class="panel" style="margin:.9rem 0 0"><h2>Budjetti kerralla</h2>
            <div class="pill-row" role="group" aria-label="Budjetti">${BUDGETS.map(b => `<button class="chip" type="button" data-action="fam-budget" data-v="${b}" aria-pressed="${f.budget === b}">${b ? `${b} €` : "Ei rajaa"}</button>`).join("")}</div>
          </section>
          <p class="fine" style="padding-left:.25rem">Hinta lasketaan ikäryhmän mukaan (esim. alle 7-vuotiaat usein ilmaiseksi), joten ikärajan kohdalla se on arvio. Osa hinnoista on arvioita myös silloin, kun lasten hintoja ei ole kerrottu.</p>
          ${f.on ? `<button class="btn ghost" type="button" data-action="fam-clear" style="margin-top:.75rem">Poista perheen tiedot</button>` : ""}` };
      }
      if (name === "theme") {
        const pref = themePref();
        return { title: "Ulkoasu", html: THEMES.map(([v, label]) => `<button class="radio" type="button" role="radio" data-action="set-theme" data-v="${v}" aria-checked="${pref === v}"><span>${label}</span><span aria-hidden="true">${pref === v ? "✓" : ""}</span></button>`).join("") };
      }
      if (name === "language") {
        return { title: lx("Kieli", "Language"), html: LANGS.map(l => `<button class="radio" type="button" role="radio" data-action="set-lang" data-v="${l}" aria-checked="${S.lang === l}" data-notr><span>${l}</span><span aria-hidden="true">${S.lang === l ? "✓" : ""}</span></button>`).join("") + `<p class="fine" style="padding-left:.25rem" data-notr>${lx("English kääntää käyttöliittymän, ideaohjeet sekä juhlat ja perinteet. Kohteiden kuvaukset ovat suomeksi.", "English translates the interface, idea guides and Finnish traditions. Place descriptions are in Finnish.")}</p>` };
      }
      if (name === "privacy") {
        // GoatCounter mainitaan, kun koodi on asetettu (GOATCOUNTER_CODE).
        const gc = GOATCOUNTER_CODE ? `<p>Sivulla ei ole kirjautumista eikä evästeitä, eikä se kerää henkilötietoja. Käyttöä lasketaan GoatCounterilla ilman evästeitä ja henkilötietoja.</p><h3 style="margin-top:1.1rem">Käyttötilastot</h3><p>Laskemme sivulataukset ja klikatut toiminnot: esimerkiksi valitun kategorian, idean, ikäryhmän ja aikavälilehden, avatun kohteen sekä reitti-, jako- ja tallennuspainikkeet. Emme laske hakukenttään kirjoitettua tekstiä, sijaintia, perheen tietoja emmekä lasten tarkkoja ikiä. Tilastot ovat koosteita, eikä yksittäistä kävijää tunnisteta. Jos mainosesto estää laskennan, sivu toimii silti normaalisti.</p>`
          : `<p>Sivu ei kerää käyttäjätietoja, eikä sillä ole kirjautumista, analytiikkaa tai evästeitä.</p>`;
        return { title: "Tietosuoja", html: `${gc}
          <h3 style="margin-top:1.1rem">Sijainti</h3><p>Jos valitset "Käytä sijaintiani", selain kysyy luvan paikannukseen. Sijaintia käytetään vain selaimessa etäisyyksien laskemiseen ja lähimmän kaupungin valintaan. Sitä ei lähetetä minnekään eikä tallenneta: muistiin jää vain tieto, että valitsit oman sijainnin, ja seuraavalla käynnillä selain kysyy sijainnin uudelleen.</p>
          <h3 style="margin-top:1.1rem">Tähän selaimeen tallennetut tiedot</h3><p>Tallennetut kohteet, lasten iät, perheen koko ja budjetti, kaupunki ja lähtöpaikka, hakusäde, Rattaat-valinta, kieli ja ulkoasu säilyvät vain tämän selaimen muistissa (localStorage). Voit poistaa perheen tiedot Asetuksista ja kaikki tiedot tyhjentämällä sivuston tiedot selaimesta.</p>
          <h3 style="margin-top:1.1rem">Palvelut, joista sivu hakee tietoa</h3><p>Sivu hakee tietoa suoraan näistä avoimista palveluista. Pyynnöissä ei ole sijaintiasi eikä muita tietojasi, mutta palvelin näkee tavalliseen tapaan IP-osoitteesi.</p>
          <ul class="sources">
            <li>Tapahtumat: Helsingin ja Espoon Linked Events -rajapinnat (api.hel.fi, api.espoo.fi)</li>
            <li>Sää: Open-Meteo (api.open-meteo.com), kaupunkien keskipisteille</li>
            <li>Latujen ja luistelupaikkojen kunto: Helsingin palvelukartan rajapinta (api.hel.fi/servicemap)</li>
            <li>Veden lämpötila: UiRaS (iot.fvh.fi)</li>
            <li>Karttapohja: OpenFreeMap (tiles.openfreemap.org), kun avaat kartan</li>
            <li>Karttakirjasto: MapLibre GL JS (unpkg.com)</li>
            ${GOATCOUNTER_CODE ? `<li data-notr>${lx(`Käyttötilastot: GoatCounter (gc.zgo.at, ${GOATCOUNTER_CODE}.goatcounter.com)`, `Usage statistics: GoatCounter (gc.zgo.at, ${GOATCOUNTER_CODE}.goatcounter.com)`)}</li>` : ""}
          </ul>
          <p>Aukioloajat luetaan sivun omasta tiedostosta (data/hours.json).</p>
          ${FEEDBACK_URL ? `<h3 style="margin-top:1.1rem" data-notr>${lx("Palaute", "Feedback")}</h3><p data-notr>${lx("Palautelomake on Google Formsissa. Kaikki kysymykset ovat vapaaehtoisia, eikä lomake kerää sähköpostiosoitetta, ellet itse kirjoita sitä.", "The feedback form is on Google Forms. All questions are optional, and the form does not collect your email address unless you type it in yourself.")}</p><p data-notr><a href="${FEEDBACK_URL}" target="_blank" rel="noopener noreferrer" aria-label="${lx("Palautelomake", "Feedback form")} (${NEW_TAB()})">${lx("Palautelomake", "Feedback form")} ↗</a></p>` : ""}` };
      }
      if (name === "sources") {
        // Lähteet-sivu kootaan datasta: kaupungin lista = CITIES[id].sources + kaupungin kohteiden src-avaimet. Jokainen osoite
        // näkyy sivulla kerran: kiinteät osiot (FIXED) ensin, usean kaupungin yhteiset omana osionaan, sitten kaupungit.
        const list = entries => entries.length ? `<ul class="sources">${entries.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join("")}</ul>` : "";
        const urlKey = url => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").toLowerCase();
        const FIXED = {
          ids: [["Palvelukartta, Helsingin kaupunki (CC BY 4.0)", "https://palvelukartta.hel.fi/"], ["Palvelukartan rajapinta", "https://api.hel.fi/servicemap/v2/"], ["OpenStreetMap (© OpenStreetMapin tekijät, ODbL)", "https://www.openstreetmap.org/copyright"]],
          hours: [["Hauki, Helsingin kaupunki (CC BY 4.0)", "https://hauki.api.hel.fi/"], ["OpenStreetMap opening_hours (ODbL)", "https://wiki.openstreetmap.org/wiki/Key:opening_hours"]],
          events: [["Helsinki: Linked Events", "https://api.hel.fi/linkedevents/v1/"], ["Espoo: Linked Events", "https://api.espoo.fi/events/v1/"], ["Vantaa: tapahtumakalenteri (tilannekuva 6.12.2026)", "https://tapahtumat.vantaa.fi/"]],
          holidays: Object.values(HOLIDAYS).flatMap(h => h.src),
          water: [["UiRaS (Helsingin rannat)", "https://uiras.fvh.io/"]],
          map: [["OpenFreeMap", "https://openfreemap.org/"], ["MapLibre GL JS", "https://maplibre.org/"]],
          icons: [["Lucide-kuvakkeet (ISC-lisenssi)", "https://lucide.dev/license"]]
        };
        const seen = new Set();
        const fresh = entries => entries.filter(([, url]) => !seen.has(urlKey(url)) && seen.add(urlKey(url)));
        const fixed = Object.fromEntries(Object.entries(FIXED).map(([k, entries]) => [k, fresh(entries)]));
        const cityEntries = id => [...new Set([...CITIES[id].sources, ...ITEMS.filter(i => i.city === id && !i.liveEvent).flatMap(i => i.src || [])])]
          .filter(key => SOURCES[key] && !key.startsWith("le-")).map(key => SOURCES[key]);
        const orgEntries = id => HOLIDAY_ORGS[id].map(orgEntry).filter(Boolean).flatMap(o => o.links);
        const cityOfUrl = {};
        Object.keys(CITIES).forEach(id => [...cityEntries(id), ...orgEntries(id)].forEach(([, url]) => (cityOfUrl[urlKey(url)] ||= new Set()).add(id)));
        const shared = fresh(Object.keys(CITIES).flatMap(id => [...cityEntries(id), ...orgEntries(id)]).filter(([, url]) => cityOfUrl[urlKey(url)].size > 1));
        const perCity = Object.entries(CITIES).map(([id, c]) => {
          const own = fresh(cityEntries(id)), orgs = fresh(orgEntries(id));
          return `<h3 style="margin-top:1.1rem">${c.label}</h3>${list(own)}${orgs.length ? `<p class="fine" style="padding:0;margin-top:.6rem">Lomaohjelmat aiempina vuosina</p>${list(orgs)}` : ""}`;
        }).join("");
        const sharedHtml = shared.length ? `<h3 style="margin-top:1.1rem">Useamman kaupungin lähteet</h3>${list(shared)}` : "";
        return { title: "Lähteet", html: `<p>Nämä sivustot ovat palvelun tietolähteitä ja tarkistuspaikkoja. Tapahtumat haetaan suoraan Helsingin ja Espoon tapahtumarajapinnoista. Vantaan tapahtumakalenterista on mukana tilannekuva 6.12.2026, joka ei päivity itsestään. Aukioloajat ja hinnat voivat muuttua, joten tarkista ne aina lähteestä.</p>${sharedHtml}${perCity}<h3 style="margin-top:1.1rem">Kohteiden tunnisteet ja osoitteet</h3><p class="fine" style="padding:0">Kohteiden tunnisteet, osoitteet ja nettisivut on tarkistettu 6.12.2026 näistä avoimista lähteistä.</p>${list(fixed.ids)}<h3 style="margin-top:1.1rem">Aukioloajat</h3><p class="fine" style="padding:0">${HOURS.status === "ok" ? `Aukiolot haettu ${HOURS.fetched.getDate()}.${HOURS.fetched.getMonth() + 1}.${HOURS.fetched.getFullYear()}: Haukista päiväkohtaisesti kahdeksi viikoksi ja OpenStreetMapista, jos merkintä on yksiselitteinen viikkoaikataulu.` : HOURS.status === "stale" ? "Aukiolotiedosto on yli 10 päivää vanha, joten sitä ei käytetä. Tarkista aukiolo kohteen sivulta." : "Aukiolotiedostoa ei saatu ladattua. Tarkista aukiolo kohteen sivulta."}</p>${HOURS.status === "ok" && Date.now() - HOURS.fetched > HOURS_LATE ? `<p class="fine hours-late" style="padding:0;margin-top:.4rem">⚠️ Aukiolojen päivitys on myöhässä: tiedot on haettu ${Math.floor((Date.now() - HOURS.fetched) / 864e5)} päivää sitten.</p>` : ""}${list(fixed.hours)}<h3 style="margin-top:1.1rem">Tapahtumat</h3>${list(fixed.events)}<h3 style="margin-top:1.1rem">Koululomat</h3>${list(fixed.holidays)}<h3 style="margin-top:1.1rem">Veden lämpötila</h3>${list(fixed.water)}<h3 style="margin-top:1.1rem">Kartta</h3><p class="fine" style="padding:0;margin-top:.4rem" data-notr>${lx("Karttapohja ladataan OpenFreeMapin palvelimelta. Aineisto © OpenStreetMapin tekijät. Ei evästeitä.", "The base map is loaded from OpenFreeMap's server. Data © OpenStreetMap contributors. No cookies.")}</p>${list(fixed.map)}<h3 style="margin-top:1.1rem">Kuvakkeet</h3>${list(fixed.icons)}` };
      }
      return { title: "", html: "" };
    }
    const cultSrcHTML = c => c && c.src.length ? `<p class="g-src">${c.src.map(key => `<a href="${CULT_SRC[key][1]}" target="_blank" rel="noopener noreferrer">${CULT_SRC[key][0]} ↗</a>`).join(" · ")}</p>` : "";
    // Supistettu merkintä: emoji, nimi, päivä tai aikaväli ja montako päivää on jäljellä.
    function holEntryHTML(e, list) {
      const kinds = e.kinds.map(k => lx(...HOL_KIND[k])).join(lx(" ja ", " and ")).toLowerCase();
      return `<details class="hol-entry ${holOngoing(e) ? "is-now" : ""}" id="hol-${e.key}" data-hol="${e.key}" ${holOngoing(e) && !e.season ? "open" : ""}><summary><span class="he-e" aria-hidden="true">${e.emoji}</span><span class="he-t"><strong>${lx(e.fi, e.en)}</strong><small>${holWhen(e)} · ${kinds}</small></span><span class="he-d">${holLeft(e)}</span></summary><div class="he-body">${holBodyHTML(e, list)}</div></details>`;
    }
    const escH = t => String(t).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
    const NEW_TAB = () => lx("avautuu uuteen välilehteen", "opens in a new tab");
    // Englanniksi yhden lauseen selitys siitä, millainen päivä on kyseessä.
    function holKindNote(e) {
      if (!isEN()) return "";
      if (e.kinds.includes("loma")) return "School holiday: comprehensive schools are closed, and many families travel or take time off.";
      if (e.kinds.includes("pyha")) return e.parts.some(p => p.kind === "pyha" && /aatto$/.test(p.fi))
        ? "Not an official public holiday, but most people have the day off and shops close early."
        : "A public holiday: many shops and places are closed or keep shorter hours.";
      if (e.kinds.includes("liputus")) return "A flag day, not a day off. It is always a Sunday, so shops keep their usual Sunday hours.";
      return "A tradition, not a day off: schools and shops are open as usual.";
    }
    // Idean tai kategorian ("cat:pool") kolme lähintä kohdetta hakualueelta.
    function holRefItems(ref) {
      const cat = ref.startsWith("cat:") && ref.slice(4), idea = !cat && ideaOf(ref);
      if (idea && idea.anywhere) return [];
      return withDist(ITEMS.filter(i => !i.liveEvent && i.cat !== "events" && inRegion(i) && (cat ? i.cat === cat : idea.match(i)))).sort((a, b) => a.dist - b.dist).slice(0, 3);
    }
    const holRefLabel = ref => { const cat = ref.startsWith("cat:") && CAT[ref.slice(4)], label = cat ? plain(cat.label) : ideaOf(ref).label; return [cat ? cat.emoji : ideaOf(ref).emoji, lx(label, trEN(label))]; };
    // Merkinnän perinteet: saman päivän omat perinteet (esim. Pyhäinpäivä ja Kekri), muuten merkinnän pääperinne.
    // Perinteen tapahtumahaku vain sen omalle merkinnälle; aukiolot ja aiemmat tapahtumat myös saman viikon pyhille
    // (pääsiäinen → pitkäperjantai ja 2. pääsiäispäivä, ei helatorstai).
    const cultOwn = (e, c) => e.parts.some(p => p.own && p.cult === c);
    const cultNear = (e, c) => cultOwn(e, c) || (!!c.date && Math.abs(e.from - c.date(e.from.getFullYear())) <= 9 * 864e5);
    function holCults(e) {
      const own = [...new Set(e.parts.filter(p => p.own && p.cult).map(p => p.cult))];
      return own.length ? own : e.cult ? [e.cult] : [];
    }
    // Vakiintuneet tapahtumat (past): { pks: [[nimi, kuvaus, [linkin teksti, url]]] }. Päivät vaihtelevat vuosittain.
    // hours = pyhien aukiolot tekstinä, places = sovelluksen kohteet, joihin linkitetään (näkyvät, jos ne ovat valitulla alueella).
    function cultHoursHTML(c) {
      if (!c.hours) return "";
      const items = withDist((c.places || []).map(id => ITEMS.find(i => i.id === id)).filter(i => i && inRegion(i)));
      const rows = items.map(i => `<button class="he-row" type="button" data-action="open-item" data-id="${i.id}"><span aria-hidden="true">${CAT[i.cat].emoji}</span><span><strong>${i.name}</strong><small>${i.area ? `${i.area} · ` : ""}${fmtDist(i.dist)}</small></span></button>`).join("");
      return `<h4>${lx("Pyhien aukiolot", "Opening over the holidays")}</h4><ul class="hol-hours">${c.hours.map(h => `<li>${lx(...h)}</li>`).join("")}</ul>${rows}`;
    }
    function cultPastHTML(c) {
      const rows = (c.past && c.past[regionOf(S.city)]) || [];
      if (!rows.length) return "";
      const note = c.pastNote || ["Tarkista tämän vuoden päivät ja ohjelma järjestäjältä.", "Check this year's dates and programme with the organiser."];
      return `<h4>${lx("Aiempina vuosina järjestetty", "Held in previous years")}</h4><ul class="org-list">${rows.map(([who, what, link]) => `<li><strong>${who}</strong><p>${lx(...what)}</p>${link ? `<a href="${link[1]}" target="_blank" rel="noopener noreferrer" aria-label="${link[0]} (${NEW_TAB()})">${link[0]} ↗</a>` : ""}</li>`).join("")}</ul><p class="fine">${lx(...note)}</p>`;
    }
    function holIdeasHTML(e) {
      const refs = e.ideas || [...new Set(holCults(e).flatMap(c => c.ideas || []))];
      return refs.filter(ref => ref.startsWith("cat:") ? CAT[ref.slice(4)] : ideaOf(ref)).map(ref => {
        const [emoji, label] = holRefLabel(ref), idea = !ref.startsWith("cat:") && ideaOf(ref), items = holRefItems(ref);
        const rows = items.map(i => `<button class="he-row" type="button" data-action="open-item" data-id="${i.id}"><span aria-hidden="true">${CAT[i.cat].emoji}</span><span><strong>${i.name}</strong><small>${i.area ? `${i.area} · ` : ""}${fmtDist(i.dist)}</small></span></button>`).join("");
        const where = idea && idea.anywhere && idea.where ? `<p class="fine">${lx(...idea.where)}</p>` : "";
        return `<div class="he-idea"><p class="he-idea-t"><span aria-hidden="true">${emoji}</span> ${label}</p>${where}${rows}<button class="he-pick" type="button" data-action="hol-pick" data-v="${ref}">${lx(`Näytä Löydä-välilehdellä: ${label}`, `Show in Find: ${label}`)} →</button></div>`;
      }).join("");
    }
    // Pyhäpäivinä: kolme lähintä kohdetta, joilla Haukissa on erikseen merkitty aukiolo sille päivälle.
    function holOpenHTML(e) {
      const days = [];
      for (let d = new Date(e.from); d <= e.to; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) if (isHoliday(d)) days.push(d);
      if (!days.length) return "";
      const list = days.flatMap(d => {
        const iso = isoDay(d);
        return withDist(ITEMS.filter(i => inRegion(i) && !i.liveEvent)).filter(i => { const h = stateHours(i); return h && h.days && h.days[iso] && h.days[iso].length && !holidayUnmarked(h.days, d); })
          .sort((a, b) => a.dist - b.dist).slice(0, 3).map(i => ({ i, d, r: stateHours(i).days[iso] }));
      }).slice(0, 3);
      const rows = list.map(({ i, d, r }) => `<button class="he-row" type="button" data-action="open-item" data-id="${i.id}"><span aria-hidden="true">${CAT[i.cat].emoji}</span><span><strong>${i.name}</strong><small>${days.length > 1 ? `${fmtDayW(d)} ` : ""}${lx("auki", "open")} ${r.map(([a, b]) => `${clockTxt(a)}–${clockTxt(b)}`).join(", ")} · ${fmtDist(i.dist)}</small></span></button>`).join("");
      return `<p class="he-warn">⚠️ ${lx("Moni paikka on kiinni, tarkista aukiolo.", "Many places are closed – check opening hours.")}</p>${rows ? `<p class="fine">${lx("Lähimmät, joilla on pyhän aukiolo:", "Nearest with holiday hours:")}</p>${rows}` : ""}`;
    }
    function holOrgsHTML() {
      const orgs = (HOLIDAY_ORGS[S.city] || []).map(orgEntry).filter(Boolean);
      if (!orgs.length) return "";
      return `<h4>${lx("Kuka järjestää lomaohjelmaa", "Who organises holiday programmes")}</h4><ul class="org-list">${orgs.map(({ who, what, links, notes }) => `<li><strong>${who}</strong>${what ? `<p>${what}</p>` : ""}${notes.map(n => `<p>📌 ${n.text}</p>`).join("")}${links.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} (${NEW_TAB()})">${label} ↗</a>`).join("<br>")}</li>`).join("")}</ul>`;
    }
    function holBodyHTML(e, list = []) {
      const parts = [];
      // Pelkkä pyhä, jonka perinne on jo omana merkintänään (esim. Joulupäivä → Jouluaatto · Joulu): linkki tekstin toiston sijaan.
      const home = !e.parts.some(p => p.own) && e.cult && list.find(x => x !== e && x.parts.some(p => p.own && p.cult === e.cult));
      const note = holKindNote(e);
      if (e.cult || note) {
        parts.push(`<h4>${lx("Mitä silloin tehdään", "What Finns do")}</h4>${note ? `<p>${note}</p>` : ""}`);
        if (home) parts.push(`<p><button class="he-link" type="button" data-action="open-holiday" data-v="${home.key}">${home.emoji} ${lx(home.fi, home.en)} (${holWhen(home)}) →</button></p>`);
        else if (e.cult) {
          const cults = holCults(e);
          cults.forEach(c => parts.push(`${cults.length > 1 ? `<p><strong>${c.emoji} ${lx(c.fi, c.en)}</strong></p>` : ""}<p>${lx(...c.text)}</p><p class="kids">👨‍👩‍👧 ${lx(...c.kids)}</p>`));
        }
      }
      parts.push(`<h4>${lx("Tekemistä silloin", "Things to do")}</h4><div class="he-ev" data-ev="${e.key}">${holEventsHTML(e.key)}</div>`);
      parts.push(holIdeasHTML(e));
      if (e.kinds.includes("loma")) parts.push(holOrgsHTML());
      if (e.kinds.includes("pyha")) parts.push(holOpenHTML(e));
      if (e.cult && !home) holCults(e).forEach(c => { if (cultNear(e, c)) { parts.push(cultHoursHTML(c)); parts.push(cultPastHTML(c)); } parts.push(cultSrcHTML(c)); });
      if (e.range) parts.push(`<p class="g-src">${HOLIDAYS[S.city].src.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} (${NEW_TAB()})">${label} ↗</a>`).join(" · ")}</p>`);
      return parts.join("");
    }
    // Merkinnän tapahtumat haetaan vasta, kun merkintä avataan. HOLEV[key] = { status: loading | ok | error | none, items, total }
    const HOLEV = {};
    function holEventsHTML(key) {
      const st = HOLEV[key];
      if (!st || st.status === "loading") return `<p class="fine">${lx("Haetaan tapahtumia…", "Loading events…")}</p>`;
      if (st.status === "none") return `<p class="fine">${lx("Tapahtumatietoja ei ole vielä saatavilla tälle kaupungille.", "Event listings are not available for this city yet.")}</p>`;
      if (st.status === "error") return `<p class="fine">${lx("Tapahtumia ei saatu ladattua.", "Couldn't load events.")} <button class="he-link" type="button" data-action="hol-retry" data-v="${key}">${lx("Yritä uudelleen", "Try again")}</button></p>`;
      if (!st.items.length) return `<p class="fine">${lx("Lasten tapahtumia ei ole vielä kalentereissa näille päiville.", "No children's events in the calendars for these days yet.")}</p>`;
      const rows = st.items.map(i => `<a class="he-row" href="${escH(i.web)}" target="_blank" rel="noopener noreferrer" aria-label="${escH(i.name)} (${NEW_TAB()})"><span aria-hidden="true">${i.emoji[0]}</span><span><strong>${escH(i.name)}</strong><small>${lx(i.ev.when, trEN(i.ev.when))} · ${escH(i.area)} · ${fmtDist(i.dist)}</small></span><span aria-hidden="true">↗</span></a>`).join("");
      const span = st.days ? lx(` seuraavien ${st.days} päivän ajalta`, ` in the next ${st.days} days`) : "";
      return `<p class="fine">${st.total > st.items.length ? lx(`${st.items.length} lähintä ${st.total} tapahtumasta`, `${st.items.length} nearest of ${st.total} events`) : lx(`${st.total} tapahtumaa`, `${st.total} events`)}${span}</p>${rows}`;
    }
    async function loadHolEvents(key) {
      if (HOLEV[key] && HOLEV[key].status !== "error") return;
      const e = holidayEntries().find(x => x.key === key);
      if (!e) return;
      const apis = [...new Set(regionCities().map(id => EVENT_CITY[id]).filter(Boolean))];
      const vantaa = regionOf(S.city) === regionOf("helsinki"); // Vantaan tilannekuva kuuluu pääkaupunkiseutuun (Vantaa ei ole CITIES-kaupunki)
      if (!apis.length && !vantaa) { HOLEV[key] = { status: "none" }; return paintHolEvents(key); }
      HOLEV[key] = { status: "loading" }; paintHolEvents(key);
      const now = new Date(), day0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), todayEnd = new Date(day0.getTime() + 864e5 - 1);
      // evText = perinteen tapahtumat haetaan tekstihaulla evDays päivää ennen merkintää (esim. kekri), ilman lapsiavainsanoja.
      // evEnd = haku jatkuu näin monta päivää merkinnän jälkeen (esim. pääsiäinen palmusunnuntaista 2. pääsiäispäivään).
      const tc = holCults(e).find(c => c.evText && cultOwn(e, c));
      const start = tc ? addDays(e.from, -(tc.evDays ?? 14)) : e.from;
      const from = start < day0 ? day0 : start;
      const to = tc && tc.evEnd != null ? addDays(e.from, tc.evEnd) : e.season ? new Date(Math.min(e.to, from.getTime() + 13 * 864e5)) : e.to;
      const w = `start=${isoDay(from)}&end=${isoDay(to)}`;
      const capped = EVENTS.capped.length;
      const filter = api => tc ? `text=${encodeURIComponent(tc.evText)}` : api.kw;
      const results = await Promise.allSettled(apis.map(api => fetchPages(`${api.base}/event/?${filter(api)}&${w}&super_event_type=none&include=location,keywords&sort=start_time&page_size=100`).then(json => ({ api, json }))));
      const extra = EVENTS.capped.splice(capped);
      if (apis.length && !results.some(r => r.status === "fulfilled")) { HOLEV[key] = { status: "error" }; return paintHolEvents(key); }
      const seen = new Set(), items = [];
      const push = (ev, api) => {
        if (skipEvent(ev)) return;
        const item = eventItem(ev, api, now, todayEnd);
        if (!item || !regionCities().includes(item.city) || /^internet$/i.test(item.area)) return;
        const dup = `${item.name}|${item.area}|${item.ev.when}`.toLowerCase();
        if (seen.has(ev.id) || seen.has(dup)) return;
        seen.add(ev.id); seen.add(dup); items.push(item);
      };
      results.filter(r => r.status === "fulfilled").forEach(({ value: { api, json } }) => json.data.forEach(ev => push(ev, api)));
      const stem = tc && tc.evText.toLowerCase().slice(0, 6);
      if (vantaa) VANTAA_EVENTS.filter(row => { const d = dateOf(row[2].slice(0, 10)); return d >= from && d <= to && (!stem || row[1].toLowerCase().includes(stem)); }).forEach(row => push(vantaaEvent(row), EVENT_APIS[0]));
      const near = withDist(items).sort((a, b) => a.dist - b.dist);
      HOLEV[key] = { status: "ok", items: near.slice(0, 10), total: near.length, days: e.season ? Math.round((to - from) / 864e5) + 1 : 0, capped: extra.length > 0, failed: results.filter(r => r.status === "rejected").length };
      paintHolEvents(key);
    }
    function paintHolEvents(key) {
      const el = $(`#sub-body [data-ev="${CSS.escape(key)}"]`);
      if (el) el.innerHTML = holEventsHTML(key);
    }
    // Avaa Lomat ja juhlapyhät -sivun; key = merkintä, joka avataan ja vieritetään näkyviin (tyhjä = sivun alku).
    function openHolidays(key) {
      track(key ? `lomasivu/${key}` : "lomasivu");
      go("profile"); openSub("holidays");
      const el = key && $(`#hol-${CSS.escape(key)}`);
      if (el) { el.open = true; requestAnimationFrame(() => el.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" })); }
      $$("#sub-body .hol-entry[open]").forEach(d => loadHolEvents(d.dataset.hol));
    }
    // Valitsee idean Löydä-välilehdellä.
    function pickIdea(v) {
      track(`idea/${v}`);
      S.guideMore = false; // uusi idea alkaa tiivistettynä
      S.idea = v;
      if (ideaOf(v).anywhere) { refresh(); showGuide(); return; }
      // Idean kohteet voivat olla muussa kategoriassa kuin valitussa (esim. Satutunnille Luonnossa): silloin Kaikki.
      if (S.cat !== "all" && !ideaItems(v).some(item => inCat(item, S.cat))) S.cat = "all";
      // Aika ei piilota idean kohteita (myöhemmät näkyvät listassa). Jos hakualueella ei ole yhtään idean kohdetta,
      // laajennetaan alue lähimpään, ensisijaisesti sopivaan.
      const items = ideaItems(v), nearest = items.find(item => item.tc !== "later") || items[0];
      if (nearest && !items.some(item => item.dist <= S.radius)) {
        S.radius = RADII.find(r => r >= nearest.dist) || RADII[RADII.length - 1];
        toast(`Hakualue laajennettu: ${radiusLabel(S.radius)}`);
      }
      refresh();
      showGuide();
    }
    // Idean valinnan jälkeen ohjekortti vieritetään näkymän yläosaan, jotta sen alla oleva ensimmäinen kohdekortti näkyy.
    function showGuide() {
      requestAnimationFrame(() => {
        const g = $("#idea-guide .guide");
        if (g) g.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
      });
    }
    // Käyttäjän avaama merkintä hakee tapahtumansa.
    $("#sub-body").addEventListener("toggle", ev => { const d = ev.target; if (d.open && d.dataset && d.dataset.hol) { loadHolEvents(d.dataset.hol); track(`lomasivu/${d.dataset.hol}`); } }, true);
    // Linkit, joilla on data-track (reitti, kohteen sivu, Google-arviot), lasketaan klikatessa.
    document.addEventListener("click", ev => { const a = ev.target.closest && ev.target.closest("[data-track]"); if (a) track(a.dataset.track); }, true);
    function openSub(name) {
      const sub = subContent(name);
      $("#sub-title").textContent = sub.title;
      $("#sub-body").innerHTML = sub.html;
      const page = $("#subpage");
      page.hidden = false;
      page.dataset.name = name;
      requestAnimationFrame(() => page.classList.add("open"));
      if (!layers.includes("sub")) pushLayer("sub");
      $(".back", page).focus();
    }
    // Piirtää alasivun uudelleen ja palauttaa fokuksen samaan kohtaan.
    function rerenderSub(name, focusSelector) {
      $("#sub-body").innerHTML = subContent(name).html;
      const target = focusSelector && $(focusSelector, $("#sub-body"));
      (target && !target.disabled ? target : $("#sub-body button:not([disabled])"))?.focus();
    }
    function hideSub() {
      const page = $("#subpage");
      page.classList.remove("open");
      setTimeout(() => { page.hidden = true; }, reduceMotion() ? 0 : 260);
    }

    /* ---------- Kartta ja vedettävä paneeli ---------- */
    const sheet = $("#sheet");
    let sheetState = "peek";
    function mapH() { return $("#mapwrap").clientHeight; }
    function snapTop(state) {
      const H = mapH();
      // peek: otsikko ja yksi listarivikortti; min: vain kahva ja otsikko, kartta lähes koko ruudun kokoinen.
      return state === "full" ? Math.min(150, H * 0.22) : state === "half" ? Math.round(H * 0.5) : state === "peek" ? H - 240 : H - 92;
    }
    function applySheet(state, animate = true) {
      sheetState = state;
      const H = mapH(), top = snapTop(state);
      sheet.classList.toggle("no-anim", !animate);
      sheet.style.top = `${top}px`;
      sheet.style.height = `${Math.max(0, H - top)}px`;
      sheet.dataset.state = state;
      const wrap = $("#mapwrap");
      wrap.classList.toggle("no-anim", !animate);
      $("#map-gps").classList.toggle("no-anim", !animate);
      wrap.style.setProperty("--sheet-h", `${Math.max(0, H - top)}px`);
      $("#map-gps").hidden = state === "full";
      updateMapPadding();
      const names = { min: "piilotettu", peek: "pieni", half: "keskikorkea", full: "täysi" };
      $("#grip").setAttribute("aria-label", `Lista, ${names[state]}. Napauta vaihtaaksesi korkeutta tai vedä`);
      if (S.tab === "map") renderPill(animate);
    }
    let drag = null;
    const grip = $("#grip");
    grip.addEventListener("pointerdown", event => {
      drag = { y: event.clientY, top: parseFloat(sheet.style.top), time: performance.now(), moved: false };
      grip.setPointerCapture(event.pointerId);
      sheet.classList.add("no-anim");
    });
    grip.addEventListener("pointermove", event => {
      if (!drag) return;
      const dy = event.clientY - drag.y;
      if (Math.abs(dy) > 4) drag.moved = true;
      const top = Math.min(snapTop("min"), Math.max(snapTop("full"), drag.top + dy));
      sheet.style.top = `${top}px`;
      sheet.style.height = `${mapH() - top}px`;
      const pill = $("#view-pill");
      pill.classList.add("no-anim");
      pill.style.bottom = `calc(${mapH() - top}px + .9rem)`;
      $("#mapwrap").classList.add("no-anim");
      $("#map-gps").classList.add("no-anim");
      $("#mapwrap").style.setProperty("--sheet-h", `${mapH() - top}px`);
    });
    function endDrag(event) {
      if (!drag) return;
      const dy = event.clientY - drag.y;
      const velocity = dy / Math.max(1, performance.now() - drag.time);
      const moved = drag.moved;
      drag = null;
      if (!moved) {
        applySheet(sheetState === "min" ? "peek" : sheetState === "peek" ? "half" : sheetState === "half" ? "full" : "half");
        return;
      }
      const projected = parseFloat(sheet.style.top) + velocity * 160;
      const best = ["full", "half", "peek", "min"].reduce((a, b) => Math.abs(snapTop(b) - projected) < Math.abs(snapTop(a) - projected) ? b : a);
      applySheet(best);
    }
    grip.addEventListener("pointerup", endDrag);
    grip.addEventListener("pointercancel", endDrag);
    grip.addEventListener("keydown", event => {
      if (event.key === "ArrowUp") applySheet(sheetState === "min" ? "peek" : sheetState === "peek" ? "half" : "full");
      if (event.key === "ArrowDown") applySheet(sheetState === "full" ? "half" : sheetState === "half" ? "peek" : "min");
    });

    // pan = false: vain korostus (leveän näytön kortin hiiri tai fokus), karttaa ei siirretä.
    function select(id, pan = true) {
      S.selected = id;
      if (id && !$(`#find-list [data-card="${CSS.escape(id)}"]`) && results().some(item => item.id === id)) renderResults(); // kortti ei ollut vielä listassa
      $$(".card").forEach(card => card.classList.toggle("is-sel", card.dataset.card === id));
      $$(".pin").forEach(pin => pin.classList.toggle("is-sel", pin.dataset.id === id));
      if (ML.state === "ready") syncMap(mapList); // valittu kohde omaksi nastakseen, vaikka se olisi ryhmässä
      placePinLabel();
      if (pan) revealOnMap(id);
    }

    /* ---------- Leveä näyttö: keskisarakkeen kortti korostaa nastan ---------- */
    const findList = $("#find-list");
    findList.addEventListener("mouseenter", event => {
      if (isWide() && event.target.matches?.(".card")) select(event.target.dataset.card, false);
    }, true);
    findList.addEventListener("focusin", event => {
      const card = event.target.closest(".card");
      if (isWide() && card) select(card.dataset.card, false);
    });

    /* ---------- peek-karuselli: kortti ja nasta seuraavat toisiaan ---------- */
    const sheetList = $("#sheet-list");
    function carouselCard(id) { return $(`#sheet-list [data-card="${CSS.escape(id)}"]`); }
    function scrollCarouselTo(id) {
      const card = carouselCard(id);
      if (!card) return;
      const left = sheetList.scrollLeft + card.getBoundingClientRect().left - sheetList.getBoundingClientRect().left - parseFloat(getComputedStyle(sheetList).scrollPaddingLeft || 0);
      sheetList.scrollTo({ left, behavior: reduceMotion() ? "auto" : "smooth" });
    }
    function carouselSettled() {
      if (sheetState !== "peek" || S.tab !== "map") return;
      const x = sheetList.getBoundingClientRect().left + parseFloat(getComputedStyle(sheetList).scrollPaddingLeft || 0);
      const cards = $$(".card", sheetList);
      if (!cards.length) return;
      const nearest = cards.reduce((a, b) => Math.abs(b.getBoundingClientRect().left - x) < Math.abs(a.getBoundingClientRect().left - x) ? b : a);
      if (nearest.dataset.card !== S.selected) select(nearest.dataset.card);
    }
    sheetList.addEventListener("scrollend", carouselSettled);
    if (!("onscrollend" in window)) {
      let settleTimer;
      sheetList.addEventListener("scroll", () => { clearTimeout(settleTimer); settleTimer = setTimeout(carouselSettled, 140); }, { passive: true });
    }

    /* ---------- Pyyhkäisy alas sulkee modaalit ---------- */
    let dismissDrag = null;
    document.addEventListener("pointerdown", event => {
      const zone = event.target.closest("[data-dismiss]");
      if (!zone || isWide() || event.target.closest("button, a")) return;
      const modal = zone.closest(".modal");
      if (!modal) return;
      dismissDrag = { modal, y: event.clientY, time: performance.now(), dy: 0 };
      modal.style.transition = "none";
      zone.setPointerCapture(event.pointerId);
    });
    document.addEventListener("pointermove", event => {
      if (!dismissDrag) return;
      dismissDrag.dy = Math.max(0, event.clientY - dismissDrag.y);
      dismissDrag.modal.style.transform = `translateY(${dismissDrag.dy}px)`;
    });
    function endDismissDrag() {
      if (!dismissDrag) return;
      const { modal, dy, time } = dismissDrag;
      const velocity = dy / Math.max(1, performance.now() - time);
      dismissDrag = null;
      modal.style.transition = "";
      if (dy > 110 || velocity > 0.6) dismiss(); else modal.style.transform = "";
    }
    document.addEventListener("pointerup", endDismissDrag);
    document.addEventListener("pointercancel", endDismissDrag);

    /* ---------- Tapahtumat ---------- */
    function setSaved(id) {
      if (S.saved.has(id)) S.saved.delete(id); else { S.saved.add(id); track("tallenna"); }
      persist();
      const on = S.saved.has(id);
      $$(`[data-action="toggle-save"][data-id="${id}"]`).forEach(btn => {
        btn.setAttribute("aria-pressed", String(on));
        if (btn.classList.contains("heart") && on) { btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop"); }
        const label = $(".lbl", btn);
        if (label) label.textContent = on ? "Tallennettu" : "Tallenna";
      });
      renderSaved();
      toast(on ? "Tallennettu ♥" : "Poistettu tallennetuista");
    }

    document.addEventListener("click", event => {
      const el = event.target.closest("[data-action]");
      if (!el) return;
      const { action, v, id } = el.dataset;
      switch (action) {
        case "tab": if (v === S.tab) reselect(v); else go(v); break;
        case "view": if (v !== S.tab) go(v); break;
        case "set-time": track(`aika/${v}`); S.time = v; timePickedDay = isoDay(new Date()); try { sessionStorage.setItem("pp-time", v); } catch (error) { /* ei haittaa */ } refresh(); break;
        case "retry-events": EVENTS.status = "loading"; EVENTS.failed.clear(); renderResults(); loadEvents(); break;
        case "set-cat":
          track(`kategoria/${v}`);
          S.cat = v;
          S.poolKind = null;
          if (v !== "all" && v !== "nature") S.idea = null;
          refresh(); break;
        case "open-live": S.cat = "sport"; S.poolKind = v; S.idea = null; refresh(); $("#view-find .scroll")?.scrollTo({ top: 0 }); break;
        case "toggle-later": {
          if (S.more.has("later")) S.more.delete("later"); else S.more.add("later");
          renderResults(); applyLang();
          $$('[data-action="toggle-later"]').find(btn => btn.offsetParent)?.focus();
          break;
        }
        case "toggle-more": {
          if (S.more.has(v)) S.more.delete(v); else S.more.add(v);
          renderControls();
          if (v === "specials") renderResults(); // nostot ovat tuloslistassa
          $$(`[data-action="toggle-more"][data-v="${v}"]`).find(btn => btn.offsetParent)?.focus();
          break;
        }
        case "open-themes": {
          track("teemat");
          const body = $("#themes-body");
          body.innerHTML = themesHTML(); applyLang(body);
          showModal("themes");
          body.closest(".modal").scrollTop = 0;
          if (v === "ideas") $("#themes-ideas").scrollIntoView({ block: "start" });
          break;
        }
        case "pick-theme": {
          const [type, a, b] = v.split(":");
          // Valinta tehdään vasta, kun ikkuna on sulkeutunut (popstate), jotta vieritys ja kohdistus eivät kilpaile sulkemisen kanssa.
          window.addEventListener("popstate", () => {
            if (S.tab !== "find" && S.tab !== "map") go("find"); // avattu Tallennetuista tai Profiilista
            S.query = ""; $("#q").value = ""; syncSearch();
            if (type === "idea") { S.cat = "all"; S.poolKind = null; pickIdea(a); return; }
            track(b ? `alatyyppi/${b}` : `kategoria/${a}`);
            S.cat = a; S.poolKind = b || null; S.idea = null;
            refresh(); $("#view-find .scroll")?.scrollTo({ top: 0 });
          }, { once: true });
          lastFocus = null; // kohdistus ei palaa avausnappiin, koska näkymä vaihtuu ja lista vieritetään
          dismiss();
          break;
        }
        case "set-pool": S.poolKind = S.poolKind === v ? null : v; if (S.poolKind) track(`alatyyppi/${v}`); refresh(); break;
        case "guide-more": S.guideMore = !S.guideMore; refresh(); $("#idea-guide .g-more")?.focus(); break;
        case "set-idea": {
          if (S.idea === v) { S.guideMore = false; S.idea = null; refresh(); break; }
          pickIdea(v); break;
        }
        case "fam": {
          const f = S.family;
          const [op, index] = v.split(":");
          if (op === "adult+") f.adults = Math.min(6, f.adults + 1);
          if (op === "adult-") f.adults = Math.max(1, f.adults - 1);
          if (op === "cnt+") f.counts[index] = Math.min(6, (f.counts[index] || 1) + 1);
          if (op === "cnt-") f.counts[index] = Math.max(1, (f.counts[index] || 1) - 1);
          f.on = true;
          persist(); refresh();
          rerenderSub("family", `[data-v="${v}"]`);
          break;
        }
        case "fam-budget":
          S.family.budget = Number(v); S.family.on = true;
          if (!S.family.budget) S.quick.delete("budget");
          persist(); refresh(); rerenderSub("family", `[data-action="fam-budget"][data-v="${v}"]`); break;
        case "fam-clear":
          S.family = { adults: 2, counts: {}, budget: 0, on: false }; S.quick.delete("budget");
          persist(); refresh(); rerenderSub("family"); toast("Perheen tiedot poistettu"); break;
        case "toggle-quick":
          if (S.quick.has(v)) S.quick.delete(v); else { S.quick.add(v); track(`suodatin/${v}`); }
          if (v === "indoor") S.quick.delete("outdoor");
          if (v === "outdoor") S.quick.delete("indoor");
          if (v === "stroller") persist();
          refresh(); break;
        case "onboard": dismiss(); break; // sulkeminen merkitsee kyselyn tehdyksi (closeTop)
        case "show-outdoor": S.quick.add("outdoor"); S.quick.delete("indoor"); refresh(); break;
        case "age-all": S.ageAll = true; refresh(); break;
        case "toggle-age":
          if (S.ages.has(v)) { S.ages.delete(v); delete S.family.counts[v]; } else { S.ages.add(v); track(`ika/${v}`); } // ikäryhmä (g0–g9, g13), ei tarkkaa ikää
          S.ageAll = false;
          persist(); refresh();
          if (el.closest("#sub-body")) rerenderSub("family", `[data-action="toggle-age"][data-v="${v}"]`); // perhesivun määrärivit seuraavat valintaa
          break;
        case "remove-filter": {
          const { k } = el.dataset;
          if (k === "cat") { S.cat = "all"; S.poolKind = null; }
          if (k === "quick") { S.quick.delete(v); if (v === "stroller") persist(); }
          if (k === "q") { S.query = ""; $("#q").value = ""; syncSearch(); }
          if (k === "idea") S.idea = null;
          if (k === "pool") S.poolKind = null;
          if (k === "ageall") S.ageAll = false;
          refresh(); break;
        }
        case "reset-filters": case "reset":
          S.quick.clear(); S.cat = "all"; S.query = ""; S.idea = null; S.poolKind = null; $("#q").value = ""; syncSearch();
          if (action === "reset") { S.time = "today"; S.radius = Math.max(reach(), 20000); }
          persist(); refresh(); break;
        case "open-sort": showModal("sort"); break;
        case "set-sort": if (SORTS.includes(v)) S.sort = v; refresh(); if (layers[layers.length - 1] === "sort") dismiss(); break;
        case "set-origin": {
          const [cityId, originId] = v.split(":");
          if (!CITIES[cityId]?.origins[originId]) break;
          if (cityId !== S.city) { S.city = cityId; S.selected = null; }
          S.origin = originId; S.geo = null; S.fixed = `${cityId}:${originId}`; persist(); refresh();
          break;
        }
        case "set-city":
          if (v === S.city) break;
          S.city = v; S.origin = Object.keys(CITIES[v].origins)[0]; S.geo = null; S.cat = "all"; S.selected = null;
          persist(); refresh();
          if (SPORT.status === "ok") loadOpenings();
          toast(`📍 Nyt ${CITIES[v].in}: ${results().length} ideaa lähellä`);
          break;
        case "other-city": toast(FEEDBACK_URL ? "Mukana on pääkaupunkiseutu. Kerro palautteessa, minkä kaupungin haluaisit seuraavaksi." : "Mukana ovat pääkaupunkiseutu, Tampere ja Turku."); break;
        case "set-radius": S.radius = Number(v); persist(); refresh(); break;
        case "toggle-car": case "set-car": {
          const car = action === "toggle-car" ? !S.car : v === "1";
          if (car === S.car) break;
          S.car = car; S.radius = reach();
          persist(); refresh();
          // Aloitusikkunassa kytkimen tila näkyy jo, eikä ilmoitus saa peittää sitä.
          if ($('[data-modal="onboard"]').hidden) toast(car ? "🚗 Autolla: ehdotukset painottuvat 20 km:n säteelle." : "🚌 Ilman autoa: ehdotukset painottuvat 10 km:n säteelle.");
          break;
        }
        case "open-location": showModal("location"); break;
        case "open-filters": showModal("filters"); break;
        case "dismiss": dismiss(); break;
        case "gps": locate(); break;
        case "open-item": openItem(id); break;
        // Leveässä näkymässä nasta avaa kohdetiedot vasempaan sarakkeeseen (lista ei vierity alla).
        // Kapeassa nasta valitsee kohteen ja näyttää sen kortin alapaneelissa.
        case "cluster": openCluster(el); break;
        case "clear-spot": S.spot = null; refresh(); break;
        case "more-cards": {
          S.listMax[v] += LIST_STEP;
          const scroller = el.closest(".scroll, #sheet-list"), top = scroller ? scroller.scrollTop : 0;
          renderResults();
          if (scroller) scroller.scrollTop = top;
          break;
        }
        case "pin":
          if (isWide()) { if (S.tab !== "find" && !layers.includes("detail")) go("find"); openItem(id); break; }
          select(id);
          if (sheetState === "min") applySheet("peek"); // piilotettu paneeli: nastan kortti esiin
          if (sheetState === "peek") scrollCarouselTo(id);
          else $(`#sheet-list [data-card="${id}"]`)?.scrollIntoView({ block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
          break;
        case "toggle-save": setSaved(id); break;
        case "tickets": openTickets(id); break;
        case "share": {
          track("jaa");
          const item = ITEMS.find(entry => entry.id === id);
          const url = itemUrl(id);
          if (navigator.share) navigator.share({ title: item.name, text: `${item.name} – ${item.area}`, url }).catch(() => {});
          else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast("Linkki kopioitu"), () => toast("Linkkiä ei voitu kopioida. Kopioi osoite selaimen osoiteriviltä."));
          else toast("Linkkiä ei voitu kopioida. Kopioi osoite selaimen osoiteriviltä.");
          break;
        }
        case "open-sub": openSub(v); break;
        case "open-holidays": openHolidays(v); break;
        case "open-holiday": openHolidays(v); break;
        case "hol-retry": loadHolEvents(v); break;
        case "hol-pick": {
          go("find");
          S.query = ""; $("#q").value = ""; syncSearch(); S.poolKind = null; S.idea = null;
          if (v.startsWith("cat:")) { S.cat = v.slice(4); refresh(); }
          else { S.cat = "all"; pickIdea(v); }
          break;
        }
        case "set-theme":
          setTheme(v); rerenderSub("theme", `[data-v="${v}"]`); break;
        case "set-lang":
          setLang(v); openSub("language"); break;
        case "quick-lang": setLang(isEN() ? "Suomi" : "English"); toast(isEN() ? "In English · place descriptions stay in Finnish" : "Suomeksi"); break;
        case "clear-saved":
          if (!confirmClear) {
            confirmClear = true;
            el.textContent = `Vahvista: poista kaikki (${S.saved.size})`;
            setTimeout(() => { confirmClear = false; const b = $("#clear-saved"); if (b) b.textContent = `Tyhjennä tallennetut (${S.saved.size})`; }, 4000);
          } else {
            confirmClear = false; S.saved.clear(); persist(); refresh(); el.textContent = "Tyhjennä tallennetut (0)"; toast("Tallennetut tyhjennetty");
          }
          break;
      }
    });

    // Haku ikonin takana: ikoni avaa kentän headerin alle ja kohdistaa siihen. Rasti tai Esc sulkee ja tyhjentää haun.
    // Kun kentässä on tekstiä, ikoni on aktiivinen. track("search") kerran istunnossa ensimmäisestä kirjoituksesta, ilman hakusanaa.
    function syncSearch() {
      const btn = $("#search-btn"), open = !$("#search-form").hidden;
      btn.classList.toggle("is-active", !!S.query.trim());
      btn.setAttribute("aria-expanded", String(open));
    }
    function openSearch() { $("#search-form").hidden = false; syncSearch(); $("#q").focus({ preventScroll: true }); }
    function closeSearch() {
      const had = !!S.query;
      S.query = ""; $("#q").value = ""; $("#search-form").hidden = true; syncSearch(); $("#search-btn").focus({ preventScroll: true });
      if (had) { renderControls(); renderResults(); applyLang(); }
    }
    $("#search-btn").addEventListener("click", () => { if ($("#search-form").hidden) openSearch(); else if (!S.query) closeSearch(); else $("#q").focus(); });
    $("#q").addEventListener("input", event => {
      S.query = event.target.value;
      if (S.query.trim()) { try { if (!sessionStorage.getItem("pp-searched")) { sessionStorage.setItem("pp-searched", "1"); track("search"); } } catch { /* yksityinen tila */ } }
      syncSearch();
      $("#filter-count").hidden = true;
      renderControls();
      renderResults();
    });
    $("#q").addEventListener("keydown", event => { if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); closeSearch(); } });
    $("#q-clear").addEventListener("click", closeSearch);
    $("#search-form").addEventListener("submit", event => { event.preventDefault(); $("#q").blur(); });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && layers.length) { dismiss(); return; }
      if (event.key === "Tab" && layers.some(name => name !== "sub") && !(colMode() && layers[layers.length - 1] === "detail")) {
        const modal = $("[data-modal]:not([hidden])");
        const items = modal ? $$("button, a[href], textarea, input", modal).filter(el => !el.closest("[hidden]") && el.offsetParent !== null) : [];
        if (items.length) {
          const first = items[0], last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      }
    });
    $("#tabbar").addEventListener("keydown", event => {
      const index = NAV_TABS.indexOf(navTab(S.tab));
      let next = null;
      if (event.key === "ArrowRight" || (isWide() && event.key === "ArrowDown")) next = NAV_TABS[(index + 1) % NAV_TABS.length];
      if (event.key === "ArrowLeft" || (isWide() && event.key === "ArrowUp")) next = NAV_TABS[(index + NAV_TABS.length - 1) % NAV_TABS.length];
      if (event.key === "Home") next = NAV_TABS[0];
      if (event.key === "End") next = NAV_TABS[NAV_TABS.length - 1];
      if (next) { event.preventDefault(); go(next); $(`#tab-${next}`).focus(); }
    });
    window.addEventListener("resize", () => { if (mapVisible()) { if (S.tab === "map") applySheet(sheetState, false); mapShown(); } });
    WIDE.addEventListener("change", () => {
      go(S.tab);
      applyDetailMode();
      $("#tabbar").setAttribute("aria-orientation", isWide() ? "vertical" : "horizontal");
      requestAnimationFrame(() => { mapShown(); renderPill(false); });
    });
    const trEN = s => trPhrase(s);
    function trPhrase(s) {
      if (EN[s] !== undefined) return EN[s];
      const ex = extraEN(s);
      if (ex) return ex;
      for (const [re, rep] of EN_RE) if (re.test(s)) return s.replace(re, rep);
      if (s.includes(" · ")) {
        const parts = s.split(" · "), out = parts.map(trPhrase);
        if (out.some((p, i) => p !== parts[i])) return out.join(" · ");
      }
      return s;
    }
    const ORIG_TEXT = new WeakMap(), ORIG_ATTR = new WeakMap();
    function trNodeText(raw) {
      const clean = raw.replace(/­/g, "");
      const s = clean.trim();
      if (!s) return raw;
      const out = trPhrase(s);
      return out === s ? raw : clean.replace(s, out);
    }
    const isEN = () => S.lang === "English";
    function applyLang(root = $("#phone")) {
      if (!isEN() || !root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: node => node.parentElement && !node.parentElement.closest("[data-notr], script, style, textarea") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
      });
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(node => {
        const out = trNodeText(node.nodeValue);
        if (out !== node.nodeValue) { if (!ORIG_TEXT.has(node)) ORIG_TEXT.set(node, node.nodeValue); node.nodeValue = out; }
      });
      $$("[aria-label], [placeholder]", root).forEach(el => {
        if (el.closest("[data-notr]")) return;
        ["aria-label", "placeholder"].forEach(attr => {
          const value = el.getAttribute(attr);
          if (!value) return;
          const out = trNodeText(value);
          if (out !== value) {
            const store = ORIG_ATTR.get(el) || {};
            if (!(attr in store)) store[attr] = value;
            ORIG_ATTR.set(el, store);
            el.setAttribute(attr, out);
          }
        });
      });
    }
    // Suomeen palatessa staattiset tekstit palautetaan ja dynaamiset piirretään uudelleen.
    function restoreFinnish(root = $("#phone")) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) { const node = walker.currentNode; if (ORIG_TEXT.has(node)) { node.nodeValue = ORIG_TEXT.get(node); ORIG_TEXT.delete(node); } }
      $$("[aria-label], [placeholder]", root).forEach(el => { const store = ORIG_ATTR.get(el); if (store) { Object.entries(store).forEach(([a, v]) => el.setAttribute(a, v)); ORIG_ATTR.delete(el); } });
    }
    let langQueued = false;
    new MutationObserver(() => {
      if (!isEN() || langQueued) return;
      langQueued = true;
      requestAnimationFrame(() => { langQueued = false; applyLang(); });
    }).observe(document.getElementById("phone"), { childList: true, subtree: true, characterData: true });
    function setLang(lang) {
      if (lang !== S.lang) track(`kieli/${lang === "English" ? "en" : "fi"}`);
      S.lang = lang;
      try { localStorage.setItem("pp-lang", lang); } catch (error) { /* ei haittaa */ }
      document.documentElement.lang = lang === "English" ? "en" : "fi";
      if (lang === "English") applyLang(); else restoreFinnish();
      // Nastojen aria-labelit kirjoitetaan uudelleen ja kartan paikannimet vaihdetaan kielen mukaan.
      ML.pins.forEach(marker => { delete marker.getElement().dataset.label; });
      mapLabels();
      refresh();
    }

    /* ---------- Arkivapaat, juhlat ja perinteet, välinevuokraus ---------- */
    const lx = (fi, en) => (isEN() ? en : fi);
    // Pääsiäispäivä (gregoriaaninen laskenta).
    function easter(year) {
      const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
      const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
      const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
      const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
      return new Date(year, month - 1, day);
    }
    const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
    // Suomen pyhät ja vapaapäivät. Juhannus- ja jouluaatto eivät ole virallisia pyhiä, mutta ne ovat yleisesti vapaapäiviä.
    function publicHolidays(year) {
      const e = easter(year);
      const midsummerEve = [19, 20, 21, 22, 23, 24, 25].map(d => new Date(year, 5, d)).find(d => d.getDay() === 5);
      return [
        [new Date(year, 0, 1), "Uudenvuodenpäivä", "New Year's Day", "newyear"],
        [new Date(year, 0, 6), "Loppiainen", "Epiphany", "newyear"],
        [addDays(e, -2), "Pitkäperjantai", "Good Friday", "easter"],
        [addDays(e, 1), "2. pääsiäispäivä", "Easter Monday", "easter"],
        [new Date(year, 4, 1), "Vappu", "May Day", "vappu"],
        [addDays(e, 39), "Helatorstai", "Ascension Day", "easter"],
        [midsummerEve, "Juhannusaatto", "Midsummer Eve", "midsummer"],
        [new Date(year, 11, 6), "Itsenäisyyspäivä", "Independence Day", "independence"],
        [new Date(year, 11, 24), "Jouluaatto", "Christmas Eve", "christmas"],
        [new Date(year, 11, 25), "Joulupäivä", "Christmas Day", "christmas"],
        [new Date(year, 11, 26), "Tapaninpäivä", "St Stephen's Day", "christmas"]
      ];
    }
    // Liputuspäivät, jotka eivät ole vapaapäiviä (sunnuntaita). Eivät kuulu publicHolidays-listaan, joten ne eivät vaikuta aukioloihin.
    const nthSunday = (year, month, n) => { const d = new Date(year, month, 1); d.setDate(1 + (7 - d.getDay()) % 7 + 7 * (n - 1)); return d; };
    function flagDays(year) {
      return [
        [nthSunday(year, 4, 2), "Äitienpäivä", "Mother's Day", "mothersday"],
        [nthSunday(year, 10, 2), "Isänpäivä", "Father's Day", "fathersday"]
      ];
    }
    // Arkivapaat = pyhät, jotka osuvat maanantaista perjantaihin.
    const weekdayHolidays = year => publicHolidays(year).filter(([d]) => d.getDay() >= 1 && d.getDay() <= 5);
    const fmtDayW = date => `${(isEN() ? WD_EN : WD)[date.getDay()]} ${date.getDate()}.${date.getMonth() + 1}.`;
    // Pääkaupunkiseudulla näytetään koko alueen vuokraamot, koska alueen kohteetkin näkyvät.
    const regionRentals = () => regionCities().flatMap(id => RENTALS[id] || []);

    function rentalsHTML(types) {
      const list = regionRentals().filter(r => r.t.some(t => types.includes(t)));
      if (!list.length) return "";
      return `<details><summary>${regionOf(S.city) === "pks" ? lx("Vuokraa välineet pääkaupunkiseudulla", "Rent equipment in the Helsinki region") : lx(`Vuokraa välineet ${city().in}`, `Rent equipment in ${city().label}`)}</summary><ul>${list.map(r => `<li><a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.name} ↗</a> – ${lx(...r.what)}</li>`).join("")}</ul></details>`;
    }

    $("#canvas").addEventListener("click", event => { if (colMode() && !event.target.closest(".pin")) dismiss(); });
    // Suora linkki #kohde=<id>: osoiteosa poistetaan aina alkutilasta; löytynyt kohde avataan omaksi historiamerkinnäkseen.
    const startId = (/^#kohde=(.+)$/.exec(location.hash) || [])[1];
    history.replaceState({ d: 0 }, "", location.href.split("#")[0]);
    refresh();
    renderPill(false);
    applyTheme();
    if (isWide()) { $("#tabbar").setAttribute("aria-orientation", "vertical"); go("find"); }
    if (isEN()) { document.documentElement.lang = "en"; applyLang(); }
    if (startId) {
      const id = decodeURIComponent(startId), item = ITEMS.find(entry => entry.id === id);
      if (item) {
        if (!inRegion(item)) { S.city = item.city; S.origin = Object.keys(CITIES[item.city].origins)[0]; S.cat = "all"; refresh(); }
        openDetail(id);
      }
    }
    if (!S.onboarded && !startId) showModal("onboard");
    loadHours();
    if (FEEDBACK_URL) { $("#feedback-row").href = FEEDBACK_URL; $("#feedback-row").hidden = false; }
    if (S.wantGeo) { S.fixed = localStorage.getItem("pp-fixed"); locate(true); }
    loadWater();
    loadSports();
    loadEvents();
    loadWeather();
    setInterval(() => { if (!document.hidden && Date.now() - WX.at > 60 * 6e4) loadWeather(); }, 10 * 6e4);
    setInterval(() => { if (!document.hidden && Date.now() - EVENTS.at > 30 * 6e4) loadEvents(); }, 5 * 6e4);
    setInterval(() => { if (!document.hidden) tickEvents(); }, 6e4);
    // Sovellus tuodaan esiin (välilehti, kotinäytöltä avattu sivu taustalta, bfcache): yli 15 minuuttia vanhat tiedot haetaan
    // uudelleen. Päivän vaihtuessa myös aukiolot ja aikavalinta. Lista ja kartta piirretään kerran, kun haut ovat valmiit.
    const RESUME_AGE = 15 * 6e4;
    let loadedDay = isoDay(new Date()), resuming = false;
    async function resume() {
      if (document.hidden || resuming) return;
      resuming = true;
      try {
        const now = Date.now(), today = isoDay(new Date()), dayChanged = today !== loadedDay;
        const jobs = [];
        if (now - EVENTS.at > RESUME_AGE) jobs.push(loadEvents(true));
        if (now - WX.at > RESUME_AGE) jobs.push(loadWeather(true));
        if (now - (SPORT.at || 0) > RESUME_AGE) jobs.push(loadSports(true));
        if (now - (WATER.at || 0) > RESUME_AGE) jobs.push(loadWater(true));
        if (dayChanged) jobs.push(loadHours(true));
        if (!jobs.length && !dayChanged) return;
        await Promise.allSettled(jobs);
        if (dayChanged) {
          loadedDay = today;
          if (timePickedDay !== today) {
            S.time = defaultTime(); timePickedDay = null;
            try { sessionStorage.removeItem("pp-time"); } catch (error) { /* ei haittaa */ }
          }
        }
        // Vieritys säilyy: listat piirretään uudelleen ja vierityskohdat palautetaan.
        const scrolls = $$(".scroll").map(el => [el, el.scrollTop]);
        refresh();
        refreshWaterBlock();
        scrolls.forEach(([el, top]) => { if (el.isConnected) el.scrollTop = top; });
      } finally { resuming = false; }
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden) resume(); });
    window.addEventListener("pageshow", event => { if (event.persisted) resume(); });
