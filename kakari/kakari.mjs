// 係の見張り（2026-12-20 しゅん「パッとみてサボってる部署1発でわかる仕組み」）。
// Kurie Nova と DropScope の自動の仕組みを「係」に分け、毎時：①動いたか（最後の更新が古すぎないか）②中身が抜けていないか（空・記録なしの割合・エラー）を数える。
// 結果は kakari 枝の kakari.json（係の画面 index.html が読む）。赤が新しく出た時だけ ntfy（鍵 NTFY_KAKARI があれば）。
// 公開リポジトリの GitHub の機械で動く（費用0・Claude のクレジット0）。読むだけ・書かない・鍵なしで読める所だけ。
// 12/20 しゅん「お前の部下だろ。エリートにしろ」→ 見つけるだけでなく自分で直す：
//   ①止まった（古すぎて赤）仕組みは、その仕組みを起こし直す（kurie-know の分はここで・他のリポジトリの分は Kurie Nova の cron が鍵で起こす＝want）
//   ②次の回に直ったかを自分で確かめ、直ったら healed（画面の「自分で直した」）。3時間たっても赤なら「直せなかった」としてスマホへ
//   ③直しに行ける赤はすぐには鳴らさない（直せなかった時だけ鳴る）。直しようのない赤（中身の抜け等）は今までどおりすぐ鳴る
//   ④中身の深い確かめ：時刻は進んでいるのに中身が同じ（値段が動かない・同じ文のレポート）・ありえない値・食い違い
// 使い方：node kakari/kakari.mjs [--prev=prev.json] [--out=kakari.json]
import fs from "node:fs";
import { AsyncLocalStorage } from "node:async_hooks";
import { execSync } from "node:child_process";

const KN = "https://kurie-nova.kurie88nova-bitcoin.workers.dev", DS = "https://dropscope.shun622shun39.workers.dev", W = "https://watch-kurie-nova.kurie88nova-bitcoin.workers.dev";
const H = 3600e3, now = Date.now();
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith(`--${k}=`)); return a ? a.slice(k.length + 3) : d; };

// 係（画面の順）
// 12/21 しゅん「キャラとキャラ名を全部変えたい・全員人間風・男女均等」→ 人の名前（係の名前はかっこに残す）。絵は KN public/kakari/img/<id>.webp
export const KAKARI = [
  { id: "boss", name: "ぶんしん（監督）", job: "2人のリーダーの報告を読んで方針と配分を決める・毎朝 7:23 に見回って直す" },
  { id: "miharu", name: "ジン（見張り係）", job: "止まった所・不具合を探す", lead: "site" },
  { id: "atsumeru", name: "コトハ（集め係）", job: "値段・ニュース・注意報・銘柄のデータ" },
  { id: "kaku", name: "ユヅキ（書き係）", job: "分析レポート・要約・声・数え直し" },
  { id: "kotae", name: "ケンジ（答え合わせ係）", job: "合図やレポートが当たったか" },
  { id: "naosu", name: "ゴウ（直し係）", job: "見つけた物を直す・毎日の見直し" },
  { id: "mitame", name: "ツムギ（見た目係）", job: "スマホ・PC で見やすいか" },
  // 12/20 しゅん「部下これでぜんぶでいいのか」で足した2匹
  { id: "osaifu", name: "マサト（おさいふ係）", job: "無料の枠の残り（AI・GitHub の機械）" },
  { id: "mamori", name: "ミコト（まもり係）", job: "鍵の漏れ・買え売れの文・規約や料金の変更" },
  // 12/22 しゅん「お願いします」（組み直し）：守る組に2人。クリエの答えを毎日採点する係と、初めて来た人の目で画面を見る係
  { id: "sensei", name: "ソラ（クリエの先生係）", job: "クリエの答えを毎日12問で採点し、落ちた所を直させる" },
  { id: "kyaku", name: "リク（お客さんの目係）", job: "初めて来た人の目で、長すぎ・分かりにくい画面を探す" },
  // 12/20 しゅん「プロの取引マニアみたいな部下」：仮のお金の口座（DropScope・本物のお金は使わない）を担当する3匹
  { id: "torihiki", name: "レイ（とりひき係）", job: "仮のお金で売買する・残高と損益" },
  { id: "shirabe", name: "ノエル（しらべ係）", job: "売買の手法を過去のデータで試す" },
  { id: "risk", name: "カグラ（リスク係）", job: "損の上限で止める・最大のへこみ" },
  // 12/21 しゅん「型にハマらず稼ぐ部隊・新しく稼ぐエキスパート組」：稼ぎ屋組（DropScope の別の仮の口座・scripts/kasegi・本物のお金は使わない）。絵と名前は KN PR 167
  { id: "kumicho", lead: "inv", name: "ダイゴ（稼ぎ屋組 組長）", job: "3人の成績を見てお金を配り直す・止める線" },
  { id: "naminori", name: "ナギ（稼ぎ屋組 波乗り）", job: "BTC の上げの流れに乗る・崩れたら降りる" },
  { id: "kinri", name: "シズク（稼ぎ屋組 金利取り）", job: "値動きに賭けず資金調達料を取る" },
  { id: "mekiki", name: "アキラ（稼ぎ屋組 目利き）", job: "毎朝 材料を読んで理由つきで自由に張る" },
  // 12/21 しゅん「安定型とか型を作ってできる限り多く通りでやって」：性格の違う組（同じ材料で並べて回す・DS kasegi.json の pf）
  { id: "antei", name: "ハルカ（稼ぎ屋組 安定型）", job: "へこみを小さく・金利取り多め・200日の流れ" },
  { id: "shubi", name: "テツ（稼ぎ屋組 守り型）", job: "目利きなしで守る・100日の流れ" },
  { id: "seme", name: "リン（稼ぎ屋組 攻め型）", job: "波乗り多め・20日の短い流れ" },
  { id: "chou", name: "ソウマ（稼ぎ屋組 超攻め型）", job: "波乗りと目利きに半分ずつ" },
  { id: "kikai", name: "ミナ（稼ぎ屋組 機械だけ型）", job: "目利きなし・波乗りと金利取りだけ" },
  { id: "souatari", name: "タクミ（稼ぎ屋組 総当たり）", job: "細かい違いの48組を並べて比べる" },
  // 12/21 しゅん「足していい」「めっちゃ伸びた瞬間にレバーかけて…スキャム専門の子も欲しい」：違う考え方の5人（DS scripts/kasegi/more.mjs・1人ずつ別の仮の口座）
  { id: "eth", name: "ユウマ（稼ぎ屋組 ETH の波乗り）", job: "ETH の上げの流れに乗る・崩れたら降りる" },
  { id: "alt", name: "サクラ（稼ぎ屋組 強いアルト乗り）", job: "BTC が上向きの時だけ一番強いアルト3つに7日乗る" },
  { id: "dip", name: "ハヤト（稼ぎ屋組 行って来い）", job: "3日で大きく下げた BTC・ETH・SOL を買って戻りを取る" },
  { id: "shite", name: "ジョウ（稼ぎ屋組 仕手乗り）", job: "じわじわ上げの後に一気に跳ねた銘柄に乗り、落とされる前に降りる" },
  { id: "arb", name: "ミオ（稼ぎ屋組 取引所のずれ取り）", job: "BingX と Binance の資金調達料の差を両建てで受け取る" },
  // 12/24 しゅん「ハイリキのほんとに強いトレーダーのコピーも部下ほしい」：凄腕の真似（DS more.mjs の copy・copy1）
  { id: "copy", name: "カナエ（稼ぎ屋組 凄腕の真似）", job: "長く強い Hyperliquid の10人の持ち物を平均して同じ向きに持つ" },
  { id: "copy1", name: "ケイ（稼ぎ屋組 0x99b8 の真似）", job: "29連勝の人1人の持ち物をそのまま真似る" },
];

const ageH = (t) => { const x = typeof t === "number" ? t : Date.parse(t); return Number.isFinite(x) ? Math.max(0, (now - x) / H) : null; };
const hTxt = (h) => (h < 1 ? `${Math.round(h * 60)}分前` : h < 48 ? `${Math.round(h)}時間前` : `${Math.round(h / 24)}日前`);
// 古さの判定：warn 時間を過ぎたら黄・bad 時間を過ぎたら赤
// 日付だけ（"2026-12-19"）は「その日（日本時間）の分」＝その日の終わりから数える（12/20 分身：UTC の 0時と読んで「33時間前」と古く見えていた）
const hh = (h) => (h < 1 ? `${Math.round(h * 60)}分` : h < 100 ? `${+h.toFixed(1)}時間` : `${Math.round(h / 24)}日`), rTxt = (warn, bad) => `${hh(warn)}で黄・${hh(bad)}で赤`;
const ALS = new AsyncLocalStorage();   // その確かめの中で fresh が赤を出したか（＝止まった。起こし直す意味がある赤）を覚える
export function fresh(t, warn, bad) { const r = fresh0(t, warn, bad), c = ALS.getStore(); if (c) c.stale = r.st === "bad"; return r; }
function fresh0(t, warn, bad) {
  const rule = rTxt(warn, bad);
  if (typeof t === "string" && /^\d{4}-\d{2}-\d{2}$/.test(t)) { const x = Math.min(now, Date.parse(t + "T23:59:59+09:00")), h = ageH(x), [, m, d] = t.split("-").map(Number);
    return { st: h > bad ? "bad" : h > warn ? "warn" : "ok", msg: `${m}/${d} の分`, h: +h.toFixed(2), rule }; }
  const h = ageH(t); if (h == null) return { st: "bad", msg: "時刻が入っていない", rule }; return { st: h > bad ? "bad" : h > warn ? "warn" : "ok", msg: `最後の更新 ${hTxt(h)}`, h: +h.toFixed(2), rule }; }
const worst = (...a) => a.reduce((w, x) => (RANK[x] > RANK[w] ? x : w), "ok");
const RANK = { ok: 0, warn: 1, bad: 2 };

async function getText(u) { const r = await fetch(u, { headers: { "cache-control": "no-cache", "user-agent": "kurie-know kakari (GitHub Actions)" }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); }
const getJson = async (u) => JSON.parse(await getText(u));
// DropScope の dist の js（window.XXX = {...};）を読む
// 公開の kakari.json に本人の呼び名と発言の引用を出さない（2026-12-29・審査7回目の指摘）。呼び名は「本人」、「しゅん「…」」の引用は「本人の指示」にまとめる。書き出す直前に通す（前の回の中身も次の回で消える）
export const scrubName = (s) => s.replace(/しゅん[「『][^」』]*[」』]/g, "本人の指示").replace(/しゅん/g, "本人");
export function scrubAll(v) { return typeof v === "string" ? scrubName(v) : Array.isArray(v) ? v.map(scrubAll) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scrubAll(x)])) : v; }
export function winOf(txt) { const w = {}; new Function("window", txt)(w); return Object.values(w)[0]; }
const getWin = async (u) => winOf(await getText(u));

// 1つの確かめ：{ k: 係, site, name, run: async () => ({ st, msg }), heal }
//   heal＝止まった時の手当て：{ repo, wf }＝その workflow を起こし直す（kurie-know はここ・他は Kurie Nova の cron）／{ ops: "market-data.yml" }＝Kurie Nova の合図（src/dispatch.ts）が
//   もう起こし直している物（ここからは起こさず、直った時に誰が直したかを書くだけ）
const C = [];
const add = (k, site, name, run, heal = null) => C.push({ k, site, name, run, heal });
const DSW = (wf) => ({ repo: "dropscope", wf });

