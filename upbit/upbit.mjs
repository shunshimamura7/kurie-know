// Upbit の告知（取引の新規上場）を GitHub の機械で毎時読み、題に市場名の無い新規上場は本文から KRW 市場のある銘柄を読んで krw に足す（2026-12-25 分身）。
// DropScope の①（live.mjs）は Worker の中継を先に読み、中継が本文を読めない時にここ（upbit 枝の upbit.json）で補う。読むだけ。
import fs from 'node:fs';
const LIST = 'https://api-manager.upbit.com/api/v1/announcements?os=web&page=1&per_page=20&category=trade';
const ONE = id => `https://api-manager.upbit.com/api/v1/announcements/${encodeURIComponent(id)}`;
const arg = k => (process.argv.find(a => a.startsWith(`--${k}=`)) || '').split('=')[1];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(u) { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { headers: { accept: 'application/json', 'user-agent': 'Mozilla/5.0 (kurie-know upbit)' }, signal: AbortSignal.timeout(15000) }); if (r.ok) return await r.json(); console.log('読めない', r.status, u.slice(0, 70)); } catch (e) { console.log('読めない', String(e).slice(0, 60)); } await sleep(3000 * (i + 1)); } return null; }
export function krwFromBody(html) { const b = String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); const krw = []; for (const m of b.matchAll(/\(([A-Z0-9]+)\)\s*((?:KRW|BTC|USDT)(?:\s*,\s*(?:KRW|BTC|USDT))*)/g)) if (/KRW/.test(m[2]) && !krw.includes(m[1])) krw.push(m[1]); return { krw, ok: b.length > 50 }; }
export const needBody = t => /신규 거래지원/.test(t || '') && !/KRW|BTC|USDT/.test(t || '');
if (import.meta.url === `file://${process.argv[1]}`) {
  const prev = (() => { try { return JSON.parse(fs.readFileSync(arg('prev'), 'utf8')); } catch { return {}; } })();
  const mem = prev.krw || {};   // 告知の id → krw（一度読めたら読み直さない）
  const j = await get(LIST); const ns = j?.data?.notices;
  if (!Array.isArray(ns)) { console.log('一覧を読めない（前の結果のまま）'); process.exit(1); }
  for (const n of ns) { if (!needBody(n.title) || !n.id || mem[n.id]) continue; const d = await get(ONE(n.id)); const r = krwFromBody(d?.data?.body); if (r.ok) mem[n.id] = r.krw; await sleep(1500); }
  const keep = new Set(ns.map(n => String(n.id)));
  for (const k of Object.keys(mem)) if (!keep.has(String(k))) delete mem[k];
  const notices = ns.map(n => ({ title: n.title, listed_at: n.listed_at, first_listed_at: n.first_listed_at, ...(mem[n.id] ? { krw: mem[n.id] } : {}) }));
  fs.writeFileSync(arg('out'), JSON.stringify({ at: new Date().toISOString(), data: { notices }, krw: mem }));
  console.log('読めた', notices.length, '件・本文あり', notices.filter(n => n.krw).length, '件');
}
