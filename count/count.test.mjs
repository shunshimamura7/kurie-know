import test from 'node:test'; import assert from 'node:assert/strict';
import { COINS, ask, posHl, posLt, result, tally } from './count.mjs';
test('Hyperliquid：符号は持っている向き。9銘柄だけ。読めない形は null', () => {
  assert.deepEqual(posHl({ assetPositions: [{ position: { coin: 'BTC', szi: '-0.1', positionValue: '5000' } }, { position: { coin: 'PEPE', szi: '1', positionValue: '9e9' } }] }), { BTC: -5000 });
  assert.deepEqual(posHl({ assetPositions: [] }), {}); assert.equal(posHl(null), null); assert.equal(posHl({}), null);
});
test('Lighter：同じ人の口座を足してから向きを見る', () => {
  const p = (sign, v) => ({ positions: [{ symbol: 'BTC', sign, position_value: String(v) }] });
  assert.deepEqual(posLt({ accounts: [p(1, 3000), p(-1, 8000)] }), { BTC: -5000 }); assert.equal(posLt({}), null);
});
test('数え方：1,000ドル以上だけ', () => { const c = tally([{ BTC: 1000 }, { BTC: 999 }, { BTC: -1000, ETH: 5e6 }, {}]); assert.deepEqual(c.BTC, [1, 1]); assert.deepEqual(c.ETH, [1, 0]); assert.equal(Object.keys(c).length, COINS.length); });
test('読めた数が足りない・全部0・一覧が短すぎる時は出さない', () => {
  const xs = n => Array(n).fill({ BTC: 2000 });
  assert.equal(result([...xs(970), ...Array(30).fill(null)], 1000, 1, 2).read, 970); assert.equal(result([...xs(960), ...Array(40).fill(null)], 1000, 1, 2), null);
  assert.equal(result(Array(1000).fill({}), 1000, 1, 2), null); assert.equal(result(xs(100), 100, 1, 2), null);
});
test('断られたら間をあけてもう1回・だめなら null', async () => {
  let n = 0; assert.deepEqual(await ask('x', null, { wait: 0, fetchFn: async () => (++n < 3 ? { ok: false } : { ok: true, json: async () => 7 }) }), 7); assert.equal(n, 3);
  assert.equal(await ask('x', null, { wait: 0, tries: 2, fetchFn: async () => { throw new Error('切れた'); } }), null);
});
