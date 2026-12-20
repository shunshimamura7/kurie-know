// 係の見張り（2026-12-20 しゅん「パッとみてサボってる部署1発でわかる仕組み」）。
// Kurie Nova と DropScope の自動の仕組みを「係」に分け、毎時：①動いたか（最後の更新が古すぎないか）②中身が抜けていないか（空・記録なしの割合・エラー）を数える。
// 結果は kakari 枝の kakari.json（係の画面 index.html が読む）。赤が新しく出た時だけ ntfy（鍵 NTFY_KAKARI があれば）。
// 公開リポジトリの GitHub の機械で動く（費用0・Claude のクレジット0）。読むだけ・書かない・鍵なしで読める所だけ。
// 使い方：node kakari/kakari.mjs [--prev=prev.json] [--out=kakari.json]
import fs from "node:fs";

const KN = "https://kurie-nova.kurie88nova-bitcoin.workers.dev", DS = "https://dropscope.shun622shun39.workers.dev", W = "https://watch-kurie-nova.kurie88nova-bitcoin.workers.dev";
const H = 3600e3, now = Date.now();
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };

// 係（画面の順）
export const KAKARI = [
  { id: "boss", name: "ぶんしん（係長）", job: "係をまとめる・毎朝 7:23 に赤を見回って直す" },
  { id: "miharu", name: "みはる係", job: "止まった所・不具合を探す" },
  { id: "atsumeru", name: "あつめる係", job: "値段・ニュース・注意報・銘柄のデータ" },
  { id: "kaku", name: "かく係", job: "分析レポート・要約・声・数え直し" },
  { id: "kotae", name: "こたえあわせ係", job: "合図やレポートが当たったか" },
  { id: "naosu", name: "なおす係", job: "見つけた物を直す・毎日の見直し" },
  { id: "mitame", name: "みため係", job: "スマホ・PC で見やすいか" },
];

const ageH = (t) => { const x = typeof t === "number" ? t : Date.parse(t); return Number.isFinite(x) ? Math.max(0, (now - x) / H) : null; };
const hTxt = (h) => (h < 1 ? `${Math.round(h * 60)}分前` : h < 48 ? `${Math.round(h)}時間前` : `${Math.round(h / 24)}日前`);
// 古さの判定：warn 時間を過ぎたら黄・bad 時間を過ぎたら赤
// 日付だけ（"2026-12-19"）は「その日（日本時間）の分」＝その日の終わりから数える（12/20 分身：UTC の 0時と読んで「33時間前」と古く見えていた）
const hh = (h) => (h < 1 ? `${Math.round(h * 60)}分` : h < 100 ? `${+h.toFixed(1)}時間` : `${Math.round(h / 24)}日`), rTxt = (warn, bad) => `${hh(warn)}で黄・${hh(bad)}で赤`;
export function fresh(t, warn, bad) {
  const rule = rTxt(warn, bad);
  if (typeof t === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t)) { const x = Math.min(now, Date.parse(t + "T23:59:59+09:00")), h = ageH(x), [, m, d] = t.split("-").map(Number);
    return { st: h > bad ? "bad" : h > warn ? "warn" : "ok", msg: `${m}/${d} の分`, h: +h.toFixed(2), rule }; }
  const h = ageH(t); if (h == null) return { st: "bad", msg: "時刻が入っていない", rule }; return { st: h > bad ? "bad" : h > warn ? "warn" : "ok", msg: `最後の更新 ${hTxt(h)}`, h: +h.toFixed(2), rule }; }
const worst = (...a) => a.reduce((w, x) => (RANK[x] > RANK[w] ? x : w), "ok");
const RANK = { ok: 0, warn: 1, bad: 2 };

