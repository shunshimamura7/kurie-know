// 係の見張りの決まり（通信なし）
import assert from "node:assert/strict";
import { fresh, winOf, KAKARI, settle, score, week, need, lvOf, dayGain, levels, bossGain, KEYLIKE, ADVICE, runFails, ecbClosed, fxAt, scrubName, scrubAll } from "./kakari.mjs";
const t = (h) => new Date(Date.now() - h * 3600e3).toISOString();
assert.equal(fresh(t(1), 2, 4).st, "ok"); assert.equal(fresh(t(3), 2, 4).st, "warn"); assert.equal(fresh(t(5), 2, 4).st, "bad");
assert.equal(fresh(null, 2, 4).st, "bad"); assert.equal(fresh(new Date(Date.now() + 3600e3).toISOString(), 2, 4).st, "ok");
// 為替：欧州中央銀行の祝日は古さから引く（週末はそのまま・ふつうの平日の止まりは引かない）
{ const D = (x) => new Date(x + "T00:00:00Z"), age = (d, t) => (Date.parse(t) - Date.parse(fxAt(d, Date.parse(t)))) / 3600e3;
  for (const x of ["2026-12-25", "2027-01-01", "2026-04-03", "2026-04-06", "2027-03-26", "2027-03-29", "2028-04-14", "2028-04-17"]) assert.ok(ecbClosed(D(x)), x);
  for (const x of ["2026-12-24", "2026-12-28", "2027-03-25", "2027-03-30", "2027-01-04"]) assert.ok(!ecbClosed(D(x)), x);
  assert.equal(age("2026-12-24", "2026-12-28T15:00:00Z"), 71); assert.equal(age("2027-03-25", "2027-03-30T15:00:00Z"), 71); assert.equal(age("2027-01-15", "2027-01-20T17:00:00Z"), 121); assert.equal(fxAt("x"), null); }
assert.deepEqual(winOf("// x\nwindow.DSX = {\"a\":1};\n"), { a: 1 });
assert.equal(KAKARI.length, 31);   // 12/24 凄腕の真似の2人（copy・copy1）   // 12/22 組み直しで守る組に2人（sensei・kyaku）   // 12/21 違う考え方の5人も足した   // 12/20 とりひき・しらべ・リスク・12/21 稼ぎ屋組の4人＋性格の違う組の6人を足した
assert.deepEqual(KAKARI.slice(-17).map((k) => k.id), ["kumicho", "naminori", "kinri", "mekiki", "antei", "shubi", "seme", "chou", "kikai", "souatari", "eth", "alt", "dip", "shite", "arb", "copy", "copy1"]);   // 絵のファイル名と同じ（KN public/kakari/img）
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
// レベル：99は約半年の完璧な日で届く・悪い日は上がりにくい・日が終わった分だけ入る
assert.equal(lvOf(0), 1); assert.equal(lvOf(need(99)), 99); assert.ok(need(99) / 40 > 150 && need(99) / 40 < 200);
assert.equal(dayGain({ h: 0, miss: 0, flap: 0, fail: 0, fix: 0 }), 40); assert.equal(dayGain({ h: 10, miss: 0, flap: 0, fail: 1, fix: 0 }), 0); assert.equal(dayGain({ h: 0, miss: 0, flap: 0, fail: 0, fix: 1 }), 45);
{ const T = Date.parse("2026-12-21T03:00:00Z"); const sc = { "2026-12-20": Object.fromEntries(KAKARI.map((k) => [k.id, { h: 0, miss: 0, flap: 0, fail: 0, fix: 0 }])), "2026-12-21": {} };
  const l0 = levels({}, {}, [{ id: "kaku", pt: 100 }], Date.parse("2026-12-20T03:00:00Z")); assert.equal(l0.kaku.lv, 8);
  const l1 = levels({ lv: l0, lvv: 2 }, sc, [], T); assert.equal(l1.kaku.exp, need(8) + 40); assert.ok(l1.kaku.lv > 8 && l1.kaku.up);
  const l2 = levels({ lv: l1, lvv: 2 }, sc, [], T + 3600e3); assert.equal(l2.kaku.exp, l1.kaku.exp); }
