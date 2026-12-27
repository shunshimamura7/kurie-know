// DropScope の部屋①「ロング・ショート」の口座の数（2026-12-27 しゅん「口座の数こんなに少ないのか?」→ 残高1万ドル以上の口座を全部数える）。
// Hyperliquid・Lighter の公開の一覧から残高1万ドル以上の口座を全部取り、1つずつ持ち高を読んで、銘柄ごとにロング・ショートの口座を数える。
// 書き出すのは数だけ（だれが持っているかは残さない）。鍵・注文は無い。
import { readFileSync, writeFileSync } from 'node:fs';
export const COINS = ['BTC', 'ETH', 'BNB', 'SOL', 'XRP', 'HYPE', 'ZEC', 'NEAR', 'DOGE'];
export const MIN_BAL = 1e4, MIN_POS = 1e3, ENOUGH = 0.97;   // 97%より多く読めた時だけ出す
const HL_LIST = 'https://stats-data.hyperliquid.xyz/Mainnet/leaderboard', HL = 'https://api.hyperliquid.xyz/info', LT = 'https://mainnet.zklighter.elliot.ai/api/v1/';
const isAddr = a => /^0x[0-9a-f]{40}$/.test(a), sleep = ms => new Promise(r => setTimeout(r, ms));

// 返事 → { 銘柄: 符号つきのドル }。読めない形は null
export function posHl(j) {
  if (!Array.isArray(j?.assetPositions)) return null;
  const o = {}; for (const { position: p } of j.assetPositions) if (COINS.includes(p?.coin)) o[p.coin] = Math.sign(Number(p.szi)) * Math.abs(Number(p.positionValue)) || 0;
  return o;
}
// Lighter は1人が口座をいくつも持つので、銘柄ごとに足してから向きを見る
export function posLt(j) {
  if (!Array.isArray(j?.accounts)) return null;
  const o = {}; for (const a of j.accounts) for (const p of a?.positions || []) if (COINS.includes(p?.symbol)) o[p.symbol] = (o[p.symbol] || 0) + (Number(p.sign) > 0 ? 1 : -1) * (Math.abs(Number(p.position_value)) || 0);
  return o;
}
export const tally = xs => Object.fromEntries(COINS.map(c => [c, [xs.filter(x => x[c] >= MIN_POS).length, xs.filter(x => x[c] <= -MIN_POS).length]]));
// 読めた数が足りない・数が全部0の時は null（前の回の数のままにする）
export function result(got, of, at, to) {
  const ok = got.filter(Boolean), c = tally(ok);
  return of >= 500 && ok.length >= of * ENOUGH && COINS.some(k => c[k][0] + c[k][1] > 0) ? { at, to, n: of, read: ok.length, c } : null;
}
export async function ask(url, body, { fetchFn = fetch, tries = 6, wait = 5000 } = {}) {
  for (let k = 0; k < tries; k++) {
    try { const r = await fetchFn(url, { method: body ? 'POST' : 'GET', headers: body ? { 'content-type': 'application/json' } : {}, body: body && JSON.stringify(body), signal: AbortSignal.timeout(60e3) }); if (r.ok) return await r.json(); } catch { /* もう1回 */ }
    await sleep(wait * (k + 1));
  }
  return null;
}
// 決まった間をあけて順に読む（Hyperliquid は1分1200の重み・1回2、Lighter は1分60回）
async function paced(xs, gap, lanes, f, name) {
  const out = Array(xs.length).fill(null); let i = 0, next = Date.now();
  await Promise.all(Array.from({ length: lanes }, async () => { while (i < xs.length) { const k = i++, t = next = Math.max(next + gap, Date.now()); await sleep(t - Date.now()); out[k] = await f(xs[k]); if ((k + 1) % 2000 === 0) console.log(name, k + 1, '/', xs.length); } }));
  return out;
}
async function hl() {
  const at = Date.now(), j = await ask(HL_LIST), xs = [...new Set((j?.leaderboardRows || []).filter(x => Number(x.accountValue) >= MIN_BAL).map(x => String(x.ethAddress).toLowerCase()).filter(isAddr))];
  console.log('Hyperliquid 残高1万ドル以上', xs.length);
  return result(await paced(xs, 125, 3, async a => posHl(await ask(HL, { type: 'clearinghouseState', user: a })), 'Hyperliquid'), xs.length, at, Date.now());
}
async function lighter() {
  const at = Date.now(), m = new Map();
  for (let o = 0; o < 100000; o += 100) {
    const j = await ask(`${LT}pnlLeaderboard?time_window=all&sort_by=account_value&limit=100&offset=${o}`); if (!Array.isArray(j?.entries)) return null;
    for (const e of j.entries) { const a = String(e.l1_address).toLowerCase(); if (Number(e.account_value) >= MIN_BAL && isAddr(a)) m.set(a, Number(e.biggest_position_value) || 0); }
    if (j.entries.length < 100 || Number(j.entries.at(-1).account_value) < MIN_BAL) break;
    await sleep(1050);
  }
  const hold = [...m].filter(([, v]) => v >= MIN_POS).map(x => x[0]); console.log('Lighter 残高1万ドル以上', m.size, '・持ち高あり', hold.length);   // 一覧に一番大きい持ち高が出ているので、何も持っていない口座は読まずに分かる
  const got = await paced(hold, 1050, 2, async a => posLt(await ask(`${LT}account?by=l1_address&value=${a}`)), 'Lighter');
  if (got.filter(Boolean).length < hold.length * ENOUGH) return null;
  return result([...got, ...Array(m.size - hold.length).fill({})], m.size, at, Date.now());
}
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const [, , out, prevFile] = process.argv; let prev = {}; try { prev = JSON.parse(readFileSync(prevFile, 'utf8')); } catch { /* 最初の回 */ }
  const [H, T] = await Promise.all([hl(), lighter()]);
  if (!H && !T) { console.error('どちらも読めなかった。前の数のまま'); process.exit(1); }
  writeFileSync(out, JSON.stringify({ min: [MIN_BAL, MIN_POS], H: H || prev.H || null, T: T || prev.T || null }));
  console.log(readFileSync(out, 'utf8')); if (!H || !T) console.log(`::warning::${H ? 'Lighter' : 'Hyperliquid'} は読めた数が足りず、前の回の数のまま`);
}
