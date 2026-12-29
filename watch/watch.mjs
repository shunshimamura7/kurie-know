// 取引所の注意報（2026-12-19 分身。しゅん「KuCoin もう送金とか危ないらしい。そういう最新情報もこのツールで更新するんだよ・全部最新情報で」）
// 各取引所・国・報道の公式の一覧を読み、出金・送金の停止や制限・撤退・制裁・流出などの見出しを拾って watch.json に書く。AI を使わない・鍵なし・費用 0。
//  node watch/watch.mjs --where=gh|pc|all [--prev=前の watch.json] [--out=watch.json]
//  ・gh：GitHub の機械（このリポジトリの Actions・毎時）／pc：日本の外から読めない出所（Kurie Nova の PC の実行機・毎時）
//  ・前の結果を引き継ぐ：一度拾った見出しは first（初めて見た時）を残し、200日で捨てる。一覧から消えても残す（消えた事も事実なので）
//  ・送付先の一覧（type page）は、載っている取引所の名前を前と比べ、消えた・増えたを1件ずつ出す
import fs from "node:fs";
import { SOURCES } from "./sources.mjs";
import { classify } from "./classify.mjs";
import { EX, exIn } from "./ex.mjs";

const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || "").split("=").slice(1).join("=") || d;
const WHERE = arg("where", "gh"), PREV = arg("prev", ""), OUT = arg("out", "watch.json");
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const NOW = new Date().toISOString();
const KEEP_DAYS = 200;

const dec = (s) => String(s).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;|&#x27;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));
const strip = (h) => dec(String(h).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const abs = (u, base) => { try { return new URL(dec(u), base).href; } catch { return null; } };

/** 文字・URL から日付（YYYY-MM-DD）。見つからなければ null */
export function dateIn(...xs) {
  for (const x of xs) {
    if (x == null) continue;
    if (typeof x === "number" || /^\d{10,13}$/.test(String(x))) { const n = +x; const d = new Date(n < 1e12 ? n * 1000 : n); if (d.getFullYear() > 2015) return d.toISOString().slice(0, 10); continue; }
    const s = String(x);
    const isUrl = /^https?:/.test(s);
    let m = isUrl ? null : s.match(/(20\d\d)\s*[./年-]\s*(\d{1,2})\s*[./月-]\s*(\d{1,2})/);
    if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
    m = s.match(/\/(20\d\d)\/(\d{2})(\d{2})\d{0,2}\//) || s.match(/\/(20\d\d)(\d{2})(\d{2})[-_/]/);
    if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31) return `${m[1]}-${m[2]}-${m[3]}`;
    m = s.match(/^(\w{3}), (\d{1,2}) (\w{3}) (20\d\d)/) || s.match(/(20\d\d-\d\d-\d\d)T/);
    if (m) { const d = new Date(s); if (!isNaN(d)) return d.toISOString().slice(0, 10); }
    m = s.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}),? (20\d\d)\b/);
    if (m) { const d = new Date(`${m[1]} ${m[2]}, ${m[3]} 12:00 UTC`); if (!isNaN(d)) return d.toISOString().slice(0, 10); }
  }
  return null;
}

