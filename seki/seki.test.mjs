// 出す前の関所の決まり（通信なし）
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, utimesSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { check, imgWidth, lastNum } from "./seki.mjs";
import { decide, recentPass } from "./hook.mjs";

const png = (w) => { const b = Buffer.alloc(32); b.writeUInt32BE(0x89504e47, 0); b.writeUInt32BE(w, 16); return b; };
assert.equal(imgWidth(png(720)), 720); assert.equal(lastNum("勝率は 1,234.5"), 1234.5);
const d = mkdtempSync(join(tmpdir(), "seki-"));
writeFileSync(join(d, "a360.png"), png(720)); writeFileSync(join(d, "a1280.png"), png(1280));
const base = {
  name: "耳の切れ", kind: ["見た目", "数字"], fixed_at: new Date(Date.now() - 600e3).toISOString(), shape: "丸",
  asked: ["耳"], remaining: [],
  shots: [{ file: "a360.png", width: 360, src: "本番", shape: "丸", seen_by_bunshin: "耳の先まで丸の中" }, { file: "a1280.png", width: 1280, src: "本番", shape: "丸", seen_by_bunshin: "同じ" }],
  spots: [{ where: "耳", shot: "a360.png", saw: "耳の先まで入った", ok: true }],
  numbers: [{ what: "勝率", staff: "67%", source: "x.csv", cmd: "echo 67" }],
};
const run = (cmd) => cmd.replace("echo ", "");
assert.equal(check(base, d, run).verdict, "通過");
// 残りがあれば「まだ」
assert.equal(check({ ...base, remaining: ["しっぽ未確認"] }, d, run).verdict, "まだ");
// 残りの欄が無い・数が合わない・指した所を見ていない・切り方が違う・分身が開いていない・360 が無い → 通らない
for (const bad of [
  { ...base, remaining: undefined },
  { ...base, numbers: [{ ...base.numbers[0], cmd: "echo 78" }] },
  { ...base, numbers: [{ what: "勝率", staff: "67" }] },
  { ...base, asked: ["耳", "頭の先"] },
  { ...base, spots: [{ ...base.spots[0], ok: false }] },
  { ...base, shots: [{ ...base.shots[0], shape: "四角" }, base.shots[1]] },
  { ...base, shots: [{ ...base.shots[0], seen_by_bunshin: "" }, base.shots[1]] },
  { ...base, shots: [base.shots[1]] },
  { ...base, shots: [{ ...base.shots[0], src: "見本" }, base.shots[1]] },
  { ...base, shots: [{ ...base.shots[0], width: 400 }, base.shots[1]] },
  { ...base, fixed_at: new Date(Date.now() + 3600e3).toISOString() },
]) assert.equal(check(bad, d, run).verdict, "通らない", JSON.stringify(bad).slice(0, 120));
// 文言：作りかけ・売買の言い切り
writeFileSync(join(d, "ok.txt"), "過去20回中13回で上がった。"); writeFileSync(join(d, "ng.txt"), "今が買い時です"); writeFileSync(join(d, "ng2.txt"), "勝率 NaN%");
assert.equal(check({ ...base, kind: ["文言"], text_files: ["ok.txt"] }, d, run).verdict, "通過");
assert.equal(check({ ...base, kind: ["文言"], text_files: ["ng.txt"] }, d, run).verdict, "通らない");
assert.equal(check({ ...base, kind: ["文言"], text_files: ["ng2.txt"] }, d, run).verdict, "通らない");
// 投資：損の上限と損切り・本物のお金はしゅんの OK
assert.equal(check({ ...base, kind: ["投資"] }, d, run).verdict, "通らない");
assert.equal(check({ ...base, kind: ["投資"], invest: { loss_cap: "1回1%", stop_on_exchange: true } }, d, run).verdict, "通過");
assert.equal(check({ ...base, kind: ["投資"], invest: { loss_cap: "1回1%", stop_on_exchange: true, real_money: true } }, d, run).verdict, "通らない");
// 本番：テスト緑と本番の跡
assert.equal(check({ ...base, kind: ["本番"] }, d, run).verdict, "通らない");
assert.equal(check({ ...base, kind: ["本番"], deploy: { tests: "緑", live_proof: "a360.png" } }, d, run).verdict, "通過");

// 見張り：できたと書くのに通過が無ければ止める・【まだ】は通す・ふつうの話は通す
assert.equal(decide("耳を直した。", null).allow, false);
assert.equal(decide("【まだ】耳は直したが頭の先が残り", null).allow, true);
assert.equal(decide("今から耳を見る", null).allow, true);
assert.equal(decide("耳を直した。", { dir: "x" }).allow, true);
const root = mkdtempSync(join(tmpdir(), "sekiroot-")); mkdirSync(join(root, "a"));
writeFileSync(join(root, "a", "seki_pass.json"), JSON.stringify({ at: new Date().toISOString() }));
assert.ok(recentPass(root)); assert.equal(recentPass(root, Date.now() + 4 * 3600e3), null);
writeFileSync(join(root, "a", "seki_pass.json"), JSON.stringify({ at: null, revoked: "x" })); assert.equal(recentPass(root), null);
console.log("関所のテスト：全部 ok");
