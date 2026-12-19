// 注意報の見分けの試験（2026-12-19）：node watch/classify.test.mjs
import assert from "node:assert/strict";
import { classify } from "./classify.mjs";
const J = (ex) => ({ ex, kind: "jp" }), O = (ex) => ({ ex, kind: "os" }), G = (ex) => ({ ex, kind: "gov" }), N = (ex) => ({ ex, kind: "news" });
const yes = [
  ["KuCoin Global Statement on the Proposed EU Transaction Ban", O("KuCoin"), 2],
  ["Proposal of Special Measure Regarding Convertible Virtual Currency Mixing, as a Class of Transactions of Primary Money Laundering Concern", G("米財務省 FinCEN"), 2],
  ["Imposition of Special Measure Prohibiting the Transmittal of Funds Involving MEXC Global", G("米財務省 FinCEN"), 3, "MEXC"],
  ["【重要】KuCoin との暗号資産の入出金制限について", J("bitbank"), 3, "KuCoin"],
  ["MEXCとの入出金に関するご注意", J("Zaif"), 3, "MEXC"],
  ["日本居住者向けサービスの終了について", O("Bybit"), 3],
  ["Notice on Transfer Restrictions Under EU Sanctions", O("Binance（グローバル）"), 3],
  ["KuCoin Global Statement on the EU Transaction Ban: We Disagree With the Decision", O("KuCoin"), 3],
  ["Important Notice: Regarding Transfers from/to MEXC Global Limited and Affiliated Entities", O("KuCoin"), 3, "MEXC"],
  ["EU、暗号資産取引所クーコインとの取引を禁止──対ロシア制裁第22弾を採択", N("JinaCoin"), 3, "KuCoin"],
  ["Binance restricts KuCoin transactions following EU sanctions", N("Cointelegraph"), 3, "KuCoin"],
  ["【一部停止】暗号資産入出金サービス再開およびセキュリティ強化に伴う対応のお知らせ", J("Zaif"), 2],
  ["22nd package of sanctions: EU extends sanctions for three more years", G("EU 理事会"), 2],
  ["日本円の出金受付一時停止のお知らせ", J("GMOコイン"), 2],
  ["bitFlyer、MEXCとの送受取を停止へ", N("CoinPost"), 3, "MEXC"],
  ["KuCoin Urges EU Users to Withdraw Funds Before Jan. 7", N("The Block"), 3],
  ["ビットバンク、MEXCへの送金を制限", N("CoinPost"), 3, "MEXC"],
  ["Transactions with Certain Crypto-Asset Service Providers", O("Binance（グローバル）"), 3],
  ["Transactions with KuCoin Global", O("Bybit"), 3, "KuCoin"],
  ["MEXCとの暗号資産の送付・受取の停止について", J("bitFlyer"), 3, "MEXC"],
  ["BITPOINT のサービス終了と SBI VCトレードへの移管について", J("BITPOINT"), 3],
  ["Binance Temporarily Suspends All Deposits and Withdrawals", O("Binance（グローバル）"), 3],
  ["Imposition of Special Measure Regarding MEXC Global as a Financial Institution of Primary Money Laundering Concern", G("FinCEN"), 3, "MEXC"],
];
const no = [
  ["ビットコイン（BTC）の送付一時停止のお知らせ（ネットワークアップグレード）", J("GMOコイン")],
  ["SOL の入出金一時停止について", J("GMOコイン")],
  ["年末年始の営業スケジュールのお知らせ", J("bitFlyer")],
  ["Bitget announcement on suspending VELO - Binance Smart Chain deposit service", O("Bitget")],
  ["Binance Will Delist ABC, DEF on 2026-12-30", O("Binance（グローバル）")],
  ["Binance Will Cease Support for Deposits and Withdrawals of Tokens on Selected Networks - 2026-12-18", O("Binance（グローバル）")],
  ["KuCoin Will Suspend Deposits and Withdrawals of MTRG", O("KuCoin")],
  ["2026.12.18 【重要】 COT・XYMの取扱廃止に関するお知らせ", J("BitTrade")],
  ["「新アプリ」リリースに伴う、旧アプリサービス終了および移行のお願い（2027年1月27日迄）【再掲】", J("楽天ウォレット")],
  ["Council approves EU-UK fishing deal for 2027", G("EU 理事会")],
  ["Binance says outage was not a hack, withdrawals resume", N("Cointelegraph")],
  ["FinCEN Withdrawal of Proposal of Special Measure Regarding Convertible Virtual Currency Mixing", G("米財務省 FinCEN")],
  ["出金アドレスを削除・変更したい", J("bitbank")],
  ["成年年齢引き下げに関する注意喚起", J("Zaif")],
  ["Zaif Payment加盟店利用規約", J("Zaif")],
  ["【重要】パスキー認証の必須化と約款改定のお知らせ", J("GMOコイン")],
  ["【お客様の声をカタチに】フィッシングメール対策としてBIMI対応を行いました", J("bitbank")],
  ["GMOコインを装ったフィッシングサイトにご注意ください", J("GMOコイン")],
  ["(12月2日 19:00更新)トラベルルールソリューションを利用した暗号資産の送付について", J("GMOコイン")],
  ["ビットコイン価格、KuCoin問題で下落か？", N("CoinPost")],
];
for (const [t, s, sev, to] of yes) { const c = classify(t, s); assert.ok(c, "拾うはず：" + t); assert.equal(c.sev, sev, t); if (to) assert.ok(c.to.includes(to), t); }
for (const [t, s] of no) assert.equal(classify(t, s), null, "拾わないはず：" + t);
// 他社の事件への案内は「注意」
assert.equal(classify("2026.10.30 他社の暗号資産流出に係る当社の対応について", J("BitTrade")), null);
assert.equal(classify("コインベースの委託先やファミマで情報流出の公表相次ぐ", N("CRYPTO TIMES"))?.sev, 2);
assert.deepEqual(classify("ビットバンク、MEXCへの送金を制限", N("CoinPost")).to, ["MEXC"]);
console.log(`classify ok ${yes.length + no.length + 1}`);
assert.deepEqual(classify("EU、KuCoinとの取引を禁止｜ビットバンクは入出金を制限、バイナンスも16社との取引を停止", N("CRYPTO TIMES")).by, ["bitbank", "Binance（グローバル）"]);
console.log("by ok");