/** 見出しの頭に日付（「2026.12.25 【重要】…」）があれば、それがお知らせの日。下書きを作った日（created_at）と7日以内のずれの時だけ使う（BitTrade の MEXC：作った日 12/23・お知らせ 12/25） */
export function titleDate(title, made) {
  const m = String(title || "").normalize("NFKC").match(/^\s*[【\[(]?\s*(20\d\d)[./年-](\d{1,2})[./月-](\d{1,2})(?!\d)/);
  if (!m || !made) return made;
  const d = `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`, gap = Math.abs(Date.parse(d) - Date.parse(made));
  return gap <= 7 * 86400e3 ? d : made;
}

/** 「一時停止」のお知らせの本文の頭に「再開いたしました」と追記されている（OKJ 11/30 の国内宛ての一時停止は 12/1 に再開）＝もう終わった停止なので出さない */
export const resumed = (title, body) => /一時停止|停止/.test(title || "") && typeof body === "string" && /(再開|復旧)(いた)?(し|済)/.test(strip(body).slice(0, 80));

async function get(u, json) {
  const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "ja,en;q=0.8", Accept: json ? "application/json" : "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8" }, signal: AbortSignal.timeout(30000), redirect: "follow" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.text();
}

/** 一覧のページのリンク（見出し・URL・近くの日付）。pick があれば URL にそれを含む物だけ */
function fromHtml(h, src) {
  const out = [], seen = new Set();
  for (const m of h.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]{0,30000}?)<\/a>/gi)) {
    const url = abs(m[1], src.url); if (!url || seen.has(url)) continue;
    if (src.pick && !url.includes(src.pick)) continue;
    let text = strip(m[2]);
    // カードの形（リンクは中身が空で、後ろに「日付｜札｜見出し｜本文」が並ぶ。bitbank のブログ）
    if (!text && src.card) {
      const segs = h.slice(m.index + m[0].length, m.index + m[0].length + 15000).split(new RegExp("<a\\b[^>]*" + src.pick.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"), "i"))[0].split(/<[^>]+>/).map((x) => strip(x)).filter(Boolean);
      const di = segs.findIndex((x) => /^\d{4}[./-]\d{1,2}[./-]\d{1,2}$/.test(x));
      const t = segs.slice(di + 1).find((x) => x.length >= 8);
      if (di >= 0 && t) text = segs[di] + " " + t;
    }
    if (text.length < 8 || text.length > 300) continue;
    const near = h.slice(Math.max(0, m.index - 300), m.index);
    seen.add(url);
    out.push({ title: text.replace(/^(\d{4}[./]\d{1,2}[./]\d{1,2}|\d{4}年\d{1,2}月\d{1,2}日)\s*/, "").slice(0, 200), url, date: dateIn(text, url, strip(near).slice(-40)) });
  }
  // Next.js などのページに埋めた JSON（bitFlyer のトップのお知らせなど）
  for (const m of h.matchAll(/<script[^>]*(?:__NEXT_DATA__|application\/json)[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { for (const x of walk(JSON.parse(m[1]), src)) if (!seen.has(x.url) && (!src.pick || x.url.includes(src.pick))) { seen.add(x.url); out.push(x); } } catch {}
  }
  return out;
}
const TITLE_K = ["title", "annTitle", "name", "headline", "subject"], URL_K = ["html_url", "url", "annUrl", "link", "href", "path", "code", "slug"], DATE_K = ["publication_date", "datetime", "date", "publishDate", "releaseDate", "pTime", "businessPTime", "cTime", "created_at", "updated_at", "publish_ts", "publishTime", "releasedAt", "publishedAt", "createdAt", "first_publish_at", "edited_at"];
/** JSON の中の「見出し＋リンク」の物を全部（公式の API の形はまちまちなので、名前で探す） */
function* walk(o, src, depth = 0) {
  if (!o || typeof o !== "object" || depth > 12) return;
  if (Array.isArray(o)) { for (const x of o) yield* walk(x, src, depth + 1); return; }
  const tk = TITLE_K.find((k) => typeof o[k] === "string" && o[k].length >= 6);
  const uk = URL_K.find((k) => typeof o[k] === "string" && o[k].length >= 2);
  if (tk && uk) {
    let u = o[uk];
    if (uk === "code" && src.base) u = src.base + u;
    else if (!/^https?:/.test(u)) u = src.base ? (src.base.replace(/\/$/, "") + (u.startsWith("/") ? u : "/" + u)) : abs(u, src.url);
    if (/\/api\/v2\/help_center/.test(u) && o.html_url) u = o.html_url;
    const dk = DATE_K.find((k) => o[k] != null && o[k] !== "");
    if (u && !/\.(png|jpe?g|svg|webp|css|js)(\?|$)/i.test(u)) yield { title: strip(o[tk]).slice(0, 200), url: u, date: titleDate(o[tk], dateIn(dk ? o[dk] : null, u)), done: resumed(o[tk], o.body) };
  }
  for (const v of Object.values(o)) if (v && typeof v === "object") yield* walk(v, src, depth + 1);
}
function fromRss(h) {
  const out = [];
  for (const m of h.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)) {
    const b = m[0];
    const title = strip((b.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.replace(/<!\[CDATA\[|\]\]>/g, "") || "");
    let url = (b.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || (b.match(/<link[^>]*href=["']([^"']+)/i) || [])[1] || "";
    url = dec(url.replace(/<!\[CDATA\[|\]\]>/g, "").trim());
    const date = dateIn((b.match(/<(pubDate|published|updated|dc:date)>([\s\S]*?)<\/\1>/i) || [])[2]);
    if (title && url) out.push({ title, url, date });
  }
  return out;
}
/** ページに載っている取引所の名前（送付先の一覧）。Zendesk の API なら本文 body */
function namesOnPage(h) {
  let text = h;
  try { const j = JSON.parse(h); text = j.article?.body ?? j.body ?? h; } catch {}
  text = strip(text);
  return { names: exIn(text).sort(), size: text.length };
}
let browser = null;
async function render(u) {
  if (!browser) {
    const { chromium } = await import("playwright-core");
    for (const channel of ["msedge", "chrome"]) { try { browser = await chromium.launch({ channel, headless: true }); break; } catch {} }
    if (!browser) throw new Error("ブラウザが無い");
  }
  const p = await browser.newPage({ userAgent: UA, locale: "ja-JP" });
  // networkidle は広告・計測の通信が続くページ（MEXC）で終わらない。中身が出るのを待つだけにする
  try { await p.goto(u, { waitUntil: "domcontentloaded", timeout: 45000 }); await p.waitForSelector("a[href]", { timeout: 20000 }).catch(() => {}); await p.waitForTimeout(4000); return await p.content(); } finally { await p.close(); }
}

const prev = (() => {
  if (!PREV || !fs.existsSync(PREV)) return { ev: [], pages: {}, src: [] };
  const j = JSON.parse(fs.readFileSync(PREV, "utf8")); // 壊れていたら止める（白紙で上書きして履歴と宛先の基準を消さない）
  if (j.ev && !Array.isArray(j.ev)) throw new Error("前の結果の形が違う");
  return { ev: j.ev || [], pages: j.pages || {}, src: j.src || [], okAt: j.okAt };
})();
const SRC = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
// 前に拾った物も今の決まりで見直す（決まりを直したら前の誤りも消える）
const evs = new Map((prev.ev || []).flatMap((e) => {
  if (!SRC[e.src]) return [];
  if (e.auto === "page") return [[e.key, e]];
  const c = classify(e.title, SRC[e.src]);
  // 本文から拾った相手（toBody）は見出しに名前が無い時だけ使う
  return c ? [[e.key, { ...e, sev: c.sev, kind: c.kind, to: c.to.length ? c.to : e.toBody || [], by: c.by }]] : [];
}));
const pages = { ...(prev.pages || {}) };
const mine = SOURCES.filter((s) => WHERE === "all" || s.where === WHERE);
// 出所の記録は、今この機械が受け持つ出所だけ（外した・持ち場を移した出所の ✕ を残さない）
const srcOut = Object.fromEntries((prev.src || []).filter((s) => mine.some((m) => m.id === s.id)).map((s) => [s.id, s]));
// 初めて読む出所の見出しは「前からあった物」（base）として、日付の無い古い見出しを「今日の事」にしない
const isNew = (id) => !srcOut[id]?.lastOk; // 一度も読めていない出所
/** 読めた時：最後に読めた時刻・見出しの数を残す。読めない時：いつから・何回続けてか */
const okSrc = (src, extra) => ({ id: src.id, name: src.ex, kind: src.kind, ok: true, lastOk: NOW, at: NOW, fails: 0, ...extra });
const ngSrc = (src, err, extra) => { const o = srcOut[src.id] || {}; return { id: src.id, name: src.ex, kind: src.kind, ok: false, err, lastOk: o.lastOk || null, failSince: o.ok === false ? o.failSince || NOW : NOW, fails: (o.ok === false ? o.fails || 0 : 0) + 1, n: o.n, at: NOW, ...extra }; };

async function one(src) {
  const t0 = Date.now();
  try {
    const h = src.type === "render" ? await render(src.url) : await get(src.url, src.type === "json" || /\.json(\?|$)/.test(src.url));
    if (src.type === "page") {
      const { names, size } = namesOnPage(h);
      const old = pages[src.id];
      // 名前が0・前の半分より少ない＝読み違い（一部しか読めない・形が変わった）とみて、基準は変えずに「読めない」にする
      // ただし同じ名前の組が3回続いたら本当に減ったとみて受け入れる（一斉に消えた時に「読めない」のまま固まらない）
      if (size < 200 || !names.length) { srcOut[src.id] = ngSrc(src, `名前が ${names.length} しか読めない`); return; }
      let forced = false;
      if (old && names.length < old.names.length / 2) {
        const sig = names.join("|"), low = old.low?.sig === sig ? old.low.cnt + 1 : 1;
        if (low < 3) { pages[src.id] = { ...old, low: { sig, cnt: low } }; srcOut[src.id] = ngSrc(src, `名前が ${names.length} しか読めない（前は ${old.names.length}・同じ結果 ${low}/3 回）`); return; }
        forced = true;
        // 一度に5つ以上消えた＝ページの作りが変わった読み違いかもしれない。1つずつ「消えた」を危ないで出さず、「大きく変わった（要確認）」を1件だけ出して基準を新しくする
        const goneAll = old.names.filter((n) => !names.includes(n) && n !== src.ex);
        if (goneAll.length >= 5) {
          const d = NOW.slice(0, 10), key = `${src.id}|大きく変わった|${d}`;
          if (!evs.has(key)) evs.set(key, { key, src: src.id, from: src.ex, kind: "送れる宛先の一覧", sev: 2, title: `${src.ex} の「${src.what}」の名前が一度に ${goneAll.length} 減った（ページの作りが変わった可能性・公式で確かめる）`, url: src.page || src.url.replace(/\/api\/v2\/help_center\/(\w+)\/articles\/(\d+)\.json$/, "/hc/$1/articles/$2"), date: d, first: NOW, to: [], official: true, auto: "page" });
          pages[src.id] = { names, size, at: NOW, pend: {} };
          srcOut[src.id] = okSrc(src, { n: names.length, ms: Date.now() - t0, note: "名前が大きく減ったので基準を新しくした" });
          return;
        }
      }
      if (old) {
        const gone = old.names.filter((n) => !names.includes(n) && n !== src.ex), added = names.filter((n) => !old.names.includes(n) && n !== src.ex);
        const pend = old.pend || {};
        const keep = {};
        // 2回続けて確かめた「消えた」が一度に5つ以上＝ページの作りが変わった可能性。1つずつ危ないで出さず、「大きく変わった（要確認）」を1件だけ
        const goneOk = gone.filter((n) => pend["消えた|" + n]);
        const bulk = goneOk.length >= 5 && src.mode !== "warn";
        if (bulk) {
          const d = NOW.slice(0, 10), key = `${src.id}|大きく変わった|${d}`;
          if (!evs.has(key)) evs.set(key, { key, src: src.id, from: src.ex, kind: "送れる宛先の一覧", sev: 2, title: `${src.ex} の「${src.what}」の名前が一度に ${goneOk.length} 減った（ページの作りが変わった可能性・公式で確かめる）`, url: src.page || src.url.replace(/\/api\/v2\/help_center\/(\w+)\/articles\/(\d+)\.json$/, "/hc/$1/articles/$2"), date: d, first: NOW, to: [], official: true, auto: "page" });
        }
        for (const [list, how] of [[gone, "消えた"], [added, "増えた"]]) for (const n of list) {
          // 2回続けて同じだった時だけ出す（1回の読み違いで「消えた」を出さない）
          const pk = how + "|" + n;
          if (!pend[pk] && !forced) { keep[pk] = NOW; continue; }
          if (bulk && how === "消えた") continue;
          if (!pend[pk]) pend[pk] = NOW;
          const d = pend[pk].slice(0, 10), key = `${src.id}|${how}|${n}|${d}`;
          if (!evs.has(key)) evs.set(key, { key, src: src.id, from: src.ex, kind: "送れる宛先の一覧", sev: how === "消えた" && src.mode !== "warn" ? 3 : src.mode === "warn" && how === "増えた" ? 3 : 2, title: src.mode === "warn" ? `${src.ex}の「${src.what}」に ${n} の名前が${how}` : `${src.ex} の「${src.what}」から ${n} の名前が${how}`, url: src.page || src.url.replace(/\/api\/v2\/help_center\/(\w+)\/articles\/(\d+)\.json$/, "/hc/$1/articles/$2"), date: d, first: pend[pk], to: [n], official: true, auto: "page" });
        }
        // 2回目で確かめた物は基準を新しくする。1回目だけの物は前の基準のまま待つ
        const confirmed = (n, how) => pend[how + "|" + n];
        const base = old.names.filter((n) => !(gone.includes(n) && confirmed(n, "消えた"))).concat(added.filter((n) => confirmed(n, "増えた")));
        pages[src.id] = { names: [...new Set(base)].sort(), size, at: NOW, pend: keep };
      } else pages[src.id] = { names, size, at: NOW, pend: {} };
      srcOut[src.id] = okSrc(src, { n: names.length, ms: Date.now() - t0 });
      return;
    }
    const items = src.type === "rss" ? fromRss(h) : src.type === "json" ? [...walk(JSON.parse(h), src)] : fromHtml(h, src);
    let hit = 0;
    const fresh = isNew(src.id), prevN = srcOut[src.id]?.n || 0;
    // 見出しが0・前の回の半分より少ない＝形が変わった可能性。拾った物は使うが「読めない」にする
    // 減った数が3回続いたら新しい数として受け入れる（一覧が本当に短くなった時に「読めない」で固まらない）
    const lowN = srcOut[src.id]?.lowN === items.length ? (srcOut[src.id].lowCnt || 1) + 1 : 1;
    if (!items.length || (prevN >= 6 && items.length < prevN / 2 && lowN < 3)) { srcOut[src.id] = ngSrc(src, `見出しが ${items.length} 件（前は ${prevN}）。形が変わった可能性`, { lowN: items.length, lowCnt: lowN }); if (!items.length) return; }
    for (const it of items) {
      if (it.date && Date.now() - Date.parse(it.date) > 120 * 86400e3) continue; // 120日より古いお知らせは拾わない（一覧の奥の古い物）
      const key = it.url.replace(/[?#].*$/, "").replace(/\/$/, "");
      if (it.done) { evs.delete(key); continue; }
      const c = classify(it.title, src);
      if (!c) continue;
      hit++;
      const o = evs.get(key);
      if (o) { o.seen = NOW; if (it.date) o.date = it.date; o.title = it.title; continue; }
      evs.set(key, { key, src: src.id, from: src.ex, kind: c.kind, sev: c.sev, title: it.title, url: it.url, date: it.date, first: NOW, to: c.to, by: c.by, official: src.kind !== "news", base: fresh || undefined, seen: NOW });
    }
    if (srcOut[src.id]?.at !== NOW) srcOut[src.id] = okSrc(src, { n: items.length, hit, ms: Date.now() - t0 });
  } catch (e) {
    srcOut[src.id] = ngSrc(src, String(e.message || e).slice(0, 120), { ms: Date.now() - t0 });
  }
}
for (let i = 0; i < mine.length; i += 6) await Promise.all(mine.slice(i, i + 6).map(one));

// 見出しに相手の名前が無い危ないお知らせ（例：Binance「特定の事業者との取引」）は、本文を1回だけ読んで相手の取引所を拾う
let dN = 0;
for (const e of evs.values()) {
  const src = SRC[e.src];
  if (!src?.detail || !mine.includes(src) || e.sev < 3 || e.to?.length || e.dt || dN >= 4) continue;
  dN++;
  try {
    let code = e.url.replace(/[?#].*$/, "").replace(/\/$/, "").split("/").pop();
    if (/help_center/.test(src.detail)) code = (code.match(/^\d+/) || [code])[0] + ".json"; // Zendesk：番号の後ろに見出しが付く事がある
    const txt = (await get(src.detail + encodeURIComponent(code), true)).replace(/<[^>]+>|\\[nrt]/g, " ");
    e.toBody = exIn(txt).filter((n) => n !== src.ex);
    e.to = e.toBody;
    e.dt = NOW;
  } catch (err) { console.log(`本文を読めない ${e.key}: ${String(err.message || err).slice(0, 80)}`); }
}
if (browser) await browser.close();

const cut = Date.now() - KEEP_DAYS * 86400e3;
const ev = [...evs.values()].filter((e) => (e.date ? Date.parse(e.date) : Date.parse(e.first)) >= cut)
  .sort((a, b) => (b.date || b.first.slice(0, 10)).localeCompare(a.date || a.first.slice(0, 10)) || b.first.localeCompare(a.first)).slice(0, 600);
const okN = Object.values(srcOut).filter((s) => s.ok).length;
const out = { v: 1, at: NOW, okAt: okN ? NOW : prev.okAt || null, where: WHERE, note: "取引所の注意報（kurie-know watch/watch.mjs）。公式の一覧・国の発表・報道の見出しから機械で拾った物。中身は各リンク先で確かめる", src: Object.values(srcOut).sort((a, b) => a.id.localeCompare(b.id)), pages, ev };
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
const bad = out.src.filter((s) => !s.ok);
const long = bad.filter((s) => Date.now() - Date.parse(s.failSince) >= 24 * 3600e3);
if (long.length) console.log(`::warning::24時間以上読めない出所 ${long.map((s) => s.id).join("・")}`);
console.log(`読んだ ${mine.length - bad.length}/${mine.length}・拾った ${ev.length}（危ない ${ev.filter((e) => e.sev >= 3).length}）・読めない ${bad.map((s) => s.id + ":" + s.err).join(" / ") || "なし"}`);
for (const e of ev.slice(0, 40)) console.log(`  ${e.sev} ${e.date || "----------"} [${e.from}] ${e.kind}｜${e.title.slice(0, 90)}${e.to?.length ? " →" + e.to.join(",") : ""}`);