// まもり係の形
assert.ok(KEYLIKE.test("x ghp_" + "a".repeat(36))); assert.ok(!KEYLIKE.test("https://ntfy.sh/app")); assert.ok(KEYLIKE.test("https://ntfy.sh" + "/abcdef123"));
assert.ok(ADVICE.test("今が買い時です")); assert.ok(!ADVICE.test("買い時かどうかは分かりません。過去の結果は将来を約束しません"));
// 係長：始めは部下の最高＋3・見回りをしない日は下がる・部下に抜かれたら behind
{ const l = levels({}, {}, [], Date.parse("2026-12-20T03:00:00Z")); const top = Math.max(...KAKARI.filter((k) => k.id !== "boss").map((k) => l[k.id].lv)); assert.equal(l.boss.lv, top + 3); assert.equal(l.boss.behind, null);
  assert.ok(bossGain({ h: 0 }, [40, 40]) > 20); assert.ok(bossGain({ h: 5 }, [0]) < 0);
  const l2 = levels({ lvv: 2, lv: { ...l, kaku: { ...l.kaku, exp: need(50) } } }, {}, [], Date.parse("2026-12-20T04:00:00Z")); assert.equal(l2.boss.behind, 50); }
console.log("kakari test ok");

// 投資日誌の答え合わせ（12/20）
{ const { journalCheck } = await import("./kakari.mjs"); const T = Date.parse("2026-12-20T13:00:00Z");
  const e = (date) => ({ date, views: { s: { days: 30, call: "上", p: 0.6 }, y: { days: 365, call: "上", p: 0.8 } } });
  const ok = journalCheck({ entries: [e("2026-12-18"), e("2026-12-19")], checks: [] }, T); assert.equal(ok.st, "ok"); assert.match(ok.msg, /12\/19 の分まで 2件・答え合わせ 0\/0・次の期限 1\/17/);
  assert.equal(journalCheck({ entries: [e("2026-12-16")], checks: [] }, T).st, "bad");
  assert.equal(journalCheck({ entries: [e("2026-12-17"), e("2026-12-19")], checks: [] }, T).st, "warn");
  const old = journalCheck({ entries: [e("2026-11-10"), e("2026-12-19")], checks: [] }, T); assert.equal(old.st, "bad"); assert.match(old.msg, /遅れ 1/);
  assert.equal(journalCheck({ entries: [e("2026-11-10"), e("2026-12-19")].map((x, i) => x), checks: [{ key: "2026-11-10:s" }] }, T).msg.includes("遅れ"), false); }
console.log("journal ok");

// 学びノート（12/20）
{ const { manabi, settle, dayGain } = await import("./kakari.mjs"); const T = Date.parse("2026-12-20T13:00:00Z");
  const p = { checks: [{ key: "atsumeru|A", k: "atsumeru", name: "A", st: "bad", msg: "x", since: new Date(T - 3600e3).toISOString() }, { key: "kaku|B", k: "kaku", name: "B", st: "ok", msg: "ok" }] };
  const out = { at: new Date(T).toISOString(), healed: [], checks: [{ key: "atsumeru|A", k: "atsumeru", name: "A", st: "ok", msg: "ok" }, { key: "kaku|B", k: "kaku", name: "B", st: "bad", msg: "読めない（HTTP 500）" }], score: { "2026-12-20": {} } };
  const L = manabi(p, out, T);
  assert.ok(L.quiet["atsumeru|A"]); assert.ok(L.retry["kaku|B"]); assert.equal(out.score["2026-12-20"].atsumeru.learn, 1); assert.ok(!L.notes.some((n) => n.type === "新しい異常の型" && n.k === "kaku"));   // 読めない時は「読めなかった」だけ（二重に数えない）
  // 覚えた後にまたすぐ戻る赤 → 同じ間違い
  const p2 = { ...p, learn: L }, out2 = { ...out, checks: [out.checks[0], { ...out.checks[1], st: "ok", msg: "ok" }], score: { "2026-12-20": {} } };
  const L2 = manabi(p2, out2, T + 60e3); assert.equal(L2.rep.atsumeru, 1); assert.equal(out2.score["2026-12-20"].atsumeru.rep, 1);
  // quiet の項目は1回目の赤では知らせない・2回目で知らせる
  const c = { key: "kaku|C", k: "kaku", name: "C", st: "bad", msg: "x" };
  const s1 = settle({ checks: [{ key: "kaku|C", st: "ok" }] }, [c], {}, {}, T, { "kaku|C": {} }); assert.equal(s1.tell.length, 0); assert.equal(c.hold, 1);
  const s2 = settle({ checks: [{ key: "kaku|C", st: "bad", hold: 1 }] }, [{ ...c, hold: undefined }], {}, {}, T, { "kaku|C": {} }); assert.equal(s2.tell.length, 1);
  assert.equal(dayGain({ h: 0, learn: 2 }), 46); assert.equal(dayGain({ h: 0, rep: 1, learn: 0 }), 20); }
