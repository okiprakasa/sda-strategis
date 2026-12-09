/* =========================================================
   Kerangka situs Peta Kode HS SDA Strategis:
   halaman, menu, router (#kode/xxxx.xx.xx), pencarian, kartu istilah
   & kode melayang, kamus kode, tabel lampiran, kuis, dan tiga alat cek.
   Butuh: sda-data.js, sda-teks.js. Dipakai oleh: dokumen.js (window.APP).
   ========================================================= */
(function () {
  "use strict";
  const S = window.SDA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  const nf = (d) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: d, minimumFractionDigits: d });
  const KC = { batubara: "k-bb", sawit: "k-sw", besi: "k-fe" };
  const KNAME = { batubara: "Batubara", sawit: "Kelapa sawit", besi: "Paduan besi" };
  const REG_OF = { batubara: "pmd15", sawit: "pmd16", besi: "pmd17" };
  const WCO = "https://www.wcotradetools.org/en/harmonized-system";
  const wcoSec = (sec) => `${WCO}/2022/en/${S.sections[sec].wco}`;
  const dash = (t) => String(t).replace(/^(\s*-\s*)+/, "").trim();

  /* =========================================================
     1. indeks kode dari pohon BTKI
     ========================================================= */
  const IX = {};
  Object.entries(S.tree).forEach(([bab, rows]) => {
    const stack = [];
    rows.forEach((r) => {
      const [code, lv, id, en, flag] = r;
      stack.length = lv - 1; stack[lv - 1] = r;
      if (code) IX[code] = { code, bab, lv, id: dash(id), en: dash(en), flag: flag || "", anc: stack.slice(0, lv - 1).filter(Boolean) };
    });
  });
  const rowsOf = (code) => S.rows.filter((r) => r.hs === code || r.hs2 === code);
  function status(code) {
    const rs = rowsOf(code);
    if (rs.length) return rs.every((r) => !r.ex) ? "in" : "ex";
    const I = IX[code];
    return I && I.flag === "out" ? "out" : I && I.flag ? I.flag : "";
  }
  const komOf = (code) => { const I = IX[code]; return I ? S.chapters[I.bab].kom : (rowsOf(code)[0] || {}).k; };
  const ST = { in: ["Diatur", "Seluruh barang di pos tarif ini diatur."], ex: ["Diatur sebagian (ex)", "Hanya barang yang cocok dengan uraian lampiran yang diatur."], out: ["Tidak diatur", "Pos tarif ini tidak tercantum di lampiran Permendag 15–17/2026."] };
  const badge = (st) => st && ST[st] ? `<span class="st-badge st-${st}" title="${esc(ST[st][1])}">${ST[st][0]}</span>` : "";
  const DOK = (d) => `<span class="dok dok-${d.toLowerCase()}" title="${esc(S.dokType[d].name + ": " + S.dokType[d].d)}">${d === "BUMN" ? "BUMN Ekspor" : d === "SUKET" ? "Suket" : d}</span>`;
  const codeLink = (c, label) => IX[c] && S.codes[c] ? `<a class="code-a" href="#kode/${c}">${esc(label || c)}</a>` : `<span class="mono">${esc(label || c)}</span>`;
  window.SDA_IX = IX;

  /* =========================================================
     11. istilah & kode melayang
     ========================================================= */
  const NOAUTO = new Set(["Bagian", "Bab", "Pos", "Subpos"]);
  const exact = new Map(), lower = new Map();
  const isCase = (v) => v.length <= 3 || ((v.match(/\p{Lu}/gu) || []).length >= 2 && v.length <= 12 && !/\s/.test(v));
  S.glos.forEach((g) => {
    if (NOAUTO.has(g.t)) return;
    [g.t].concat((g.a || "").split("|")).map((x) => x.trim()).filter((x) => x.length >= 2).forEach((v) => {
      if (isCase(v)) { if (!exact.has(v)) exact.set(v, g); } else { const l = v.toLowerCase(); if (!lower.has(l)) lower.set(l, g); }
    });
  });
  const alts = [...exact.keys(), ...lower.keys()].sort((a, b) => b.length - a.length).map((v) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  const RX = new RegExp(`(?<![\\p{L}\\p{N}])(\\d{4}\\.\\d{2}\\.\\d{2}|${alts.join("|")})(?![\\p{L}\\p{N}])`, "giu");
  const SKIP = "a, button, h1, h2, h3, summary, label, select, option, input, textarea, script, style, .term, .no-term, .tip-layer, .mono, .kc-code, .tr-code, .glos-t, kbd";
  const termOf = (m) => exact.get(m) || (lower.get(m.toLowerCase().replace(/\s+/g, " ")) && !isCase(m) ? lower.get(m.toLowerCase().replace(/\s+/g, " ")) : null);
  function termify(el, allTerms) {
    if (!el || el.dataset.termed === "1" && !allTerms) return;
    if (!allTerms) el.dataset.termed = "1";
    const seen = new Set();
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => !n.nodeValue.trim() || (n.parentElement && n.parentElement.closest(SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach((n) => {
      const s = n.nodeValue; RX.lastIndex = 0;
      let m, last = 0, frag = null;
      while ((m = RX.exec(s))) {
        const t = m[1]; let html = null;
        if (/^\d{4}\./.test(t)) { if (IX[t]) html = ["c", t]; }
        else { const g = termOf(t); if (g && !seen.has(g.t)) { seen.add(g.t); html = ["g", g.t]; } }
        if (!html) continue;
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        const sp = document.createElement("span");
        sp.className = "term" + (html[0] === "c" ? " term-hs" : ""); sp.tabIndex = 0; sp.setAttribute("role", "button");
        sp.dataset[html[0] === "c" ? "code" : "term"] = html[1]; sp.textContent = t;
        frag.appendChild(sp); last = m.index + t.length;
      }
      if (frag) { frag.appendChild(document.createTextNode(s.slice(last))); n.parentNode.replaceChild(frag, n); }
    });
  }

  /* =========================================================
     2. halaman, menu samping, router, pager
     ========================================================= */
  const pages = $$(".page");
  const PAGE = {};
  let num = 0;
  pages.forEach((p) => {
    const part = p.dataset.part || "";
    const numbered = /^[A-Z] ·/.test(part);
    PAGE[p.id] = { id: p.id, el: p, part, short: p.dataset.short || $("h1", p).textContent, title: $("h1", p).textContent, n: ++num, ch: false, lettered: numbered };
  });
  const ORDER = pages.map((p) => p.id);

  const side = $("#sidebar");
  (function drawSide() {
    let html = "", part = null;
    ORDER.forEach((id) => {
      const P = PAGE[id];
      if (P.part !== part) { if (part !== null) html += `</ol>`; part = P.part; html += `<p class="side-part">${part}</p><ol class="side-list">`; }
      html += `<li><a href="#${id}" data-page="${id}"><span class="side-n">${P.n}</span><span class="side-t">${P.short}</span></a></li>`;
    });
    const nCode = Object.keys(S.codes).length;
    html += `</ol><p class="side-foot">${nCode} pos tarif · ${S.rows.length} baris lampiran · ${S.glos.length} istilah · ${S.quiz.length} soal</p>`;
    side.innerHTML = html;
  })();

  const menuBtn = $("#menuBtn"), scrim = $("#scrim");
  function setMenu(open) { document.body.classList.toggle("menu-open", open); menuBtn.setAttribute("aria-expanded", String(open)); scrim.hidden = !open; }
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  scrim.addEventListener("click", () => setMenu(false));

  const root = document.documentElement;
  $("#themeBtn").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* abaikan */ }
  });

  let current = null;
  const origScroll = Element.prototype.scrollIntoView;
  function openDetails(el) {
    if (el && el.tagName === "DETAILS") el.open = true;
    for (let d = el && el.closest && el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
  }
  function pageOfHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return "mulai";
    if (h.startsWith("kode/")) return "kamus";
    const el = document.getElementById(h);
    const pg = el && (el.classList.contains("page") ? el : el.closest(".page"));
    return pg ? pg.id : null;
  }
  function show(id, opt = {}) {
    const P = PAGE[id]; if (!P) return;
    if (current !== id) {
      pages.forEach((p) => { p.hidden = p.id !== id; });
      current = id;
      document.title = (id === "mulai" ? "" : P.short.replace(/&amp;/g, "&") + " · ") + "Peta Kode HS SDA Strategis";
      $$("a[data-page]", side).forEach((a) => a.classList.toggle("active", a.dataset.page === id));
      drawPager();
      termify(P.el);
      document.dispatchEvent(new CustomEvent("pagechange", { detail: { id } }));
      if (!opt.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
    }
    setMenu(false);
  }
  function flash(el) { el.classList.remove("flash-soft"); void el.offsetWidth; el.classList.add("flash-soft"); }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const id = pageOfHash();
    if (!id) { show("mulai"); return; }
    show(id);
    if (h.startsWith("kode/")) { KAMUS.select(h.slice(5)); return; }
    if (h && h !== id) {
      const el = document.getElementById(h);
      if (el) { openDetails(el); requestAnimationFrame(() => { origScroll.call(el, { behavior: "instant", block: "start" }); setTimeout(() => origScroll.call(el, { behavior: "instant", block: "start" }), 300); }); flash(el); }
    }
  }
  window.addEventListener("hashchange", route);

  function drawPager() {
    const i = ORDER.indexOf(current), prev = ORDER[i - 1], next = ORDER[i + 1];
    const card = (id, dir) => {
      if (!id) return `<span></span>`;
      const P = PAGE[id];
      return `<a class="pager-card ${dir}" href="#${id}"><span class="pager-dir">${dir === "prev" ? "← Sebelumnya" : "Berikutnya →"}</span><b>${P.n}. ${P.short}</b></a>`;
    };
    $("#pager").innerHTML = card(prev, "prev") + card(next, "next");
  }

  const bar = $("#progressBar");
  const onScroll = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? Math.min(100, (scrollY / h) * 100) : 0) + "%"; };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------- beranda: alur belajar ---------- */
  const DESC = {
    peta: "Satu gambar: PP 24/2026 → tiga Permendag → empat Bab HS → 35 pos tarif.",
    sda: "Apa itu Komoditas SDA Strategis, peran BUMN Ekspor (PT DSI), masa transisi.",
    pmd15: "Batubara: ET Batubara + Laporan Surveyor untuk 8 pos tarif.",
    pmd16: "Sawit: PE berbasis Hak Ekspor, Program MGR, 13 pos tarif.",
    pmd17: "Paduan besi: Lampiran I (LS) dan Lampiran II (Suket), 15 baris.",
    banding: "Tiga Permendag berdampingan dalam satu tabel.",
    hsdasar: "Bagian, Bab, pos, subpos, pos tarif 8 digit, dan arti tanda ex.",
    hscara: "Enam aturan KUMHS dan langkah praktis menentukan kode.",
    bab27: "Antrasit, bitumen, coking coal, lignit, gambut: batasnya dengan angka.",
    bab15: "CPO, RBDPO, olein, jelantah, POME oil: Bab 15 dan 23.",
    bab72: "Definisi paduan fero, besi pig, FeNi vs NPI, biner-terner.",
    kamus: "Ketik atau pilih kode: uraian, alasan, batas, dan status aturannya.",
    tabel: "Ke-36 baris lampiran dalam satu tabel yang bisa dicari.",
    alur: "Siapa berbuat apa: Kemendag, LNSW, surveyor, DJBC, BUMN Ekspor.",
    alurkom: "Langkah ekspor per komoditas, sebelum dan sesudah 1 Januari 2027.",
    dokumen: "Isi ET, PE, LS, Suket dan data yang dicocokkan dengan PEB.",
    alatbb: "Masukkan hasil uji proksimat, dapatkan perkiraan kode batu bara.",
    alatfe: "Masukkan komposisi kimia, dapatkan perkiraan kode paduan besi.",
    alatdok: "Pilih barang, tanggal, dan jenis eksportir: dokumen apa yang wajib.",
    latihan: `${S.quiz.length} soal pilihan ganda dengan pembahasan.`,
    glosarium: `${S.glos.length} istilah dari kepabeanan, perizinan, sampai uji laboratorium.`,
    sumber: "Daftar rujukan dan batasan situs.",
    ketentuan: "Penafian, tanggung jawab pengguna, dan hak cipta."
  };
  const PARTNOTE = { "Tools": "Alat bantu interaktif dan latihan. Hasilnya perkiraan untuk belajar, bukan penetapan.", "Appendix": "Rujukan dan ketentuan penggunaan." };
  if ($("#journey")) {
    const groups = {};
    ORDER.filter((id) => id !== "mulai").forEach((id) => { (groups[PAGE[id].part] = groups[PAGE[id].part] || []).push(id); });
    $("#journey").innerHTML = Object.entries(groups).map(([part, ids]) => `
      <div class="j-group"><p class="j-part">${part}</p>${PARTNOTE[part] ? `<p class="j-note">${PARTNOTE[part]}</p>` : ""}
        <div class="j-list">${ids.map((id) => `<a class="j-item" href="#${id}"><span class="j-n">${PAGE[id].n}</span><span><b>${PAGE[id].short}</b><span class="j-d">${esc(DESC[id] || "")}</span></span></a>`).join("")}</div>
      </div>`).join("");
  }

  /* =========================================================
     3. komponen: pohon kode, tabel lampiran, kartu kode, contoh, FAQ
     ========================================================= */
  function treeHTML(bab) {
    const C = S.chapters[bab];
    const rows = S.tree[bab].map(([code, lv, id, en, flag]) => {
      const st = code ? status(code) || flag : "";
      const c = code ? (S.codes[code] ? `<a class="ht-code" href="#kode/${code}">${code}</a>` : `<span class="ht-code">${code}</span>`) : `<span class="ht-code ht-none" aria-hidden="true"></span>`;
      return `<div class="ht-row ht-l${Math.min(lv, 5)}${code.length === 5 ? " ht-pos" : ""}${st === "out" ? " ht-dim" : ""}">${c}<span class="ht-txt"><span>${esc(dash(id) || id)}</span><span class="ht-en" lang="en">${esc(dash(en))}</span></span><span class="ht-st">${code.length === 10 ? badge(st) : ""}</span></div>`;
    }).join("");
    return `<div class="hs-tree ${KC[C.kom]}"><div class="ht-head"><span>Bagian ${C.sec} · Bab ${bab}</span><b>${esc(C.id)}</b><span class="ht-en" lang="en">${esc(C.en)}</span></div>${rows}</div>
      <p class="small muted">Sumber teks: BTKI 2022 (PMK 26/2022). Baris redup = pembanding yang tidak diatur. Klik kode bergaris untuk analisis lengkap. <a href="${wcoSec(C.sec)}" target="_blank" rel="noopener">Bagian ${C.sec} di WCO Trade Tools ↗</a></p>`;
  }

  function rowsTable(k) {
    const rs = S.rows.filter((r) => r.k === k);
    const besi = k === "besi", sw = k === "sawit";
    return `<div class="table-wrap"><table class="simple-table lamp-table ${KC[k]}"><thead><tr>${besi ? "<th>Lamp.</th>" : ""}<th>No</th><th>Pos tarif</th><th>Uraian barang di lampiran</th>${sw ? "<th>Kelompok</th>" : ""}<th>Dokumen</th></tr></thead><tbody>${rs.map((r) => `<tr>${besi ? `<td>${r.lamp}</td>` : ""}<td>${r.no}</td><td class="nowrap">${r.ex ? '<span class="ex">ex</span> ' : ""}${codeLink(r.hs)}${r.hs2 ? `<br>${r.ex ? '<span class="ex">ex</span> ' : ""}${codeLink(r.hs2)}` : ""}</td><td>${esc(r.u)}</td>${sw ? `<td>${r.g}</td>` : ""}<td>${r.dok.map(DOK).join(" ")}</td></tr>`).join("")}</tbody></table></div>`;
  }

  function lampList(code) {
    const rs = rowsOf(code);
    if (!rs.length) return "";
    return `<div class="kc-lamp"><p class="kc-l">Tercantum di lampiran</p>${rs.map((r) => `<div class="kc-lrow ${KC[r.k]}"><a href="#${REG_OF[r.k]}">${S.regs[REG_OF[r.k]].short}${r.lamp ? " Lampiran " + r.lamp : ""} no. ${r.no}</a><span>${r.ex ? '<span class="ex">ex</span> ' : ""}${esc(r.u)}</span><span class="kc-dok">${r.dok.map(DOK).join(" ")}${r.pe ? `<span class="small muted">Jenis PE: ${esc(r.pe[0])}; atau ${esc(r.pe[1])}. Satuan: ${r.sat}</span>` : ""}</span></div>`).join("")}</div>`;
  }

  /* tautan ke situs pendamping */
  const extPage = (k, id) => { const E = S.ext[k], p = E.pages.find((x) => x[0] === id); return { href: E.url + "#" + id, label: p ? p[1] : id }; };
  function extLink(k, code) {
    const E = S.ext && S.ext[k]; if (!E) return "";
    const p = extPage(k, E.code(code));
    return ` · <a class="ext-a" href="${p.href}" target="_blank" rel="noopener">Pendalaman: ${esc(p.label)} di ${esc(E.name)} ↗</a>`;
  }
  function extBox(k, compact) {
    const E = S.ext && S.ext[k]; if (!E) return "";
    const host = E.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return `<aside class="ext-box ${KC[k]}${compact ? " compact" : ""}" aria-label="Situs pendamping ${esc(E.name)}">
      <p class="ext-h"><span class="ext-tag">Pendalaman</span> <a href="${E.url}" target="_blank" rel="noopener"><b>${esc(E.name)} ↗</b> <span class="mono">${host.replace("/", "/<wbr>")}</span></a></p>
      ${compact ? "" : `<p class="ext-about">Situs pendamping yang membahas ${esc(E.about)}.</p><div class="ext-chips">${E.pages.map(([id, l]) => `<a class="ext-chip" href="${E.url}#${id}" target="_blank" rel="noopener">${esc(l)}</a>`).join("")}</div>`}
    </aside>`;
  }

  function codeCard(code) {
    const I = IX[code]; if (!I) return `<p class="muted">Kode ${esc(code)} tidak ada dalam data situs ini.</p>`;
    const C = S.codes[code] || {}, ch = S.chapters[I.bab], k = ch.kom, st = status(code);
    const ladder = [`<li><span class="mono">Bagian ${ch.sec}</span> ${esc(S.sections[ch.sec].id)}</li>`, `<li><span class="mono">Bab ${I.bab}</span> ${esc(ch.id)}</li>`]
      .concat(I.anc.map((a) => `<li><span class="mono">${a[0] || "–"}</span> ${esc(dash(a[2]))}</li>`)).join("");
    return `<article class="kcode ${KC[k]}">
      <header class="kc-top"><p class="kc-kom">${KNAME[k]} · ${S.regs[REG_OF[k]].short}</p>
        <div class="kc-row1"><h3 class="kc-code">${code}</h3>${badge(st)}</div>
        <p class="kc-id">${esc(I.id)}</p><p class="kc-en" lang="en">${esc(I.en)}</p></header>
      <details class="kc-anat"><summary>Letak kode ini dalam HS</summary><ol class="kc-ladder">${ladder}<li class="me"><span class="mono">${code}</span> ${esc(I.id)}</li></ol></details>
      ${lampList(code)}
      ${C.why ? `<p class="kc-l">Mengapa barangnya masuk kode ini</p><ol class="kc-why">${C.why.map((w) => `<li>${esc(w)}</li>`).join("")}</ol>` : ""}
      ${C.cek ? `<p class="kc-l">Yang perlu dibuktikan (uji/dokumen)</p><ul class="kc-cek">${C.cek.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      ${C.batas && C.batas.length ? `<p class="kc-l">Barang mirip yang masuk kode lain</p><div class="table-wrap plain"><table class="simple-table"><thead><tr><th>Bila barangnya…</th><th>Kode</th><th>Alasan</th></tr></thead><tbody>${C.batas.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td class="mono nowrap">${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}</tbody></table></div>` : ""}
      ${C.note ? `<div class="callout kc-note"><b>Catatan penyusun.</b> ${esc(C.note)}</div>` : ""}
      <p class="kc-links small"><a href="#${S.kom[k].page}">Bab ${I.bab} di situs ini</a> · <a href="${wcoSec(ch.sec)}" target="_blank" rel="noopener">Bagian ${ch.sec} di WCO Trade Tools ↗</a>${extLink(k, code)}</p>
    </article>`;
  }

  function cardsFor(k) {
    const seen = new Set(), out = [];
    S.rows.filter((r) => r.k === k).forEach((r) => [r.hs, r.hs2].filter(Boolean).forEach((c) => { if (!seen.has(c)) { seen.add(c); out.push(c); } }));
    return out.map((c) => `<details class="kc-fold ${KC[k]}" id="kc-${c.replace(/\./g, "")}"><summary><span class="mono">${c}</span><span>${esc(IX[c] ? IX[c].id : "")}</span>${badge(status(c))}</summary>${codeCard(c)}</details>`).join("");
  }

  function render(scope) {
    $$("[data-tree]", scope).forEach((el) => { el.innerHTML = treeHTML(el.dataset.tree); });
    $$("[data-rows]", scope).forEach((el) => { el.innerHTML = rowsTable(el.dataset.rows); });
    $$("[data-cards]", scope).forEach((el) => { el.innerHTML = cardsFor(el.dataset.cards); });
    $$("[data-ext]", scope).forEach((el) => { el.innerHTML = el.dataset.ext === "all" ? ["batubara", "sawit", "besi"].map((k) => extBox(k, true)).join("") : extBox(el.dataset.ext, el.hasAttribute("data-compact")); });
    $$("[data-card]", scope).forEach((el) => { el.innerHTML = codeCard(el.dataset.card); });
    $$("[data-examples]", scope).forEach((el) => {
      const ex = S.examples[el.dataset.examples] || [];
      el.innerHTML = `<div class="table-wrap plain"><table class="simple-table"><thead><tr><th>Barang di lapangan</th><th>Kode (umumnya)</th><th>Pemakai</th></tr></thead><tbody>${ex.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td class="mono">${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}</tbody></table></div><p class="small muted">Contoh untuk gambaran. Kode sebenarnya mengikuti hasil uji barang.</p>`;
    });
    $$("[data-faq]", scope).forEach((el) => {
      const id = el.dataset.faq, qs = S.faq[id] || [];
      el.classList.add("faq2");
      el.innerHTML = qs.map(([q, a], i) => `<details id="faq-${id}-${i + 1}"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
    });
  }
  render(document);

  /* =========================================================
     4. kamus kode
     ========================================================= */
  const KAMUS = (function () {
    const box = $("#kamusApp");
    if (!box) return { select() {} };
    const codes = Object.keys(S.codes);
    let filt = "all", q = "", sel = null;
    box.innerHTML = `<div class="km-tools"><input type="search" id="kmQ" placeholder="Ketik kode (mis. 270112 atau 7202.60) atau nama barang…" autocomplete="off" aria-label="Cari kode">
      <div class="chips-row" role="group" aria-label="Saring komoditas">${[["all", "Semua"], ["batubara", "Batubara"], ["sawit", "Kelapa sawit"], ["besi", "Paduan besi"]].map(([k, l]) => `<button type="button" class="seg-btn" data-kf="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("")}</div></div>
      <div class="km-grid"><nav class="km-list no-term" aria-label="Daftar kode"></nav><div class="km-card" aria-live="polite"></div></div>`;
    const list = $(".km-list", box), card = $(".km-card", box);
    const hay = (c) => norm([c, c.replace(/\./g, ""), IX[c].id, IX[c].en, rowsOf(c).map((r) => r.u + " " + (r.g || "")).join(" ")].join(" "));
    function drawList() {
      const words = norm(q).split(/\s+/).filter(Boolean);
      let lastBab = null, html = "";
      codes.filter((c) => (filt === "all" || komOf(c) === filt) && words.every((w) => hay(c).includes(w.replace(/\./g, "")) || hay(c).includes(w))).forEach((c) => {
        const I = IX[c];
        if (I.bab !== lastBab) { lastBab = I.bab; html += `<p class="km-bab">Bab ${I.bab} · ${esc(S.chapters[I.bab].id.split(";")[0])}</p>`; }
        html += `<a href="#kode/${c}" class="km-item ${KC[komOf(c)]}${c === sel ? " on" : ""}" data-code="${c}"><span class="mono">${c}</span><span class="km-t">${esc(I.id)}</span><i class="st-dot st-${status(c)}" title="${ST[status(c)][0]}"></i></a>`;
      });
      list.innerHTML = html || `<p class="muted small">Tidak ada kode yang cocok.</p>`;
    }
    function select(c) {
      if (!S.codes[c]) { const m = codes.find((x) => x.replace(/\./g, "").startsWith(String(c).replace(/\D/g, ""))); if (!m) return; c = m; }
      sel = c;
      card.innerHTML = codeCard(c);
      termify(card, true);
      $$(".km-item", list).forEach((a) => a.classList.toggle("on", a.dataset.code === c));
      const on = $(".km-item.on", list);
      if (on && list.scrollHeight > list.clientHeight) { const r = on.getBoundingClientRect(), t = list.getBoundingClientRect(); if (r.top < t.top || r.bottom > t.bottom) list.scrollTop += r.top - t.top - 60; }
      if (innerWidth < 960) requestAnimationFrame(() => origScroll.call(card, { behavior: "smooth", block: "start" }));
    }
    $("#kmQ", box).addEventListener("input", (e) => { q = e.target.value; drawList(); });
    $$("[data-kf]", box).forEach((b) => b.addEventListener("click", () => { filt = b.dataset.kf; $$("[data-kf]", box).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawList(); }));
    drawList(); select(codes[0]);
    return { select };
  })();

  /* =========================================================
     5. tabel semua baris lampiran
     ========================================================= */
  (function tabel() {
    const box = $("#tabelApp"); if (!box) return;
    let filt = "all", q = "";
    const cnt = (k) => S.rows.filter((r) => k === "all" || r.k === k).length;
    box.innerHTML = `<div class="km-tools"><input type="search" id="tbQ" placeholder="Saring: kode, uraian, dokumen (LS, PE, ET, Suket)…" autocomplete="off" aria-label="Saring tabel">
      <div class="chips-row" role="group" aria-label="Saring komoditas">${[["all", "Semua"], ["batubara", "Batubara"], ["sawit", "Kelapa sawit"], ["besi", "Paduan besi"]].map(([k, l]) => `<button type="button" class="seg-btn" data-tf="${k}" aria-pressed="${k === "all"}">${l} <span class="muted">${cnt(k)}</span></button>`).join("")}</div></div>
      <div class="table-wrap"><table class="simple-table all-table"><thead><tr><th>Komoditas</th><th>Peraturan · no</th><th>Pos tarif</th><th>Uraian barang di lampiran</th><th>Uraian BTKI 2022</th><th>Dokumen</th></tr></thead><tbody></tbody></table></div>
      <p class="small muted" id="tbN"></p>`;
    const tb = $("tbody", box);
    function draw() {
      const words = norm(q).split(/\s+/).filter(Boolean);
      const rs = S.rows.filter((r) => (filt === "all" || r.k === filt) && words.every((w) => norm([r.hs, r.hs.replace(/\./g, ""), r.hs2 || "", r.u, r.g || "", r.dok.join(" ").replace("SUKET", "suket surat keterangan"), KNAME[r.k], IX[r.hs] ? IX[r.hs].id : ""].join(" ")).includes(w)));
      tb.innerHTML = rs.map((r) => `<tr class="${KC[r.k]}"><td><span class="kdot"></span>${KNAME[r.k]}</td><td class="nowrap"><a href="#${REG_OF[r.k]}">${S.regs[REG_OF[r.k]].short}</a>${r.lamp ? " L." + r.lamp : ""} · ${r.no}</td><td class="nowrap">${r.ex ? '<span class="ex">ex</span> ' : ""}${codeLink(r.hs)}${r.hs2 ? `<br>${r.ex ? '<span class="ex">ex</span> ' : ""}${codeLink(r.hs2)}` : ""}</td><td>${esc(r.u)}</td><td class="small">${esc(IX[r.hs] ? IX[r.hs].id : "")}</td><td>${r.dok.map(DOK).join(" ")}</td></tr>`).join("") || `<tr><td colspan="6" class="muted">Tidak ada baris yang cocok.</td></tr>`;
      $("#tbN", box).textContent = `Menampilkan ${rs.length} dari ${S.rows.length} baris lampiran. Satu baris bisa memuat dua pos tarif, dan satu pos tarif bisa muncul di beberapa baris (mis. 7202.60.00 di tiga baris).`;
    }
    $("#tbQ", box).addEventListener("input", (e) => { q = e.target.value; draw(); });
    $$("[data-tf]", box).forEach((b) => b.addEventListener("click", () => { filt = b.dataset.tf; $$("[data-tf]", box).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
    draw();
  })();

  /* =========================================================
     6. glosarium
     ========================================================= */
  const glosId = (t) => "g-" + slug(t);
  (function glos() {
    const box = $("#glosApp"); if (!box) return;
    const items = S.glos.slice().sort((a, b) => a.t.localeCompare(b.t, "id"));
    const letters = [...new Set(items.map((g) => g.t[0].toUpperCase()))];
    window.GLOS_AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    let filt = "all", q = "";
    box.innerHTML = `<div class="glos-tools"><input type="search" id="glQ" placeholder="Saring istilah…" autocomplete="off" aria-label="Saring istilah">
      <div class="chips-row">${[["all", "Semua"]].concat(Object.entries(S.glosCat)).map(([k, l]) => `<button type="button" class="seg-btn" data-gf="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("")}</div></div>
      <nav class="glos-az no-term" aria-label="Huruf">${window.GLOS_AZ.map((L) => letters.includes(L) ? `<a href="#glos-${L}">${L}</a>` : `<span aria-hidden="true">${L}</span>`).join("")}</nav>
      <div class="glossary"></div>`;
    const out = $(".glossary", box);
    function draw() {
      const w = norm(q);
      let L = null, html = "";
      items.filter((g) => (filt === "all" || g.c === filt) && (!w || norm(g.t + " " + g.a + " " + g.d).includes(w))).forEach((g) => {
        const l = g.t[0].toUpperCase();
        if (l !== L) { L = l; html += `<h3 class="glos-letter" id="glos-${L}">${L}</h3>`; }
        html += `<details class="glos-item" id="${glosId(g.t)}"><summary><span class="glos-t">${esc(g.t)}</span>${g.a ? `<span class="glos-a">${esc(g.a.split("|").join(", "))}</span>` : ""}<span class="glos-c">${S.glosCat[g.c]}</span></summary><div class="glos-body"><p>${esc(g.d)}</p>${g.x ? `<p class="glos-x">${esc(g.x)}</p>` : ""}${g.go && PAGE[g.go] ? `<p class="small"><a href="#${g.go}">Baca: ${PAGE[g.go].short} →</a></p>` : ""}</div></details>`;
      });
      out.innerHTML = html || `<p class="muted">Tidak ada istilah yang cocok.</p>`;
      termify(out, true);
    }
    $("#glQ", box).addEventListener("input", (e) => { q = e.target.value; draw(); });
    $$("[data-gf]", box).forEach((b) => b.addEventListener("click", () => { filt = b.dataset.gf; $$("[data-gf]", box).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); }));
    draw();
  })();

  /* =========================================================
     7. latihan
     ========================================================= */
  (function quiz() {
    const box = $("#quizApp"); if (!box) return;
    const topics = [...new Set(S.quiz.map((x) => x.t))];
    let filt = "all";
    const done = new Map();
    function score() {
      const vis = S.quiz.map((x, i) => i).filter((i) => filt === "all" || S.quiz[i].t === filt);
      const ans = vis.filter((i) => done.has(i)), ok = ans.filter((i) => done.get(i));
      $(".qz-score", box).innerHTML = `<b>${ok.length}</b> benar dari <b>${ans.length}</b> dijawab · ${vis.length} soal${ans.length === vis.length && vis.length ? ` · <b>${Math.round((ok.length / vis.length) * 100)}%</b>` : ""}`;
    }
    function draw() {
      $(".qz-list", box).innerHTML = S.quiz.map((x, i) => (filt !== "all" && x.t !== filt) ? "" : `<div class="qz" data-i="${i}"><p class="qz-q"><span class="qz-n">${i + 1}</span><span>${esc(x.q)} <span class="qz-tag">${x.t}</span></span></p><div class="qz-o">${x.o.map((o, j) => `<button type="button" data-j="${j}">${esc(o)}</button>`).join("")}</div><p class="qz-e" hidden></p></div>`).join("");
      done.forEach((v, i) => mark(i, null));
      score();
    }
    function mark(i, j) {
      const el = $(`.qz[data-i="${i}"]`, box); if (!el) return;
      const x = S.quiz[i];
      const pick = j == null ? el.dataset.pick : j;
      if (pick == null) return;
      el.dataset.pick = pick;
      $$("button", el).forEach((b, k) => { b.disabled = true; b.classList.toggle("ok", k === x.a); b.classList.toggle("no", k === +pick && k !== x.a); });
      const e = $(".qz-e", el); e.hidden = false; e.classList.toggle("is-ok", +pick === x.a); e.dataset.verdict = +pick === x.a ? "Benar." : "Belum tepat."; e.textContent = x.e;
      termify(e, true);
    }
    box.innerHTML = `<div class="qz-bar"><div class="chips-row">${[["all", "Semua"]].concat(topics.map((t) => [t, t])).map(([k, l]) => `<button type="button" class="seg-btn" data-qf="${esc(k)}" aria-pressed="${k === "all"}">${l}</button>`).join("")}</div><p class="qz-score" aria-live="polite"></p><button type="button" class="btn" id="qzReset">Ulangi</button></div><div class="qz-list"></div>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".qz-o button"); if (b) { const i = +b.closest(".qz").dataset.i, j = +b.dataset.j; done.set(i, j === S.quiz[i].a); mark(i, j); score(); return; }
      const f = e.target.closest("[data-qf]"); if (f) { filt = f.dataset.qf; $$("[data-qf]", box).forEach((x) => x.setAttribute("aria-pressed", String(x === f))); draw(); }
      if (e.target.closest("#qzReset")) { done.clear(); draw(); }
    });
    draw();
  })();

  /* =========================================================
     8. alat: cek batu bara
     ========================================================= */
  const field = (id, label, val, unit, extra = "") => `<label class="tf"><span>${label}</span><span class="tf-in"><input type="number" id="${id}" value="${val}" step="any" inputmode="decimal" ${extra}>${unit ? `<em>${unit}</em>` : ""}</span></label>`;
  const verdict = (code, sub) => {
    const I = IX[code], st = status(code), rs = rowsOf(code);
    return `<div class="tool-res ${KC[komOf(code)] || ""}"><p class="tr-l">Perkiraan pos tarif</p><p class="tr-code">${codeLink(code)} ${badge(st)}</p><p class="tr-id">${esc(I ? I.id : "")}</p>${sub ? `<p class="small">${sub}</p>` : ""}${rs.length ? `<p class="small">Dokumen menurut lampiran: ${[...new Set(rs.flatMap((r) => r.dok))].map(DOK).join(" ")}</p>` : `<p class="small">Tidak tercantum di lampiran Permendag 15–17/2026, jadi tidak terkena ketentuan ekspor SDA Strategis (ketentuan ekspor umum tetap berlaku).</p>`}</div>`;
  };
  (function alatBB() {
    const box = $("#toolBB"); if (!box) return;
    const PRE = {
      "GAR 4.200 (sub-bituminus)": { M: 35, A: 5, VM: 33, S: 0.2, CV: 4200 },
      "GAR 5.000": { M: 25, A: 6, VM: 36, S: 0.4, CV: 5000 },
      "GAR 6.300 (bitumen termal)": { M: 12, A: 8, VM: 40, S: 0.8, CV: 6300 },
      "Coking coal": { M: 8, A: 9, VM: 28, S: 0.6, CV: 6900, ck: true },
      "Antrasit": { M: 3, A: 10, VM: 6, S: 0.5, CV: 7200 }
    };
    box.innerHTML = `<div class="tool">
      <div class="tool-pre"><span class="small muted">Contoh cepat:</span>${Object.keys(PRE).map((k) => `<button type="button" class="seg-btn" data-pre="${esc(k)}">${esc(k)}</button>`).join("")}</div>
      <div class="tool-grid">
        <label class="tf"><span>Jenis bahan</span><select id="bbJ"><option value="bb">Batu bara</option><option value="lg">Lignit (batu bara coklat)</option><option value="gb">Gambut</option><option value="kk">Kokas / semi-kokas</option></select></label>
        <label class="tf"><span>Bentuk</span><select id="bbB"><option value="curah">Curah / dihancurkan / serbuk</option><option value="aglo">Briket, ovoid, pelet (diaglomerasi)</option></select></label>
        ${field("bbM", "Kadar air (M)", 25, "%")}${field("bbA", "Kadar abu (A)", 6, "%")}${field("bbVM", "Zat terbang (VM)", 36, "%")}${field("bbS", "Belerang total (S)", 0.4, "%")}${field("bbCV", "Nilai kalor kotor (CV)", 5000, "kcal/kg")}
        <label class="tf tf-check"><input type="checkbox" id="bbK"><span>Punya daya kokas (CSN/FSI tinggi, dijual untuk pembuatan kokas)</span></label>
      </div>
      <p class="small muted">Masukkan semua angka pada <b>basis yang sama</b> (mis. semuanya "as received" atau semuanya "air dried"). Karbon tertambat dihitung otomatis: 100 − M − A − VM.</p>
      <div class="tool-out" aria-live="polite"></div></div>`;
    const v = (id) => parseFloat($("#" + id, box).value);
    function calc() {
      const J = $("#bbJ", box).value, B = $("#bbB", box).value;
      const M = v("bbM"), A = v("bbA"), VM = v("bbVM"), Sx = v("bbS") || 0, CV = v("bbCV"), ck = $("#bbK", box).checked;
      const out = $(".tool-out", box);
      if (J === "kk") { out.innerHTML = verdict("2704.00.10", "Kokas adalah hasil pemanasan batu bara tanpa udara: produk olahan, pos 27.04."); return; }
      if (J === "gb") { out.innerHTML = verdict(B === "aglo" ? "2703.00.20" : "2703.00.10", "Gambut masuk pos 27.03; dibedakan diaglomerasi atau tidak."); return; }
      if (J === "lg") { out.innerHTML = verdict(B === "aglo" ? "2702.20.00" : "2702.10.00", "Lignit masuk pos 27.02. HS tidak memberi batas angka antara lignit dan batu bara lain; dalam praktik dipakai klasifikasi peringkat (mis. ASTM D388) dan bukti asal tambang."); return; }
      if (B === "aglo") { out.innerHTML = verdict("2701.20.00", "Batu bara yang sudah dibuat briket/ovoid masuk 2701.20.00, tidak lagi di grup 'tidak diaglomerasi'."); return; }
      if ([M, A, VM, CV].some((x) => !isFinite(x)) || M < 0 || A < 0 || VM < 0 || M + A + VM >= 100) { out.innerHTML = `<p class="callout warn">Periksa angka: M, A, VM, dan CV wajib diisi, tidak negatif, dan M + A + VM harus kurang dari 100 %.</p>`; return; }
      const FC = 100 - M - A - VM;
      const den = 100 - (M + 1.08 * A + 0.55 * Sx);
      const FCd = ((FC - 0.15 * Sx) / den) * 100, VMd = 100 - FCd;
      const CVm = ((CV - 27.78 * Sx) / (100 - (1.08 * A + 0.55 * Sx))) * 100;
      const anthr = VMd <= 14, bit = !anthr && CVm >= 5833;
      const code = anthr ? "2701.11.00" : bit ? (ck ? "2701.12.10" : "2701.12.90") : "2701.19.00";
      const ok = (b) => `<b class="${b ? "yes" : "no"}">${b ? "Ya" : "Tidak"}</b>`;
      out.innerHTML = `<div class="tool-calc">
        <div><span>Karbon tertambat (FC)</span><b>${nf(1).format(FC)} %</b></div>
        <div><span>Zat terbang dmmf</span><b>${nf(1).format(VMd)} %</b></div>
        <div><span>Nilai kalor moist mmf</span><b>${nf(0).format(CVm)} kcal/kg</b></div></div>
        <ol class="tool-steps">
          <li>Zat terbang dmmf ≤ 14 %? → ${ok(anthr)}${anthr ? " → antrasit (Catatan Subpos 1 Bab 27)." : ""}</li>
          ${anthr ? "" : `<li>Zat terbang dmmf > 14 % <i>dan</i> nilai kalor moist mmf ≥ 5.833 kcal/kg? → ${ok(bit)}${bit ? " → batu bara bitumen (Catatan Subpos 2)." : " → bukan bitumen: 'batu bara lainnya'."}</li>`}
          ${bit ? `<li>Punya daya kokas (coking coal)? → ${ok(ck)}${ck ? " → 2701.12.10." : " → 2701.12.90 (lain-lain)."}</li>` : ""}
        </ol>
        ${verdict(code)}
        ${!anthr && !bit && CVm < 4611 ? `<p class="callout warn small">Nilai kalor moist mmf di bawah ±4.611 kcal/kg (8.300 Btu/lb) termasuk rentang <b>lignit</b> menurut klasifikasi peringkat ASTM D388. HS tidak memberi batas angka antara 27.01 dan 27.02, jadi kode akhir bergantung pada sifat batu bara dan penetapan DJBC. Kedua kode sama-sama diatur Permendag 15/2026 (ET + LS).</p>` : ""}
        <details class="tool-how"><summary>Rumus yang dipakai (Parr)</summary><p class="mono small">FC<sub>dmmf</sub> = (FC − 0,15·S) ÷ [100 − (M + 1,08·A + 0,55·S)] × 100<br>VM<sub>dmmf</sub> = 100 − FC<sub>dmmf</sub><br>CV<sub>moist mmf</sub> = (CV − 27,78·S) ÷ [100 − (1,08·A + 0,55·S)] × 100</p><p class="small">Angka 27,78 kcal/kg adalah padanan 50 Btu/lb pada rumus Parr asli. Basis "lembap" seharusnya memakai kadar air bawaan (bed moisture). Bila Anda memasukkan data as received (air total), hasil nilai kalor sedikit lebih rendah; bila data air dried, sedikit lebih tinggi. Untuk kasus yang dekat batas 5.833 kcal/kg, mintalah laboratorium menghitung pada basis yang tepat.</p></details>`;
      termify(out, true);
    }
    box.addEventListener("input", calc);
    box.addEventListener("change", calc);
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pre]"); if (!b) return;
      const p = PRE[b.dataset.pre];
      $("#bbJ", box).value = "bb"; $("#bbB", box).value = "curah";
      $("#bbM", box).value = p.M; $("#bbA", box).value = p.A; $("#bbVM", box).value = p.VM; $("#bbS", box).value = p.S; $("#bbCV", box).value = p.CV; $("#bbK", box).checked = !!p.ck;
      calc();
    });
    calc();
  })();

  /* =========================================================
     9. alat: cek paduan besi
     ========================================================= */
  (function alatFE() {
    const box = $("#toolFE"); if (!box) return;
    const EL = [["Fe", "Besi"], ["C", "Karbon"], ["Mn", "Mangan"], ["Si", "Silikon"], ["Cr", "Kromium"], ["Ni", "Nikel"], ["P", "Fosfor"], ["Mo", "Molibdenum"], ["W", "Tungsten"], ["Ti", "Titanium"], ["V", "Vanadium"], ["Nb", "Niobium"], ["Cu", "Tembaga"], ["Al", "Aluminium"], ["X", "Lainnya (Co, B, Zr…)"]];
    const OTHER = ["Ni", "Mo", "W", "Ti", "V", "Nb", "Cu", "Al", "X"];
    const PRE = {
      "Feronikel Ni 22 %": { Fe: 75.5, Ni: 22, C: 1.5, Si: 0.5, Cr: 0.4, P: 0.03, form: "lump" },
      "NPI Ni 10 %": { Fe: 84, Ni: 10, C: 3, Si: 1.8, Cr: 1, P: 0.05, form: "lump" },
      "NPI Ni 12 %": { Fe: 82.5, Ni: 12, C: 2.5, Si: 1.8, Cr: 1, P: 0.05, form: "lump" },
      "Luppen Ni 3 %": { Fe: 88, Ni: 3, C: 1, Si: 2, Cr: 0.5, form: "luppen" },
      "Silikomangan": { Mn: 66, Si: 17, C: 1.8, Fe: 14.5, P: 0.2, form: "lump" },
      "HC fero-mangan": { Mn: 76, C: 7, Si: 0.5, Fe: 16, P: 0.2, form: "lump" },
      "Fero-silikon 75": { Si: 75, Fe: 23, Al: 1.5, C: 0.1, form: "lump" },
      "HC fero-kromium": { Cr: 55, C: 8, Si: 3, Fe: 33.5, form: "lump" }
    };
    box.innerHTML = `<div class="tool">
      <div class="tool-pre"><span class="small muted">Contoh cepat:</span>${Object.keys(PRE).map((k) => `<button type="button" class="seg-btn" data-pre="${esc(k)}">${esc(k)}</button>`).join("")}</div>
      <label class="tf"><span>Bentuk barang</span><select id="feF"><option value="lump">Bongkah, ingot, shot, butir, bubuk (hasil peleburan)</option><option value="luppen">Luppen, nugget, spons (reduksi tanpa peleburan penuh)</option></select></label>
      <p class="small muted" style="margin:10px 0 4px">Komposisi menurut berat (%). Kosongkan unsur yang tidak ada.</p>
      <div class="tool-grid tg-el">${EL.map(([k, n]) => field("fe" + k, `${n} <b class="mono">${k}</b>`, "", "%", 'min="0" max="100"')).join("")}</div>
      <p class="small muted" id="feSum"></p>
      <div class="tool-out" aria-live="polite"></div></div>`;
    const val = (k) => { const x = parseFloat($("#fe" + k, box).value); return isFinite(x) ? x : 0; };
    const f1 = nf(1).format, f2 = (x) => nf(x < 1 ? 2 : 1).format(x);
    function calc() {
      const c = {}; EL.forEach(([k]) => { c[k] = val(k); });
      const form = $("#feF", box).value;
      const sum = EL.reduce((n, [k]) => n + c[k], 0);
      $("#feSum", box).textContent = `Jumlah: ${f1(sum)} %${sum > 100.5 ? " (lebih dari 100 %, periksa lagi)" : ""}`;
      const out = $(".tool-out", box);
      if (!sum) { out.innerHTML = `<p class="muted">Isi komposisi atau pilih contoh di atas.</p>`; return; }
      const others = OTHER.reduce((n, k) => n + c[k], 0);
      const crit = [["Cr", 10], ["Mn", 30], ["P", 3], ["Si", 8]];
      const hit = crit.filter(([k, t]) => c[k] > t).map(([k]) => k);
      const othHit = others > 10 && c.Cu <= 10;
      const ferro = c.Fe >= 4 && (hit.length > 0 || othHit);
      const steps = [];
      const yes = (b) => `<b class="${b ? "yes" : "no"}">${b ? "Ya" : "Tidak"}</b>`;
      steps.push(`Fe ≥ 4 %? → ${yes(c.Fe >= 4)} (Fe ${f1(c.Fe)} %)`);
      steps.push(`Salah satu: Cr > 10 %, Mn > 30 %, P > 3 %, Si > 8 %, atau total unsur lain (selain C; Cu maks. 10 %) > 10 %? → ${yes(hit.length > 0 || othHit)}${hit.length ? ` (${hit.join(", ")})` : ""}${othHit ? ` (unsur lain ${f1(others)} %)` : !hit.length ? ` (unsur lain ${f1(others)} %)` : ""}`);
      let code = null, why = "";
      if (ferro) {
        // Catatan Subpos 2: unsur yang melewati batas; unsur lain masing-masing > 10 %
        const L = hit.concat(OTHER.filter((k) => c[k] > 10));
        const has = (...ks) => ks.every((k) => L.includes(k)) && L.length === ks.length;
        steps.push(`Paduan fero (Catatan 1(c) Bab 72) → pos 72.02. Unsur yang melewati batas Catatan Subpos 2: <b>${L.length ? L.join(", ") : "tidak ada satu pun yang > 10 %"}</b> → ${L.length === 1 ? "biner" : L.length === 2 ? "terner" : L.length === 3 ? "kuaterner" : "tidak dapat dirinci"}.`);
        if (has("Mn")) { code = c.C > 2 ? "7202.11.00" : "7202.19.00"; why = `Fero-mangan, karbon ${f1(c.C)} % (${c.C > 2 ? "> 2 %" : "≤ 2 %"}).`; }
        else if (has("Si")) { code = c.Si > 55 ? "7202.21.00" : "7202.29.00"; why = `Fero-silikon, silikon ${f1(c.Si)} % (${c.Si > 55 ? "> 55 %" : "≤ 55 %"}).`; }
        else if (has("Si", "Mn")) { code = "7202.30.00"; why = "Fero-silikon-mangan (terner Mn + Si)."; }
        else if (has("Cr")) { code = c.C > 4 ? "7202.41.00" : "7202.49.00"; why = `Fero-kromium, karbon ${f1(c.C)} % (${c.C > 4 ? "> 4 %" : "≤ 4 %"}).`; }
        else if (has("Si", "Cr")) { code = "7202.50.00"; why = "Fero-silikon-kromium (terner Cr + Si)."; }
        else if (has("Ni")) { code = "7202.60.00"; why = "Fero-nikel (biner, Ni > 10 %)."; }
        else if (has("Mo")) { code = "7202.70.00"; why = "Fero-molibdenum."; }
        else if (has("W") || has("Si", "W")) { code = "7202.80.00"; why = "Fero-tungsten / fero-silikon-tungsten."; }
        else if (has("Ti") || has("Si", "Ti")) { code = "7202.91.00"; why = "Fero-titanium / fero-silikon-titanium."; }
        else if (has("V")) { code = "7202.92.00"; why = "Fero-vanadium."; }
        else if (has("Nb")) { code = "7202.93.00"; why = "Fero-niobium."; }
        else { code = "7202.99.00"; why = "Kombinasi unsur yang tidak dirinci di subpos lain (mis. fero-fosfor, Ni + Cr, atau tidak ada unsur lain yang masing-masing > 10 %)."; }
      } else if (c.Fe < 4) {
        steps.push("Fe < 4 %: bukan paduan fero. Barang mungkin masuk Bab logam lain (mis. Bab 75 nikel, Bab 81).");
      } else if (form === "luppen") {
        code = "7203.10.00"; why = "Bukan paduan fero, berbentuk luppen/spons hasil reduksi langsung bijih → pos 72.03 (Catatan Penjelasan 72.03).";
        steps.push("Bukan paduan fero; bentuk luppen/nugget/spons → produk reduksi langsung.");
      } else {
        const pig = c.C > 2 && c.Cr <= 10 && c.P <= 3 && c.Si <= 8 && others <= 10 && c.Mn <= 30;
        steps.push(`Besi pig/besi cermin (Catatan 1(a)/(b) Bab 72): C > 2 %, Cr ≤ 10 %, Mn ≤ 30 %, P ≤ 3 %, Si ≤ 8 %, unsur lain ≤ 10 %? → ${yes(pig)}`);
        if (pig) {
          const alloy = c.Cr > 0.2 || c.Cu > 0.3 || c.Ni > 0.3 || ["Al", "Mo", "Ti", "W", "V"].some((k) => c[k] > 0.1);
          if (c.Mn > 6) { code = "7201.50.00"; why = "Besi cermin (spiegeleisen): Mn > 6 % s.d. 30 %."; }
          else if (alloy) { code = "7201.50.00"; why = `Besi pig paduan (Catatan Subpos 1(a)): ${c.Ni > 0.3 ? "Ni > 0,3 %" : c.Cr > 0.2 ? "Cr > 0,2 %" : c.Cu > 0.3 ? "Cu > 0,3 %" : "Al/Mo/Ti/W/V > 0,1 %"}.`; }
          else { code = c.P <= 0.5 ? "7201.10.00" : "7201.20.00"; why = `Besi pig bukan paduan, fosfor ${f2(c.P)} %.`; }
        } else steps.push("Tidak memenuhi definisi besi pig maupun paduan fero. Perlu analisis lanjutan (mis. pos 72.03–72.06, atau Bab 75 bila nikel dominan).");
      }
      // cocokkan dengan uraian lampiran Permendag 17
      const fits = (r) => Object.entries(r.spec || {}).every(([k, s]) => s[0] === ">=" ? c[k] >= s[1] : c[k] >= s[1] && c[k] < s[2]) && (!r.form || r.form === form);
      const besiRows = S.rows.filter((r) => r.k === "besi");
      const rs = code ? besiRows.filter((r) => r.hs === code || r.hs2 === code) : [];
      const hitRows = rs.filter(fits);
      let lamp = "";
      if (hitRows.length) lamp = `<div class="callout ok-c"><b>Cocok dengan uraian lampiran:</b> ${hitRows.map((r) => `Permendag 17/2026 Lampiran ${r.lamp} no. ${r.no}: <i>${esc(r.u)}</i> → ${r.dok.map(DOK).join(" ")}`).join("<br>")}</div>`;
      else if (rs.length) lamp = `<div class="callout warn"><b>Pos tarif ini ada di lampiran dengan tanda "ex", tetapi komposisi/bentuknya tidak memenuhi uraian barang:</b> ${rs.map((r) => `<br>Lampiran ${r.lamp} no. ${r.no}: <i>${esc(r.u)}</i>`).join("")}<br>Barang yang tidak cocok dengan uraian berada di luar cakupan baris tersebut. Pastikan dengan Kemendag sebelum ekspor.</div>`;
      else if (code) lamp = `<div class="callout soft">Pos tarif ${code} tidak tercantum di Lampiran Permendag 17/2026.${code === "7202.21.00" ? " Perhatikan: baris fero-silikon di lampiran hanya memuat ex 7202.29.00 (Si ≤ 55 %) dengan Fe ≥ 75 %." : ""}</div>`;
      // FeNi: uraian dagang cocok baris FeNi, tetapi kode HS menurut Catatan Bab 72 berbeda
      const feni = besiRows.filter((r) => r.hs === "7202.60.00" && fits(r));
      if (code && code !== "7202.60.00" && c.Ni >= 2 && feni.length) lamp += `<div class="callout warn"><b>Perhatikan:</b> secara dagang barang ini bisa disebut FeNi/NPI dan memenuhi angka di uraian ${feni.map((r) => `Lampiran I no. ${r.no}`).join(", ")} (pos ex 7202.60.00). Tetapi menurut Catatan 1(c) dan Catatan Subpos 2 Bab 72, nikel ${f1(c.Ni)} % ${c.Ni <= 10 ? "(≤ 10 %)" : ""} belum menjadikannya paduan fero, sehingga kodenya ${code}. Ketidakselarasan ini perlu dikonfirmasi ke DJBC (penetapan klasifikasi) dan Kemendag sebelum ekspor.</div>`;
      out.innerHTML = `<ol class="tool-steps">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>${code ? verdict(code, esc(why)) : `<div class="tool-res"><p class="tr-l">Perkiraan pos tarif</p><p class="tr-code">Tidak dapat ditentukan dengan data ini</p></div>`}${lamp}`;
      termify(out, true);
    }
    box.addEventListener("input", calc);
    box.addEventListener("change", calc);
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pre]"); if (!b) return;
      const p = PRE[b.dataset.pre];
      EL.forEach(([k]) => { $("#fe" + k, box).value = p[k] != null ? p[k] : ""; });
      $("#feF", box).value = p.form || "lump";
      calc();
    });
    box.querySelector("[data-pre]").click();
  })();

  /* =========================================================
     10. alat: cek kewajiban dokumen
     ========================================================= */
  (function alatDok() {
    const box = $("#toolDok"); if (!box) return;
    const today = new Date(); const iso = (d) => d.toISOString().slice(0, 10);
    box.innerHTML = `<div class="tool"><div class="tool-grid">
      <label class="tf"><span>Komoditas</span><select id="dkK"><option value="batubara">Batubara</option><option value="sawit">Kelapa sawit</option><option value="besi">Paduan besi</option></select></label>
      <label class="tf tf-wide"><span>Barang (baris lampiran)</span><select id="dkR"></select></label>
      <label class="tf"><span>Tanggal rencana ekspor (PEB)</span><input type="date" id="dkD" value="${iso(today)}"></label>
      <label class="tf"><span>Eksportir</span><select id="dkE"><option value="bumn">BUMN Ekspor (PT DSI)</option><option value="lain">Pelaku usaha lain</option><option value="kontrak">Pelaku usaha dengan kontrak/perjanjian dengan Pemerintah</option></select></label>
      <label class="tf"><span>Tujuan ekspor</span><select id="dkT"><option value="usaha">Kegiatan usaha (jual-beli)</option><option value="nonusaha">Bukan usaha: contoh, pameran, penelitian, hibah</option></select></label>
      </div><div class="tool-out" aria-live="polite"></div></div>`;
    const K = $("#dkK", box), R = $("#dkR", box);
    function fillRows() {
      const k = K.value;
      R.innerHTML = S.rows.map((r, i) => r.k !== k ? "" : `<option value="${i}">${r.lamp ? "L." + r.lamp + " " : ""}${r.no}. ${r.ex ? "ex " : ""}${r.hs}${r.hs2 ? " / " + r.hs2 : ""} · ${esc(r.u.length > 70 ? r.u.slice(0, 68) + "…" : r.u)}</option>`).join("");
    }
    const li = (a) => `<ul class="dk-list">${a.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    function calc() {
      const r = S.rows[+R.value], E = $("#dkE", box).value, T = $("#dkT", box).value, D = $("#dkD", box).value;
      const out = $(".tool-out", box);
      if (!r || !D) { out.innerHTML = ""; return; }
      const pre = D < "2026-06-01", trans = D <= "2026-12-31";
      const phase = pre ? "Sebelum 1 Juni 2026" : trans ? "Masa transisi (1 Juni – 31 Desember 2026)" : "Mulai 1 Januari 2027";
      let who = "", docs = [], notes = [];
      const reg = S.regs[REG_OF[r.k]].short;
      if (pre) {
        out.innerHTML = `<div class="callout warn"><b>${phase}.</b> Permendag 15, 16, dan 17 Tahun 2026 belum berlaku. Ekspor mengikuti ketentuan sebelumnya (Permendag 23/2023 dan perubahannya; untuk sawit Permendag 26/2024 jo. 2/2025). PEB yang sudah terdaftar sebelum 1 Juni 2026 tetap dilayani DJBC.</div>`;
        return;
      }
      const kontrak = `Pengecualian dari kewajiban ekspor oleh BUMN Ekspor hanya bagi pelaku usaha yang punya kontrak atau perjanjian dengan Pemerintah yang memuat paling sedikit <b>investasi, divestasi, dan pengolahan/pemurnian di dalam negeri</b>, <b>dan</b> telah diputuskan dalam rapat koordinasi tingkat menteri (dipimpin Menko Perekonomian untuk komoditas nonpangan, atau Menko Pangan untuk komoditas pangan) (Pasal 4 PP 24/2026${r.k === "besi" ? "; Pasal 8 Permendag 17/2026" : ""}). Tanpa keputusan itu, perlakukan seperti "pelaku usaha lain".`;
      if (T === "nonusaha") {
        if (r.k === "sawit") {
          who = "Eksportir mana pun (dikecualikan dari NIB dan PE).";
          docs = ["Barang pribadi penumpang/awak/pelintas batas: tanpa surat keterangan.", "Barang pameran, contoh yang tidak diperdagangkan, penelitian, hibah/sosial/bencana: <b>surat keterangan</b> dari Dirjen atas nama Menteri, diajukan lewat SINSW (Pasal 19–22 Permendag 16/2026)."];
          notes = ["Eksportir wajib melapor realisasi atas surat keterangan; sanksi peringatan, pembekuan, penangguhan, sampai pencabutan bila tidak."];
        } else {
          who = "Mengikuti ketentuan pengecualian umum.";
          docs = [`Pengecualian ${r.k === "batubara" ? "ET Batubara dan LS" : "ketentuan ekspor paduan besi"} untuk ekspor yang bukan kegiatan usaha dilaksanakan sesuai peraturan kebijakan dan pengaturan ekspor yang umum (${r.k === "batubara" ? "Pasal 6 Permendag 15/2026" : "Pasal 5 ayat (1) Permendag 17/2026"}).`];
        }
      } else if (r.k === "batubara") {
        if (E === "bumn") { who = "BUMN Ekspor."; docs = ["<b>ET Batubara</b>: syarat IUP OPK Pengangkutan dan Penjualan, bukti penunjukan BUMN Ekspor, bukti terdaftar di sistem Kementerian ESDM (bila belum terintegrasi SINSW), surat pernyataan bermeterai asal batubara dari tambang yang sah. Berlaku <b>3 tahun</b> (atau sesuai masa izin usaha bila lebih pendek).", "<b>Laporan Surveyor</b> untuk tiap pengapalan, dimohon ke surveyor (lewat SINSW bila integrasi sistem minerba sudah berlaku)."]; }
        else if (trans) { who = "Pelaku usaha lain, <b>melalui BUMN Ekspor</b>."; docs = ["<b>ET Batubara</b> yang terbit sebelum 1 Juni 2026 berlaku s.d. 31 Desember 2026 (atau lebih awal bila masa berlakunya habis). ET non-BUMN baru/perpanjangan juga paling lama s.d. 31 Desember 2026. Syarat: IUP OP, IUPK OP, PKP2B/IUPK kelanjutan, atau IUP OPK Pengangkutan dan Penjualan.", "<b>Laporan Surveyor</b>.", "Melapor dan menyerahkan dokumen ekspor, kontrak penjualan, dan dokumen terkait ke BUMN Ekspor, dan/atau memberi data lewat sistem yang terintegrasi dengan BUMN Ekspor."]; notes = ["Bukti batas waktu: nomor dan tanggal pendaftaran PEB paling lambat 31 Desember 2026.", "Bila ekspor sudah dialihkan sepenuhnya ke BUMN Ekspor sebelum tanggal itu, hanya BUMN Ekspor yang boleh mengekspor."]; }
        else { who = "<b>Hanya BUMN Ekspor.</b> Pelaku usaha lain tidak dapat lagi mengekspor sendiri."; docs = ["Produsen tetap dapat menyalurkan batubaranya untuk diekspor oleh BUMN Ekspor, yang bertindak sebagai pemilik barang atau perantara tunggal (PP 24/2026). ET Batubara dan LS dipegang/dimohon oleh BUMN Ekspor."]; }
      } else if (r.k === "sawit") {
        const ucoRes = r.g === "UCO" || r.g === "Residu";
        if (ucoRes) notes.push(`<b>Layanan PE ${r.g} dihentikan sementara</b> sampai rapat koordinasi di bidang pangan menyepakati kebijakannya (Pasal 4 dan 42). Bila nanti dibuka, permohonan wajib dilengkapi alokasi yang disepakati rapat itu. PE ${r.g} yang terbit sebelum 1 Juni 2026 tetap berlaku sampai habis.`);
        const pe = `<b>${esc(r.pe[0])}</b> (dasar: Hak Ekspor dari pengakuan DMO minyak goreng MINYAKITA di SIMIRAH, termasuk hasil pengalihan/konversi Hak Ekspor RBDPL), atau <b>${esc(r.pe[1])}</b> (dasar: Hak Ekspor Program Percepatan).`;
        if (E === "bumn") { who = "BUMN Ekspor."; docs = [pe, "PE terbit otomatis lewat SINSW → INATRADE (berkode QR), berlaku <b>6 bulan</b>, untuk <b>satu kali</b> PEB (satu PEB boleh memakai lebih dari satu PE). Sisa yang tidak terealisasi tidak kembali menjadi Hak Ekspor."]; }
        else if (trans) { who = "Pelaku usaha lain yang memiliki Hak Ekspor, <b>melalui BUMN Ekspor</b>."; docs = [pe, "Permohonan PE baru paling lambat 31 Desember 2026; masa berlakunya paling lama s.d. 31 Desember 2026.", "Melapor/menyerahkan dokumen ekspor dan kontrak ke BUMN Ekspor, dan/atau memberi data lewat sistem terintegrasi."]; notes.push("Bukti batas waktu: nomor dan tanggal pendaftaran PEB paling lambat 31 Desember 2026."); }
        else { who = "<b>Hanya BUMN Ekspor.</b>"; docs = ["Pelaku usaha lain tidak dapat lagi memohon PE. Hak Ekspor RBDPL Program MGR dapat dialihkan ke BUMN Ekspor lewat SINSW."]; }
        if (E === "bumn" || trans) docs.push("Dikenai <b>bea keluar</b> dan <b>tarif layanan BPDP</b> (pungutan ekspor).", "<b>Laporan realisasi</b> bulanan paling lambat tanggal 15 bulan berikutnya lewat SINSW, baik terealisasi maupun tidak.");
      } else {
        if (r.lamp === "I") {
          if (trans) { who = E === "bumn" ? "BUMN Ekspor yang memiliki IUP OPK Pengangkutan dan Penjualan." : "Perusahaan pemegang IUP OP, IUPK OP, IUP OPK Pengangkutan dan Penjualan, atau IUI, <b>melalui BUMN Ekspor</b>."; docs = ["<b>Laporan Surveyor</b> (verifikasi/penelusuran teknis)."]; if (E !== "bumn") { docs.push("Melapor dan menyerahkan dokumen ekspor dan kontrak ke BUMN Ekspor, dan/atau memberi data lewat sistem terintegrasi."); notes.push("LS hanya dapat dipakai pelaku usaha untuk ekspor melalui BUMN Ekspor dengan PEB terdaftar paling lambat 31 Desember 2026."); } }
          else { who = E === "bumn" ? "BUMN Ekspor yang memiliki IUP OPK Pengangkutan dan Penjualan." : "Hanya BUMN Ekspor, atau perusahaan pemegang IUPK yang memiliki kerja sama dengan Pemerintah dan telah ditunjuk sesuai peraturan."; docs = ["<b>Laporan Surveyor</b>."]; }
          notes.push("Data yang diteliti antara LS dan PEB: pos tarif/HS, identitas eksportir, jumlah dan satuan barang.");
        } else {
          if (trans) { who = E === "bumn" ? "BUMN Ekspor." : "Eksportir mana pun."; docs = E === "bumn" ? ["Tanpa LS."] : ["Tanpa LS dan <b>tanpa</b> Surat Keterangan.", "<b>Wajib melaporkan pelaksanaan ekspornya ke BUMN Ekspor.</b>"]; }
          else { who = E === "bumn" ? "BUMN Ekspor." : "Hanya BUMN Ekspor, kecuali eksportir yang memegang Surat Keterangan."; docs = E === "bumn" ? ["Tanpa LS."] : ["<b>Surat Keterangan (Suket)</b> berdasarkan konfirmasi/keterangan dari BUMN Ekspor yang memuat nama eksportir, pos tarif/HS, uraian barang, dan masa berlaku.", "Suket bersifat non-transaksional (tidak per pengapalan); masa berlakunya mengikuti konfirmasi BUMN Ekspor; satu eksportir boleh punya lebih dari satu Suket."]; }
        }
      }
      if (E === "kontrak" && T === "usaha") notes.unshift(kontrak);
      out.innerHTML = `<div class="dk-res ${KC[r.k]}"><p class="tr-l">${phase} · ${reg}${r.lamp ? " Lampiran " + r.lamp : ""} no. ${r.no}</p>
        <p class="dk-code">${r.ex ? '<span class="ex">ex</span> ' : ""}${codeLink(r.hs)}${r.hs2 ? " / " + codeLink(r.hs2) : ""} <span class="small">${esc(r.u)}</span></p>
        <p class="dk-h">Siapa yang boleh mengekspor</p><p>${who}</p>
        <p class="dk-h">Dokumen dan kewajiban</p>${li(docs)}
        ${notes.length ? `<p class="dk-h">Perlu diperhatikan</p>${li(notes)}` : ""}
        <p class="dk-h">Selalu berlaku</p>${li(["Ketentuan ini juga berlaku untuk pengeluaran dari KPBPB, KEK, dan Tempat Penimbunan Berikat ke luar Daerah Pabean.", "Pos tarif, jumlah, dan satuan di PEB harus sama dengan yang tercantum di izin/LS. Uraian barang harus cocok dengan uraian di lampiran (terutama untuk pos tarif bertanda ex).", "Penyalahgunaan dokumen (LS, PE, Suket) dapat dikenai sanksi administratif, di samping sanksi lain."])}</div>`;
      termify(out, true);
    }
    K.addEventListener("change", () => { fillRows(); calc(); });
    box.addEventListener("change", (e) => { if (e.target !== K) calc(); });
    box.addEventListener("input", (e) => { if (e.target.type === "date") calc(); });
    fillRows(); calc();
  })();

  /* ---------- lapisan kartu melayang (bertingkat) ----------
     Istilah atau kode di dalam kartu bisa disorot/ketuk lagi untuk membuka kartu
     berikutnya di atasnya. Kartu yang diklik "disematkan" (tidak hilang saat kursor pergi).
     ← menutup kartu teratas, ✕ menutup semua, Esc menutup satu per satu. */
  const layer = document.createElement("div");
  layer.className = "tip-layer"; layer.id = "tipLayer";
  document.body.appendChild(layer);
  const stack = []; // { el, kind, key, anchor, pinned, title }
  let hideT = 0, showT = 0;
  const GL = {}; S.glos.forEach((g) => { GL[g.t] = g; });
  const narrow = () => matchMedia("(max-width: 640px), (pointer: coarse)").matches;
  const keyOf = (el) => (el.dataset.code ? ["code", el.dataset.code] : ["term", el.dataset.term]);
  const levelOf = (node) => { const c = node.closest(".tip"); return c ? +c.dataset.level + 1 : 0; };
  function tipBody(kind, key) {
    if (kind === "term") {
      const g = GL[key];
      return { k: S.glosCat[g.c], t: g.t, a: (g.a || "").split("|").filter(Boolean).join(" · "), b: `<p>${esc(g.d)}</p>${g.x ? `<p class="tip-x">${esc(g.x)}</p>` : ""}`, act: `<a class="btn small" href="#${glosId(g.t)}">Di glosarium</a>${g.go && PAGE[g.go] ? `<a class="btn small" href="#${g.go}">${esc(PAGE[g.go].short)}</a>` : ""}` };
    }
    const I = IX[key], rs = rowsOf(key), st = status(key);
    return { k: `Pos tarif BTKI 2022 · Bab ${I.bab}`, t: key, a: "", b: `<p>${esc(I.id)}</p><p class="tip-x" lang="en">${esc(I.en)}</p><div class="tip-hs"><span class="tip-hs-l">Status di Permendag 15–17/2026</span>${badge(st)}${rs.map((r) => `<span class="small">${S.regs[REG_OF[r.k]].short}${r.lamp ? " L." + r.lamp : ""} no. ${r.no}: ${esc(r.u.length > 90 ? r.u.slice(0, 88) + "…" : r.u)} ${r.dok.map(DOK).join(" ")}</span>`).join("")}</div>`, act: S.codes[key] ? `<a class="btn small" href="#kode/${key}">Buka kartu kode</a>` : "" };
  }
  function place(t) {
    const el = t.el;
    if (layer.classList.contains("sheet")) { el.style.left = el.style.top = ""; return; }
    const a = t.anchor && t.anchor.isConnected ? t.anchor.getBoundingClientRect() : null;
    const w = el.offsetWidth, h = el.offsetHeight;
    let x = (innerWidth - w) / 2, y = Math.max(8, (innerHeight - h) / 3);
    if (a) {
      x = Math.min(Math.max(8, a.left - 16), innerWidth - w - 8);
      y = a.bottom + 8;
      if (y + h > innerHeight - 8 && a.top - h - 8 > 8) y = a.top - h - 8;
      if (y + h > innerHeight - 8) y = Math.max(8, innerHeight - h - 8);
    }
    el.style.left = x + "px"; el.style.top = y + "px";
  }
  function openTip(anchor, level, pin) {
    const [kind, key] = keyOf(anchor);
    if (kind === "term" ? !GL[key] : !IX[key]) return null;
    closeFrom(level);
    const T = tipBody(kind, key);
    const parent = stack[level - 1];
    const el = document.createElement("div");
    el.className = "tip" + (pin ? " pinned" : "");
    el.dataset.level = level;
    el.style.zIndex = 1000 + level;
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", T.t);
    el.innerHTML = `<div class="tip-head">${level ? `<button type="button" class="tip-back" aria-label="Kembali ke ${esc(parent ? parent.title : "kartu sebelumnya")}">←</button>` : ""}<div class="tip-titles">${level && parent ? `<span class="tip-trail">dari: ${esc(parent.title)}</span>` : ""}<span class="tip-kind">${esc(T.k)}</span><span class="tip-title">${esc(T.t)}</span>${T.a ? `<span class="tip-alias">${esc(T.a)}</span>` : ""}</div><button type="button" class="tip-x-btn" aria-label="Tutup semua kartu">✕</button></div><div class="tip-body">${T.b}</div>${T.act ? `<div class="tip-actions">${T.act}</div>` : ""}`;
    // tandai istilah di dalam kartu sebelum dipasang (penanda biasa melewati lapisan kartu),
    // kecuali istilah/kode kartu ini sendiri dan kartu-kartu di bawahnya
    const body = $(".tip-body", el);
    termify(body, true);
    const own = new Set(stack.slice(0, level).map((t) => t.kind + ":" + t.key).concat(kind + ":" + key));
    $$(".term", body).forEach((sp) => { const [k2, v2] = keyOf(sp); if (own.has(k2 + ":" + v2)) sp.replaceWith(document.createTextNode(sp.textContent)); });
    layer.classList.toggle("sheet", narrow());
    layer.appendChild(el);
    const t = { el, kind, key, anchor, pinned: !!pin, title: T.t };
    stack[level] = t;
    if (pin) for (let i = 0; i < level; i++) pinTip(i);
    if (anchor.classList) anchor.classList.add("term-open");
    place(t);
    return t;
  }
  function pinTip(i) { const t = stack[i]; if (t && !t.pinned) { t.pinned = true; t.el.classList.add("pinned"); } }
  function closeFrom(level) {
    for (let i = stack.length - 1; i >= level; i--) {
      const t = stack[i]; if (!t) continue;
      if (t.anchor && t.anchor.classList) t.anchor.classList.remove("term-open");
      layer.removeChild(t.el);
    }
    stack.length = Math.min(stack.length, Math.max(0, level));
    if (!stack.length) layer.classList.remove("sheet");
  }
  const closeTip = () => closeFrom(0);
  // kursor pergi dari semua kartu & istilah: tutup kartu yang tidak disematkan
  function laterHide() {
    clearTimeout(hideT);
    hideT = setTimeout(() => { const i = stack.findIndex((t) => !t.pinned); if (i >= 0) closeFrom(i); }, 300);
  }
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine) {
    document.addEventListener("mouseover", (e) => {
      if (!e.target.closest) return;
      const term = e.target.closest(".term");
      if (term || e.target.closest(".tip")) clearTimeout(hideT);
      if (!term) return;
      const lvl = levelOf(term), cur = stack[lvl];
      if (cur && cur.anchor === term) return;
      if (cur && cur.pinned && !lvl) return; // kartu utama yang disematkan tidak diganti hanya karena disorot
      clearTimeout(showT);
      showT = setTimeout(() => openTip(term, lvl, false), lvl ? 220 : 160);
    });
    document.addEventListener("mouseout", (e) => {
      if (!e.target.closest) return;
      const from = e.target.closest(".term") || e.target.closest(".tip");
      if (!from) return;
      if (e.target.closest(".term")) clearTimeout(showT);
      const to = e.relatedTarget;
      if (to && to.closest && (to.closest(".tip") || to.closest(".term"))) return;
      laterHide();
    });
  }
  document.addEventListener("click", (e) => {
    const tip = e.target.closest(".tip");
    if (e.target.closest(".tip-x-btn")) { closeTip(); return; }
    if (e.target.closest(".tip-back")) { closeFrom(+tip.dataset.level); return; }
    const term = e.target.closest(".term");
    if (term) {
      e.preventDefault(); clearTimeout(showT);
      const lvl = levelOf(term), cur = stack[lvl];
      if (cur && cur.anchor === term) { if (cur.pinned) closeFrom(lvl); else for (let i = 0; i <= lvl; i++) pinTip(i); return; }
      openTip(term, lvl, true);
      return;
    }
    if (tip) {
      if (e.target.closest("a")) { closeTip(); return; }
      const lvl = +tip.dataset.level; for (let i = 0; i <= lvl; i++) pinTip(i);
      return;
    }
    if (stack.length) closeTip();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && stack.length) {
      e.preventDefault();
      const top = stack.length - 1, back = stack[top].anchor;
      closeFrom(top);
      if (back && back.isConnected && back.closest(".tip")) back.focus({ preventScroll: true });
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("term")) {
      e.preventDefault();
      const t = openTip(e.target, levelOf(e.target), true);
      const f = t && $(".term, .tip-x-btn", t.el); if (f) f.focus({ preventScroll: true });
    }
  });
  // halaman digulir: kartu yang menempel pada istilah ikut ditutup (kecuali mode lembar bawah)
  addEventListener("scroll", () => { if (stack.length && !layer.classList.contains("sheet")) closeTip(); }, { passive: true });
  addEventListener("resize", () => stack.forEach(place));
  document.addEventListener("pagechange", closeTip);

  /* =========================================================
     12. pencarian global
     ========================================================= */
  const gIn = $("#gSearch"), gOut = $("#gResults");
  let IDX = null, hits = [];
  function buildIdx() {
    IDX = [];
    ORDER.forEach((id) => {
      const P = PAGE[id], lead = $(".lead", P.el);
      IDX.push({ g: "Halaman", label: P.short.replace(/&amp;/g, "&"), sub: lead ? lead.textContent : "", go: "#" + id });
      $$("h2", P.el).forEach((h) => { const c = h.cloneNode(true); $$(".h-anchor, .sec-tog", c).forEach((x) => x.remove()); IDX.push({ g: "Bagian halaman", label: c.textContent.trim(), sub: P.short.replace(/&amp;/g, "&"), go: "#" + (h.id || id) }); });
    });
    Object.keys(IX).filter((c) => c.length === 10).forEach((c) => {
      const rs = rowsOf(c);
      IDX.push({ g: "Kode HS", label: `${c} ${IX[c].id}`, sub: (rs.length ? rs.map((r) => r.u).join(" · ") : ST[status(c)] ? ST[status(c)][0] : "") + " " + IX[c].en, go: S.codes[c] ? "#kode/" + c : "#" + S.kom[S.chapters[IX[c].bab].kom].page, code: c.replace(/\./g, "") });
    });
    S.glos.forEach((g) => IDX.push({ g: "Istilah", label: g.t, sub: (g.a ? g.a.split("|").join(", ") + " — " : "") + g.d, go: "#" + glosId(g.t) }));
    Object.entries(S.faq).forEach(([pid, qs]) => qs.forEach(([q, a], i) => IDX.push({ g: "Tanya-jawab", label: q, sub: a, go: `#faq-${pid}-${i + 1}` })));
    IDX.forEach((e) => { e.n = norm(e.label); e.ns = norm(e.sub); });
  }
  function search() {
    if (!IDX) buildIdx();
    const q = norm(gIn.value.trim());
    if (!q) { gOut.hidden = true; gIn.setAttribute("aria-expanded", "false"); return; }
    const words = q.split(/\s+/), digits = q.replace(/[^0-9]/g, "");
    hits = IDX.map((e) => {
      let s = 0;
      if (e.code && digits.length >= 4 && e.code.startsWith(digits)) s = 100 - (e.code.length - digits.length);
      else if (words.every((w) => e.n.includes(w))) s = e.n.startsWith(words[0]) ? 60 : 40;
      else if (words.every((w) => (e.n + " " + e.ns).includes(w))) s = 15;
      return [s, e];
    }).filter(([s]) => s > 0).sort((a, b) => b[0] - a[0]).slice(0, 14).map(([, e]) => e);
    const order = ["Kode HS", "Halaman", "Bagian halaman", "Istilah", "Tanya-jawab"];
    hits.sort((a, b) => order.indexOf(a.g) - order.indexOf(b.g));
    let g = null;
    gOut.innerHTML = hits.length ? hits.map((e, i) => (e.g !== g ? `<div class="sr-g">${(g = e.g)}</div>` : "") + `<button type="button" class="sr-item${i === 0 ? " sel" : ""}" role="option" data-i="${i}"><span class="sr-l">${esc(e.label)}</span><span class="sr-s">${esc(e.sub.slice(0, 96))}</span></button>`).join("") : `<div class="sr-empty">Tidak ditemukan. Coba kata lain, atau kode tanpa titik (mis. 720260).</div>`;
    gOut.hidden = false; gIn.setAttribute("aria-expanded", "true");
  }
  function choose(i) { const e = hits[i]; if (!e) return; gOut.hidden = true; gIn.blur(); if (location.hash === e.go) route(); else location.hash = e.go; }
  gIn.addEventListener("input", search);
  gIn.addEventListener("focus", () => gIn.value && search());
  gIn.addEventListener("keydown", (e) => {
    const items = $$(".sr-item", gOut); let k = items.findIndex((x) => x.classList.contains("sel"));
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!items.length) return; k = (k + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items.forEach((x, j) => x.classList.toggle("sel", j === k)); items[k].scrollIntoView({ block: "nearest" }); }
    else if (e.key === "Enter") { e.preventDefault(); choose(k < 0 ? 0 : +items[k].dataset.i); }
    else if (e.key === "Escape") { gOut.hidden = true; gIn.blur(); }
  });
  gOut.addEventListener("mousedown", (e) => { if (e.target.closest(".sr-item")) e.preventDefault(); });
  gOut.addEventListener("click", (e) => { const b = e.target.closest(".sr-item"); if (b) { e.stopPropagation(); choose(+b.dataset.i); } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) gOut.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); gIn.focus(); gIn.select(); }
  });

  /* =========================================================
     bagan alir berwarna: panah bergradasi + animasi saat disorot
     ========================================================= */
  const FLOWC = 8;
  let flowUid = 0;
  const fcol = (i) => `--f${(i % FLOWC) + 1}`;
  // satu panah SVG: garis bergradasi dari warna asal (ca) ke warna tujuan (cb)
  function edgeSVG(id, x1, y1, x2, y2, ca, cb, attrs = "") {
    const my = (y1 + y2) / 2;
    const d = x1 === x2 ? `M${x1},${y1} L${x2},${y2}` : `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
    return `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" style="stop-color:var(${ca})"/><stop offset="1" style="stop-color:var(${cb})"/></linearGradient>`
      + `<marker id="${id}m" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(${cb})"/></marker>`
      + `<path class="fl-edge" ${attrs} d="${d}" stroke="url(#${id}g)" marker-end="url(#${id}m)"/>`;
  }

  /* ---- langkah alur (ol.flow-steps) ---- */
  $$("ol.flow-steps").forEach((ol) => {
    const steps = [...ol.children];
    if (steps.length < 2) return;
    const fid = "fl" + ++flowUid;
    const H = 40;
    steps.forEach((li, i) => {
      li.classList.add("fl-step");
      li.style.setProperty("--sc", `var(${fcol(i)})`);
      li.tabIndex = 0;
      li.dataset.i = i;
    });
    steps.slice(0, -1).forEach((li, i) => {
      const a = document.createElement("li");
      a.className = "fl-arrow";
      a.dataset.a = i;
      a.setAttribute("aria-hidden", "true");
      a.innerHTML = `<svg viewBox="0 0 30 ${H}" width="30" height="${H}">${edgeSVG(`${fid}-${i}`, 15, 1, 15, H - 4, fcol(i), fcol(i + 1))}</svg>`;
      li.after(a);
    });
    const arrows = $$(".fl-arrow", ol);
    const DEF = "Arahkan kursor (atau ketuk) ke sebuah langkah untuk melihat alurnya.";
    const hint = document.createElement("p");
    hint.className = "fl-hint no-term";
    hint.setAttribute("aria-live", "polite");
    hint.textContent = DEF;
    ol.before(hint);
    const title = (i) => esc(($("b", steps[i]) || steps[i]).textContent.trim().replace(/\s+/g, " "));
    const tag = (i) => `<b style="color:var(${fcol(i)})">${i + 1}. ${title(i)}</b>`;
    function set(cur, edge) {
      const on = cur != null || edge != null;
      ol.classList.toggle("hl", on);
      steps.forEach((s, j) => {
        s.classList.toggle("cur", j === cur);
        s.classList.toggle("up", on && (cur != null ? j === cur - 1 : j === edge));
        s.classList.toggle("down", on && (cur != null ? j === cur + 1 : j === edge + 1));
      });
      arrows.forEach((a) => { const k = +a.dataset.a; a.classList.toggle("on", cur != null ? k === cur - 1 || k === cur : k === edge); });
      hint.classList.toggle("on", on);
      if (!on) { hint.textContent = DEF; hint.style.removeProperty("--sc"); return; }
      if (edge != null) { hint.style.setProperty("--sc", `var(${fcol(edge + 1)})`); hint.innerHTML = `${tag(edge)} <span class="fl-to">→</span> ${tag(edge + 1)}`; return; }
      hint.style.setProperty("--sc", `var(${fcol(cur)})`);
      hint.innerHTML = `${tag(cur)}<span class="fl-sep"> · </span>`
        + (cur > 0 ? `← dari: ${title(cur - 1)}` : "titik awal")
        + `<span class="fl-sep"> · </span>`
        + (cur < steps.length - 1 ? `→ berikutnya: ${title(cur + 1)}` : "langkah terakhir");
    }
    ol.addEventListener("mouseover", (e) => {
      const s = e.target.closest(".fl-step"), a = e.target.closest(".fl-arrow");
      if (s && s.parentNode === ol) set(+s.dataset.i, null);
      else if (a && a.parentNode === ol) set(null, +a.dataset.a);
    });
    ol.addEventListener("mouseleave", () => set(null, null));
    ol.addEventListener("focusin", (e) => { const s = e.target.closest(".fl-step"); if (s && s.parentNode === ol) set(+s.dataset.i, null); });
    ol.addEventListener("focusout", (e) => { if (!ol.contains(e.relatedTarget)) set(null, null); });
  });

  /* ---- peta besar: PP 24 → Permendag → Bab → PEB ---- */
  const boxKey = (el) => (el.className.match(/\bk-(bb|sw|fe)\b/) || [])[1] || "";
  $$(".peta").forEach((peta) => {
    const pid = "pt" + ++flowUid;
    const links = $$(".peta-arrow", peta).map((old) => {
      const d = document.createElement("div");
      d.className = "peta-link";
      d.setAttribute("aria-hidden", "true");
      old.replaceWith(d);
      return d;
    });
    const ports = (el) => (el.classList.contains("peta-lv") ? [...el.children] : [el]);
    function draw() {
      if (!peta.offsetWidth) return;
      links.forEach((ln, li) => {
        const W = ln.offsetWidth, H = ln.offsetHeight, L = ln.getBoundingClientRect().left;
        const up = ports(ln.previousElementSibling), dn = ports(ln.nextElementSibling);
        const cx = (el) => { const r = el.getBoundingClientRect(); return Math.round(r.left - L + r.width / 2); };
        const stacked = (arr) => arr.length > 1 && Math.abs(cx(arr[0]) - cx(arr[1])) < 4;
        let out = "";
        const pairs = [];
        if (stacked(up) || stacked(dn)) {
          // layar sempit: satu kolom, cukup satu panah di tengah
          pairs.push([W / 2, W / 2, up[up.length - 1], dn[0], ""]);
        } else {
          const off = (n, j) => (j - (n - 1) / 2) * 34; // titik pangkal/ujung dibuat sedikit renggang
          if (up.length === 1) dn.forEach((d, j) => pairs.push([cx(up[0]) + (dn.length > 1 ? off(dn.length, j) : 0), cx(d), up[0], d, boxKey(d)]));
          else if (dn.length === 1) up.forEach((u, j) => pairs.push([cx(u), cx(dn[0]) + off(up.length, j), u, dn[0], boxKey(u)]));
          else dn.forEach((d) => { const u = up.find((x) => boxKey(x) === boxKey(d)); if (u) pairs.push([cx(u), cx(d), u, d, boxKey(d)]); });
        }
        pairs.forEach(([x1, x2, a, b, k], j) => {
          const ca = boxKey(a) ? `--k-${boxKey(a)}` : "--fl-top";
          const cb = boxKey(b) ? `--k-${boxKey(b)}` : "--fl-top";
          out += edgeSVG(`${pid}-${li}-${j}`, x1, 2, x2, H - 5, ca, cb, `data-k="${k}"`);
        });
        ln.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${out}</svg>`;
      });
      set(curKey);
    }
    let curKey = null;
    function set(k) {
      curKey = k;
      const all = k === "*";
      peta.classList.toggle("hl", !!k && !all);
      $$(".peta-box", peta).forEach((b) => b.classList.toggle("on", !!k && (all || boxKey(b) === k || !boxKey(b))));
      $$(".fl-edge", peta).forEach((p) => p.classList.toggle("on", !!k && (all || p.dataset.k === k || !p.dataset.k)));
    }
    peta.addEventListener("mouseover", (e) => { const b = e.target.closest(".peta-box"); if (b) set(boxKey(b) || "*"); });
    peta.addEventListener("mouseleave", () => set(null));
    peta.addEventListener("focusin", (e) => { const b = e.target.closest(".peta-box"); if (b) set(boxKey(b) || "*"); });
    peta.addEventListener("focusout", (e) => { if (!peta.contains(e.relatedTarget)) set(null); });
    if (window.ResizeObserver) new ResizeObserver(draw).observe(peta); else addEventListener("resize", draw);
    document.addEventListener("pagechange", () => requestAnimationFrame(draw));
  });

  /* ---------- mulai ---------- */
  window.APP = { show, route, PAGE, ORDER, current: () => current, termify };
  route();
})();
