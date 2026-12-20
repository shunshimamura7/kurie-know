// 係の見張りの決まり（通信なし）
import assert from "node:assert/strict";
import { fresh, winOf, KAKARI } from "./kakari.mjs";
const t = (h) => new Date(Date.now() - h * 3600e3).toISOString();
assert.equal(fresh(t(1), 2, 4).st, "ok"); assert.equal(fresh(t(3), 2, 4).st, "warn"); assert.equal(fresh(t(5), 2, 4).st, "bad");
assert.equal(fresh(null, 2, 4).st, "bad"); assert.equal(fresh(new Date(Date.now() + 3600e3).toISOString(), 2, 4).st, "ok");
assert.deepEqual(winOf("// x\nwindow.DSX = {\"a\":1};\n"), { a: 1 });
assert.equal(KAKARI.length, 6);
console.log("kakari test ok");