console.log("manabi ok");

// とりひき係（12/20）：その日の損益で経験値が動く
{ const { dayGain, KAKARI } = await import("./kakari.mjs");
  assert.ok(["torihiki", "shirabe", "risk"].every((id) => KAKARI.some((k) => k.id === id)));
  assert.equal(dayGain({ h: 0, pnl: 0.005 }), 45); assert.equal(dayGain({ h: 0, pnl: -0.05 }), 20); }
console.log("torihiki ok");

// 監督とサブリーダー（12/21）：リーダー2人が組の中を見て、指示と監督へ上げる事を書く
{
  const { leaders } = await import("./kakari.mjs");
  const T = Date.parse("2026-12-21T12:00:00Z"), ago = (h) => new Date(T - h * 3600e3).toISOString();
  const out = { kakari: KAKARI.map((k) => ({ id: k.id, st: k.id === "kaku" ? "bad" : k.id === "seme" ? "bad" : k.id === "kinri" ? "warn" : "ok" })),
    checks: [{ k: "kaku", name: "分析レポート", st: "bad", msg: "止まった", since: ago(1), fix: { res: "待ち", wf: "x.yml" } },
      { k: "mitame", name: "見た目", st: "bad", msg: "赤", since: ago(4) },
      { k: "naosu", name: "直し", st: "bad", msg: "赤", since: ago(1), fix: { res: "直らない" } },
      { k: "seme", name: "自分の組の成績", st: "bad", msg: "−20%・止まった", since: ago(1) },
      { k: "kinri", name: "金利取り", st: "warn", msg: "黄", since: ago(1) },
      { k: "mekiki", name: "目利き", st: "ok", msg: "準備中", prep: 1 }] };
  const L = leaders(out, [{ id: "atsumeru", pt: 70 }, { id: "antei", pt: 95 }], T);
  assert.equal(L.site.lead, "miharu"); assert.equal(L.inv.lead, "kumicho");
  assert.ok(L.site.orders.some((x) => /起こし直させた/.test(x)));
  assert.ok(L.site.up.some((x) => /4時間/.test(x)) && L.site.up.some((x) => /直らない/.test(x)));
  assert.ok(L.inv.up.some((x) => /止める線で止まった/.test(x)));
  assert.ok(L.inv.orders.some((x) => /様子を見る/.test(x)));
  assert.match(L.site.say, /今週いちばん点が低い：コトハ（70点）/);
  assert.equal(L.inv.n, 20); assert.equal(KAKARI[0].name, "ぶんしん（監督）");
  console.log("leaders ok");
}
{
  const { todoAdd } = await import("./kakari.mjs");
  const T = Date.parse("2026-12-21T22:30:00Z"), x = todoAdd([{ at: "2026-12-10T00:00:00Z", items: [] }], "見た目の赤を直す→PR を出した | ナギの止まりを調べる→決まりのまま", T);
  assert.equal(x.length, 1); assert.deepEqual(x[0].items[0], { what: "見た目の赤を直す", res: "PR を出した" }); assert.equal(x[0].items.length, 2);
  assert.equal(todoAdd(x, "", T).length, 1);
  console.log("todo ok");
}
{ // しゅんに見つけられた間違い：やった係・リーダー・監督の3人とも経験値 −20・今週の点 −15。リーダーは決まりごとに確かめた跡を書く
  const { score, week, dayGain, bossGain, MISS, missWho, leaders } = await import("./kakari.mjs");
  assert.deepEqual(missWho("mitame"), ["mitame", "miharu", "boss"]); assert.deepEqual(missWho("seme"), ["seme", "kumicho", "boss"]);
  const T = Date.parse("2026-12-21T13:00:00Z"), out = { at: new Date(T).toISOString(), checks: [], healed: [], heals: {}, missNew: [{ id: "shun-x", day: "2026-12-21", k: "torihiki", note: "数字の間違い" }] };
  const sc = score({}, out, T);
  for (const w of ["mitame", "miharu", "boss", "torihiki", "kumicho"]) assert.ok(sc["2026-12-21"][w].shun >= 1, w);
  assert.equal(sc["2026-12-21"].boss.shun, 2); assert.equal(sc["2026-12-21"].kaku.shun, undefined);
  assert.ok(out.miss.includes(MISS[0].id) && out.miss.includes("shun-x")); assert.equal(out.missLog[0].id, "shun-x");
  const again = { at: out.at, checks: [], healed: [], heals: {} }; const sc2 = score({ score: sc, miss: out.miss, missLog: out.missLog }, again, T); assert.equal(sc2["2026-12-21"].boss.shun, 2);   // 2回数えない
  assert.equal(dayGain({ shun: 1 }), 10); assert.equal(dayGain({}), 40); assert.equal(bossGain({ h: 0, shun: 2 }, []), -20);
  assert.equal(week(sc, T).find((x) => x.id === "mitame").pt, 85);
  const L = leaders({ kakari: [], missLog: out.missLog, checks: [{ k: "mitame", name: "顔の切れ（係の画面の丸）", st: "ok", msg: "22人とも切れなし" }, { k: "risk", name: "最大のへこみと止めた回数", st: "ok", msg: "x" }] }, [], T);
  assert.equal(L.site.kimari[0].st, "ok"); assert.match(L.site.kimari[0].saw[0], /ツムギ「顔の切れ/);
  assert.equal(L.site.kimari[1].st, "none"); assert.ok(L.site.up.some((x) => /作りかけ/.test(x)));
  assert.match(L.site.say, /しゅんに見つけられた間違い 1件/); assert.match(L.inv.shun[0], /数字の間違い/);
  console.log("miss ok");
}
// 12/21 採点ループ：準備中の係は点を出さない・練習の赤は赤の時間に数えない・練習が直れば「自分で直した」
{ const T = Date.parse("2026-12-21T13:00:00Z"), iso = (h) => new Date(T + h * 3600e3).toISOString();
  const sc = { "2026-12-21": { mekiki: { h: 5, miss: 0, fix: 0, fail: 0, flap: 0 }, naosu: { h: 0, miss: 0, fix: 0, fail: 0, flap: 0 } } };
  const w = week(sc, T, new Set(["mekiki"])); assert.equal(w.find((x) => x.id === "mekiki").pt, null); assert.equal(w.find((x) => x.id === "mekiki").prep, 1); assert.equal(w.find((x) => x.id === "naosu").pt, 100);
  const drill = { key: "naosu|起こし直しの練習（毎日）", k: "naosu", site: "係", name: "起こし直しの練習（毎日）", st: "bad", msg: "m", drill: 1, since: iso(-1), heal: { repo: "kurie-know", wf: "practice.yml" }, stale: true };
  const s1 = settle({ checks: [] }, [drill], {}, {}, T); assert.equal(s1.local.length, 1); assert.equal(s1.tell.length, 0);
  const sc1 = score({ at: iso(-1) }, { at: iso(0), checks: [drill], healed: [], heals: s1.heals }, T); assert.equal(sc1["2026-12-21"].naosu.h, 0);
  const s2 = settle({ checks: [drill], heals: s1.heals }, [{ ...drill, st: "ok", stale: false, since: null }], {}, {}, T + 3600e3); assert.equal(s2.healed.length, 1); assert.equal(s2.healed[0].wf, "practice.yml");
  console.log("drill ok");
}
// 12/21 採点ループ3回目：元の記録で数え直す・1回の損
{ const { recount, riskCheck } = await import("./kakari.mjs");
  const a = { cash0: 1000000, eq: 1000100, rl: -400, ur: 500, n: 2, w: 1, mdd: 0.01, closed: [{ s: "A", yen: 600 }, { s: "B", yen: -1000 }], hold: [{ s: "C", yen: 500 }], curve: [[1, 1010000], [2, 999900]], P: { risk: 0.01, maxPos: 10 } };
  assert.equal(recount(a, { bal: 1000100, at: a.at }).st, "ok");
  assert.equal(recount({ ...a, n: 3 }).st, "bad"); assert.equal(recount({ ...a, eq: 1000000 }).st, "bad"); assert.equal(recount({ ...a, mdd: 0.05 }).st, "warn");
  assert.equal(riskCheck(a).st, "ok"); assert.equal(riskCheck({ ...a, closed: [{ s: "A", yen: -13000 }] }).st, "warn"); assert.equal(riskCheck({ ...a, closed: [{ s: "A", yen: -25000 }] }).st, "bad");
  assert.equal(riskCheck({ ...a, hold: [{ s: "C", yen: 1 }, { s: "C", yen: 1 }] }).st, "warn");
  // 12/24：直す前の約定（INIT）は黄にしないで書く・直した後に同じ大きさが出たら黄・2倍なら赤
  { const t0 = Date.parse("2026-12-21T09:00:00Z"), t1 = Date.parse("2026-12-23T00:00:00Z"), r = riskCheck({ ...a, closed: [{ s: "INIT", yen: -10147, at: t0 }] });
    assert.equal(r.st, "ok"); assert.match(r.msg, /直す前に上限をこえた 1回（INIT/);
    assert.equal(riskCheck({ ...a, closed: [{ s: "INIT", yen: -10147, at: t1 }] }).st, "warn"); assert.equal(riskCheck({ ...a, closed: [{ s: "INIT", yen: -25000, at: t1 }] }).st, "bad"); }
  // 12/30：直す前に大きさを決めて、後で損切りになった物（CLO）は「直す前」・直した後に決めた物は黄/赤のまま・古い上限2%も大きくこえたら黄
  { const at = 1798527600000, t0 = 1797692400000, t1 = Date.parse("2026-12-21T14:00:00Z"), k = (o) => riskCheck({ ...a, closed: [{ s: "CLO", at, ...o }] });
    assert.equal(k({ t: t0, yen: -19328 }).st, "ok"); assert.match(k({ t: t0, yen: -19328 }).msg, /直す前に上限をこえた 1回（CLO/);
    assert.equal(k({ t: t1, yen: -19328 }).st, "warn"); assert.equal(k({ t: t1, yen: -25000 }).st, "bad"); assert.equal(k({ t: t0, yen: -25000 }).st, "warn");
    assert.equal(riskCheck({ ...a, hold: [{ s: "NOT", t: t0, yen: -15000 }] }).st, "ok"); assert.equal(riskCheck({ ...a, hold: [{ s: "NOT", t: t1, yen: -15000 }] }).st, "warn"); }
  // 12/27：曲線は閉じた回だけ・今の含み損と毎日の残高も入れて数える（本物の形：1.9% なのに「曲線から 1.0%」と黄だった）
  const b = { cash0: 1000000, rl: 5548, ur: -13917, eq: 991631, mdd: 0.0189, n: 0, w: 0, closed: [], curve: [[1, 1010759], [2, 1005548]] }; b.rl = 0; b.ur = -8369;
  assert.equal(recount(b).st, "ok"); assert.equal(recount({ ...b, mdd: 0.0099 }).st, "warn");
  assert.equal(recount({ ...b, mdd: 0.03, days: [["d1", 1022300], ["d2", 991631]] }).st, "ok");
  console.log("recount ok");
}
// 12/22 続けて失敗した仕組み：1回だけは緑・2回続けば黄・まだ数えていなければ黄
{ const q = (wf) => ({ repos: { "kurie-nova": { min: 1, wf: {} }, dropscope: { min: 1, ...(wf ? { wf } : {}) } } });
  assert.equal(runFails(q({ a: { f: 1 } })).st, "ok"); assert.equal(runFails(q({ a: { f: 3 }, b: { f: 1 } })).st, "warn"); assert.match(runFails(q({ a: { f: 3 } })).msg, /dropscope\/a 3回/);
  assert.equal(runFails({ repos: { dropscope: { min: 1 } } }).st, "warn"); assert.equal(runFails({}).st, "warn");
  console.log("runFails ok");
}
// 12/22 声かけ：1人1つ・しゅんに見つけられた形が項目になっていれば次の事へ
{ const { coach } = await import("./kakari.mjs");
  const out = { checks: [{ k: "mitame", name: "顔の切れ（係の画面の丸）", st: "ok", rule: "x・y" }, { k: "kaku", name: "A", st: "ok", rule: "30時間で黄・54時間で赤" }, { k: "kaku", name: "B", st: "ok", rule: "30時間で黄・54時間で赤" }, { k: "kaku", name: "C", st: "ok", rule: "30時間で黄・54時間で赤・0なら赤" }], missLog: [{ id: "1221-ears", k: "mitame", note: "耳" }] };
  const c = coach(out, [{ id: "mitame" }, { id: "kaku" }, { id: "boss" }], [{ id: "mitame", shun: 1 }]);
  assert.equal(c.length, 2); assert.doesNotMatch(c[0].say, /しゅんに見つけられた/); assert.match(c[1].say, /古さだけ見ている項目が 2\/3/);
  console.log("coach ok");
}
// 12/22 部下からの提案：ゆるめる版は採らない・口座の決まりはしゅんへ・同じ提案は最初の時刻を残す
{ const { propose } = await import("./kakari.mjs"); const T = Date.parse("2026-12-22T00:00:00Z");
  const out = { checks: [{ k: "torihiki", name: "口座", st: "warn", msg: "m", since: new Date(T - 30 * 3600e3).toISOString() }] };
  const ad = { cash0: 1e6, eq: 1e6, mdd: 0.01, P: { risk: 0.01 }, ty: { a: { n: 3, w: 0, yen: -3000, sn: "A" } }, closed: [], vars: [{ id: "big", sn: "倍", up: 1, eq: 1.1e6, n: 31, mdd: 0.01 }, { id: "half", sn: "半分", up: 0, eq: 1.05e6, n: 31, mdd: 0.005 }] };
  const p = propose([], out, [], ad, T), v = (k) => p.find((x) => x.key.includes(k))?.v;
  assert.equal(v("stuck"), "採る"); assert.equal(v("ty:a"), "しゅんへ"); assert.equal(v("var:big"), "採らない"); assert.equal(v("var:half"), "今は採らない");
  const p2 = propose(p, out, [], ad, T + 3600e3); assert.equal(p2.find((x) => x.key.includes("stuck")).at, p.find((x) => x.key.includes("stuck")).at);
  console.log("propose ok");
}
// 12/22 掲示板と改善案：同じ元を見る係へ書く・相手が緑で赤の主張は止める・助けた数
{ const { board, kaizen } = await import("./kakari.mjs"); const T = Date.parse("2026-12-22T00:00:00Z"), hl = { repo: "dropscope", wf: "lsw-2h.yml" };
  const out = { checks: [{ key: "torihiki|a", k: "torihiki", name: "口座", st: "bad", msg: "m", heal: hl, since: new Date(T).toISOString() }, { key: "miharu|b", k: "miharu", name: "部屋①", st: "ok", msg: "m", heal: hl }, { key: "kotae|c", k: "kotae", name: "③", st: "warn", msg: "m", heal: hl }], heals: {} };
  const b = board([], out, T).filter((x) => x.from === "torihiki"); assert.equal(b.length, 2);
  assert.match(b.find((x) => x.to === "miharu").lead, /^止めた/); assert.match(b.find((x) => x.to === "kotae").reply, /^拾った/); assert.deepEqual(b.find((x) => x.to === "kotae").help, ["torihiki", "kotae"]);
  assert.equal(board(board([], out, T), out, T + 3600e3)[0].isNew, false);
  const k = kaizen({ checks: [], props: [] }, []); assert.ok(k.every((x) => ["採る", "採らない", "しゅんへ"].includes(x.v) && x.reason));
  console.log("board ok");
}
{ const { HAN, MARK, INV } = await import("./kakari.mjs");   // 12/22 組み直し：投資組は2班で全員がどちらかに1回だけ入る・印は外さない
  const all = HAN.flatMap((h) => h.mem); assert.equal(new Set(all).size, all.length); assert.deepEqual([...INV].filter((x) => x !== "kumicho" && !all.includes(x)), []);
  assert.ok(MARK.ids.every((x) => all.includes(x))); assert.ok(!INV.has("sensei") && !INV.has("kyaku")); console.log("han ok"); }
{ const { numDiff } = await import("./kakari.mjs");   // 12/23 規約・料金：何の数字が変わったかを出す
  assert.equal(numDiff("100,000 10 ms 128 MB 50", "100,000 10 ms 128 MB 50"), ""); assert.equal(numDiff("10 ms 50", "50 10 ms"), "");
  assert.equal(numDiff("10 MB 50", "64 MB 50 50"), "消えた 10 MB／足された 50・64 MB"); assert.equal(numDiff("1 2 3 4 5 6 7", ""), "消えた 1・2・3・4・5 ほか2"); console.log("numDiff ok"); }
{ const { yonda, YONDA } = await import("./kakari.mjs");   // 12/25 読んだ印：指紋が同じ間だけ効く
  const T = { あ: { val: "abc", day: "12/25", note: "x" } }; assert.equal(yonda("あ", "abc", T).note, "x"); assert.equal(yonda("あ", "abd", T), null); assert.equal(yonda("い", "abc", T), null); assert.equal(yonda("あ", null, T), null);
  for (const y of Object.values(YONDA)) assert.ok(y.val && y.day && y.note.length > 10); console.log("yonda ok"); }
{ const { setsuNote, SETSU } = await import("./kakari.mjs"), a = Date.parse(SETSU.from);   // 12/23 係への知らせ：前は予告・節約中は決まり・毎朝に戻したら消える
  for (const g of ["site", "inv"]) { assert.match(setsuNote(g, "normal", a - 1), /^全員へ：1\/4 9:12 から/); assert.equal(setsuNote(g, "normal", a), null); assert.match(setsuNote(g, "light", a), /^節約中/); assert.match(setsuNote(g, "light", a - 9e8), /^節約中/); }
  assert.match(setsuNote("inv", "light", a, "シオン"), /シオンは新しく張らない/); }
{ const { BOSS_LINE, modeOf } = await import("./kakari.mjs");   // 12/23 節約の回し方：入れなければ前のまま・節約中（朝の見回りは休み）は何日たっても赤にならない
  assert.equal(modeOf("", undefined), "normal"); assert.equal(modeOf(undefined, "light"), "light"); assert.equal(modeOf("light", "normal"), "light"); assert.equal(modeOf("normal", "light"), "normal"); assert.equal(modeOf("x", "light"), "light");
  const N = BOSS_LINE.normal, L = BOSS_LINE.light;
  assert.equal(fresh(t(27), N.warn, N.bad).st, "warn"); assert.equal(fresh(t(31), N.warn, N.bad).st, "bad");
  assert.equal(fresh(t(97), L.warn, L.bad).st, "ok"); assert.equal(fresh(t(60 * 24), L.warn, L.bad).st, "ok"); console.log("mode ok"); }