async function getText(u) { const r = await fetch(u, { headers: { "cache-control": "no-cache", "user-agent": "kurie-know kakari (GitHub Actions)" }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); }
const getJson = async (u) => JSON.parse(await getText(u));
// DropScope の dist の js（window.XXX = {...};）を読む
export function winOf(txt) { const w = {}; new Function("window", txt)(w); return Object.values(w)[0]; }
const getWin = async (u) => winOf(await getText(u));

// 1つの確かめ：{ k: 係, site, name, run: async () => ({ st, msg }) }
const C = [];
const add = (k, site, name, run) => C.push({ k, site, name, run });

// ── みはる係
add("miharu", "KN", "自動の更新の合図（Cloudflare → GitHub）", async () => { const d = (await getJson(KN + "/api/ops")).dispatch || {};
  if (!d.key) return { st: "bad", msg: "合図の鍵が無い" }; if (d.ok === false) return { st: "bad", msg: "合図が断られた" };
  const p = d.problems || []; return p.length ? { st: "bad", msg: `止まっている更新 ${p.length}つ：${p.join("・")}` } : { st: "ok", msg: "止まっている更新なし" }; });
add("miharu", "KN", "PC の見張り（毎日）", async () => { const j = await getJson(W + "/watch.json"); const f = fresh(j.generated, 30, 48); return { ...f, msg: `${f.msg}・見張れるリンク ${j.count?.watched ?? "?"}本` }; });
add("miharu", "DS", "部屋①の合図の見張り（2時間ごと）", async () => { const d = await getWin(DS + "/r1v2-live.js"); const f = fresh(d.at, 8, 14), e = (d.err || []).length;
  return { rule: f.rule, st: worst(f.st, e >= 3 ? "warn" : "ok"), msg: `${f.msg}${e ? `・読めなかった所 ${e}件（${d.err.slice(0, 3).join("・")}）` : ""}` }; });

// ── あつめる係（KN）
for (const [name, p, at, warnM, badM] of [
  ["ニュース（30分ごと）", "/api/news", (j) => j.updatedAt || j.at, 90, 180],
  ["値段（5分ごと）", "/api/prices", (j) => j.updatedAt, 20, 60],
  ["異変レーダー（5分ごと）", "/api/radar", (j) => j.at, 20, 60],
  ["為替（平日）", "/api/fx", (j) => j.date && j.date + "T16:00:00Z", 3 * 24 * 60, 5 * 24 * 60],
  ["相場の地図のデータ（毎日）", "/tools/market/data.json", (j) => j.at, 30 * 60, 48 * 60],
  ["取引所の注意報（毎時）", "/api/exwatch", (j) => j.okAt || j.at, 150, 360],
  ["取引所の注意報の日本の分（PC）", "/api/exwatch", (j) => j.atPc, 8 * 60, 24 * 60],
]) add("atsumeru", "KN", name, async () => { const j = await getJson(KN + p); const f = fresh(at(j), warnM / 60, badM / 60);
  const arrs = Object.values(j).filter(Array.isArray); const empty = arrs.length && arrs.every((a) => !a.length);
  return empty ? { st: "bad", msg: f.msg + "・中身が空", rule: f.rule + "・中身が空なら赤" } : f; });
// ── あつめる係（DS）
add("atsumeru", "DS", "ロング・ショート速報（2時間ごと）", async () => { const d = await getWin(DS + "/lsw-data.js"); const f = fresh(d.at, 8, 14), r = d.seen ? d.miss / d.seen : 1;
  return { rule: f.rule + "・読めない銘柄が20%を超えたら黄", st: worst(f.st, r > 0.2 ? "warn" : "ok"), msg: `${f.msg}・読めなかった銘柄 ${d.miss}/${d.seen}` }; });
add("atsumeru", "DS", "ロック解除の予定（毎日）", async () => { const d = await getWin(DS + "/unlock-data.js"); const f = fresh(d.at, 30, 54);
  return { rule: f.rule, st: worst(f.st, d.miss > 0 ? "warn" : "ok", (d.items || []).length ? "ok" : "warn"), msg: `${f.msg}・14日以内 ${(d.items || []).length}件・読めない ${d.miss}` }; });
add("atsumeru", "DS", "大百科の一覧（毎日）", async () => { const d = await getWin(DS + "/alt-data.js"); const f = fresh(d.at, 30, 54); return { rule: f.rule, st: worst(f.st, d.n < 400 ? "bad" : "ok"), msg: `${f.msg}・${d.n}銘柄` }; });
// 2026-12-20 ZAMA の件：④大百科の543銘柄中357銘柄で開発の数が「記録なし」のまま誰も気づかなかった → 記録がある割合を数える
add("atsumeru", "DS", "開発者の数（毎日）", async () => { const [d, a] = await Promise.all([getWin(DS + "/dev-data.js"), getWin(DS + "/alt-data.js")]); const f = fresh(d.at, 30, 54);
  const all = Object.keys(a.c || {}), has = all.filter((s) => d.m && d.m[s]).length, r = all.length ? has / all.length : 0;
  return { rule: f.rule + "・記録が50%未満で赤・80%未満で黄", st: worst(f.st, r < 0.5 ? "bad" : r < 0.8 ? "warn" : "ok"), msg: `${f.msg}・記録がある銘柄 ${has}/${all.length}（${Math.round(r * 100)}%）` }; });
add("atsumeru", "DS", "今日の熱量（6時間ごと）", async () => { const d = await getWin(DS + "/heat-data.js"); const f = fresh(d.at, 8, 14); return { rule: f.rule, st: worst(f.st, d.miss > 5 ? "warn" : "ok", d.cgOk === false ? "warn" : "ok"), msg: `${f.msg}・${d.n}銘柄・読めない ${d.miss}` }; });
add("atsumeru", "DS", "仕手っぽい急騰（毎日）", async () => { const d = await getWin(DS + "/shite-data.js"); const f = fresh(d.asof, 30, 54); return { rule: f.rule + "・300銘柄未満なら黄", st: worst(f.st, d.n < 300 ? "warn" : "ok"), msg: `${f.msg}・${d.n}銘柄を見た` }; });

// ── かく係
add("kaku", "KN", "分析レポート（4時間ごと）", async () => { const j = await getJson(KN + "/tools/market/analysis.json"); const f = fresh(j.at, 5, 9);
  return { rule: f.rule, st: worst(f.st, j.ai === false ? "warn" : "ok"), msg: `${f.msg}${j.ai === false ? "・AI のひとことが作れていない" : ""}` }; });
add("kaku", "KN", "ニュースの要約（30分ごと）", async () => { const j = await getJson(KN + "/api/digest"); const f = fresh(j.at, 2, 4), all = [...(j.day || []), ...(j.week || [])], none = all.filter((x) => !x.s).length;
  return { rule: f.rule + "・要約なしが3件以上で黄・6件以上で赤", st: worst(f.st, none > 5 ? "bad" : none > 2 ? "warn" : "ok"), msg: `${f.msg}・要約なし ${none}/${all.length}件` }; });
// 姉さんの声は kurie-voice の Pages（report/latest.json の at＝読み上げたレポートの時刻）。今のレポートと同じ回か・遅れは何時間か
add("kaku", "KN", "姉さんの声（レポートの読み上げ）", async () => { const [v, a] = await Promise.all([getJson("https://shunshimamura7.github.io/kurie-voice/report/latest.json"), getJson(KN + "/tools/market/analysis.json")]);
  if (v.at === a.at) return { st: "ok", msg: `今のレポートを読み上げ済み（作った ${hTxt(ageH(v.made))}）` };
  const lag = ageH(a.at); return { st: lag > 3 ? "bad" : lag > 1.5 ? "warn" : "ok", msg: `今のレポートの声がまだ（レポートは ${hTxt(lag)}・声は前の回）` }; });
add("kaku", "DS", "毎晩の数え直し（部屋①の成績）", async () => { const d = await getWin(DS + "/r1v2-stats.js"); return fresh(d.at, 30, 54); });

// ── こたえあわせ係
add("kotae", "DS", "答え合わせ係（2時間ごと）", async () => { const d = await getWin(DS + "/kotae-data.js"); const f = fresh(d.at, 8, 14), s = d.sum || {}, c = (x) => (x ? x.chui + x.yasumi : 0);
  return { rule: f.rule, st: worst(f.st, (d.err || []).length ? "warn" : "ok"), msg: `${f.msg}・外れが多い型 ${c(s.r1) + c(s.tr)}つ（数え中 ${(s.r1?.kazoe || 0) + (s.tr?.kazoe || 0)}）` }; });
add("kotae", "DS", "③試行中の記録（2時間ごと）", async () => { const d = await getWin(DS + "/r1v2-trial.js"); const f = fresh(d.at, 8, 14), e = (d.err || []).length;
  return { rule: f.rule, st: worst(f.st, e >= 3 ? "warn" : "ok"), msg: `${f.msg}・${d.ty.length}通りを記録${e ? `・読めない ${e}件` : ""}` }; });
add("kotae", "KN", "分析レポートの自己採点", async () => { const j = await getJson(KN + "/tools/market/analysis.json"); return j.selfCheck ? { st: "ok", msg: "レポートに自己採点あり" } : { st: "warn", msg: "レポートに自己採点が無い" }; });

// ── なおす係
add("naosu", "KN", "毎日の自動の見直し（PC）", async () => { const j = await getJson(KN + "/auto/status.json"); return fresh(j.at, 30, 54); });

// ── みため係（PC の見た目の健康診断：KN の全ページと DropScope の部屋）
add("mitame", "KN・DS", "見た目の健康診断（PC・毎日）", async () => { const j = await getJson(W + "/look/look.json"); const f = fresh(j.generated, 30, 54), is = j.issues || [];
  const hard = is.filter((i) => /開けない|エラー/.test(i.kind)).length;
  const hp = [...new Set(is.filter((i) => /開けない|エラー/.test(i.kind)).map((i) => `${i.page}（${i.kind}）`))].slice(0, 4).join("・");
  return { rule: f.rule + "・開けない/エラーがあれば赤・新しい気になる所があれば黄", st: worst(f.st, hard ? "bad" : is.some((i) => i.new) ? "warn" : "ok"), msg: `${f.msg}・${j.pages}ページ・気になる所 ${is.length}件（新しい ${is.filter((i) => i.new).length}・開けない/エラー ${hard}${hp ? "：" + hp : ""}）` }; });

// ── ぶんしん（係長）：毎朝 7:23 の見回り（Claude の予定のタスク）が終わりにこの workflow を boss_* の入力つきで動かす → kakari.json の boss に残る。動かなかった日は赤
let BOSS = null;
add("boss", "分身", "朝の見回り（毎朝 7:23）", async () => { if (!BOSS?.at) return { st: "warn", msg: "まだ1回も見回っていない（初回 12/21 7:23）" }; const f = fresh(BOSS.at, 26, 30);
  return { ...f, msg: `${f.msg.replace("最後の更新", "最後の見回り")}・赤 ${BOSS.red ?? "?"}件 → 直した ${BOSS.fixed ?? 0}・しゅんに聞いた ${BOSS.asked ?? 0}${BOSS.note ? "・" + String(BOSS.note).slice(0, 80) : ""}` }; });

// ── 12/20 棚卸しで足した物（どの係も見ていなかった）
add("atsumeru", "KN", "ニュースの帳（クリエが覚えるニュース）", async () => { const j = await getJson(KN + "/api/newsmem"); const f = fresh(j.to || j.at, 40, 64);
  return { rule: f.rule + "・50本未満なら赤", st: worst(f.st, (j.items || 0) < 50 ? "bad" : "ok"), msg: `${f.msg}・${j.days ?? "?"}日分 ${j.items ?? "?"}本` }; });
add("atsumeru", "KN", "知識の帳（クリエの調べ物・週1）", async () => { const j = await getJson("https://raw.githubusercontent.com/shunshimamura7/kurie-know/data/idx.json"); const f = fresh(j.at, 8 * 24, 15 * 24), n = (j.arts || []).length;
  return { rule: f.rule + "・20項目未満なら赤", st: worst(f.st, n < 20 ? "bad" : "ok"), msg: `${f.msg}・${n}項目` }; });
add("atsumeru", "DS", "部屋の速報の表（毎日）", async () => { const d = await getWin(DS + "/room2-data.js"); const f = fresh(d.at, 30, 54), n = (d.shortTop || []).length;
  return { rule: f.rule, st: worst(f.st, n ? "ok" : "warn"), msg: `${f.msg}・ショートの候補 ${n}件` }; });
add("atsumeru", "DS", "大百科の上位（1日4回）", async () => { const d = await getWin(DS + "/room4-data.js"); const q = d.quick ? d.quick.replace(" ", "T") + ":00+09:00" : d.asof; const f = fresh(q, 10, 26), n = (d.top || []).length + (d.mid || []).length;
  return { rule: f.rule + "・0なら赤", st: worst(f.st, n ? "ok" : "bad"), msg: `${f.msg}・上位と中位 ${n}銘柄` }; });
add("atsumeru", "DS", "新しい上場の印（毎日）", async () => { const d = await getWin(DS + "/upc-data.js"); const f = fresh(d.at, 30, 54); return { ...f, msg: `${f.msg}・新しい ${(d.fresh || []).length}・前から ${(d.old || []).length}` }; });
add("atsumeru", "DS", "実際に使われているか（DefiLlama・毎日）", async () => { const d = await getWin(DS + "/usage-data.js"); const f = fresh(d.at, 40, 64), n = Object.keys(d.syms || {}).length;
  return { rule: f.rule, st: worst(f.st, n < 100 ? "bad" : "ok"), msg: `${f.msg}・${n}銘柄` }; });
add("kaku", "DS", "成績の表（部屋①の上・毎日）", async () => { const d = await getWin(DS + "/board-data.js"); const f = fresh(d.at, 30, 54); return { rule: f.rule + "・0行なら赤", st: worst(f.st, (d.rows || []).length ? "ok" : "bad"), msg: `${f.msg}・${(d.rows || []).length}行` }; });
add("kaku", "DS", "途中の成績（毎日）", async () => { const d = await getWin(DS + "/cand-stats.js"); return fresh(d.at, 30, 54); });
add("kaku", "DS", "最近の成績表（週1）", async () => { const d = await getWin(DS + "/hyou-recent.js"); const f = fresh(d.made, 8 * 24, 15 * 24); return { rule: f.rule + "・0行なら赤", st: worst(f.st, (d.rows || []).length ? "ok" : "bad"), msg: `${f.msg}・${(d.rows || []).length}行` }; });
add("kaku", "DS", "大百科の過去の検証（月1）", async () => { const d = await getWin(DS + "/r4v2-data.js"); return fresh(d.asof, 35 * 24, 45 * 24); });
add("kaku", "KN", "姉さんの声（ニュース・30分ごと）", async () => { const j = await getJson("https://shunshimamura7.github.io/kurie-voice/news/index.json"); const n = Object.keys(j.k || {}).length, t = j.at || j.made;
  const f = t ? fresh(t, 3, 8) : { st: "ok", msg: "時刻なし" }; return { rule: f.rule, st: worst(f.st, n ? "ok" : "bad"), msg: `${f.msg}・作ってある文 ${n}` }; });

export async function run(prev = {}, boss = null) {
  BOSS = boss || prev.boss || null;
  const res = await Promise.all(C.map(async (c) => { let r; try { r = await c.run(); } catch (e) { r = { st: "bad", msg: "読めない（" + String(e.message).slice(0, 80) + "）" }; }
    const key = `${c.k}|${c.name}`, p = (prev.checks || []).find((x) => x.key === key);
    const since = r.st === "ok" ? null : p && p.st !== "ok" && p.since ? p.since : new Date(now).toISOString();   // 黄・赤になった時刻（続いている間は前の時刻）
    return { key, k: c.k, site: c.site, name: c.name, st: r.st, msg: r.msg, rule: r.rule || c.rule || "", since }; }));
  const kakari = KAKARI.map((k) => { const cs = res.filter((r) => r.k === k.id); return { ...k, st: worst(...cs.map((c) => c.st)), n: cs.length, bad: cs.filter((c) => c.st === "bad").length, warn: cs.filter((c) => c.st === "warn").length }; });
  return { v: 1, at: new Date(now).toISOString(), kakari, checks: res, boss: BOSS };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const prev = (() => { try { return JSON.parse(fs.readFileSync(arg("prev", "prev.json"), "utf8")); } catch { return {}; } })();
  const e = process.env, num = (x) => (x === undefined || x === "" ? null : Number(x));
  const boss = e.BOSS_RED !== undefined && e.BOSS_RED !== "" ? { at: new Date(now).toISOString(), red: num(e.BOSS_RED), fixed: num(e.BOSS_FIXED) ?? 0, asked: num(e.BOSS_ASKED) ?? 0, note: String(e.BOSS_NOTE || "").slice(0, 200) } : null;
  const out = await run(prev, boss);
  fs.writeFileSync(arg("out", "kakari.json"), JSON.stringify(out, null, 1));
  for (const k of out.kakari) console.log(`${{ ok: "🟢", warn: "🟡", bad: "🔴" }[k.st]} ${k.name}：${k.n}つ中 赤${k.bad}・黄${k.warn}`);
  for (const c of out.checks.filter((c) => c.st !== "ok")) console.log(`  ${c.st === "bad" ? "赤" : "黄"} ${c.site} ${c.name}：${c.msg}`);
  // 赤が新しく出た時だけスマホへ（同じ赤は続いている間は鳴らさない）
  const was = new Set((prev.checks || []).filter((c) => c.st === "bad").map((c) => c.key)), fresh_ = out.checks.filter((c) => c.st === "bad" && !was.has(c.key));
  if (fresh_.length && process.env.NTFY_KAKARI) {
    try { const u = new URL(process.env.NTFY_KAKARI);
      await fetch(u.origin, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: u.pathname.slice(1), title: `係の見張り：赤 ${fresh_.length}つ`, message: fresh_.map((c) => `${KAKARI.find((k) => k.id === c.k).name}｜${c.site} ${c.name}：${c.msg}`).join("\n").slice(0, 1500), priority: 4, click: "https://kurie-nova.kurie88nova-bitcoin.workers.dev/dev/kakari/" }), signal: AbortSignal.timeout(15000) });
      console.log(`スマホへ：赤 ${fresh_.length}つ`); } catch (e) { console.log("スマホへ送れない", e.message); }
  }
}
