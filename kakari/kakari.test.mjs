// 係の見張りの決まり（通信なし）
import assert from "node:assert/strict";
import { fresh, winOf, KAKARI, settle, score, week } from "./kakari.mjs";
const t = (h) => new Date(Date.now() - h * 3600e3).toISOString();
assert.equal(fresh(t(1), 2, 4).st, "ok"); assert.equal(fresh(t(3), 2, 4).st, "warn"); assert.equal(fresh(t(5), 2, 4).st, "bad");
assert.equal(fresh(null, 2, 4).st, "bad"); assert.equal(fresh(new Date(Date.now() + 3600e3).toISOString(), 2, 4).st, "ok");
assert.deepEqual(winOf("// x\nwindow.DSX = {\"a\":1};\n"), { a: 1 });
assert.equal(KAKARI.length, 7);
// 直しの帳：止まった kurie-know の仕組みはここで起こす（local）・他は Kurie Nova に頼む（want）・直ったら healed・3時間たっても赤なら tell
{ const T = Date.parse("2026-12-20T10:00:00Z"), iso = (h) => new Date(T + h * 3600e3).toISOString();
  const ck = (st, o = {}) => ({ key: "atsumeru|X", k: "atsumeru", site: "KN", name: "X", st, msg: "m", since: st === "ok" ? null : iso(-1), heal: { repo: "kurie-know", wf: "watch.yml" }, stale: st === "bad", ...o });
  let r = settle({ checks: [ck("ok")] }, [ck("bad")], {}, {}, T); assert.equal(r.local.length, 1); assert.equal(r.tell.length, 0); assert.equal(r.heals["atsumeru|X"].res, "待ち");
  let r2 = settle({ checks: [ck("bad")], heals: r.heals }, [ck("ok")], {}, {}, T + 3600e3); assert.equal(r2.healed.length, 1); assert.equal(r2.healed[0].by, "係（kurie-know）"); assert.ok(!r2.heals["atsumeru|X"]);
  let r3 = settle({ checks: [ck("bad")], heals: r.heals }, [ck("bad")], {}, {}, T + 4 * 3600e3); assert.equal(r3.heals["atsumeru|X"].res, "直らない"); assert.equal(r3.tell.length, 1);
  // 他のリポジトリ：want → Kurie Nova の記録（ok）で待ち → 直る
  const ds = (st) => ck(st, { heal: { repo: "dropscope", wf: "lsw-2h.yml" } });
  const a = [ds("bad")]; let r4 = settle({ checks: [ds("ok")] }, a, {}, {}, T); assert.deepEqual(a[0].want, { repo: "dropscope", wf: "lsw-2h.yml" }); assert.equal(r4.heals["atsumeru|X"].res, "頼んだ");
  let r5 = settle({ checks: [ds("bad")], heals: r4.heals }, [ds("bad")], { "atsumeru|X": { at: iso(0.5), ok: true } }, {}, T + 3600e3); assert.equal(r5.heals["atsumeru|X"].res, "待ち");
  let r6 = settle({ checks: [ds("bad")], heals: r5.heals }, [ds("ok")], {}, {}, T + 2 * 3600e3); assert.equal(r6.healed[0].by, "Kurie Nova の cron");
  // 鍵が無くて起こせない → すぐ知らせる
  let r7 = settle({ checks: [ds("bad")], heals: r4.heals }, [ds("bad")], { "atsumeru|X": { at: iso(0.5), ok: false, err: "404" } }, {}, T + 3600e3); assert.equal(r7.heals["atsumeru|X"].res, "起こせない"); assert.equal(r7.tell.length, 1);
  // 中身の赤（止まっていない）は直しに行かず、すぐ知らせる
  let r8 = settle({ checks: [ds("ok")] }, [ds("bad")].map((c) => ({ ...c, stale: false })), {}, {}, T); assert.equal(r8.tell.length, 1); assert.equal(Object.keys(r8.heals).length, 0);
  // 成績：直した係に fix・赤の時間
  const out = { at: iso(1), checks: [ck("ok")], heals: {}, healed: r2.healed.map((x) => ({ ...x, at: iso(1) })) };
  const sc = score({ at: iso(0), checks: [ck("bad")] }, out, T + 3600e3), d = Object.values(sc)[0]; assert.equal(d.atsumeru.fix, 1);
  const w = week(sc, T + 3600e3); assert.equal(w.length, KAKARI.length); assert.ok(w.find((x) => x.id === "atsumeru").pt >= 100);
}
console.log("kakari test ok");