{ // 12/27：レポートの「同じ文」は、見る人が最初に見る時間帯の文で比べる
  const { seenText } = await import("./kakari.mjs"); const st = (h) => ({ head: "同じ", today: ["同じ"], live: { head: h, win: ["w"], pick: { t: "p" } } });
  assert.notEqual(seenText(st("朝")), seenText(st("昼"))); assert.equal(seenText(st("朝")), seenText(st("朝"))); assert.equal(seenText({ head: "a", today: ["b"] }), "a|b"); assert.equal(seenText({}), null); assert.equal(seenText(undefined), null);
  console.log("seenText ok");
}
// 進化の輪（12/28）：止まり・合わない・読めないを分ける。候補と入れ替え待ちは1回だけ知らせる
{ const { evoCheck, evoNews } = await import("./kakari.mjs"); const T = Date.parse("2027-01-10T00:00:00Z"), at = (h) => new Date(T - h * 3600e3).toISOString(), d = { v: 1, at: at(5), auto: 0, check: { n: 7, ng: [], who: ["a"] }, today: [{ n: 8, pass: 1 }], shadow: [{ k: "chou", nm: "ソウマ", t: "平均40日", st: "wait" }, { k: "eth", nm: "ユウマ", t: "平均60日", st: "run" }], cand: { ok: [{ key: "ty:a", nm: "A" }] }, types: { n: 3, all: 9 } };
  assert.equal(evoCheck(d, T).st, "ok"); assert.equal(evoCheck({ ...d, at: at(30) }, T).st, "warn"); assert.equal(evoCheck({ ...d, at: at(37) }, T).st, "bad"); assert.equal(evoCheck({ ...d, okDay: "2027-01-07", crit: 3 }, T).st, "bad"); assert.equal(evoCheck({ ...d, okDay: "2027-01-08", crit: 3 }, T).st, "warn"); assert.equal(evoCheck({ ...d, okDay: "2027-01-10", gone: ["TON"] }, T).st, "ok"); assert.equal(evoCheck({ ...d, at: at(60) }, T).st, "bad"); assert.equal(evoCheck({ ...d, at: "x" }, T).st, "bad"); assert.equal(evoCheck({ ...d, crit: 2 }, T).st, "warn");  assert.equal(evoCheck({ ...d, check: { n: 0, ng: [] } }, T).st, "warn"); assert.equal(evoCheck({ ...d, check: { n: 7, ng: ["ナギ 合わない"] } }, T).st, "bad");
  const a = evoNews([], d); assert.equal(a.news.length, 2); assert.equal(evoNews(a.seen, d).news.length, 0); assert.equal(evoNews([], { ...d, auto: 1 }).news.length, 1); assert.deepEqual(evoNews(["c:x"], null), { seen: ["c:x"], news: [] }); { const off = { ...d, shadow: [], cand: { ok: [], off: [{ key: "ty:a", nm: "A", at: 5 }] } }, b = evoNews(a.seen, off); assert.equal(b.news.length, 1); assert.equal(evoNews(b.seen, off).news.length, 0); assert.equal(evoNews(b.seen, { ...d, shadow: [] }).news.length, 1); } console.log("evo ok"); }

