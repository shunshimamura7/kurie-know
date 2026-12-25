import assert from 'node:assert/strict';
import { krwFromBody, needBody } from './upbit.mjs';
assert.deepEqual(krwFromBody('<p>' + 'x'.repeat(60) + '</p><td>디아(DIA) KRW, USDT</td><td>젠레이어(GEN) BTC, USDT</td>').krw, ['DIA']);
assert.equal(krwFromBody('').ok, false);
assert.ok(needBody('디아(DIA), 젠레이어(GEN) 신규 거래지원 안내'));
assert.ok(!needBody('베로나(VERONA) 신규 거래지원 안내 (BTC, USDT 마켓)'));
console.log('upbit ok');