// スマホの宛先：全部の URL・https:// を書き忘れた物・話題の名前だけ、のどれでも読む（12/30）。中身は記録に出さない
export function ntfyOf(v) { const t = String(v ?? "").replace(/^\uFEFF/, "").trim().replace(/^["']|["']$/g, ""), m = t.match(/^(?:(https?:\/\/[^/\s]+)\/|(ntfy\.sh)\/)?([A-Za-z0-9_-]{1,64})\/?$/); return m ? { origin: m[1] || "https://ntfy.sh", topic: m[3] } : null; }
/** 送る物＝今回の分＋前に送れなかった分のうち、まだ赤の物。前の記録に unsent が無い時は、今の赤を全部（1回も送れていなかったため） */
export function resend(tell, unsent, checks) { const has = new Set(tell.map(({ c }) => c.key)); return [...tell, ...checks.filter((c) => c.st === "bad" && !has.has(c.key) && !c.hold && (unsent ? unsent.includes(c.key) : true)).map((c) => ({ c, why: "" }))]; }

// ── みはる係
add("miharu", "KN", "自動の更新の合図（Cloudflare → GitHub）", async () => { const d = (await getJson(KN + "/api/ops")).dispatch || {};
  if (!d.key) return { st: "bad", msg: "合図の鍵が無い" }; if (d.ok === false) return { st: "bad", msg: "合図が断られた" };
  const p = d.problems || []; return p.length ? { st: "bad", msg: `止まっている更新 ${p.length}つ：${p.join("・")}` } : { st: "ok", msg: "止まっている更新なし" }; });
add("miharu", "KN", "PC の見張り（毎日）", async () => { const j = await getJson(W + "/watch.json"); const f = fresh(j.generated, 30, 48); return { ...f, msg: `${f.msg}・見張れるリンク ${j.count?.watched ?? "?"}本` }; });
// 12/21 採点ループ（審査員1：見張り自身が動いているかを誰も見ていない）：前の回からの間。2時間あいたら黄・3時間で赤（あいた事は後からでも記録に残る）
add("miharu", "係", "係の見張りの毎時の回", async () => { if (!PREVK.at) return { st: "ok", msg: "初回" }; const g = (now - Date.parse(PREVK.at)) / H;
  return { rule: "前の回から2時間あいたら黄・3時間で赤（毎時:37 と Kurie Nova の cron の両方で起こす）", st: g > 3 ? "bad" : g > 2 ? "warn" : "ok", msg: `前の回から ${hTxt(g).replace("前", "")}` }; });
// 部屋①の合図・答え合わせ・③試行中は lsw-2h（2時間ごと）の中で作るが、合図が変わらず前の公開から6時間未満なら書き換えない作り（DropScope lsw-2h.yml）。
//   → 7時間で黄・9時間で赤（12/20 に「3時間で黄・5時間で赤・同じ回の速報より遅れたら赤」にしたのは誤報だった＝下の GOHOU）
add("miharu", "DS", "部屋①の合図の見張り（合図が変わった時・6時間ごと）", async () => { const d = await getWin(DS + "/r1v2-live.js"); const f = fresh(d.at, 7, 9), e = (d.err || []).length;
  // 12/21 採点ループ：前の回から続いている読めない所と、新しい読めない所を分ける（続きは元の側の直しが要る・新しいのは混みの事が多い）
  const pm = (PREVK.checks || []).find((x) => x.k === "miharu" && /部屋①の合図/.test(x.name))?.msg || "", old = (d.err || []).filter((x) => pm.includes(String(x).slice(0, 12))).length;
  return { rule: f.rule + "（合図が変わらなければ6時間ごとに書く作り）・読めない所3件以上で黄", st: worst(f.st, e >= 3 ? "warn" : "ok"), msg: `${f.msg}${e ? `・読めなかった所 ${e}件（前の回から続き ${old}・新しい ${e - old}：${d.err.slice(0, 3).join("・")}）` : "・読めなかった所 0件"}` }; });

// 12/20 中身の深い確かめ：値段（ありえない値・抜け・時刻は進むのに同じ値）とニュース（一番新しい記事の古さ・同じ見出しのまま）
add("atsumeru", "KN", "値段（5分ごと）", async () => { const j = await getJson(KN + "/api/prices"); const f = fresh(j.updatedAt, 20 / 60, 1), cs = j.coins || [];
  const btc = cs.find((c) => c.symbol === "BTC")?.usd, nul = cs.filter((c) => c.usd == null).length, odd = !(btc > 1000 && btc < 1e7);
  return { rule: f.rule + "・BTC がありえない値なら赤・値の無い銘柄が3つ以上で黄・時刻が進んでも BTC が同じ値のまま3回で赤", st: worst(f.st, odd ? "bad" : nul > 2 ? "warn" : "ok"),
    msg: `${f.msg}・BTC ${btc ? "$" + Math.round(btc).toLocaleString("en-US") : "なし"}${nul ? `・値の無い銘柄 ${nul}` : ""}`, val: btc, valAt: j.updatedAt, stuck: { n: 3, st: "bad", what: "値段" } }; });
add("atsumeru", "KN", "ニュース（30分ごと）", async () => { const j = await getJson(KN + "/api/news"); const f = fresh(j.updatedAt || j.at, 1.5, 3), it = j.items || [];
  const top = it.reduce((m, x) => Math.max(m, Date.parse(x.publishedAt) || 0), 0), nh = top ? (now - top) / H : null;
  return { rule: f.rule + "・中身が空なら赤・一番新しい記事が6時間より古いと黄・12時間で赤", st: worst(f.st, !it.length ? "bad" : nh == null || nh > 12 ? "bad" : nh > 6 ? "warn" : "ok"),
    msg: `${f.msg}・${it.length}本・一番新しい記事 ${nh == null ? "時刻なし" : hTxt(nh)}`, val: it[0]?.title, valAt: j.updatedAt, stuck: { n: 8, st: "warn", what: "一番上の見出し" } }; });
// 為替の元（欧州中央銀行）は平日でも決まった祝日は出さない＝1/1・聖金曜日・復活祭の月曜・5/1・12/25・12/26。その日数だけ古さから引く（12/28 分身：クリスマスで「3日前」の誤報。2027年の復活祭は5日近く空く）
export function ecbClosed(d) { const y = d.getUTCFullYear(), md = `${d.getUTCMonth() + 1}/${d.getUTCDate()}`; if (["1/1", "5/1", "12/25", "12/26"].includes(md)) return true;
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  const g = Math.round((Date.UTC(y, d.getUTCMonth(), d.getUTCDate()) - Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1)) / 864e5); return g === -2 || g === 1; }
export function fxAt(date, t = Date.now()) { const from = Date.parse(date + "T16:00:00Z"); let off = 0;
  for (let x = from + 864e5; x <= t; x += 864e5) { const d = new Date(x), w = d.getUTCDay(); if (w && w !== 6 && ecbClosed(d)) off++; }
  return Number.isFinite(from) ? new Date(from + off * 864e5).toISOString() : null; }
// ── あつめる係（KN）
for (const [name, p, at, warnM, badM] of [
  ["異変レーダー（5分ごと）", "/api/radar", (j) => j.at, 20, 60],
  ["為替（平日）", "/api/fx", (j) => j.date && fxAt(j.date), 3 * 24 * 60, 5 * 24 * 60],
  ["相場の地図のデータ（毎日）", "/tools/market/data.json", (j) => j.at, 30 * 60, 48 * 60],
  ["取引所の注意報（毎時）", "/api/exwatch", (j) => j.okAt || j.at, 150, 360],
  ["取引所の注意報の日本の分（PC）", "/api/exwatch", (j) => j.atPc, 8 * 60, 24 * 60],
]) add("atsumeru", "KN", name, async () => { const j = await getJson(KN + p); const f = fresh(at(j), warnM / 60, badM / 60); if (p === "/api/fx" && f.h != null) { const [, m, d] = j.date.split("-").map(Number); f.msg = `${m}/${d} の分（元が休みの日は数えない）`; f.rule += "・欧州中央銀行の祝日は数えない"; }
  const arrs = Object.values(j).filter(Array.isArray); const empty = arrs.length && arrs.every((a) => !a.length);
  return empty ? { st: "bad", msg: f.msg + "・中身が空", rule: f.rule + "・中身が空なら赤" } : f; });
// ── あつめる係（DS）
add("atsumeru", "DS", "ロング・ショート速報（顔ぶれが変わった時・6時間ごと）", async () => { const d = await getWin(DS + "/lsw-data.js"); const f = fresh(d.at, 7, 9), r = d.seen ? d.miss / d.seen : 1;
  return { rule: f.rule + "・読めない銘柄が20%を超えたら黄", st: worst(f.st, r > 0.2 ? "warn" : "ok"), msg: `${f.msg}・読めなかった銘柄 ${d.miss}/${d.seen}` }; });
add("atsumeru", "DS", "ロック解除の予定（毎日）", async () => { const d = await getWin(DS + "/unlock-data.js"); const f = fresh(d.at, 30, 54);
  return { rule: f.rule, st: worst(f.st, d.miss > 0 ? "warn" : "ok", (d.items || []).length ? "ok" : "warn"), msg: `${f.msg}・14日以内 ${(d.items || []).length}件・読めない ${d.miss}` }; });
add("atsumeru", "DS", "大百科の一覧（毎日）", async () => { const d = await getWin(DS + "/alt-data.js"); const f = fresh(d.at, 30, 54); return { rule: f.rule, st: worst(f.st, d.n < 400 ? "bad" : "ok"), msg: `${f.msg}・${d.n}銘柄` }; });
// 2026-12-20 ZAMA の件：④大百科の543銘柄中357銘柄で開発の数が「記録なし」のまま誰も気づかなかった → 記録がある割合を数える
add("atsumeru", "DS", "開発者の数（毎日）", async () => { const [d, a] = await Promise.all([getWin(DS + "/dev-data.js"), getWin(DS + "/alt-data.js")]); const f = fresh(d.at, 30, 54);
  const all = Object.keys(a.c || {}), has = all.filter((s) => d.m && d.m[s]).length, r = all.length ? has / all.length : 0;
  // 12/21 分身：先物の約2割はミーム等で開発の記録がそもそも無い（dev_unmatched.json で候補0が212中109）・上場半年未満は比べられない＝50%は届かない線だった。今の実力（39%）から下がったら気づく線にする
  return { rule: f.rule + "・記録が30%未満で赤・40%未満で黄（ミームと上場半年未満は元から記録なし）", st: worst(f.st, r < 0.3 ? "bad" : r < 0.4 ? "warn" : "ok"), msg: `${f.msg}・記録がある銘柄 ${has}/${all.length}（${Math.round(r * 100)}%）` }; });
add("atsumeru", "DS", "今日の熱量（6時間ごと）", async () => { const d = await getWin(DS + "/heat-data.js"); const f = fresh(d.at, 8, 14); return { rule: f.rule, st: worst(f.st, d.miss > 5 ? "warn" : "ok", d.cgOk === false ? "warn" : "ok"), msg: `${f.msg}・${d.n}銘柄・読めない ${d.miss}` }; });
add("atsumeru", "DS", "仕手っぽい急騰（毎日）", async () => { const d = await getWin(DS + "/shite-data.js"); const f = fresh(d.asof, 30, 54); return { rule: f.rule + "・300銘柄未満なら黄", st: worst(f.st, d.n < 300 ? "warn" : "ok"), msg: `${f.msg}・${d.n}銘柄を見た` }; });
// 2027-01-02：画面に出しているのに誰も古さを見ていなかった2つ（自動の更新の一覧を作って気づいた）
add("atsumeru", "DS", "これから上がるかも（毎日）", async () => { const d = (await getWin(DS + "/shite-data.js")).ag || {}; const f = fresh(d.day, 46, 70); return { rule: f.rule + "・0銘柄なら赤", st: worst(f.st, (d.rows || []).length ? "ok" : "bad"), msg: `${f.msg}・${(d.rows || []).length}銘柄` }; }, DSW("shite-daily.yml"));
add("atsumeru", "KN", "異変の Binance の分（1時間ごと・PC だけ）", async () => { const d = (await getJson(KN + "/api/ihen")).bn || {}; const f = fresh(d.at, 4, 12), n = Object.keys(d.rows || {}).length; return { rule: f.rule + "・100銘柄未満なら赤（Binance は PC からしか読めない）", st: worst(f.st, n < 100 ? "bad" : "ok"), msg: `${f.msg}・${n}銘柄` }; }, DSW("ihen-hourly.yml"));

// ── かく係
// 12/27 誤報：画面と声で最初に出るのは story.live（時間帯ごとの文）で、裏の story.head・today は下げの流れの間ずっと同じ → 見る人が見る文を比べる。決まりの「3回」と違い2回で黄にしていたのも直した
export const seenText = (st) => (st?.live?.head ? [st.live.head, ...(st.live.win || []), st.live.pick?.t] : [st?.head, ...(st?.today || [])]).filter(Boolean).join("|") || null;
add("kaku", "KN", "分析レポート（4時間ごと）", async () => { const [j, p] = await Promise.all([getJson(KN + "/tools/market/analysis.json"), getJson(KN + "/api/prices").catch(() => ({}))]); const f = fresh(j.at, 5, 9);
  // 12/9 しゅん「レポートの文言全然かわらん」の再発を見る：新しい回なのに頭の文が同じ・レポートの値段が今の値段と大きく違う
  const btc = (p.coins || []).find((c) => c.symbol === "BTC")?.usd, lv = j.live?.usd, gap = btc && lv ? Math.abs(lv / btc - 1) : 0;
  return { rule: f.rule + "・AI のひとことが無いと黄・レポートの値段が今と10%以上違うと黄・新しい回でも画面の頭の文が3回同じで黄", st: worst(f.st, j.ai === false ? "warn" : "ok", gap > 0.1 ? "warn" : "ok"),
    msg: `${f.msg}${j.ai === false ? "・AI のひとことが作れていない" : ""}${gap > 0.1 ? `・レポートの値段 $${lv} と今 $${Math.round(btc)} が ${Math.round(gap * 100)}% 違う` : ""}`,
    val: seenText(j.story), valAt: j.at, stuck: { n: 3, st: "warn", what: "頭の文" } }; });
add("kaku", "KN", "ニュースの要約（30分ごと）", async () => { const j = await getJson(KN + "/api/digest"); const f = fresh(j.at, 2, 4), all = [...(j.day || []), ...(j.week || [])], none = all.filter((x) => !x.s).length;
  return { rule: f.rule + "・要約なしが3件以上で黄・6件以上で赤", st: worst(f.st, none > 5 ? "bad" : none > 2 ? "warn" : "ok"), msg: `${f.msg}・要約なし ${none}/${all.length}件` }; });
// 姉さんの声は kurie-voice の Pages（report/latest.json の at＝読み上げたレポートの時刻）。今のレポートと同じ回か・遅れは何時間か
add("kaku", "KN", "姉さんの声（レポートの読み上げ）", async () => { const [v, a] = await Promise.all([getJson("https://shunshimamura7.github.io/kurie-voice/report/latest.json"), getJson(KN + "/tools/market/analysis.json")]);
  if (v.at === a.at) return { st: "ok", msg: `今のレポートを読み上げ済み（作った ${hTxt(ageH(v.made))}）` };
  const lag = ageH(a.at); return { st: lag > 3 ? "bad" : lag > 1.5 ? "warn" : "ok", msg: `今のレポートの声がまだ（レポートは ${hTxt(lag)}・声は前の回）` }; });
// 12/22 リーダーの声かけ（ユヅキ：古さだけの項目が多い）→ 中身も数える
add("kaku", "DS", "毎晩の数え直し（部屋①の成績）", async () => { const d = await getWin(DS + "/r1v2-stats.js"); const f = fresh(d.at, 30, 54), ty = Object.values(d.ty || {}), bad = ty.filter((t) => !Number.isFinite(t.n) || !Number.isFinite(t.p)).length;
  return { rule: f.rule + "・型が0か、数えた銘柄が500未満なら赤・数字にならない型があれば赤", st: worst(f.st, !ty.length || (d.syms || 0) < 500 || bad ? "bad" : "ok"), msg: `${f.msg}・${d.syms ?? "?"}銘柄で ${ty.length}型を数え直し${bad ? `・数字にならない ${bad}型` : ""}` }; });

// ── こたえあわせ係
add("kotae", "DS", "答え合わせ係（合図が変わった時・6時間ごと）", async () => { const d = await getWin(DS + "/kotae-data.js"); const f = fresh(d.at, 7, 9), s = d.sum || {}, c = (x) => (x ? x.chui + x.yasumi : 0);
  return { rule: f.rule, st: worst(f.st, (d.err || []).length ? "warn" : "ok"), msg: `${f.msg}・外れが多い型 ${c(s.r1) + c(s.tr)}つ（数え中 ${(s.r1?.kazoe || 0) + (s.tr?.kazoe || 0)}）` }; });
add("kotae", "DS", "③試行中の記録（合図が変わった時・6時間ごと）", async () => { const d = await getWin(DS + "/r1v2-trial.js"); const f = fresh(d.at, 7, 9), e = (d.err || []).length;
  return { rule: f.rule, st: worst(f.st, e >= 3 ? "warn" : "ok"), msg: `${f.msg}・${d.ty.length}通りを記録${e ? `・読めない ${e}件` : ""}` }; });
add("kotae", "KN", "分析レポートの自己採点", async () => { const j = await getJson(KN + "/tools/market/analysis.json"); return j.selfCheck ? { st: "ok", msg: "レポートに自己採点あり" } : { st: "warn", msg: "レポートに自己採点が無い" }; });

// 12/20 しゅん「エリートにしろ」：クリエ（AI アシスタント）の答えの質。Kurie Nova が毎週月曜 5時に決まった10問を本番のクリエに聞き、決まった言葉で採点（AI の採点は使わない＝枠を食わない）
// 12/20 しゅん「部下はこの人数でいいのか」：分身の投資日誌（KN journal.json）が毎日書かれ、30・90・365日の期限が来た見立てが答え合わせされているか
export function journalCheck(j, t = now) {
  const D = 864e5, day = (s) => Date.parse(s + "T00:00:00Z"), ymd = (x) => new Date(x).toISOString().slice(0, 10), md = (s) => `${+s.slice(5, 7)}/${+s.slice(8, 10)}`;
  const es = j.entries || [], rule = "日誌（前の日の終値の分）が2日抜けたら黄・3日抜けたら赤／期限が来て2日たっても答え合わせが無い見立てがあれば赤";
  if (!es.length) return { rule, st: "bad", msg: "日誌が1件も無い" };
  const last = es.at(-1).date, gap = Math.round((day(ymd(t)) - day(last)) / D) - 1;   // 0＝昨日の分まである
  const have = new Set(es.map((e) => e.date)); let holes = 0; for (let x = day(es[0].date); x <= day(last); x += D) if (!have.has(ymd(x))) holes++;
  const done = new Set((j.checks || []).map((c) => c.key)); let due = 0, late = 0, next = null;
  for (const e of es) for (const [k, v] of Object.entries(e.views || {})) { if (!v || v.call === "なし" || typeof v.p !== "number") continue;
    const dd = day(e.date) + v.days * D; if (dd > t) { if (!next || dd < next) next = dd; continue; }
    due++; if (!done.has(`${e.date}:${k}`) && t - dd > 2 * D) late++; }
  const st = worst(gap >= 3 || late ? "bad" : gap >= 2 || holes ? "warn" : "ok"), c = ALS.getStore(); if (c) c.stale = gap >= 3;   // 書かれていない＝止まった（起こし直す）
  return { rule, st, msg: `${md(last)} の分まで ${es.length}件${holes ? `・抜け ${holes}日` : ""}・答え合わせ ${done.size}/${due}${late ? `（遅れ ${late}）` : ""}${next ? `・次の期限 ${md(ymd(next))}` : ""}` };
}
add("kotae", "KN", "分身の投資日誌の答え合わせ（毎日）", async () => journalCheck(await getJson(KN + "/tools/market/journal.json")));
add("sensei", "KN", "クリエの答えの質（毎日・12問）", async () => { const r = await fetch(KN + "/api/askq", { signal: AbortSignal.timeout(25000) }); if (r.status === 404) return { st: "warn", msg: "まだ採点の仕組みが本番に無い" };
  const j = await r.json(); if (!j.at) return { st: "warn", msg: `まだ1回も採点していない（初回 12/21 5時${j.i ? `・${j.i}問目まで` : ""}）` }; const f = fresh(j.at, 30, 54), pr = j.n ? j.pass / j.n : 0;
  return { rule: f.rule + "・7割未満の合格で黄・5割未満で赤（12/22 から毎日 日本時間5時台）", st: worst(f.st, pr < 0.5 ? "bad" : pr < 0.7 ? "warn" : "ok"), msg: `${f.msg.replace("最後の更新", "最後の採点")}・${j.pass}/${j.n}問 合格${(j.fails || []).length ? "・落ちた：" + j.fails.slice(0, 3).map((x) => x.q).join("／") : ""}` }; });

// ── お客さんの目係（12/22 組み直し）：初めて来た人の目。まずはスマホ（360幅）で長すぎるページ（画面10枚分＝7,800px 超え）を探す（12/22 しゅん「ここ縦長過ぎ」から）
add("kyaku", "KN・DS", "スマホで長すぎるページ（画面10枚分まで）", async () => { const j = await getJson(W + "/look/look.json"); const f = fresh(j.generated, 30, 54);
  const ls = (j.shots || []).filter((x) => x.w === 360 && x.height > 7800 && !/^\/manga\//.test(x.page)).sort((a, b) => b.height - a.height);   // マンガは読み物で長いのが普通＝数えない（12/22 採点ループ：前は .sort がこの注釈の中に入っていて効いていなかった）
  return { rule: f.rule + "・360幅で 7,800px（画面10枚分）を超えるページがあれば黄", st: worst(f.st, ls.length ? "warn" : "ok"), msg: `${f.msg}・${(j.shots || []).filter((x) => x.w === 360).length}ページ中 長すぎる ${ls.length}${ls.length ? "：" + ls.slice(0, 4).map((x) => `${x.page}（${Math.round(x.height / 780)}画面）`).join("・") : ""}` }; });

// ── おさいふ係（12/20）：無料の枠。過去に枠を超えて本番が止まった（12/16 AI の枠・11月 GitHub の機械 2,098分）。8割で黄・このままだと超えそうで赤
const dayFrac = (t = now) => { const d = new Date(t); return (d.getUTCHours() * 60 + d.getUTCMinutes()) / 1440; };   // AI の枠は UTC 0時（日本 9時）に戻る
// AI の枠：今読んだ量×2（Kurie Nova の AI 枠の見張りと同じ見方：GraphQL は実際より少ない）
add("osaifu", "KN", "Cloudflare AI の枠（1日1万）", async () => { const w = await getJson(KN + "/api/aiwatch"), j = Number.isFinite(w.probe?.used) ? { used: Math.max(w.probe.used * 2, w.kv?.d === w.day ? w.kv.used : 0), at: null } : w.kv && w.kv.d === w.day ? w.kv : { used: null }; if (j.used == null) return { st: "warn", msg: "使った量を読めない（AI 枠の見張りの鍵）" }; const u = Number(j.used) || 0, f = Math.max(dayFrac(), 1 / 24), proj = u / f;
  const st = u >= 9500 ? "bad" : f > 0.3 && proj > 10000 ? "bad" : u >= 8000 ? "warn" : "ok";
  return { rule: "8,000で黄・9,500か、このままの早さで1日1万を超えそうなら赤（クリエの試験は1日3,000まで）", st, msg: `今日 ${Math.round(u).toLocaleString("en-US")}（${Math.round(u / 100)}%）・このままだと1日 約${Math.round(proj).toLocaleString("en-US")}${j.at ? `・${hTxt(ageH(j.at))}に数えた` : ""}` }; });
add("osaifu", "KN・DS", "GitHub の機械（非公開は月2,000分）", async () => { const j = await getJson(KN + "/api/quota"); if (!j.month) return { st: "warn", msg: "まだ数えていない（毎時15分に Kurie Nova が数える）" };
  const rs = Object.entries(j.repos || {}), used = rs.reduce((s, [, r]) => s + (r.min || 0), 0), blind = rs.filter(([, r]) => r.err).map(([k]) => k);
  const d = new Date(now), days = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate(), fr = (d.getUTCDate() - 1 + dayFrac()) / days, proj = fr > 0.15 ? used / fr : used;
  // 月の初めからの数えが今に追いついていない間は「このままだと」を出さない（12/20 分身：数え始めの1分から「月 約2分」と出ていた）
  const lag = rs.filter(([, r]) => !r.err && !r.done && (ageH(r.upTo) ?? 0) > 2);
  if (lag.length && used < 1600) { const [, r] = lag.reduce((a, b) => (Date.parse(a[1].upTo) < Date.parse(b[1].upTo) ? a : b)), u = new Date(Date.parse(r.upTo) + 9 * H);
    return { rule: "1,600分で黄・このままの早さで月2,000分を超えそうなら赤・見えないリポジトリがあれば黄", st: blind.length ? "warn" : "ok", msg: `数え途中（${u.getUTCMonth() + 1}/${u.getUTCDate()} ${u.getUTCHours()}時の分まで・今月 ${used}分）${blind.length ? `・見えない：${blind.join("・")}` : ""}` }; }
  // 12/22 しゅん「2000分はかなり余裕を持たせといて」→ 目安は7割（1,400分）。使ったか見込みが7割を超えたら黄・9割（1,800分）を使ったか2,000分を超えそうなら赤
  const st = used >= 1800 || (fr > 0.15 && proj > 2000) ? "bad" : used >= 1400 || blind.length || (fr > 0.15 && proj > 1400) ? "warn" : "ok";
  return { rule: "使った分か、このままの見込みが1,400分（7割・しゅん「かなり余裕を」）を超えたら黄・1,800分を使ったか月2,000分を超えそうなら赤・見えないリポジトリがあれば黄", st, msg: `今月 ${used}分（${rs.filter(([, r]) => !r.err).map(([k, r]) => `${k} ${r.min}分`).join("・") || "なし"}）・このままだと月 約${Math.round(proj)}分${blind.length ? `・見えない：${blind.join("・")}（鍵に入っていない）` : ""}` }; });

// サイトの組み立て（12/30）：DropScope の公開が 15:43 から全部失敗し、前からあった見張り（builds_watch）は知らせ先が空・分も数え漏れで、誰も気づかなかった。
//   DropScope の site-data の仕事が3時間ごとに数え、サイトの組み立てを通らずに届ける（site-status.json）＝組み立てが止まっても読める
export function buildSt(j) {
  const w = Object.entries(j.w || {}), f = w.filter(([, x]) => x.fails > 0), most = Math.max(0, ...f.map(([, x]) => x.fails)), old = j.n > 0 && Date.parse(j.at) - Date.parse(j.from) > 2 * 864e5;
  // 数え始めが月の途中（12月は 12/28 から）なら「今月」と言わない（12/30 の点検：「今月 約329分」と出て、公式の月3,000分の使い切りと食い違って読めた）
  const fr = new Date(j.from), jd = new Date(+fr + 9 * 36e5), span = +fr > Date.UTC(fr.getUTCFullYear(), fr.getUTCMonth(), 1) + 864e5 ? `${jd.getUTCMonth() + 1}/${jd.getUTCDate()} から ` : "今月 ";
  return { rule: "続けて2回失敗で赤・1回で黄。今月の分（見込み）が1,500分（枠の半分）か、このままで月2,000分を超えそうなら黄・2,400分か、このままで3,000分を超えそうなら赤",
    st: most >= 2 || j.min >= 2400 || (old && j.pace > 3000) ? "bad" : most || j.min >= 1500 || (old && j.pace > 2000) ? "warn" : "ok",
    msg: `${f.length ? f.map(([k, x]) => `${k} の公開が続けて${x.fails}回失敗${x.ok ? `（最後の成功 ${hTxt(ageH(x.ok))}）` : ""}`).join("・") : "公開の失敗なし"}・${span}約${j.min}分（${j.n}回）${old ? `・このままだと月 約${j.pace}分` : ""}・枠は月3,000分` };
}
add("osaifu", "DS", "サイトの公開（Cloudflare の組み立て 月3,000分）", async () => { const j = await getJson(DS + "/site-status.json"), f = fresh(j.at, 8, 26), b = buildSt(j); return { rule: `${b.rule}・数えた時刻が${f.rule}`, st: worst(f.st, b.st), msg: `${b.msg}・${f.msg}` }; }, DSW("site-data.yml"));

// ── まもり係（12/20）：鍵の漏れ・買え売れの文・規約や料金の変更
// 鍵らしい文字の形（GitHub・OpenAI 型・AWS・秘密鍵・Slack・Google・ntfy の宛先）。ntfy のトピック名は人に見せない決まり（DropScope 台帳 #34）
export const KEYLIKE = /(ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60,}|\bsk-(?:proj-|ant-[a-z0-9]+-)?[A-Za-z0-9]{32,}|AKIA[0-9A-Z]{16}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|xox[bp]-[A-Za-z0-9-]{20,}|AIza[0-9A-Za-z_-]{35}|ntfy\.sh\/(?!app\b|docs\b)[A-Za-z0-9_-]{6,})/;
const scanText = (txt) => { const m = KEYLIKE.exec(txt); return m ? m[0].slice(0, 8) + "…" : null; };
add("mamori", "公開リポジトリ", "鍵の漏れ（kurie-know・kurie-voice）", async () => { const hits = [];
  for (const r of ["kurie-know", "kurie-voice"]) { const dir = `/tmp/mamori-${r}`;
    execSync(`rm -rf ${dir} && git clone -q --depth 1 --filter=blob:limit=400k https://github.com/shunshimamura7/${r}.git ${dir}`, { stdio: "ignore", timeout: 60000 });
    const files = execSync(`git -C ${dir} ls-files`, { encoding: "utf8" }).split("\n").filter((f) => f && !/\.(png|jpe?g|webp|gif|mp3|wav|ogg|enc|bin|pt|onnx|ico|woff2?)$/i.test(f));
    for (const f of files) { let t = ""; try { const p = `${dir}/${f}`; if (fs.statSync(p).size > 400e3) continue; t = fs.readFileSync(p, "utf8"); } catch { continue; } const h = scanText(t); if (h) hits.push(`${r}/${f}（${h}）`); } }
  return { rule: "鍵らしい文字（GitHub・AWS・秘密鍵・ntfy の宛先など）が1つでもあれば赤", st: hits.length ? "bad" : "ok", msg: hits.length ? `鍵らしい文字：${hits.slice(0, 3).join("・")}` : "鍵らしい文字なし" }; });
add("mamori", "KN・DS", "鍵の漏れ（サイトの公開ファイル）", async () => { const hits = []; let n = 0;
  for (const base of [KN, DS]) { const html = await getText(base + "/"); n++; let h = scanText(html); if (h) hits.push(`${base === KN ? "KN" : "DS"} /（${h}）`);
    const js = [...html.matchAll(/<script[^>]+src="(\/[^"?#]+\.js)[^"]*"/g)].map((m) => m[1]).slice(0, 12);
    for (const p of js) { try { const t = await getText(base + p); n++; h = scanText(t); if (h) hits.push(`${base === KN ? "KN" : "DS"} ${p}（${h}）`); } catch {} } }
  return { rule: "鍵らしい文字が1つでもあれば赤", st: hits.length ? "bad" : "ok", msg: hits.length ? `鍵らしい文字：${hits.slice(0, 3).join("・")}` : `トップと読み込む js ${n}本に鍵らしい文字なし` }; });
// サイトは買え売れを言わない（KN の決まり・クリエも同じ）。AI が書いた文（分析レポート・ニュースの要約）に、すすめる言い方が出ていないか
export const ADVICE = /(今が?買い時|買うべき(です|だ|でしょう)|売るべき(です|だ|でしょう)|買いましょう|売りましょう|必ず(上が|儲か)|絶対(に)?(上が|儲か)|全力で買|今すぐ買|ここは買い|買い増しを推奨|(買い|売り)を推奨|仕込み時です)/;   // 12/22 採点ループ3回目（審査員5）：「ここは買いだ」「仕込み時です」「買い増しを推奨」が通っていた
add("mamori", "KN", "買え・売れの言い方（AI が書いた文）", async () => { const [a, d] = await Promise.all([getJson(KN + "/tools/market/analysis.json"), getJson(KN + "/api/digest")]);
  const texts = [["分析レポート", [a.story?.head, ...(a.story?.today || []), ...(a.say || []), ...(a.summary || [])].join("\n")], ["ニュースの要約", [...(d.day || []), ...(d.week || [])].map((x) => x.s || "").join("\n")]];
  const hits = texts.map(([nm, t]) => { const m = ADVICE.exec(t || ""); return m ? `${nm}に「${m[0]}」` : null; }).filter(Boolean);
  return { rule: "すすめる言い方（買い時・買うべき・必ず上がる等）が1つでもあれば赤", st: hits.length ? "bad" : "ok", msg: hits.length ? hits.join("・") : "すすめる言い方なし（分析レポート・ニュースの要約）" }; });
// 規約・料金：公式の文書（GitHub に置かれた元の文）の「数字」だけを見張る＝言い回しの直しでは鳴らない。変わったら7日 黄（係長が日曜に読んで中身を確かめる）
for (const [nm, url] of [
  ["Cloudflare Workers の料金", "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers/platform/pricing.mdx"],
  ["Cloudflare Workers の上限", "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers/platform/limits.mdx"],
  ["Workers AI の料金（1日1万）", "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/pricing.mdx"],
  ["GitHub Actions の料金", "https://raw.githubusercontent.com/github/docs/main/content/billing/concepts/product-billing/github-actions.md"],
]) add("mamori", "外", `規約・料金：${nm}`, async () => { const t = await getText(url), nums = (t.match(/\$?\d[\d,.]*\s*(%|ms|MB|GB|KB|minutes?|requests?|Neurons|million|per day|\/day)?/g) || []).join(" ");
  return { rule: "文書の数字が変わったら7日 黄（言い回しだけの直しでは鳴らない）", st: "ok", msg: `数字 ${nums.split(" ").length}個を見張り中`, val: nums, nums, watch: 7 * 24 }; });

// 監督が元の文書を開いて読んだ印（12/25 ミコト：読んだ後も7日 黄のままで、新しい変化と見分けられなかった）。
// 中身の指紋 val が同じ間だけ緑に戻す＝文書がまた変われば、印は効かずに黄になる。読まずに足さない（note に読んで分かった事を書く）
export const YONDA = {
  "規約・料金：Cloudflare Workers の上限": { val: "yk3sc21117", day: "12/24", note: "無料枠は 1日10万回・CPU 10ms・外への読み50回・予定5つ" },
  "規約・料金：Workers AI の料金（1日1万）": { val: "1i4d7rv3130", day: "12/25", note: "変わったのは絵を作る AI（flux-2-klein）の数え方だけ・無料1日1万はそのまま" },
};
export const yonda = (name, val, table = YONDA) => { const y = table[name]; return y && val && y.val === val ? y : null; };

/** 規約・料金の数字：前と今で消えた数字・足された数字（通信なし・試験できる）。並びが変わっただけなら空（12/23 「変わった」だけでは何を確かめるか分からなかった） */
export function numDiff(a, b) { const cut = (s) => (String(s || "").match(/\$?\d[\d,.]*(\s*(%|ms|MB|GB|KB|minutes?|requests?|Neurons|million|per day|\/day))?/g) || []).map((x) => x.replace(/\s+/g, " ").replace(/[.,]+$/, ""));
  const n = new Map(); for (const x of cut(a)) n.set(x, (n.get(x) || 0) - 1); for (const x of cut(b)) n.set(x, (n.get(x) || 0) + 1);
  const pick = (f) => [...n].filter(([, c]) => f(c)).map(([x]) => x), gone = pick((c) => c < 0), add = pick((c) => c > 0);
  const say = (t, xs) => xs.length ? `${t} ${xs.slice(0, 5).join("・")}${xs.length > 5 ? ` ほか${xs.length - 5}` : ""}` : "";
  return [say("消えた", gone), say("足された", add)].filter(Boolean).join("／"); }

// ── みため係：bitcat の部屋（room.bitcat88・DropScope の部屋を鍵の向こうに映す）（12/20 しゅん「部下たちもここじゃあないのか」）
//   部屋のタブが DropScope と同じか（12/20 ④仕手銘柄が部屋だけ消えていた＝room-guard.js が /shite を通さなかった）・部屋の中の時点が DropScope と同じか。
//   中を見るには部屋の鍵（kurie-know の秘密 ROOM_KEY）が要る。無い時は DropScope 側の並びだけ見て黄
const ROOM = "https://room.bitcat88.workers.dev";
const navOf = (html) => [...(/<nav class="site-nav"[\s\S]*?<\/nav>/.exec(html)?.[0] || "").matchAll(/<a href="(\/[^"]*)"[^>]*>[\s\S]*?<span class="ns">([^<]*)<\/span>/g)].map((m) => ({ href: m[1], name: m[2] }));
async function roomCookie() {
  if (!process.env.ROOM_KEY) return null;
  const r = await fetch(ROOM + "/key", { method: "POST", body: new URLSearchParams({ k: process.env.ROOM_KEY }), redirect: "manual", headers: { "user-agent": "kurie-know kakari (GitHub Actions)" }, signal: AbortSignal.timeout(20000) });
  const c = /room=[^;]+/.exec(r.headers.get("set-cookie") || "")?.[0]; if (!c) throw new Error("部屋に入れない（HTTP " + r.status + "）"); return c;
}
let ROOMC; const roomGet = async (p) => { ROOMC ??= roomCookie(); const c = await ROOMC; const r = await fetch(ROOM + p, { headers: { cookie: c, "cache-control": "no-cache", "user-agent": "kurie-know kakari (GitHub Actions)" }, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error("部屋 HTTP " + r.status); return r.text(); };
add("mitame", "部屋", "部屋のタブが DropScope と同じか", async () => { const ds = navOf(await getText(DS + "/room1"));
  if (!ds.length) return { st: "warn", msg: "DropScope のタブを読めない（作りが変わった）" };
  if (!process.env.ROOM_KEY) return { st: "warn", msg: `部屋の鍵（ROOM_KEY）が無く中を見られない・DropScope のタブ ${ds.map((x) => x.name).join("・")}` };
  const [html, guard] = await Promise.all([roomGet("/room1"), roomGet("/room-guard.js").catch(() => "")]);
  // 部屋の room-guard.js が画面に出た後に消すタブも数える（OK の決まりをそのまま使う）
  const okSrc = /const OK = (p => [^;]+);/.exec(guard)?.[1]; let OK = () => true; try { if (okSrc) OK = new Function("return " + okSrc)(); } catch {}
  const miss = ds.filter((x) => !html.includes(`href="${x.href}"`) || !OK(x.href));
  return { rule: "DropScope にあって部屋に出ないタブが1つでもあれば赤", st: miss.length ? "bad" : "ok", msg: miss.length ? `部屋に出ないタブ：${miss.map((x) => x.name).join("・")}` : `${ds.length}つのタブが同じ（${ds.map((x) => x.name).join("・")}）` }; });
add("mitame", "部屋", "部屋の中の時点（DropScope と同じか）", async () => { if (!process.env.ROOM_KEY) return { st: "warn", msg: "部屋の鍵（ROOM_KEY）が無く中を見られない" };
  const [a, b] = await Promise.all([roomGet("/r1v2-live.js").then(winOf), getWin(DS + "/r1v2-live.js")]); const gap = Math.abs(Date.parse(a.at) - Date.parse(b.at)) / H;
  return { rule: "部屋の合図の時点が DropScope と1時間以上ちがえば赤", st: gap > 1 ? "bad" : "ok", msg: gap > 1 ? `部屋は ${a.at.slice(11, 16)}Z の分・DropScope は ${b.at.slice(11, 16)}Z の分` : `部屋も DropScope と同じ回（${new Date(Date.parse(a.at) + 9 * H).toISOString().slice(5, 16).replace("-", "/").replace("T", " ")}）` }; });
// 作りかけの文：部屋の画面（DropScope の /room1〜4・/shite）の元の HTML に、出てはいけない言葉が無いか
add("mitame", "DS", "部屋の画面の作りかけの文", async () => { const hits = [];
  for (const p of ["/room1", "/room2", "/room3", "/room4", "/shite"]) { const t = (await getText(DS + p)).replace(/<script[\s\S]*?<\/script>/g, ""); const m = /undefined|NaN|記録を貯め始めたら|\[object Object\]/.exec(t); if (m) hits.push(`${p}「${m[0]}」`); }
  return { rule: "undefined・NaN・「記録を貯め始めたら」などが1つでもあれば赤", st: hits.length ? "bad" : "ok", msg: hits.length ? hits.join("・") : "5ページに作りかけの文なし" }; });

// 顔の切れ（12/21 しゅん「ぶんしん耳切れてるだろ」）：KN のテストが全員の顔の丸の縁を測った結果（/kakari/faces-check.json）を毎時読む。
//   切れた顔がある・測っていない係がいる＝赤（新しい係の顔を入れたのに測っていない時も止める）
add("mitame", "KN", "顔の切れ（係の画面の丸）", async () => { const j = await getJson(KN + "/kakari/faces-check.json"), f = j.faces || {};
  const cut = j.cut || [], miss0 = KAKARI.filter((k) => !(k.id in f)), nm = (k) => k.name.replace(/（.*$/, "");
  // 測っていない係：絵がまだ無い（新しく入った係）は黄、絵はあるのに測っていないのは赤
  const has = await Promise.all(miss0.map((k) => fetch(`${KN}/kakari/img/${k.id}.webp`, { method: "HEAD", signal: AbortSignal.timeout(10000) }).then((r) => r.ok).catch(() => false)));
  const miss = miss0.filter((k, i) => has[i]).map(nm), noimg = miss0.filter((k, i) => !has[i]).map(nm);
  return { rule: "頭・耳・あごが丸の縁で切れた顔・絵があるのに測っていない係が1人でもいれば赤・絵がまだの係は黄", st: cut.length || miss.length ? "bad" : noimg.length ? "warn" : "ok",
    msg: cut.length ? `切れ ${cut.length}人：${cut.map((x) => x.id || x).join("・").slice(0, 80)}` : miss.length ? `絵があるのに測っていない ${miss.length}人：${miss.join("・").slice(0, 80)}` : noimg.length ? `${Object.keys(f).length}人は切れなし・絵がまだ ${noimg.length}人：${noimg.join("・").slice(0, 60)}` : `${Object.keys(f).length}人とも切れなし` }; });

// ── なおす係
add("naosu", "KN", "毎日の自動の見直し（PC）", async () => { const j = await getJson(KN + "/auto/status.json"); return fresh(j.at, 30, 54); });

// 12/21 採点ループ（ゴウの受け持ちを増やす）：①自分で起こし直した成績 ②毎日の起こし直しの練習 ③公開の仕組みの失敗
let PREVK = {};
add("naosu", "係", "起こし直しの成績（7日）", async () => { const t7 = now - 7 * 24 * H, ok = (PREVK.healed || []).filter((y) => Date.parse(y.at) >= t7), hs = Object.values(PREVK.heals || {});
  // 12/21 採点ループ2回目（審査員4）：練習の成功で緑になるのは甘い → 本番と練習を分けて数える。練習が7日で1回も戻っていない＝起こす道が壊れている＝黄
  const real = ok.filter((y) => !/練習/.test(y.name)), drill = ok.length - real.length;
  const ng = hs.filter((h) => h.res === "直らない" || h.res === "起こせない").length, wait = hs.filter((h) => h.res === "待ち" || h.res === "頼んだ").length;
  return { rule: "直らない・起こせない物が1つでもあれば黄・7日で練習が1回も戻っていなければ黄（起こす道が壊れている）", st: ng || !drill ? "warn" : "ok",
    msg: `7日で本番の物を自分で直した ${real.length}回${real.length ? `（最後：${real[0].name}・${real[0].took}で戻った）` : ""}・練習で戻した ${drill}回・起こし中 ${wait}・直せなかった ${ng}` }; });
// 練習：practice.yml（日に1回だけ動く・本番の物は何も変えない）が practice 枝に時刻を書く。24時間で古くなる＝赤 → 見張りが practice.yml を起こす → 次の回で戻れば「自分で直した」
add("naosu", "係", "起こし直しの練習（毎日）", async () => { const j = await getJson("https://raw.githubusercontent.com/shunshimamura7/kurie-know/practice/practice.json").catch(() => ({}));
  const f = fresh(j.at, 23, 24); return { ...f, drill: 1, rule: "練習の印が24時間で古くなったら起こし直す（本番の物は変えない）", msg: f.st === "bad" ? `練習：印が古い（${f.msg}）→ 起こし直す` : `練習の印 ${f.msg}・今までの練習 ${j.n ?? 0}回` }; }, { repo: "kurie-know", wf: "practice.yml" });
// 12/28 分身：作りかけの枝で試していた listen の失敗を拾った誤報 → main の回だけ見る
add("naosu", "係", "公開の仕組みの失敗（kurie-know・kurie-voice）", async () => { const bad = [];
  const hd = { Accept: "application/vnd.github+json", "User-Agent": "kurie-know kakari", ...(process.env.GH_TOKEN ? { Authorization: "Bearer " + process.env.GH_TOKEN } : {}) };
  for (const r of ["kurie-know", "kurie-voice"]) { const x = await fetch(`https://api.github.com/repos/shunshimamura7/${r}/actions/runs?per_page=50&status=completed&branch=main`, { headers: hd, signal: AbortSignal.timeout(20000) }); if (!x.ok) throw new Error(`${r} HTTP ${x.status}`);
    const last = {}; for (const w of (await x.json()).workflow_runs || []) last[w.name] ??= w; for (const w of Object.values(last)) if (w.conclusion === "failure") bad.push(`${r}/${w.name}`); }
  return { rule: "どれかの仕組みの最後の回（main だけ・作りかけの枝の試しは数えない）が失敗なら黄", st: bad.length ? "warn" : "ok", msg: bad.length ? `最後の回が失敗：${bad.join("・").slice(0, 100)}` : "最後の回はどれも成功" }; });

// 12/22 分身：非公開の kurie-nova・dropscope の失敗は誰も見ていなかった（12/21 に KN の保存が3回・DS の pack1-daily が何日も落ちていた）。Kurie Nova が分を数える時に続けて失敗した回数も数える（/api/quota の wf）
export function runFails(q) { const rs = Object.entries(q?.repos || {}), seen = rs.filter(([, r]) => r.wf), rule = "同じ仕組みが2回続けて失敗したら黄（1回だけは次の回で戻る事が多い）";
  if (!seen.length) return { rule, st: "warn", msg: "まだ数えていない（Kurie Nova が毎時15分に数える）" };
  const all = seen.flatMap(([k, r]) => Object.entries(r.wf).map(([w, x]) => ({ n: `${k}/${w}`, f: x.f }))), bad = all.filter((x) => x.f >= 2).sort((a, b) => b.f - a.f), one = all.length - bad.length;
  return { rule, st: bad.length ? "warn" : "ok", msg: `${bad.length ? `続けて失敗：${bad.slice(0, 4).map((x) => `${x.n} ${x.f}回`).join("・")}` : "続けて失敗している仕組みなし"}${one ? `・最後の1回だけ失敗 ${one}つ` : ""}` }; }
add("naosu", "KN・DS", "自動の仕組みの続けての失敗（kurie-nova・dropscope）", async () => runFails(await getJson(KN + "/api/quota")));

// ── みため係（PC の見た目の健康診断：KN の全ページと DropScope の部屋）
add("mitame", "KN・DS", "見た目の健康診断（PC・毎日）", async () => { const j = await getJson(W + "/look/look.json"); const f = fresh(j.generated, 30, 54), is = j.issues || [];
  const hard = is.filter((i) => /開けない|エラー/.test(i.kind)).length;
  const hp = [...new Set(is.filter((i) => /開けない|エラー/.test(i.kind)).map((i) => `${i.page}（${i.kind}）`))].slice(0, 4).join("・");
  const nw = [...new Set(is.filter((i) => i.new && !/開けない|エラー/.test(i.kind)).map((i) => `${i.page}（${i.kind}）`))].slice(0, 3).join("・");
  return { rule: f.rule + "・開けない/エラーがあれば赤・新しい気になる所があれば黄", st: worst(f.st, hard ? "bad" : is.some((i) => i.new) ? "warn" : "ok"), msg: `${f.msg}・${j.pages}ページ・気になる所 ${is.length}件（新しい ${is.filter((i) => i.new).length}・開けない/エラー ${hard}${hp ? "：" + hp : ""}）${nw ? `・新しい所：${nw}` : ""}` }; });

// ── とりひき・しらべ・リスク係（12/20）：DropScope の仮のお金の口座（別のスレッドが作る）。口座の記録ができるまでは「準備中」（prep）
//   読む所：DS の /acct.json（鍵なし・lsw-2h で2時間ごと）か main の dist/acct.json。中身：at・st・cash0・bal・pnl（円）・pct・dd（割合）・n・win・open・stopped{n,why,halt}・tried{vars,types,used,best,promoted}・err
async function paper() { for (const u of [DS + "/acct.json", "https://raw.githubusercontent.com/shunshimamura7/dropscope/main/dist/acct.json"]) { try { const d = JSON.parse(await getText(u)); if (d && d.bal != null) return d; } catch {} } return null; }
let PAPER; const P = () => (PAPER ??= paper());
// 12/22 採点ループ3回目（審査員3・4・5）：口座はもうある＝読めないのに緑の「準備中」は見逃し → 読めなければ黄
const PREP = { st: "warn", msg: "口座の記録を読めない（DS のサイトと main の写しの両方）", rule: "口座の記録が読めなければ黄" };
const yen = (x) => (x == null ? "—" : `${Math.round(x).toLocaleString("ja-JP")}円`), pc = (x) => (x == null ? "—" : `${x >= 0 ? "+" : ""}${(x * 100).toFixed(1)}%`);
const ratio = (d) => (d.cash0 ? (d.bal - d.cash0) / d.cash0 : null), stSafe = (x) => (x === "bad" || x === "warn" ? x : "ok");
// 12/22 リーダーの声かけ（レイ：受け持ちが1つだけ）→ 持っている物の値段が新しいか（古いと含み損益がずれる）
add("torihiki", "DS", "持っている物の値段の新しさ", async () => { const a = await AD(); if (!a) return PREP; const at = Date.parse(a.at) || now, hs = a.hold || [], old = hs.filter((x) => at - (x.pxAt || 0) > 3 * H);
  // 口座の記録そのものの古さは「仮のお金の口座」の項目が見る。ここは記録を書いた時に、持っている物の値段を読み直せたか
  return { rule: "口座の記録を書いた時より3時間以上古い値段の持ち物があれば黄・半分以上なら赤（含み損益がずれる）", st: old.length * 2 >= hs.length && hs.length ? "bad" : old.length ? "warn" : "ok",
    msg: hs.length ? `持っている ${hs.length}・値段を読み直せていない ${old.length}${old.length ? `（${old.map((x) => x.s).slice(0, 4).join("・")}）` : ""}` : "持っている物なし" }; });
add("torihiki", "DS", "仮のお金の口座（残高・損益）", async () => { const d = await P(); if (!d) return PREP; const f = fresh(d.at, 7, 9), r = ratio(d), errN = Array.isArray(d.err) ? d.err.length : d.err ? 1 : 0;
  return { rule: f.rule + "（DS の2時間ごとは最大6時間）・口座の印が黄/赤ならそのまま・読めない物があれば黄", st: worst(f.st, errN ? "warn" : "ok", stSafe(d.st)), msg: `${f.msg}・残高 ${yen(d.bal)}（${pc(r)}）・閉じた ${d.n ?? 0}回中 勝ち ${d.win ?? 0}・持っている ${d.open ?? 0}${errN ? `・黄の訳：${[].concat(d.err).join("・").slice(0, 80)}` : stSafe(d.st) !== "ok" ? "・黄の訳：口座の側が印をつけた（訳の書き込みなし）" : ""}`, num: r }; });
add("risk", "DS", "最大のへこみと止めた回数", async () => { const d = await P(); if (!d) return PREP; const dd = Math.abs(d.dd || 0), s = d.stopped || {}, halt = s.halt;
  const why = Object.entries(s.why || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k, v]) => `${k} ${v}`).join("・");
  // 12/21 採点ループ：口座の止める線（山から−20%）と同じ線で見る。線を越えたのに止まっていない＝止める仕組みが効いていない＝赤
  const leak = dd >= 0.2 && !halt;
  return { rule: "最大のへこみ 15%で黄・止める線（山から−20%）を越えたのに止まっていなければ赤・止めていれば黄", st: worst(leak ? "bad" : dd >= 0.15 ? "warn" : "ok", halt ? "warn" : "ok"), msg: `最大のへこみ ${(dd * 100).toFixed(1)}%（止める線 20%まで あと ${Math.max(0, 20 - dd * 100).toFixed(1)}%）・損の上限で見送った ${s.n ?? 0}回${why ? `（${why}）` : ""}${halt ? `・全体で止めている（${halt.why || "理由なし"}）` : ""}${leak ? "・止める線を越えたのに止まっていない" : ""}` }; });
// 12/21 採点ループ（審査員2・8：元の記録で数え直していない・1回の損1%を数える項目が無い）：口座の中身 acct-data.js（約定・持ち・曲線）
async function acctData() { for (const u of [DS + "/acct-data.js", "https://raw.githubusercontent.com/shunshimamura7/dropscope/main/dist/acct-data.js"]) { try { const d = winOf(await getText(u)); if (d && d.cash0) return d; } catch {} } return null; }
let ADATA; const AD = () => (ADATA ??= acctData());
// 12/24 朝の見回り：INIT −10,147円（費用を幅に入れる直しの前の約定）が一覧に残る間ずっと黄だった → 直した時刻（DS PR 153）より前に閉じた物は「直す前」と書くだけにし、線は直した後の約定で見る
export const RISK_FIX = Date.parse("2026-12-21T15:22:00Z");
// 12/30 朝の見回り：CLO −19,328円は 12/20 に古い決まり（1回2%まで）で大きさを決め、12/29 に損切りになった物。閉じた時刻だけで分けて「直した後の違反」と黄にしていた → 大きさを決めた時で分ける。
// 決めるのは合図（t）から遅くて6時間後なので、合図が直した時刻の7時間より前なら「直す前」。古い決まりの上限（2%）も大きくこえたら黄のまま
export const beforeFix = (x) => x.at < RISK_FIX || x.t < RISK_FIX - 7 * H;
export function riskCheck(a) { const P = a.P || {}, lim = a.cash0 * (P.risk ?? 0.01), all = [...(a.closed || []), ...(a.hold || [])].filter((x) => Number.isFinite(x.yen)), xs = all.filter((x) => !beforeFix(x)), old = all.filter((x) => beforeFix(x) && x.yen < -lim - 1), oldBig = old.some((x) => x.yen < -2.1 * lim);
  const worst = xs.reduce((w, x) => (x.yen < w.yen ? x : w), { yen: 0 }), open = (a.hold || []).length, syms = (a.hold || []).map((x) => x.s), dup = syms.filter((x, i) => syms.indexOf(x) !== i);
  const st = worst.yen < -2 * lim || open > (P.maxPos ?? 10) ? "bad" : worst.yen < -lim - 1 || dup.length || oldBig ? "warn"   /* 12/22 採点ループ3回目（審査員1・8）：前は1.2倍まで OK＝INIT −10,147円（上限 10,000円）を見逃した → 1円でも超えたら黄 */ : "ok";
  return { st, msg: `1回の損の一番大きい ${yen(worst.yen)}（上限 ${yen(lim)}${worst.s ? `・${worst.s}` : ""}）・同時 ${open}/${P.maxPos ?? 10}${dup.length ? `・同じ銘柄を2つ：${[...new Set(dup)].join("・")}` : ""}${old.length ? `・直す前に上限をこえた ${old.length}回（${old.map((x) => `${x.s} ${yen(x.yen)}`).join("・")}）` : ""}` }; }
add("risk", "DS", "1回の損と同時の数（約定の記録で数え直す）", async () => { const a = await AD(); if (!a) return PREP; const r = riskCheck(a);
  return { rule: "1回の損が口座の1%を超えたら黄（12/22 0:22 に大きさの決め方を直した後に入った物で見る）・2倍（損切りが飛んだ）か同時の数が上限を超えたら赤・同じ銘柄を2つ持てば黄", ...r }; });
export function recount(a, d) { const bad = [], warn = [], cl = a.closed || [], eq = a.cash0 + (a.rl || 0) + (a.ur || 0);
  if (Math.abs(eq - a.eq) > 2) bad.push(`残高 ${yen(a.eq)} ≠ 元手＋確定＋含み ${yen(eq)}`);
  // 12/22 採点ループ3回目（審査員2）：DS の acct.mjs は約定の一覧を新しい60件で切る＝60件を超えたら回数・勝ち・確定は一覧と比べられない（比べると誤って赤）
  const cut = cl.length >= 60 && a.n > cl.length;
  if (!cut && a.n !== cl.length) bad.push(`閉じた回数 ${a.n} ≠ 約定の数 ${cl.length}`);
  const w = cl.filter((x) => x.yen > 0).length; if (!cut && a.w !== w) bad.push(`勝ち ${a.w} ≠ 数え直し ${w}`);
  const rl = cl.reduce((s, x) => s + (x.yen || 0), 0); if (!cut && Math.abs(rl - (a.rl || 0)) > cl.length + 2) warn.push(`確定の損益 ${yen(a.rl)} と約定の合計 ${yen(rl)} が違う`);
  // 12/27 誤報：曲線は閉じた回だけ＝今の含み損を入れずに比べて「1.9% と 1.0%」と黄にしていた → 曲線＋今の残高・毎日の残高（含み損益込み）の大きい方で比べる（DS の ddWithDays と同じ）
  const ddOf = (xs) => { let pk = a.cash0, m = 0; for (const v of xs) { pk = Math.max(pk, v); m = Math.max(m, 1 - v / pk); } return m; };
  const mdd = Math.max(ddOf([...(a.curve || []).map(([, v]) => v), a.eq]), ddOf((a.days || []).map(([, v]) => v))); if (Math.abs(mdd - (a.mdd || 0)) > 0.005) warn.push(`へこみ ${(a.mdd * 100).toFixed(1)}% と数え直し ${(mdd * 100).toFixed(1)}%`);
  if (d && d.bal != null && Math.abs(d.bal - a.eq) > 2 && d.at === a.at) bad.push(`サイトの残高 ${yen(d.bal)} と中身 ${yen(a.eq)} が違う`);
  return { st: bad.length ? "bad" : warn.length ? "warn" : "ok", msg: bad.length || warn.length ? [...bad, ...warn].join("・") : `残高・回数・勝ち・確定の損益・へこみ・サイトの数字が元の記録と一致（閉じた ${cl.length}回）` }; }
add("boss", "分身", "抜き打ち：口座の数字を元の記録で数え直す", async () => { const a = await AD(); if (!a) return PREP; return { rule: "残高・回数・勝ちが合わなければ赤・損益とへこみのずれは黄", ...recount(a, await P()) }; });
// 12/22 リーダーの声かけ（ノエル：受け持ちが1つだけ）→ 過去3年の検証そのものを見る：新しい決まりは前より良いか・へこみが止める線に近くないか
add("shirabe", "DS", "過去3年の検証（新しい決まり 対 前の決まり）", async () => { const a = await AD(); const sh = a?.shirabe; if (!sh?.bt) return PREP; const o = sh.bt.old?.full, n = sh.bt.new?.full, post = sh.bt.new?.post;
  const better = n && o && n.eq >= o.eq, dd = Math.max(n?.mdd || 0, post?.mdd || 0);
  return { rule: "新しい決まりが通しで前の決まりより悪ければ赤・へこみが15%以上なら黄（止める線20%に近い）", st: !n ? "warn" : !better ? "bad" : dd >= 0.15 ? "warn" : "ok",
    msg: `${sh.made} の検証・通し 新 ${yen(n?.eq)}（へこみ ${((n?.mdd || 0) * 100).toFixed(0)}%）対 前 ${yen(o?.eq)}（${((o?.mdd || 0) * 100).toFixed(0)}%）・後半 ${yen(post?.eq)}（${((post?.mdd || 0) * 100).toFixed(0)}%）・${sh.n}型中 外した ${sh.bad}` }; });
// 毎日の進化の輪（12/28 しゅん「投資部門を毎日チェックして自動進化」）：DS の scripts/evo/evo.mjs が1日1回、確かめ→負けの訳→過去で試す→並走→入れ替え／戻す。ここは止まっていないか・数え直しが合うかと、知らせる物だけ見る
async function evoJson() { for (const u of [DS + "/evo.json", "https://raw.githubusercontent.com/shunshimamura7/dropscope/main/dist/evo.json"]) { try { const d = JSON.parse(await getText(u)); if (d?.v) return d; } catch {} } return null; }
let EVO; const EV = () => (EVO ??= evoJson());
export function evoCheck(d, t = now) { const h = (t - Date.parse(d.at)) / H, ng = d.check?.ng || [], a = d.types || {}, td = d.today || [], off = d.okDay || d.start ? Math.floor((t - (d.okDay ? Date.parse(d.okDay) : d.start)) / (24 * H)) : 0;   // off＝試しや判定が最後にできた日から何日たったか
  return { rule: "28時間で黄・36時間で赤・口座の数字が数え直しと合わなければ赤・値段の表を読めず試しや判定が2日続けてできなければ赤（1日なら黄）", st: ng.length || !(h < 36) || off >= 3 ? "bad" : h >= 28 || d.crit || (d.err || []).length || !d.check?.n ? "warn" : "ok",
    msg: `${Number.isFinite(h) ? `${Math.round(h)}時間前` : "時刻なし"}・数え直し ${d.check?.n ? `${d.check.n}件（${(d.check.who || []).length}人）` : "0件＝未確認"}${ng.length ? `中 合わない ${ng.length}（${ng[0]}）` : ""}・試した ${td.reduce((s, x) => s + x.n, 0)}通り（通った ${td.reduce((s, x) => s + x.pass, 0)}）・並走 ${(d.shadow || []).length}・型 ${a.n ?? 0}/${a.all ?? 0}・本物の候補 ${(d.cand?.ok || []).length}${d.crit ? `・読めない・止まっている物 ${d.crit}（${(d.err || [])[0] || ""}）` : (d.err || []).length ? `・${d.err[0]}` : ""}${off >= 2 ? `・試しと判定が${off - 1}日止まっている` : ""}${(d.gone || []).length ? `・取引が終わった銘柄 ${d.gone.join("・")}` : ""}` }; }
/** しゅんに1回だけ知らせる物：本物のお金の候補の線に新しく届いた物と、入れ替え待ちの版（知らせた物は seen に残し、2度と鳴らさない） */
export function evoNews(seen = [], d) { if (!d) return { seen, news: [] }; const xs = [...(d.cand?.ok || []).map((c) => ["c:" + c.key, `本物のお金の候補の線に届いた：${c.nm}${c.n ? `（${c.n}${c.kind === "w" ? "週" : "回"}・仮のお金で${c.yen >= 0 ? "+" : ""}${c.yen.toLocaleString()}円・BTC を持つだけなら${c.btcYen.toLocaleString()}円・一番のへこみ${(c.dd * 100).toFixed(1)}%）` : ""}${c.rule ? `。決まり：${c.rule}` : ""}。勝手には始まらない。始めるなら、最初の金額・損の上限・止める線をしゅんが決める`]), ...(d.cand?.off || []).map((c) => [`x:${c.key}:${c.at}`, `本物のお金の候補から外した：${c.nm}（${c.why || "成績が線を割った"}）`]), ...(d.cand?.almost || []).map((c) => [`a:${c.key}`, `${c.nm}：本物のお金の候補まであと1つ（BingX の値段と手数料での数え直し）`]), ...(d.cand?.acct || []).map((c) => [`v:${c.id}:${c.at}`, `レイの口座：「${c.nm}」が今の決まりに勝った。入れ替えるかは、しゅんが決める`]), ...(d.all?.stop ? [[`s:${d.all.at || (d.okDay || "").slice(0, 7)}`, `投資組の全員の合計が山から ${(d.all.now * 100).toFixed(1)}% へこんだ。戻るまで本物の候補は出さない`]] : []), ...(d.auto ? [] : (d.shadow || []).filter((s) => s.st === "wait").map((s) => [`w:${s.k}:${s.t}`, `${s.nm}：「${s.t}」が今の決まりに勝った${s.d ? `（${s.d}日で ${((s.ret - s.old) * 100).toFixed(1)}ポイント上・一番のへこみ ${((s.dd || 0) * 100).toFixed(1)}%、今の決まりは ${((s.odd || 0) * 100).toFixed(1)}%）` : ""}。仮のお金の話。入れ替えるかは、しゅんが決める（分身に「入れ替えて」と言えばよい。悪くなれば元に戻す）${s.until ? `（前の入れ替えを見直しているので、入れ替わるのは ${s.until} の後）` : ""}`]))].filter(([k]) => !seen.includes(k));
  const gone = new Set((d.cand?.off || []).map((c) => "c:" + c.key));   // 外れた候補が、また届いた時は、もう一度知らせる
  for (const s of d.shadow || []) if (s.st === "run") gone.add(`w:${s.k}:${s.t}`);   // 待ちをやめて並走に戻った版が、また勝った時も、もう一度知らせる
  return { seen: [...seen.filter((k) => !gone.has(k)), ...xs.map(([k]) => k)].slice(-200), news: xs.map(([, m]) => m) }; }
add("shirabe", "DS", "毎日の進化の輪（1日1回）", async () => { const d = await EV(); return d ? evoCheck(d) : { st: "warn", msg: "進化の輪の記録を読めない（DS のサイトと main の写しの両方）", rule: "記録が読めなければ黄" }; });
add("shirabe", "DS", "過去で試した手法と足した型", async () => { const d = await P(); if (!d) return PREP; const f = fresh(d.at, 7, 9), t = d.tried || {};
  const out = (t.types ?? 0) - (t.used ?? 0);
  return { rule: f.rule + "・受けている型が0なら赤", st: worst(f.st, t.types && !t.used ? "bad" : "ok"), msg: `${f.msg}・比べている口座 ${t.vars ?? 0}・型 ${t.types ?? 0}のうち受けている ${t.used ?? 0}（答え合わせで外した ${out}${out ? "" : "＝まだ全部 数え中"}）・本線に上げた ${t.promoted ?? 0}回${t.best ? `・いちばん良い版 ${t.best}` : ""}` }; });

// ── 稼ぎ屋組（12/21）：DS の /kasegi.json（鍵なし・lsw-2h で2時間ごと）か main の dist/kasegi.json。中身：at・st・cash0・bal・pnl・pct・btc（同じ期間の BTC）・dd・sl[{id,sn,w,ret}]・nami（1=持っている）・kinri（持っている銘柄の数）・mekiki（持っている数）・halt・err
async function kasegi() { for (const u of [DS + "/kasegi.json", "https://raw.githubusercontent.com/shunshimamura7/dropscope/main/dist/kasegi.json"]) { try { const d = JSON.parse(await getText(u)); if (d && d.bal != null) return d; } catch {} } return null; }
let KASEGI; const KG = () => (KASEGI ??= kasegi());
const KPREP = { st: "warn", msg: "稼ぎ屋組の口座の記録を読めない（DS のサイトと main の写しの両方）", rule: "口座の記録が読めなければ黄" };   // 12/22 採点ループ3回目：読めないのに緑にしない
const slOf = (d, id) => (d.sl || []).find((x) => x.id === id) || {};
add("kumicho", "DS", "稼ぎ屋組の口座（残高・BTC との比べ・へこみ）", async () => { const d = await KG(); if (!d) return KPREP; const f = fresh(d.at, 7, 9), dd = Math.abs(d.dd || 0), errN = Array.isArray(d.err) ? d.err.length : 0;
  return { rule: f.rule + "（DS の2時間ごとは最大6時間）・へこみ 15%で黄・20%で止める＝赤・読めない物があれば黄", st: worst(f.st, d.halt || dd >= 0.2 ? "bad" : dd >= 0.15 ? "warn" : "ok", errN ? "warn" : "ok"),
    msg: `${f.msg}・残高 ${yen(d.bal)}（${pc(d.pct)}・同じ期間の BTC ${pc(d.btc)}）・最大のへこみ ${(dd * 100).toFixed(1)}%・配り ${(d.sl || []).map((x) => `${x.sn} ${Math.round((x.w || 0) * 100)}%`).join("・")}${d.halt ? `・止めている（${d.halt.why || ""}）` : ""}`, num: d.pct }; });
add("naminori", "DS", "波乗り（BTC の流れ）", async () => { const d = await KG(); if (!d) return KPREP; const s = slOf(d, "nami"), f = fresh(d.at, 7, 9);
  return { rule: f.rule, st: f.st, msg: `${f.msg}・${d.nami ? "BTC を持っている（上げの流れ）" : "降りている（流れが崩れた）"}・始めてから ${pc(s.ret)}`, num: s.ret }; });
add("kinri", "DS", "金利取り（資金調達料）", async () => { const d = await KG(); if (!d) return KPREP; const s = slOf(d, "kinri"), f = fresh(d.at, 7, 9);
  return { rule: f.rule, st: f.st, msg: `${f.msg}・${d.kinri ? `${d.kinri}銘柄で受け取り中` : "休み（過熱していない）"}・始めてから ${pc(s.ret)}`, num: s.ret }; });
add("mekiki", "DS", "目利き（毎朝の判断）", async () => { const d = await KG(); if (!d) return KPREP; const s = slOf(d, "mekiki"), f = fresh(d.at, 7, 9);
  return { rule: f.rule + "・朝の見回りが張る（張らない日もある）", st: f.st, msg: `${f.msg}・持っている ${d.mekiki ?? 0}・始めてから ${pc(s.ret)}`, num: s.ret }; });

const pfOf = (d, id) => (d.pf?.named || []).find((x) => x.id === id);
for (const [k, id] of [["antei", "antei"], ["shubi", "shubi"], ["seme", "seme"], ["chou", "chou"], ["kikai", "kikai"]])
  add(k, "DS", "自分の組の成績（BTC と比べる）", async () => { const d = await KG(); const x = d && pfOf(d, id); if (!x) return KPREP; const f = fresh(d.at, 7, 9), h = pfOf(d, "hodl");
    return { rule: f.rule + "・組が −20% で止まったら赤", st: worst(f.st, x.halt ? "bad" : "ok"), msg: `${f.msg}・${pc(x.pct)}（最大のへこみ ${(Math.abs(x.dd || 0) * 100).toFixed(1)}%）${h ? `・BTC 持ちっぱなし ${pc(h.pct)}` : ""}${x.halt ? "・止まった" : ""}`, num: x.pct }; });
add("souatari", "DS", "総当たりの組（細かい違い）", async () => { const d = await KG(); const g = d?.pf?.grid; if (!g) return KPREP; const f = fresh(d.at, 7, 9);
  return { rule: f.rule, st: f.st, msg: `${f.msg}・${g.n}組中 プラス ${g.up}・一番上 ${g.best?.sn?.replace("総当たり：", "")}（${pc(g.best?.pct)}）・一番下 ${pc(g.worst?.pct)}` }; });

// 違う考え方の5人（12/21）：kasegi.json の crew のうち more:1 の物（fwd＝{bal,pct,dd,…}・pastNote＝過去の一言）
const moreOf = (d, k) => (d?.crew || []).find((x) => x.more && x.k === k);
for (const k of ["eth", "alt", "dip", "shite", "arb", "copy", "copy1"])
  add(k, "DS", "自分の仮の口座の成績（始めてから）", async () => { const d = await KG(); const x = moreOf(d, k); if (!x?.fwd) return KPREP; const f = fresh(x.at || d.at, 7, 9), v = x.fwd, dd = Math.abs(v.dd || 0);
    const what = k === "shite" ? `・閉じた ${v.n ?? 0}回（勝ち ${v.win ?? 0}）${v.open?.length ? `・乗っている ${v.open.join("・")}` : ""}` : k === "alt" ? (v.open?.length ? `・持っている ${v.open.join("・")}` : v.skip ? `・休み（${v.skip.why}）` : "") : k === "arb" ? `・両建て ${v.held?.length ?? 0}・BingX を読めた ${v.nb ?? 0}銘柄` : k === "eth" ? (v.pos ? "・ETH を持っている" : "・降りている") : k.startsWith("copy") ? (v.open?.length ? `・${v.open.slice(0, 3).join("・")}` : "・持っていない") : v.open?.length ? `・持っている ${v.open.join("・")}` : "";
    return { rule: f.rule + "・へこみ 15%で黄・−20% で止まったら赤", st: worst(f.st, v.halt || dd >= 0.2 ? "bad" : dd >= 0.15 ? "warn" : "ok"), msg: `${f.msg}・${pc(v.pct)}（最大のへこみ ${(dd * 100).toFixed(1)}%）${what}`, num: v.pct }; });

// ── ぶんしん（係長）：毎朝 7:23 の見回り（Claude の予定のタスク）が終わりにこの workflow を boss_* の入力つきで動かす → kakari.json の boss に残る。動かなかった日は赤
let BOSS = null;
// 節約の回し方（12/23 しゅん「今後 Claude のプランをグレードダウンする。今のうちから準備」）：入力 boss_mode（light＝節約／normal＝毎朝）で切り替え、kakari.json の mode に残る。
//   light の間、朝の見回りは止める（2027-01-01 本人のカード「両方やる」。前は月・木の週2回）＝見回りが無くても赤・黄にしない
export const BOSS_LINE = { normal: { warn: 26, bad: 30 }, light: { warn: Infinity, bad: Infinity } };
export const modeOf = (x, prev) => (x === "light" || x === "normal" ? x : prev === "light" ? "light" : "normal");
let MODE = "normal";
// 係への知らせ（12/23 しゅん「部下たちも伝えたか」）：リーダーが組の指示の先頭に出す。始まる前は予告・節約中は今の決まり・毎朝に戻したら消える
export const SETSU = { from: "2027-01-04T09:12:00+09:00", label: "1/4 9:12" };
export function setsuNote(g, mode, t = now, mekiki = "目利き") {
  const pre = mode === "light" ? "節約中：監督の朝の見回りは休み" : t < Date.parse(SETSU.from) ? `全員へ：${SETSU.label} から節約。監督の朝の見回りは休みになる` : null;
  if (!pre) return null;
  return pre + (g === "inv" ? `。毎時の見張りと仮の口座は今のまま。${mekiki}は新しく張らない` : "。毎時の見張りと起こし直しは今のまま。自分で直せない赤は、本人のスマホに知らせる");
}
add("boss", "分身", "朝の見回り（毎朝 7:23）", async () => { if (!BOSS?.at) return { st: "warn", msg: "まだ1回も見回っていない（初回 12/21 7:23）" }; if (MODE === "light") return { st: "ok", rule: "節約中は見ない", msg: "節約中：朝の見回りは止めている（毎時の見張りは続く）" }; const L = BOSS_LINE[MODE], f = fresh(BOSS.at, L.warn, L.bad);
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
add("kaku", "DS", "途中の成績（毎日）", async () => { const d = await getWin(DS + "/cand-stats.js"); const f = fresh(d.at, 8 * 24, 10 * 24);
  // 12/22 分身：中身が同じ日は書き直さず、7日に1回だけ日付を進める作り（DS scripts/ops/cand_stats.mjs）＝30時間の線は誤報だった。毎日動いたかは同じ仕事が作る「成績の表」の項目で見る
  const rs = Object.entries(d.rows || {}), bad = rs.filter(([, r]) => !Number.isFinite(r.n) || !Number.isFinite(r.avg)).length;
  return { rule: f.rule + "（中身が同じ日は書き直さず7日に1回だけ日付を進める作り）・行が0か、数字にならない行があれば赤", st: worst(f.st, !rs.length || bad ? "bad" : "ok"), msg: `${f.msg}・${rs.length}行（${rs.map(([k, r]) => `${k} ${r.n}回`).slice(0, 4).join("・")}）${bad ? `・数字にならない ${bad}行` : ""}` }; });
add("kaku", "DS", "最近の成績表（週1）", async () => { const d = await getWin(DS + "/hyou-recent.js"); const f = fresh(d.made, 8 * 24, 15 * 24); return { rule: f.rule + "・0行なら赤", st: worst(f.st, (d.rows || []).length ? "ok" : "bad"), msg: `${f.msg}・${(d.rows || []).length}行` }; });
add("kaku", "DS", "大百科の過去の検証（月1）", async () => { const d = await getWin(DS + "/r4v2-data.js"); const f = fresh(d.asof, 35 * 24, 45 * 24), n = d.coins || 0, st = (d.stats || []).length;
  return { rule: f.rule + "・調べた銘柄が300未満か、星ごとの成績が無ければ赤", st: worst(f.st, n < 300 || !st ? "bad" : "ok"), msg: `${f.msg}・${n}銘柄・星ごとの成績 ${st}段・今の銘柄 ${(d.cur || []).length}` }; });
add("kaku", "KN", "姉さんの声（ニュース・30分ごと）", async () => { const j = await getJson("https://shunshimamura7.github.io/kurie-voice/news/index.json"); const n = Object.keys(j.k || {}).length, t = j.at || j.made;
  const f = t ? fresh(t, 3, 8) : { st: "ok", msg: "時刻なし" }; return { rule: f.rule, st: worst(f.st, n ? "ok" : "bad"), msg: `${f.msg}・作ってある文 ${n}` }; });

// 止まった時の手当て（名前 → 起こす workflow）。DropScope の多くは PC の実行機（止まった PC は DropScope の rescue が GitHub の機械で回し直す）
const HEAL = {
  "PC の見張り（毎日）": { ops: "pc-watch.yml" }, "見た目の健康診断（PC・毎日）": { ops: "pc-watch.yml" }, "スマホで長すぎるページ（画面10枚分まで）": { ops: "pc-watch.yml" }, "相場の地図のデータ（毎日）": { ops: "market-data.yml" }, "分身の投資日誌の答え合わせ（毎日）": { ops: "market-data.yml" },
  "分析レポート（4時間ごと）": { ops: "market-data.yml#brief" }, "毎日の自動の見直し（PC）": { ops: "auto-update.yml" },
  "取引所の注意報（毎時）": { repo: "kurie-know", wf: "watch.yml" }, "知識の帳（クリエの調べ物・週1）": { repo: "kurie-know", wf: "build.yml" },
  "取引所の注意報の日本の分（PC）": { repo: "kurie-nova", wf: "exwatch.yml" },
  "姉さんの声（レポートの読み上げ）": { repo: "kurie-voice", wf: "make.yml" }, "姉さんの声（ニュース・30分ごと）": { repo: "kurie-voice", wf: "news.yml" },
  "部屋①の合図の見張り（合図が変わった時・6時間ごと）": DSW("lsw-2h.yml"), "仮のお金の口座（残高・損益）": DSW("lsw-2h.yml"), "過去で試した手法と足した型": DSW("lsw-2h.yml"), "毎日の進化の輪（1日1回）": DSW("lsw-2h.yml"), "ロング・ショート速報（顔ぶれが変わった時・6時間ごと）": DSW("lsw-2h.yml"), "答え合わせ係（合図が変わった時・6時間ごと）": DSW("lsw-2h.yml"), "③試行中の記録（合図が変わった時・6時間ごと）": DSW("lsw-2h.yml"),
  "ロック解除の予定（毎日）": DSW("unlock-daily.yml"), "大百科の一覧（毎日）": DSW("alt-daily.yml"), "開発者の数（毎日）": DSW("dev-daily.yml"), "今日の熱量（6時間ごと）": DSW("heat-daily.yml"),
  "仕手っぽい急騰（毎日）": DSW("shite-daily.yml"), "毎晩の数え直し（部屋①の成績）": DSW("r1v2-nightly.yml"), "実際に使われているか（DefiLlama・毎日）": DSW("usage-daily.yml"),
  "部屋の速報の表（毎日）": DSW("cand-stats.yml"), "成績の表（部屋①の上・毎日）": DSW("cand-stats.yml"), "途中の成績（毎日）": DSW("cand-stats.yml"), "最近の成績表（週1）": DSW("hyou-recent-weekly.yml"),
};
for (const c of C) c.heal ??= HEAL[c.name] || null;

const HEAL_GAP = 6 * H, HEAL_WAIT = 3 * H, HEAL_MAX = 3;   // 同じ物は6時間に1回・1日3回まで。起こして3時間たっても赤なら「直せなかった」
const hash = (v) => { if (v == null || v === "") return null; const s = String(v); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + s.length; };
const jday = (t) => new Date(t + 9 * H).toISOString().slice(0, 10);

/** 直しの帳：前の結果（prev）と今の結果（res）と Kurie Nova の記録（opsHeal・opsLast）から、直しに行く物・直った物・直せなかった物を決める（通信なし・試験できる） */
export function settle(prev, res, opsHeal = {}, opsLast = {}, t = now, quiet = {}) {
  const heals = { ...(prev.heals || {}) }, healed = [...(prev.healed || [])], tell = [], local = [];
  for (const c of res) {
    const p = (prev.checks || []).find((x) => x.key === c.key), h0 = heals[c.key], hl = c.heal;
    // Kurie Nova の cron が起こした記録（/api/ops の heal）を取り込む
    const o = opsHeal[c.key]; let h = h0 ? { ...h0 } : null;
    if (o && h?.res === "頼んだ" && Date.parse(o.at) >= Date.parse(h.asked) - 60e3) { h = { ...h, at: o.at, by: "Kurie Nova の cron", res: o.ok ? "待ち" : "起こせない", err: o.err || undefined }; if (!o.ok) tell.push({ c, why: `起こせなかった（${String(o.err || "").slice(0, 60)}）` }); }
    if (c.st !== "bad") {
      if (h && (h.res === "待ち" || h.res === "頼んだ")) { if (h.res === "待ち") healed.unshift({ key: c.key, k: c.k, site: c.site, name: c.name, at: new Date(t).toISOString(), by: h.by, wf: h.wf, took: hTxt((t - Date.parse(h.at)) / H).replace("前", "") }); delete heals[c.key]; continue; }
      // ops：Kurie Nova の合図がもう起こし直している物。赤から戻った時、合図の時刻が赤の間にあれば「Kurie Nova の合図が直した」
      if (p?.st === "bad" && hl?.ops && p.since) { const la = Date.parse(opsLast[hl.ops] || 0); if (la >= Date.parse(p.since)) healed.unshift({ key: c.key, k: c.k, site: c.site, name: c.name, at: new Date(t).toISOString(), by: "Kurie Nova の合図", wf: hl.ops.replace(/#.*/, ""), took: hTxt((t - Date.parse(p.since)) / H).replace("前", "") }); }
      if (h && h.res !== "待ち") delete heals[c.key];
      continue;
    }
    // 赤
    const isNew = p?.st !== "bad", canHeal = !!(hl && hl.repo && c.stale);
    // 学び（誤報の形）：前にすぐ戻った赤を出した項目は、2回続けて赤の時だけ知らせる（c.hold＝1回目は待つ）
    if (!canHeal) { if (isNew && quiet[c.key]) c.hold = 1; else if (isNew || p?.hold) tell.push({ c, why: (hl?.ops ? "（Kurie Nova の合図が起こし直す）" : "") + (p?.hold ? "（2回続けて赤）" : "") }); if (h) heals[c.key] = h; continue; }
    if (h && h.res === "待ち" && t - Date.parse(h.at) > HEAL_WAIT) { h.res = "直らない"; tell.push({ c, why: `起こし直したが ${hTxt((t - Date.parse(h.at)) / H).replace("前", "")}たっても直らない` }); }
    if (h && h.res === "頼んだ" && t - Date.parse(h.asked) > 2 * H) { h.res = "起こせない"; tell.push({ c, why: "Kurie Nova の cron が起こしに行かなかった" }); }
    const day = jday(t), n = h?.day === day ? h.n || 0 : 0, busy = h && (h.res === "待ち" || h.res === "頼んだ");
    if (!busy && (!h || t - Date.parse(h.at || h.asked) > HEAL_GAP) && n < HEAL_MAX) {
      // 同じ workflow を同じ回に2度起こさない（lsw-2h は4項目の元）
      const dup = Object.values(heals).some((x) => x !== h && x.repo === hl.repo && x.wf === hl.wf && (x.res === "待ち" || x.res === "頼んだ") && t - Date.parse(x.at || x.asked) < HEAL_WAIT);
      if (dup) { heals[c.key] = { ...(h || {}), repo: hl.repo, wf: hl.wf, by: "同じ仕組みを起こし中", at: new Date(t).toISOString(), res: "待ち", n: n + 1, day }; continue; }
      if (hl.repo === "kurie-know") { local.push(c); heals[c.key] = { repo: hl.repo, wf: hl.wf, by: "係（kurie-know）", at: new Date(t).toISOString(), res: "待ち", n: n + 1, day }; }
      else { c.want = { repo: hl.repo, wf: hl.wf }; heals[c.key] = { repo: hl.repo, wf: hl.wf, asked: new Date(t).toISOString(), at: h?.at, res: "頼んだ", n: n + 1, day }; }
      continue;
    }
    if (h) heals[c.key] = h;
    if (isNew && !h) tell.push({ c, why: "" });
  }
  // 消えた項目の記録は捨てる・直したの一覧は30件まで
  for (const k of Object.keys(heals)) if (!res.some((c) => c.key === k)) delete heals[k];
  return { heals, healed: healed.slice(0, 30), tell, local };
}

// ── 監督とサブリーダー（12/21 しゅん「分身は監督みたいな役割・監督の下にサブリーダー・人間の社会と同じ」）
// 監督ぶんしん → サブリーダー2人（サイトを守る組＝ジン・投資組＝ダイゴ）→ メンバー。リーダーは毎時、自分の組の全員を見て
//   ①組の調子 ②今いちばん気にかける人（赤・黄・今週の点が一番低い）③自分で出した指示（起こし直し中・様子見・休ませる候補）
//   ④監督へ上げる事（起こし直しで直らない・起こせない・赤が3時間以上・組が止まった）を書く。クレジット0（この見張りの中で数えるだけ）
export function todoAdd(prev = [], raw = "", t = now) { const xs = [...(prev || [])];
  if (raw && String(raw).trim()) xs.unshift({ at: new Date(t).toISOString(), items: String(raw).split("|").map((x) => x.trim()).filter(Boolean).slice(0, 5).map((x) => { const [what, ...r] = x.split("→"); return { what: what.trim().slice(0, 80), res: r.join("→").trim().slice(0, 80) }; }) });
  return xs.filter((x) => t - Date.parse(x.at) < 7 * 24 * H).slice(0, 7); }
// 12/22 組み直し（しゅん「お願いします」）：投資組は組長ダイゴの下に2班。決まりで動くボット班（班長ナギ）と、考えて張る・確かめる班（班長レイ）
export const HAN = [
  { id: "bot", t: "🤖 決まりで動くボット班", lead: "naminori", mem: ["naminori", "kinri", "antei", "shubi", "seme", "chou", "kikai", "souatari", "eth", "alt", "dip", "shite", "arb", "copy", "copy1"] },
  { id: "kangae", t: "🧠 考えて張る・確かめる班", lead: "torihiki", mem: ["torihiki", "shirabe", "risk", "mekiki"] },
];
// 似た型の印：波乗りと金利取りの割合や平均の日数だけが違う型。1か月の成績が出るまでは外さない（しゅんの OK・12/22）
export const MARK = { until: "2027-01-22", why: "波乗りと金利取りの割合・平均の日数だけが違う似た型", ids: ["antei", "shubi", "seme", "chou", "kikai", "souatari"] };
export const INV = new Set(["torihiki", "shirabe", "risk", "kumicho", "naminori", "kinri", "mekiki", "antei", "shubi", "seme", "chou", "kikai", "souatari", "eth", "alt", "dip", "shite", "arb", "copy", "copy1"]);
// リーダーが持つ決まり（12/21 しゅん「しっかりやるにはちゃんとした知識もいるし、命令しなきゃいけないし、責任がある」）
//   リーダーは毎時、自分の組の決まりを1つずつ、どの項目を見て確かめたかつきで書く（確かめた跡）。見る項目が無い決まりは「見ていない」＝監督へ上げる
export const KIMARI = {
  site: [
    { r: "顔が丸で切れていない（頭・耳・あご）", m: /顔の切れ/ },
    { r: "画面に作りかけの文が無い（中身の抜けた文字・数字にならない値）", m: /作りかけ/ },
    { r: "見た目の健康診断が毎日動き、開けないページが無い", m: /見た目の健康診断/ },
    { r: "鍵・宛先が漏れていない", m: /鍵|漏れ/ },
    { r: "無料の枠を超えない（AI・GitHub の機械）", m: /の枠|GitHub の機械/ },
    { r: "見張り自身が毎時動いている", m: /見張りの毎時/ },
    { r: "監督の見回りが決めた回数で続いている（ふだんは毎朝・節約中は休み）", m: /朝の見回り/, boss: 1 },
  ],
  inv: [
    { r: "仮のお金だけ・損の上限の中（山から−20%で止める）", m: /最大のへこみ|稼ぎ屋組の口座/ },
    { r: "1回の損は口座の1%まで・同時は10まで", m: /1回の損/ },
    { r: "口座の数字が元の記録と合っている", m: /抜き打ち/, boss: 1 },   // 12/22 採点ループ3回目：前は「1回の損」の項目に当たっていた
    { r: "口座の数字が2時間ごとに読めている", m: /仮のお金の口座/ },
    { r: "BTC 持ちっぱなしと並べて比べている", m: /BTC/ },
  ],
};
const FRESH_ONLY = /^[0-9.]+(分|時間|日)で黄・[0-9.]+(分|時間|日)で赤(（[^・]*）)?$/;
export function coach(out, mem, wk = []) {
  const nm = (id) => (KAKARI.find((k) => k.id === id)?.name || id).replace(/（.*$/, "");
  return mem.map((m) => { const cs = out.checks.filter((c) => c.k === m.id); if (!cs.length || cs.every((c) => c.prep)) return null;
    const w = wk.find((x) => x.id === m.id) || {}, fo = cs.filter((c) => FRESH_ONLY.test(c.rule || "")).length, noHeal = cs.filter((c) => !c.heal && FRESH_ONLY.test(c.rule || "")).length;
    const mine = (out.missLog || [...MISS]).map((x) => ({ ...MISS.find((y) => y.id === x.id), ...x, item: x.item || MISS.find((y) => y.id === x.id)?.item })).filter((x) => x.k === m.id), lead = KAKARI.find((k) => k.id === m.id)?.lead;
    const open = mine.filter((x) => !(x.item && cs.some((c) => c.name.includes(x.item))));
    const say = open.length ? `しゅんに見つけられた「${open[0].note.slice(0, 30)}」の形を、自分の見張りの項目にする`
      : w.shun && lead ? "組の誰かがしゅんに先に見つけられた：組の決まりを毎時確かめ、部下の間違いを先に見つける"
      : w.flap >= 2 ? `今週 誤報の疑い ${w.flap}回：線を引く前に、元の仕組みが何時間ごとに動く作りかを確かめる`
      : w.miss >= 3 ? `今週 見えなかった ${w.miss}回：読めない訳を項目の文に出し、読む道を2つ持つ`
      : fo * 2 >= cs.length && cs.length >= 3 ? `古さだけ見ている項目が ${fo}/${cs.length}：件数・空・ずれなど中身の確かめを足す`
      : cs.length <= 2 ? `受け持ちが ${cs.length}項目だけ：まだ誰も見ていない所を1つ足す`
      : noHeal ? `止まった時に起こし直す先が無い項目が ${noHeal}つ：起こし直す先を持つ`
      : cs.some((c) => c.st !== "ok") ? `黄・赤の「${cs.find((c) => c.st !== "ok").name}」を自分の手で緑に戻す`
      : "このまま。毎日の成績を保ち、本番で自分で直した記録を作る";
    return { id: m.id, who: nm(m.id), say }; }).filter(Boolean);
}
// 部下からの提案（12/22 しゅん「いつも部下に命令だから、部下から提案もどんどんさせて」）
//   部下が自分の数字から毎時「こうしたい」を出し、その組のリーダーが 採る／採らない／しゅんへ を理由つきで決めて残す（14日）。
//   採った提案は監督の朝の見回りが「今日やる事」の候補にする。仮の口座の決まりに触る提案は必ず「しゅんへ」（カード）。ゆるめる向き（大きさ・同時の数を増やす・止める線を遠く）は採らない（A1）
export function propose(prev = [], out, wk = [], ad = null, t = now) {
  const nm = (id) => (KAKARI.find((k) => k.id === id)?.name || id).replace(/（.*$/, ""), xs = [];
  const P = (k, key, what, why, v, reason) => xs.push({ key: `${k}|${key}`, k, who: nm(k), what, why, v, reason });
  for (const c of out.checks) { if (c.prep || c.drill || c.st === "ok" || !c.since) continue; const h = (t - Date.parse(c.since)) / H;
    if (h >= 24 && !(c.fix && c.fix.res === "待ち")) P(c.k, "stuck:" + c.name, `「${c.name}」の${c.st === "bad" ? "赤" : "黄"}を終わらせる直し方を決めたい`, `${Math.round(h)}時間続いている：${String(c.msg).slice(0, 60)}`, "採る", "長く続く黄・赤は放っておかない。監督の今日やる事の候補にする"); }
  for (const w of wk) { if (w.pt == null) continue;
    if (w.flap >= 2) P(w.id, "flap", "線の前提（元の仕組みが何時間ごとに動くか）を確かめ直したい", `今週 誤報の疑い ${w.flap}回`, "採る", "誤報を減らすのは見張りの中身を良くする向き");
    if (w.miss >= 3) P(w.id, "miss", "読めない時の別の読み道を持ちたい", `今週 見えなかった ${w.miss}回`, "採る", "見えない時間を減らす向き"); }
  for (const k of KAKARI.filter((k) => k.id !== "boss")) { const cs = out.checks.filter((c) => c.k === k.id && !c.prep), fo = cs.filter((c) => FRESH_ONLY.test(c.rule || "") && !c.heal);
    if (fo.length) P(k.id, "heal:" + fo[0].name, `「${fo[0].name}」が止まった時の起こし直し先を持ちたい`, `古さだけ見ていて起こし直し先が無い項目 ${fo.length}つ`, "採る", "止まった時に自分で戻せる向き"); }
  if (ad) {
    for (const [ty, v] of Object.entries(ad.ty || {})) if (v.n >= 3 && !v.w) P("torihiki", "ty:" + ty, `型「${v.sn}」を受けないようにしたい（締める向き）`, `${v.n}回 全部負け（${yen(v.yen)}）`, "しゅんへ", "仮の口座の決まりに触る＝締める向きでもカード");
    const lim = ad.cash0 * (ad.P?.risk ?? 0.01), big = (ad.closed || []).filter((x) => !beforeFix(x) && x.yen < -lim);
    if (big.length) P("risk", "big", "1回の大きさをもっと小さくしたい", `直した後も1回の損が上限をこえた ${big.length}回（${big.map((x) => x.s).join("・")}）`, "しゅんへ", "仮の口座の決まりに触る＝カード");
    for (const v of ad.vars || []) if (v.n >= 30 && v.eq > ad.eq && v.mdd <= Math.max((ad.mdd || 0) * 1.2, 0.02))
      v.up ? P("shirabe", "var:" + v.id, `版「${v.sn}」を本線にしたい`, `30回以上で本線より上（${yen(v.eq)}）`, "採らない", "大きさや同時の数を増やす版＝ゆるめる向き（A1）")
        : P("shirabe", "var:" + v.id, `版「${v.sn}」を本線にしたい`, `${v.n}回で本線より上（${yen(v.eq)} 対 ${yen(ad.eq)}・へこみ ${((v.mdd || 0) * 100).toFixed(1)}%）`, "今は採らない", "30回に届いても、差がまぐれでないと言えるまで（違いが出た取引が30・60・120・240回の時だけ見る・前半も後半もプラス・検定）は変えない。届いても、入れ替えるのはしゅんが認めた時だけ（DS docs/EVO.md）");
    for (const v of ad.vars || []) if (v.n >= 5 && v.n < 30 && !v.up && v.eq > ad.eq) P("shirabe", "watch:" + v.id, `版「${v.sn}」を見守りたい（まだ本線にしない）`, `${v.n}回で本線より上（${yen(v.eq)} 対 ${yen(ad.eq)}）・30回まで待つ`, "今は採らない", "回数が30に届かない＝偶然かもしれない。届いたらもう一度出す"); }
  // 前の記録と合わせる：同じ提案は最初の時刻を残す・14日で消す
  const old = new Map((prev || []).map((x) => [x.key, x]));
  const cur = xs.map((x) => ({ ...x, at: old.get(x.key)?.at || new Date(t).toISOString(), now: 1 }));
  const gone = (prev || []).filter((x) => !xs.some((y) => y.key === x.key) && t - Date.parse(x.at) < 14 * 24 * H).map((x) => ({ ...x, now: 0 }));
  return [...cur, ...gone].slice(0, 60);
}
// 部下どうしの掲示板（12/22 しゅん「部下同士もコミュニケーション図るのは」「やって」）
//   見つけた事：自分の項目が黄・赤で、同じ元（起こし直す仕組み）を見ている係がほかにいれば、その係へ書く → 相手は自分の項目で拾って返す
//   （相手も黄・赤＝「拾った：同じ元の止まり」・相手は緑＝「元は動いている」→ リーダーが「止めた：止まりではない（読み違いの疑い）」）
//   頼みたい事：GitHub の機械の見込みが黄 → ゴウへ「非公開の起こし直しを控えて」・24時間以上の黄 → ゴウへ「直す手を貸して」
//   助けた数（help）は成績に入る：書いた係と、拾って返した係の両方
const srcOf = (c) => (c.heal ? c.heal.ops ? c.heal.ops.replace(/#.*/, "") : `${c.heal.repo}/${c.heal.wf}` : null);
export function board(prev = [], out, t = now) {
  const nm = (id) => (KAKARI.find((k) => k.id === id)?.name || id).replace(/（.*$/, ""), xs = [], cs = out.checks.filter((c) => !c.prep && !c.drill);
  const lab = (st) => (st === "bad" ? "赤" : st === "warn" ? "黄" : "緑");
  for (const a of cs.filter((c) => c.st !== "ok")) { const S = srcOf(a); if (!S) continue;
    const others = [...new Map(cs.filter((c) => c.k !== a.k && srcOf(c) === S).map((c) => [c.k, c])).values()].slice(0, 3);
    for (const b of others) { const same = b.st !== "ok";
      xs.push({ key: `see|${a.key}|${b.k}`, kind: "見つけた", from: a.k, to: b.k, text: `「${a.name}」が${lab(a.st)}。同じ元（${S}）を見ている「${b.name}」はどう？`,
        reply: same ? `拾った：こちらの「${b.name}」も${lab(b.st)}。同じ元が怪しい` : `こちらの「${b.name}」は緑：元の仕組みは動いている`,
        lead: same ? "通す：2人とも同じ元を指している＝元を直す" : a.st === "bad" ? `止めた：元は動いている＝止まりではない。${nm(a.k)}は自分の読み方を確かめる` : `通す：元は動いている。${nm(a.k)}の黄は中身の問題（止まりではない）`, help: same ? [a.k, b.k] : [b.k] }); } }
  const gh = cs.find((c) => c.k === "osaifu" && /GitHub の機械/.test(c.name) && c.st !== "ok");
  if (gh) { const nh = Object.values(out.heals || {}).filter((h) => h.repo && h.repo !== "kurie-know" && h.day === jday(t)).length;
    xs.push({ key: "ask|gh", kind: "頼みたい", from: "osaifu", to: "naosu", text: `GitHub の機械が${lab(gh.st)}（このままだと月 ${(String(gh.msg).match(/約[0-9,]+分/) || ["?"])[0]}）。非公開の起こし直しを控えてほしい`, reply: `見た：今日の非公開の起こし直し ${nh}回。続けて見る`, lead: "通す", help: ["osaifu", "naosu"] }); }
  for (const c of cs.filter((c) => c.st !== "ok" && c.k !== "naosu" && c.since && (t - Date.parse(c.since)) / H >= 24 && c.heal)) {
    const h = out.heals?.[c.key]; xs.push({ key: `ask|long|${c.key}`, kind: "頼みたい", from: c.k, to: "naosu", text: `「${c.name}」が${Math.round((t - Date.parse(c.since)) / H)}時間 ${lab(c.st)}のまま。直す手を貸してほしい`,
      reply: h ? `起こし直し：${h.res}（${h.wf}）` : c.st === "warn" ? "黄は起こし直しの外（止まりではない）。作り手への直しを監督の今日やる事へ上げる" : "次の回で起こし直す", lead: "通す", help: [c.k, "naosu"] }); }
  const old = new Map((prev || []).map((x) => [x.key, x]));
  const cur = xs.map((x) => ({ ...x, fromN: nm(x.from), toN: nm(x.to), at: old.get(x.key)?.at || new Date(t).toISOString(), now: 1, isNew: !old.has(x.key) || !old.get(x.key).now }));
  const gone = (prev || []).filter((x) => !xs.some((y) => y.key === x.key) && t - Date.parse(x.at) < 3 * 24 * H).map((x) => ({ ...x, now: 0, isNew: false }));
  return [...cur, ...gone].slice(0, 40);
}
// 1人ずつの改善案（組織や仕事のやり方）：自分の今の数字に合う物だけ出す。リーダーが 採る／採らない／しゅんへ を理由つきで残し、採る・しゅんへ はしゅんへの報告に載せる
export function kaizen(out, wk = []) {
  const W = (id) => wk.find((x) => x.id === id) || {}, C = (k, re) => out.checks.find((c) => c.k === k && re.test(c.name)), xs = [];
  const add = (k, idea, why, v, reason) => xs.push({ k, who: (KAKARI.find((x) => x.id === k)?.name || k).replace(/（.*$/, ""), idea, why, v, reason });
  const gh = C("osaifu", /GitHub の機械/); if (gh && gh.st !== "ok") add("osaifu", "GitHub の機械が黄の間は、非公開の起こし直しを1日1回までにする決まりを作る", `このままだと月 ${(String(gh.msg).match(/約[0-9,]+分/) || ["?"])[0]}（目安 1,400分）`, "採る", "12/22 しゅん「2000分はかなり余裕を持たせといて」で入れた（KN の起こし直しが1日1回まで・黄の線は7割）");
  add("naosu", "同じ元を見る係が多い時は、元が止まったら代表1人だけが起こし、他は掲示板で知る", "lsw-2h を5人が見ている", "採らない", "起こすのは1回だけの作りがもう入っている。知らせ合う所は今回の掲示板で足した");
  if (W("mamori").flap >= 2) add("mamori", "誤報を出したら、次の日に同じ形の試しを自分で足す決まりにする", `今週 誤報の疑い ${W("mamori").flap}回`, "採る", "同じ誤報をくり返さない向き。学びノートに入れる");
  add("kaku", "書いた物の中身の正しさを、ケンジ（答え合わせ係）に週1で抜き打ちしてもらう", "今は古さと件数しか見ていない", "採る", "部下どうしの確かめ。掲示板で頼む形にする");
  if (W("kotae").flap >= 2) add("kotae", "線を引く前に、元の仕組みの作りをゴウ（直し係）に掲示板で確かめる", `今週 誤報の疑い ${W("kotae").flap}回`, "採る", "誤報の元（作りの読み違い）を先に止める");
  const r1 = C("miharu", /部屋①の合図/); if (r1 && /続き [1-9]/.test(r1.msg)) add("miharu", "同じ読めない所が続いたら、作り手への直しを掲示板から監督へ上げる", String(r1.msg).replace(/^.*読めなかった所/, "読めなかった所").slice(0, 50), "採る", "黄を放っておかない流れ");
  const fo = out.checks.filter((c) => c.k === "atsumeru" && FRESH_ONLY.test(c.rule || "")).length; if (fo >= 5) add("atsumeru", "古さだけの項目を、日曜の鍛える日に1つずつ中身の確かめに変える", `古さだけ ${fo}項目`, "採る", "毎週1つずつなら無理なく深くなる");
  add("mitame", "新しく足した画面は、足した係が掲示板で頼み、その夜の健康診断で必ず撮る", "画面が増えて健康診断の「縦に伸びた」が出た", "採る", "足した物を見落とさない");
  const tr = C("torihiki", /仮のお金の口座/); if (tr && /黄の訳/.test(tr.msg)) add("torihiki", "同じ黄の訳が24時間続いたら、口座の作り手に掲示板で頼む", String(tr.msg).replace(/^.*黄の訳：/, "").slice(0, 50), "採る", "掲示板の頼みたい事で回す");
  add("risk", "入る前に、1回の損の見込みを費用込みで出してから受ける", "12/21 INIT が1%をこえた", "採らない", "もう入った（損切りの幅に費用を入れた直し）");
  const ws = (out.props || []).filter((x) => x.now && /^shirabe\|watch:/.test(x.key)); if (ws.length) add("shirabe", "本線にする前の版は、あと何回で30回かを画面に出す", `見守り中の版 ${ws.length}つ`, "採る", "偶然の合格で本線を変えない。待つ理由が見える");
  return xs;
}
export function leaders(out, wk = [], t = now) {
  const nm = (id) => (KAKARI.find((k) => k.id === id)?.name || id).replace(/（.*$/, "");
  const grp = (g) => KAKARI.filter((k) => k.id !== "boss" && (g === "inv" ? INV.has(k.id) : !INV.has(k.id)));
  const res = {};
  for (const g of ["site", "inv"]) {
    const lead = KAKARI.find((k) => k.lead === g)?.id, mem = grp(g), ks = out.kakari.filter((k) => mem.some((m) => m.id === k.id));
    const cs = out.checks.filter((c) => mem.some((m) => m.id === c.k) && !c.prep), orders = [], up = [];
    for (const c of cs.filter((c) => c.st !== "ok")) {
      const who = nm(c.k), hrs = c.since ? (t - Date.parse(c.since)) / H : 0;
      if (c.fix && (c.fix.res === "直らない" || c.fix.res === "起こせない")) up.push(`${who}の「${c.name}」：起こし直しても${c.fix.res === "起こせない" ? "起こせない" : "直らない"}`);
      else if (c.fix) orders.push(`${who}に「${c.name}」を起こし直させた（直ったか見ている）`);
      else if (c.st === "bad" && hrs >= 3) up.push(`${who}の「${c.name}」：赤が${Math.round(hrs)}時間続いている`);
      else orders.push(`${who}の「${c.name}」は${c.st === "bad" ? "赤" : "黄"}。様子を見る${c.st === "bad" ? "（3時間で監督へ）" : ""}`);
    }
    // 投資組：止まった組（−20%）は休ませる候補・BTC 持ちっぱなしに負けている組は数を見て入れ替え候補
    if (g === "inv") for (const c of cs) if (/止ま/.test(c.msg) && c.st === "bad") up.push(`${nm(c.k)}は止める線で止まった：休ませるか決まりを見直すか（監督が決める）`);
    const w = wk.filter((x) => mem.some((m) => m.id === x.id) && x.pt != null), low = w.length ? w.reduce((a, b) => (b.pt < a.pt ? b : a)) : null;
    const bad = ks.filter((k) => k.st === "bad"), warn = ks.filter((k) => k.st === "warn"), prepN = mem.filter((m) => { const x = out.checks.filter((c) => c.k === m.id); return x.length && x.every((c) => c.prep); }).length;
    const focus = bad[0]?.id || warn[0]?.id || (low && low.pt < 90 ? low.id : null);
    const mood = bad.length ? `赤 ${bad.length}人` : warn.length ? `黄 ${warn.length}人・赤なし` : "全員 OK";
    res[g] = { lead, n: mem.length, ok: ks.filter((k) => k.st === "ok").length, bad: bad.length, warn: warn.length, prep: prepN, st: worst(...ks.map((k) => k.st)),
      say: `${mem.length}人中 ${mood}${prepN ? `（準備中 ${prepN}人）` : ""}${focus ? `。今いちばん気にかける人：${nm(focus)}` : ""}${low && low.pt < 90 ? `。今週いちばん点が低い：${nm(low.id)}（${low.pt}点）` : ""}`,
      orders: orders.slice(0, 6), up: up.slice(0, 6), at: new Date(t).toISOString() };
    const sn = setsuNote(g, out.mode, t, nm("mekiki")); if (sn) orders.unshift(sn);   // 6つに切る前に先頭へ
    res[g].orders = orders.slice(0, 6);
    // 声かけ（12/22 しゅん「部下たちのチェックと、進化できそうな部下は声かけて促して」）：リーダーが毎時、1人1つ「次に伸ばす所」を決めて伝える
    res[g].coach = coach(out, mem, wk);
    res[g].props = (out.props || []).filter((x) => x.now && mem.some((m) => m.id === x.k)).slice(0, 12);
    // 12/22 組み直し：投資組は2班（班長が班の調子をまとめ、組長ダイゴへ）。似た型には印（外すのは1か月の成績の後）
    if (g === "inv") {
      res[g].han = HAN.map((h) => { const hk = out.kakari.filter((k) => h.mem.includes(k.id)), hb = hk.filter((k) => k.st === "bad"), hw = hk.filter((k) => k.st === "warn");
        const hp = h.mem.filter((id) => { const x = out.checks.filter((c) => c.k === id); return x.length && x.every((c) => c.prep); }).length;
        return { id: h.id, t: h.t, lead: h.lead, mem: h.mem, st: worst(...hk.map((k) => k.st)), say: hp === h.mem.length ? `${h.mem.length}人とも準備中（成績が出る前）` : `${h.mem.length}人中 ${hb.length ? `赤 ${hb.length}人` : hw.length ? `黄 ${hw.length}人（${hw.map((k) => nm(k.id)).join("・")}）` : "全員 OK"}${hp ? `・準備中 ${hp}人` : ""}` }; });
      res[g].marks = { ...MARK, names: MARK.ids.map(nm) };
      orders.push(`似た型の${MARK.ids.length}人（${MARK.ids.map(nm).join("・")}）に印。${+MARK.until.slice(5, 7)}/${+MARK.until.slice(8)} に1か月の成績で残すか決める（今は外さない・新しい型も足さない）`);
      res[g].orders = orders.slice(0, 6);
    }   // 部下からの提案と、リーダーの答え
    res[g].kaizen = (out.kaizen || []).filter((x) => mem.some((m) => m.id === x.k));   // 1人ずつの改善案と、リーダーの答え
    res[g].board = (out.board || []).filter((x) => x.now && mem.some((m) => m.id === x.from || m.id === x.to)).slice(0, 10);   // 掲示板（リーダーが毎時見て止める）
    const stop = res[g].board.filter((x) => /^止めた/.test(x.lead)).length; if (stop) res[g].say += `。掲示板で止めた ${stop}件`;
    // 確かめた跡：決まりごとに見た項目と結果
    res[g].kimari = KIMARI[g].map((x) => { const hit = out.checks.filter((c) => (mem.some((m) => m.id === c.k) || (x.boss && c.k === "boss")) && x.m.test(c.name));
      const st = !hit.length ? "none" : hit.some((c) => c.prep) && hit.every((c) => c.prep || c.st === "ok") ? "prep" : worst(...hit.filter((c) => !c.prep).map((c) => c.st));
      if (st === "none") res[g].up.push(`決まり「${x.r}」を確かめる項目が無い（見張りに足す）`);
      return { r: x.r, st, saw: hit.map((c) => `${nm(c.k)}「${c.name}」${{ ok: "OK", warn: "黄", bad: "赤" }[c.st]}${c.prep ? "（準備中）" : ""}`).slice(0, 3) }; });
    // しゅんに見つけられた間違い（今週）：組の誰か・リーダー本人
    const mine = (out.missLog || []).filter((x) => t - Date.parse(x.day + "T00:00:00+09:00") < 7 * 24 * H && mem.some((m) => m.id === x.k));
    res[g].shun = mine.map((x) => `${x.day.slice(5).replace("-", "/")} ${nm(x.k)}：${x.note}（${nm(x.k)}・${nm(lead)}・監督の3人とも経験値 −20）`).slice(0, 5);
    if (mine.length) res[g].say += `。今週しゅんに見つけられた間違い ${mine.length}件`;
  }
  return res;
}

export async function run(prev = {}, boss = null, ops = {}, mode = "") {
  MODE = modeOf(mode, prev.mode);
  BOSS = boss || prev.boss || null; PREVK = prev;
  const L = prev.learn || {};
  const res = await Promise.all(C.map((c) => ALS.run({}, async () => { const ctx = ALS.getStore(); let r; const key0 = `${c.k}|${c.name}`;
    try { r = await c.run(); } catch (e) {
      // 学び（読めなかった）：前に読めなかった項目は、少し待ってもう1回読む
      if (L.retry?.[key0]) { await new Promise((ok) => setTimeout(ok, 4000)); try { r = await c.run(); r.retried = 1; } catch (e2) { e = e2; } }
      r ||= { st: "bad", msg: "読めない（" + String(e.message).slice(0, 80) + "）" }; }
    const key = `${c.k}|${c.name}`, p = (prev.checks || []).find((x) => x.key === key);
    // 時刻は進んでいるのに中身が同じ（値段が動かない・同じ文）を数える。val は短い指紋だけ残す
    const val = hash(r.val), same = r.watch ? 0 : val && p?.val === val ? (p.valAt !== r.valAt ? (p.same || 0) + 1 : p.same || 0) : 0;
    let st = r.st, msg = r.msg;
    if (r.stuck && same + 1 >= r.stuck.n) { st = worst(st, r.stuck.st); msg += `・時刻は進んでいるのに同じ${r.stuck.what}が${same + 1}回続いている`; }
    // watch：前と中身が変わったら、その時刻から watch 時間 黄（規約・料金の数字）
    let chg = p?.chg || null; if (r.watch && val && p?.val && p.val !== val) chg = new Date(now).toISOString();
    // 何が変わったか：前の数字の並び（nums）が残っていれば比べる。変わっていない回は前の回の文（diff）を持ち越す
    const diff = r.watch ? (val && p?.val && p.val !== val ? (p.nums ? numDiff(p.nums, r.nums) || "並びだけ" : null) : p?.diff || null) : null;
    const yd = r.watch ? yonda(c.name, val) : null;
    if (yd && chg && ageH(chg) < r.watch) msg = `数字が変わったが ${yd.day} に監督が読んだ：${yd.note}`;
    else if (r.watch && chg && ageH(chg) < r.watch) { st = worst(st, "warn"); msg = `数字が変わった（${new Date(Date.parse(chg) + 9 * H).toISOString().slice(5, 10).replace("-", "/")}）${diff ? "：" + diff : ""}・中身を確かめる`; }
    const since = st === "ok" ? null : p && p.st !== "ok" && p.since ? p.since : new Date(now).toISOString();   // 黄・赤になった時刻（続いている間は前の時刻）
    return { key, k: c.k, site: c.site, name: c.name, st, msg, rule: r.rule || c.rule || "", since, ...(val ? { val, valAt: r.valAt ?? null, same } : {}), ...(chg && r.watch ? { chg } : {}), ...(r.watch && r.nums ? { nums: r.nums } : {}), ...(diff ? { diff } : {}), ...(c.heal ? { heal: c.heal } : {}), ...(r.retried ? { retried: 1 } : {}), ...(r.prep ? { prep: 1 } : {}), ...(r.drill ? { drill: 1 } : {}), ...(typeof r.num === "number" ? { num: r.num } : {}), stale: !!ctx.stale && st === "bad" }; })));
  const s = settle(prev, res, ops.heal || {}, ops.last || {}, now, L.quiet || {});
  for (const c of res) { const h = s.heals[c.key]; if (h) c.fix = { res: h.res, by: h.by, at: h.at || h.asked, wf: h.wf }; delete c.stale; }
  const sOf = (c) => (c.drill && c.st === "bad" && c.fix?.res === "待ち" ? "warn" : c.st);   // 練習の赤は起こし直し中なら黄
  const kakari = KAKARI.map((k) => { const cs = res.filter((r) => r.k === k.id); return { ...k, st: worst(...cs.map(sOf)), n: cs.length, bad: cs.filter((c) => sOf(c) === "bad").length, warn: cs.filter((c) => sOf(c) === "warn").length }; });
  return { out: { v: 2, at: new Date(now).toISOString(), kakari, checks: res, boss: BOSS, mode: MODE, heals: s.heals, healed: s.healed }, tell: s.tell, local: s.local };
}

// ── 係の成績（12/20 しゅん「部下を鍛え続ける仕組み・俺が見なくても甲子園レベルに」）
// 日本時間の日ごとに係ごと：赤の時間（h）・見えなかった回（読めない＝見る事すらできていない：miss）・自分で直した（fix）・直せなかった（fail）・すぐ戻った赤（誤報の疑い：flap）
// 点＝100 − 赤の時間×2 − 見えなかった×3 − 直せなかった×10 − 誤報の疑い×5 ＋ 直した×5（0〜100）。7日の合計で一番低い係を、毎週日曜の朝の見回りが1つ鍛える（train）
// 誤報の帳：係が出した赤・黄が間違いだった時（作りを知らずに線を引いた等）。その日のその係の「誤報の疑い（flap）」に1つ入れる＝Lv が上がりにくくなる。
//   朝の見回りは workflow の入力 boss_gohou（"係のid:ひとこと"）でも足せる
export const GOHOU = [
  { id: "1220-r1live", day: "2026-12-20", k: "miharu", note: "部屋①の合図を「2時間ごと」と見て赤（本当は合図が変わらなければ6時間ごと）" },
  { id: "1220-kotae", day: "2026-12-20", k: "kotae", note: "答え合わせ・③試行中を「2時間ごと」と見て黄（同じ理由）" },
  { id: "1220-mamori", day: "2026-12-20", k: "mamori", note: "見張りの試し（kakari.test.mjs）の作り物の宛先を鍵の漏れと見て赤（本物の宛先ではない）" },
];
// しゅんが見つけた間違い（12/21 しゅん「今回みたいな件は、お前の分身とかサブリーダーの責任な。お前らはチェックしねえからこうなるんだろ」）
//   しゅんに見つけられた間違いは、やった係・その組のリーダー・監督ぶんしんの3人ともその日の成績に「しゅんに見つけられた（shun）」が1つ入る
//   ＝経験値 −20（ほぼ完璧な日にもならない）・今週の点 −15。朝の見回りは workflow の入力 boss_miss（"係のid:ひとこと"）で足す
export const MISS = [
  { id: "1221-ears", day: "2026-12-21", k: "mitame", note: "ぶんしんの耳が丸で切れていたのを見逃し、直したと出した後にしゅんが見つけた", item: "顔の切れ" },
];
export const leadOf = (k) => KAKARI.find((x) => x.lead === (INV.has(k) ? "inv" : "site"))?.id;
export function missWho(k) { return [...new Set([k, leadOf(k), "boss"].filter(Boolean))]; }
export function score(prev, out, t = now) {
  const sc = { ...(prev.score || {}) }, day = jday(t), dt = prev.at ? Math.min(2, Math.max(0, (t - Date.parse(prev.at)) / H)) : 1;
  const d = (sc[day] = { ...(sc[day] || {}) });
  for (const k of KAKARI) d[k.id] = { h: 0, miss: 0, fix: 0, fail: 0, flap: 0, ...(d[k.id] || {}) };
  for (const c of out.checks) {
    const x = d[c.k], p = (prev.checks || []).find((y) => y.key === c.key);
    if (c.st === "bad" && !c.drill) x.h = +(x.h + dt).toFixed(2);
    if (/^読めない/.test(c.msg)) x.miss++;
    if (p?.st === "bad" && c.st === "ok" && !out.healed.some((y) => y.key === c.key && y.at === out.at) && p.since && t - Date.parse(p.since) < 1.5 * H) x.flap++;
  }
  for (const y of out.healed) if (y.at === out.at && d[y.k]) d[y.k].fix++;
  for (const [key, h] of Object.entries(out.heals)) { const was = prev.heals?.[key]?.res; if ((h.res === "直らない" || h.res === "起こせない") && was !== h.res) { const k = key.split("|")[0]; if (d[k]) d[k].fail++; } }
  // 誤報の帳（まだ数えていない分だけ）
  const done = new Set(prev.gohou || []); out.gohou = [...done];
  for (const g of [...GOHOU, ...(out.gohouNew || [])]) { if (done.has(g.id)) continue; const dd = (sc[g.day] = { ...(sc[g.day] || {}) }); dd[g.k] = { h: 0, miss: 0, fix: 0, fail: 0, flap: 0, ...(dd[g.k] || {}) }; dd[g.k].flap++; out.gohou.push(g.id); done.add(g.id); }
  delete out.gohouNew;
  const mdone = new Set(prev.miss || []); out.miss = [...mdone];
  for (const g of [...MISS, ...(out.missNew || [])]) { if (mdone.has(g.id)) continue;
    for (const w of missWho(g.k)) { const dd = (sc[g.day] = { ...(sc[g.day] || {}) }); dd[w] = { h: 0, miss: 0, fix: 0, fail: 0, flap: 0, ...(dd[w] || {}) }; dd[w].shun = (dd[w].shun || 0) + 1; }
    out.miss.push(g.id); mdone.add(g.id); }
  out.missLog = [...(out.missNew || []), ...(prev.missLog || []), ...MISS].filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i).slice(0, 30);
  delete out.missNew;
  for (const k of Object.keys(sc).sort().slice(0, -14)) delete sc[k];
  return sc;
}
export function week(sc, t = now, prep = new Set()) {   // 準備中の係は点を出さない（12/21 採点ループ）
  const days = Object.keys(sc).sort().filter((x) => x > jday(t - 7 * 24 * H));
  return KAKARI.map((k) => { const s = { h: 0, miss: 0, fix: 0, fail: 0, flap: 0, shun: 0, help: 0 }; for (const dd of days) for (const f in s) s[f] += sc[dd]?.[k.id]?.[f] || 0;
    const pt = days.length ? Math.max(0, Math.min(100, Math.round(100 - (s.h * 2) / days.length * 1 - s.miss * 3 / days.length - s.fail * 10 - s.flap * 5 - s.shun * 15 + s.fix * 5 + Math.min(10, s.help * 2)))) : null;
    return prep.has(k.id) ? { id: k.id, pt: null, prep: 1, ...s, h: +s.h.toFixed(1), days: days.length } : { id: k.id, pt, ...s, h: +s.h.toFixed(1), days: days.length }; });
}

// ── レベル（12/20 しゅん「レベル書いてよ 最高レベル99で」）
// 経験値は日本時間の1日が終わるたびに、その日の成績から入る：ほぼ完璧な日（赤の時間0・見えなかった0・誤報0・直せなかった0）＝40、
// 赤の時間1時間で −3・見えなかった −5・誤報の疑い −8・直せなかった −15（0より下にはしない）、自分で直した 1回 +5（10まで）
// 今 赤・黄の係は 3・1 低く始める。Lv の線：Lv L に要る経験値 = 0.75 ×（L−1）²（Lv99 ＝ 7,203 ＝ 毎日完璧でも約半年）。始めは今の点に合わせて低め（100点でも Lv.8）
export const need = (L) => Math.ceil(0.75 * (L - 1) ** 2);
export const lvOf = (exp) => { let L = 1; while (L < 99 && exp >= need(L + 1)) L++; return L; };
// 12/20 しゅん「日々勉強して人間みたいに毎日成長」：覚えた事 1つ +3（9まで）・同じ間違いを2回した −10
// とりひき係は儲かったかが一番（12/20 しゅん）：その日の損益（始めの残高に対する割合）0.1% ごとに ±1（±20 まで）
export function dayGain(x) { if (!x) return 0; if (x.pnl != null) return dayGain0(x) + Math.max(-20, Math.min(20, Math.round(x.pnl * 1000)));
  return dayGain0(x); }
function dayGain0(x) { const perfect = !x.h && !x.miss && !x.flap && !x.fail && !x.rep && !x.shun;
  return Math.max(0, (perfect ? 40 : 30) - Math.ceil(x.h || 0) * 3 - (x.miss || 0) * 5 - (x.flap || 0) * 8 - (x.fail || 0) * 15 - (x.rep || 0) * 10 - (x.shun || 0) * 20) + Math.min(10, (x.fix || 0) * 5) + Math.min(9, (x.learn || 0) * 3) + Math.min(9, (x.help || 0) * 3); }   // help：掲示板で助けた・助けられて拾った（12/22）
// 係長（ぶんしん）は部下より上（12/20 しゅん「部下より高くないといかんだろ」）：始めは部下の最高 Lv＋3。
//   1日の経験値＝朝の見回りをした 20（しなかった日は −40＝下がる）・赤を直して main に入れた1つ 5（15まで）・日曜に鍛えた 15・誤報を見つけた 5・部下の経験値の合計の1割
//   部下に抜かれたら behind（画面に「⚠ 部下に抜かれた」）
export function bossGain(b, subs) { if (!b) return 0; const sum = subs.reduce((s, x) => s + x, 0);
  return (b.h > 0 ? -40 : 20) + Math.min(15, (b.fixed || 0) * 5) + (b.train ? 15 : 0) + Math.min(10, (b.gohou || 0) * 5) + Math.round(sum * 0.1) - (b.shun || 0) * 20; }
export function levels(prev, sc, wk, t = now, prep = new Set()) {   // prep：準備中の係（Lv.1 から・準備中の日は経験値が入らない）
  const st = { ...(prev.lvv === 2 ? prev.lv || {} : {}) }, today = jday(t);   // lvv：レベルの決め方の版（変えたら始めからつけ直す）
  const subs = KAKARI.filter((k) => k.id !== "boss");
  for (const k of subs) {
    let x = st[k.id] ? { ...st[k.id] } : null;
    if (!x) { const pt = wk.find((w) => w.id === k.id)?.pt ?? 60, cur = prev.kakari?.find((y) => y.id === k.id)?.st, L0 = prep.has(k.id) ? 1 : Math.min(8, Math.max(1, Math.round(pt / 12) - (cur === "bad" ? 3 : cur === "warn" ? 1 : 0))); x = { exp: need(L0), lv: L0, last: jday(t - 24 * H) }; }
    for (const d of Object.keys(sc).sort()) if (d > x.last && d < today) { if (!sc[d]?.[k.id]?.prep) x.exp = Math.max(0, x.exp + dayGain(sc[d]?.[k.id])); x.last = d; }
    st[k.id] = x;
  }
  const top = Math.max(...subs.filter((k) => !prep.has(k.id)).map((k) => lvOf(st[k.id].exp)));
  let b = st.boss ? { ...st.boss } : null;
  if (!b) { const L0 = Math.min(99, top + 3); b = { exp: need(L0), lv: L0, last: jday(t - 24 * H) }; }
  for (const d of Object.keys(sc).sort()) if (d > b.last && d < today) { b.exp = Math.max(0, b.exp + bossGain(sc[d]?.boss, subs.map((k) => dayGain(sc[d]?.[k.id])))); b.last = d; }
  st.boss = b;
  for (const k of KAKARI) { const x = st[k.id], L = lvOf(x.exp); if (L > x.lv) x.up = { at: new Date(t).toISOString(), from: x.lv, to: L }; x.lv = L; x.next = L >= 99 ? null : need(L + 1); x.base = need(L); }
  st.boss.behind = top > st.boss.lv ? top : null;
  return st;
}

// ── 学びノート（12/20 しゅん「日々勉強して人間みたいに毎日毎日成長する仕組み・部下たちと分身も」）
// 毎回の結果から係ごとに「覚えた事」を書き、費用0で直せる物はその場で自分の決まりにする：
//   ①誤報の形（赤がすぐ戻った・誤報の帳に入った）→ その項目は「2回続けて赤の時だけ知らせる」（quiet）
//   ②読めなかった → 次から「少し待ってもう1回読む」（retry）
//   ③新しい異常の型（その項目で初めて見た赤・黄の文の形）→ 型を覚える（known）。次に同じ型が出たら「前にも出た」と分かる
//   ④自分で直した → 「止まったら○○を起こせば直る」を覚える
// 覚えた後に同じ間違い（同じ項目の誤報・読めない）をもう一度したら rep（Lv が下がる）。朝の見回り（係長）がノートを読み、分身の学びに足す
const norm = (m) => String(m || "").replace(/[0-9０-９]+([.,:/][0-9]+)*/g, "#").replace(/#[^・]*前/g, "#").slice(0, 60);
export function manabi(prev, out, t = now) {
  const L = prev.learn || {}, known = { ...(L.known || {}) }, quiet = { ...(L.quiet || {}) }, retry = { ...(L.retry || {}) }, cnt = { ...(L.cnt || {}) }, rep = { ...(L.rep || {}) };
  const notes = [...(L.notes || [])], day = jday(t), add = [], when = new Date(t).toISOString();
  const note = (k, type, text, key) => { if (notes.some((n) => n.day === day && n.key === key && n.type === type)) return; const n = { day, at: when, k, type, text, key }; notes.unshift(n); add.push(n); cnt[k] = (cnt[k] || 0) + 1; };
  const again = (k, key, what) => { const n = { day, at: when, k, type: "同じ間違い", text: `${what}をもう一度した（覚えた後なのに）`, key }; notes.unshift(n); add.push(n); rep[k] = (rep[k] || 0) + 1; };
  for (const c of out.checks) {
    const p = (prev.checks || []).find((y) => y.key === c.key);
    // ①誤報の形：赤がすぐ戻った（自分で直したのではない）
    if (p?.st === "bad" && c.st === "ok" && !out.healed.some((y) => y.key === c.key && y.at === out.at) && p.since && t - Date.parse(p.since) < 1.5 * H) {
      if (quiet[c.key]) again(c.k, c.key, `「${c.name}」ですぐ戻る赤`); else { quiet[c.key] = { at: when, why: "すぐ戻った赤" }; note(c.k, "誤報の形", `「${c.name}」はすぐ戻る赤を出した → 2回続けて赤の時だけ知らせる`, c.key); } }
    // ②読めなかった
    if (/^読めない/.test(c.msg)) { if (retry[c.key] && c.retried) again(c.k, c.key, `「${c.name}」で読み直しても読めない`); else if (!retry[c.key]) { retry[c.key] = { at: when }; note(c.k, "読めなかった", `「${c.name}」を読めなかった → 次から少し待ってもう1回読む`, c.key); } }
    else if (c.retried && retry[c.key] && !retry[c.key].ok) { retry[c.key].ok = when; note(c.k, "読み直しで読めた", `「${c.name}」は読み直しで読めた（覚えた事が効いた）`, c.key + "|ok"); }
    // ③新しい異常の型
    if (c.st !== "ok") { const pat = c.key + "|" + norm(c.msg); if (!known[pat]) { known[pat] = { k: c.k, first: when, n: 1 }; if (!/^読めない/.test(c.msg) && (p?.st === "ok" || !p || norm(p.msg) !== norm(c.msg))) note(c.k, "新しい異常の型", `「${c.name}」で初めての形：${String(c.msg).slice(0, 60)}`, pat); } else known[pat] = { ...known[pat], n: (known[pat].n || 0) + (p?.st === "ok" ? 1 : 0), last: when }; }
  }
  // ④自分で直した → 直し方
  for (const y of out.healed) if (y.at === out.at) note(y.k, "直し方", `「${y.name}」が止まったら ${y.wf} を起こせば直る（${y.took}で戻った）`, y.key + "|heal");
  // 誤報の帳に入った物（人や係長が見つけた誤報）
  for (const g of GOHOU.concat(out.gohouLearn || [])) if (!(L.gohouSeen || []).includes(g.id)) note(g.k, "誤報の形", `誤報：${g.note}`, "gohou|" + g.id);
  // 古い型は60日で忘れる・ノートは200件まで
  for (const [k, v] of Object.entries(known)) if (t - Date.parse(v.last || v.first) > 60 * 24 * H) delete known[k];
  const sc = out.score?.[day]; if (sc) for (const n of add) { const x = (sc[n.k] ||= { h: 0, miss: 0, fix: 0, fail: 0, flap: 0 }); if (n.type === "同じ間違い") x.rep = (x.rep || 0) + 1; else x.learn = (x.learn || 0) + 1; }
  return { known, quiet, retry, cnt, rep, notes: notes.slice(0, 200), gohouSeen: [...new Set([...(L.gohouSeen || []), ...GOHOU.map((g) => g.id), ...(out.gohouLearn || []).map((g) => g.id)])], today: add.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const prev = (() => { try { return JSON.parse(fs.readFileSync(arg("prev", "prev.json"), "utf8")); } catch { return {}; } })();
  const e = process.env, num = (x) => (x === undefined || x === "" ? null : Number(x));
  const boss = e.BOSS_RED !== undefined && e.BOSS_RED !== "" ? { at: new Date(now).toISOString(), red: num(e.BOSS_RED), fixed: num(e.BOSS_FIXED) ?? 0, asked: num(e.BOSS_ASKED) ?? 0, note: String(e.BOSS_NOTE || "").slice(0, 200) } : null;
  // Kurie Nova の記録：合図が起こした時刻（dispatch.last）・cron が他のリポジトリを起こした記録（heal）
  const ops = await getJson(KN + "/api/ops").then((j) => ({ heal: j.heal || {}, last: j.dispatch?.last || {} })).catch(() => ({}));
  const { out, tell, local } = await run(prev, boss, ops, e.BOSS_MODE);
  // kurie-know の分は自分で起こす（GITHUB_TOKEN・workflow_dispatch は同じリポジトリなら動く）
  for (const c of local) {
    const h = out.heals[c.key]; if (!process.env.GH_TOKEN) { h.res = "起こせない"; h.err = "鍵なし"; continue; }
    try { const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY || "shunshimamura7/kurie-know"}/actions/workflows/${c.heal.wf}/dispatches`, { method: "POST", headers: { Authorization: "Bearer " + process.env.GH_TOKEN, Accept: "application/vnd.github+json", "Content-Type": "application/json", "User-Agent": "kurie-know kakari" }, body: JSON.stringify({ ref: "main" }), signal: AbortSignal.timeout(15000) });
      if (r.status !== 204) { h.res = "起こせない"; h.err = "HTTP " + r.status; tell.push({ c, why: `起こせなかった（HTTP ${r.status}）` }); } else console.log(`起こした：${c.heal.wf}（${c.name}）`); } catch (e) { h.res = "起こせない"; h.err = String(e.message).slice(0, 60); }
    c.fix = { res: h.res, by: h.by, at: h.at, wf: h.wf };
  }
  // 成績と鍛えた所（毎週日曜の朝の見回りが BOSS_TRAIN に入れる）
  if (e.BOSS_GOHOU) { const [k, ...n] = String(e.BOSS_GOHOU).split(":"); if (KAKARI.some((x) => x.id === k)) out.gohouNew = [{ id: "boss-" + now, day: jday(now), k, note: n.join(":").slice(0, 120) }]; }
  if (e.BOSS_MISS) { const [k, ...n] = String(e.BOSS_MISS).split(":"); if (KAKARI.some((x) => x.id === k)) out.missNew = [{ id: "shun-" + now, day: jday(now), k, note: n.join(":").slice(0, 120) }]; }
  out.gohouLearn = out.gohouNew ? [...out.gohouNew] : [];
  const prepK = new Set(KAKARI.filter((k) => { const cs = out.checks.filter((c) => c.k === k.id); return cs.length && cs.every((c) => c.prep); }).map((k) => k.id));
  out.score = score(prev, out); out.week = week(out.score, now, prepK); // 係長の1日の働き（朝の見回りの入力）を成績に足す
  { const dd = out.score[jday(now)] ||= {}; const b = (dd.boss = { h: 0, miss: 0, fix: 0, fail: 0, flap: 0, ...(dd.boss || {}) });
    if (boss) b.fixed = (b.fixed || 0) + (boss.fixed || 0); if (e.BOSS_TRAIN) b.train = 1; if (e.BOSS_GOHOU) b.gohou = (b.gohou || 0) + 1; }
  // とりひき係のその日の損益（始めの残高に対する割合の、その日の動き）
  { const c = out.checks.find((x) => x.k === "torihiki" && !x.prep && typeof x.num === "number"), today = jday(now);
    if (c) { const pd = prev.paperDay?.day === today ? prev.paperDay : { day: today, start: prev.paperDay?.last ?? c.num }; out.paperDay = { ...pd, last: c.num };
      const x = (out.score[today].torihiki ||= { h: 0, miss: 0, fix: 0, fail: 0, flap: 0 }); x.pnl = +(c.num - pd.start).toFixed(5); } }
  out.learn = manabi(prev, out); delete out.gohouLearn;   // 学びノート（その日の成績に覚えた数・同じ間違いを入れる＝次の日の Lv に入る）
  for (const id of prepK) { const x = (out.score[jday(now)][id] ||= { h: 0, miss: 0, fix: 0, fail: 0, flap: 0 }); x.prep = 1; }
  out.lv = levels(prev, out.score, out.week, now, prepK); out.lvv = 2;
  out.props = propose(prev.props, out, out.week, await AD().catch(() => null));
  out.board = board(prev.board, out); out.kaizen = kaizen(out, out.week);
  { const today = jday(now), d = out.score[today]; for (const x of out.board.filter((x) => x.isNew)) for (const id of x.help || []) if (d[id]) d[id].help = (d[id].help || 0) + 1; }
  out.leaders = leaders(out, out.week);   // サブリーダー2人の報告（監督ぶんしんが毎朝読む）
  // 監督の今日やる事（12/21 しゅん「リーダー・サブリーダーどんどん動け、俺が言わなくても」）：朝の見回りが3つ決めて手をつけ、結果つきで入れる。7日分残す
  out.todo = todoAdd(prev.todo, e.BOSS_TODO, now);
  out.train = [...(prev.train || [])]; if (e.BOSS_TRAIN) out.train.unshift({ at: new Date(now).toISOString(), note: String(e.BOSS_TRAIN).slice(0, 200) }); out.train = out.train.slice(0, 12);
  const evo = evoNews(prev.evoSeen, await EV().catch(() => null)); out.evoSeen = prev.evoSeen || [];
  if (evo.news.length && ntfyOf(process.env.NTFY_KAKARI)) {
    try { const u = ntfyOf(process.env.NTFY_KAKARI);
      const r = await fetch(u.origin, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: u.topic, title: "投資組からの知らせ", message: evo.news.join("\n").slice(0, 1500), priority: 4, click: KN + "/kakari/" }), signal: AbortSignal.timeout(15000) });
      if (r.ok) { out.evoSeen = evo.seen; console.log(`スマホへ：投資組の知らせ ${evo.news.length}つ`); } else console.log("スマホへ送れない（次の回でもう一度）", r.status); } catch (e) { console.log("スマホへ送れない（次の回でもう一度）", e.message); }
  }
  // スマホへ：直しようのない新しい赤と、直しに行ったが直せなかった赤だけ（同じ赤は続いている間は鳴らさない）。
  //   送れなかった分は unsent に残し、まだ赤なら次の回でもう一度送る（12/30：鍵の形が違って1回も送れておらず、送れない時は黙って捨てていた）
  { const nt = ntfyOf(process.env.NTFY_KAKARI), send = resend(tell, prev.unsent, out.checks); out.unsent = send.map(({ c }) => c.key);
    if (!send.length) ; else if (!nt) console.log("::warning::スマホへ送れない（鍵 NTFY_KAKARI が無いか、宛先の形でない）");
    else try {
      const r = await fetch(nt.origin, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic: nt.topic, title: `係の見張り：赤 ${send.length}つ（自分で直せない分）`, message: send.map(({ c, why }) => `${KAKARI.find((k) => k.id === c.k).name}｜${c.site} ${c.name}：${c.msg}${why ? "・" + why : ""}`).join("\n").slice(0, 1500), priority: 4, click: KN + "/kakari/" }), signal: AbortSignal.timeout(15000) });
      if (r.ok) { out.unsent = []; console.log(`スマホへ：赤 ${send.length}つ`); } else console.log(`::warning::スマホへ送れない（次の回でもう一度） HTTP ${r.status}`); } catch (e) { console.log("::warning::スマホへ送れない（次の回でもう一度）", e.name); } }
  fs.writeFileSync(arg("out", "kakari.json"), JSON.stringify(scrubAll(out), null, 1));
  for (const k of out.kakari) console.log(`${{ ok: "🟢", warn: "🟡", bad: "🔴" }[k.st]} ${k.name}：${k.n}つ中 赤${k.bad}・黄${k.warn}`);
  for (const c of out.checks.filter((c) => c.st !== "ok")) console.log(`  ${c.st === "bad" ? "赤" : "黄"} ${c.site} ${c.name}：${c.msg}${c.fix ? `【${c.fix.res}：${c.fix.wf}】` : ""}`);
  for (const [g, L] of Object.entries(out.leaders)) console.log(`📋 ${g === "site" ? "サイトを守る組" : "投資組"}のリーダー：${L.say}${L.up.length ? `・監督へ ${L.up.length}` : ""}`);
  for (const c of out.checks.filter((c) => c.want)) console.log(`  Kurie Nova に頼む：${c.want.repo}/${c.want.wf}（${c.name}）`);
}