// 公開の中身に本人の呼び名と発言の引用を出さない（2026-12-29）
assert.equal(scrubName("1,400分（7割・しゅん「かなり余裕を」）を超えたら黄"), "1,400分（7割・本人の指示）を超えたら黄");
assert.equal(scrubName("しゅんに見つけられた"), "本人に見つけられた");
assert.ok(!JSON.stringify(scrubAll({ a: ["12/22 しゅん『2000分は余裕』で入れた", { b: "しゅんが見つけた" }], n: 3 })).includes("しゅん"));
assert.equal(scrubAll({ n: 3, x: null }).n, 3);

// サイトの組み立て（12/30）：続けて失敗・月の分・早さ
{ const { buildSt } = await import("./kakari.mjs"), base = { from: "2027-01-01T00:00:00Z", at: "2027-01-10T00:00:00Z", n: 50, min: 150, pace: 500, w: { dropscope: { fails: 0, ok: "2027-01-09T00:00:00Z" } } }, st = (o) => buildSt({ ...base, ...o }).st, w = (fails) => ({ w: { dropscope: { fails, ok: base.at } } });
  assert.equal(st({}), "ok"); assert.equal(st(w(1)), "warn"); assert.equal(st(w(4)), "bad"); assert.match(buildSt({ ...base, ...w(4) }).msg, /続けて4回失敗/);
  assert.equal(st({ min: 1600 }), "warn"); assert.equal(st({ min: 2500 }), "bad"); assert.equal(st({ pace: 2500 }), "warn"); assert.equal(st({ pace: 5131 }), "bad"); assert.equal(st({ pace: 5131, at: "2027-01-02T00:00:00Z" }), "ok");
  assert.match(buildSt(base).msg, /今月 約150分/); assert.match(buildSt({ ...base, from: "2026-12-28T08:34:14Z", at: "2026-12-30T12:25:24Z", min: 329, n: 108 }).msg, /12\/28 から 約329分（108回）/); }

// スマホの宛先と、送れなかった分（12/30）
{ const { ntfyOf, resend } = await import("./kakari.mjs"), T = { origin: "https://ntfy.sh", topic: "ab-c_1" }, c = (key, st, o = {}) => ({ key, st, ...o });
  for (const v of ["https://ntfy.sh" + "/ab-c_1", "ntfy.sh" + "/ab-c_1", "ab-c_1", ' "ab-c_1" \n']) assert.deepEqual(ntfyOf(v), T); for (const v of [undefined, "", "a b", "https://ntfy.sh/", "あ"]) assert.equal(ntfyOf(v), null);
  const k = (x) => x.map((y) => y.c.key), L = [c("a", "bad"), c("b", "bad"), c("d", "ok"), c("e", "bad", { hold: 1 })];
  assert.deepEqual(k(resend([{ c: L[0] }], ["a", "d"], L)), ["a"]); assert.deepEqual(k(resend([], ["b", "d"], L)), ["b"]); assert.deepEqual(k(resend([], [], L)), []); assert.deepEqual(k(resend([], undefined, L)), ["a", "b"]); }
