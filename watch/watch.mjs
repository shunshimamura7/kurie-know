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
    const text = strip(m[2]);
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
const TITLE_K = ["title", "annTitle", "name", "headline", "subject"], URL_K = ["html_url", "url", "annUrl", "link", "href", "path", "code", "slug"], DATE_K = ["datetime", "date", "publishDate", "releaseDate", "pTime", "businessPTime", "cTime", "created_at", "updated_at", "publish_ts", "publishTime", "releasedAt", "publishedAt", "createdAt", "first_publish_at", "edited_at"];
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
    if (u && !/\.(png|jpe?g|svg|webp|css|js)(\?|$)/i.test(u)) yield { title: strip(o[tk]).slice(0, 200), url: u, date: dateIn(dk ? o[dk] : null, u) };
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
  try { await p.goto(u, { waitUntil: "networkidle", timeout: 45000 }); await p.waitForTimeout(1500); return await p.content(); } finally { await p.close(); }
}

const prev = (() => { try { return JSON.parse(fs.readFileSync(PREV, "utf8")); } catch { return { ev: [], pages: {}, src: [] }; } })();
const SRC = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
// 前に拾った物も今の決まりで見直す（決まりを直したら前の誤りも消える）
const evs = new Map((prev.ev || []).flatMap((e) => {
  if (!SRC[e.src]) return [];
  if (e.auto === "page") return [[e.key, e]];
  const c = classify(e.title, SRC[e.src]);
  return c ? [[e.key, { ...e, sev: c.sev, kind: c.kind, to: c.to }]] : [];
}));
const pages = { ...(prev.pages || {}) };
const srcOut = Object.fromEntries((prev.src || []).map((s) => [s.id, s]));
const mine = SOURCES.filter((s) => WHERE === "all" || s.where === WHERE);
const firstRun = !(prev.ev || []).length && !Object.keys(prev.pages || {}).length;

async function one(src) {
  const t0 = Date.now();
  try {
    const h = src.type === "render" ? await render(src.url) : await get(src.url, src.type === "json" || /\.json(\?|$)/.test(src.url));
    if (src.type === "page") {
      const { names, size } = namesOnPage(h);
      const old = pages[src.id];
      if (old && size > 200 && names.length) {
        const gone = old.names.filter((n) => !names.includes(n) && n !== src.ex), added = names.filter((n) => !old.names.includes(n) && n !== src.ex);
        for (const [list, how] of [[gone, "消えた"], [added, "増えた"]]) for (const n of list) {
          const key = `${src.id}|${how}|${n}|${NOW.slice(0, 10)}`;
          if (!evs.has(key)) evs.set(key, { key, src: src.id, from: src.ex, kind: "送れる宛先の一覧", sev: how === "消えた" ? 3 : 2, title: `${src.ex} の「${src.what}」から ${n} の名前が${how}`, url: src.url.replace(/\/api\/v2\/help_center\/(\w+)\/articles\/(\d+)\.json$/, "/hc/$1/articles/$2"), date: NOW.slice(0, 10), first: NOW, to: [n], official: true, auto: "page" });
        }
      }
      if (size > 200) pages[src.id] = { names, size, at: NOW };
      srcOut[src.id] = { id: src.id, name: src.ex, kind: src.kind, ok: true, n: names.length, ms: Date.now() - t0, at: NOW };
      return;
    }
    const items = src.type === "rss" ? fromRss(h) : src.type === "json" ? [...walk(JSON.parse(h), src)] : fromHtml(h, src);
    let hit = 0;
    for (const it of items) {
      const c = classify(it.title, src);
      if (!c) continue;
      hit++;
      const key = it.url.replace(/[?#].*$/, "").replace(/\/$/, "");
      const o = evs.get(key);
      if (o) { o.seen = NOW; if (it.date) o.date = it.date; o.title = it.title; continue; }
      evs.set(key, { key, src: src.id, from: src.ex, kind: c.kind, sev: c.sev, title: it.title, url: it.url, date: it.date, first: NOW, to: c.to, official: src.kind !== "news", base: firstRun || undefined, seen: NOW });
    }
    srcOut[src.id] = { id: src.id, name: src.ex, kind: src.kind, ok: items.length > 0, n: items.length, hit, ms: Date.now() - t0, at: NOW, ...(items.length ? {} : { err: "見出しが0件（形が変わった可能性）" }) };
  } catch (e) {
    srcOut[src.id] = { ...(srcOut[src.id] || {}), id: src.id, name: src.ex, kind: src.kind, ok: false, err: String(e.message || e).slice(0, 120), failAt: NOW, ms: Date.now() - t0 };
  }
}
for (let i = 0; i < mine.length; i += 6) await Promise.all(mine.slice(i, i + 6).map(one));
if (browser) await browser.close();

const cut = Date.now() - KEEP_DAYS * 86400e3;
const ev = [...evs.values()].filter((e) => Date.parse(e.date || e.first) >= cut || Date.parse(e.first) >= cut)
  .sort((a, b) => (b.date || b.first.slice(0, 10)).localeCompare(a.date || a.first.slice(0, 10)) || b.first.localeCompare(a.first)).slice(0, 600);
const out = { v: 1, at: NOW, where: WHERE, note: "取引所の注意報（kurie-know watch/watch.mjs）。公式の一覧・国の発表・報道の見出しから機械で拾った物。中身は各リンク先で確かめる", src: Object.values(srcOut).sort((a, b) => a.id.localeCompare(b.id)), pages, ev };
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
const bad = out.src.filter((s) => mine.some((m) => m.id === s.id) && !s.ok);
console.log(`読んだ ${mine.length - bad.length}/${mine.length}・拾った ${ev.length}（危ない ${ev.filter((e) => e.sev >= 3).length}）・読めない ${bad.map((s) => s.id + ":" + s.err).join(" / ") || "なし"}`);
for (const e of ev.slice(0, 40)) console.log(`  ${e.sev} ${e.date || "----------"} [${e.from}] ${e.kind}｜${e.title.slice(0, 90)}${e.to?.length ? " →" + e.to.join(",") : ""}`);
