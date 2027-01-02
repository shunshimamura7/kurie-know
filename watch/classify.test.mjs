// 注意報の見分けの試験（2026-12-19）：node watch/classify.test.mjs
import assert from "node:assert/strict";
import { classify } from "./classify.mjs";
const J = (ex) => ({ ex, kind: "jp" }), O = (ex) => ({ ex, kind: "os" }), G = (ex) => ({ ex, kind: "gov" }), N = (ex) => ({ ex, kind: "news" });
const yes = [
  ["Bybit、全ユーザーの出金を停止", N("JinaCoin"), 3],
  ["ハッキング被害のBybit、出金方法を変更し出金を一時停止", N("JinaCoin"), 3],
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
  ["Bitget入金方法｜手数料や入金できない時の対処法も紹介", N("JinaCoin")],
  ["Bybitの出金方法と手順｜出金できない原因", N("JinaCoin")],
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
// 3回目の審査で見つかった誤報（出さない・危ないにしない）と取りこぼし（2026-12-19）
for (const [t, s0] of [["Binance resumes withdrawals after brief halt", N("Cointelegraph")], ["Crypto hacks top $3B in 2026; Bybit hack accounts for half", N("Cointelegraph")], ["Bybit hack anniversary: one year later", N("Cointelegraph")],
  ["Hacker drains $10M from DeFi protocol, launders through Binance", N("Cointelegraph")], ["Binance freezes $5M linked to DeFi hack", N("Cointelegraph")], ["Binance CEO says exchange will not exit Japan", N("Cointelegraph")],
  ["Former FTX exec arrested; Binance not involved", N("Cointelegraph")], ["Bitget announces exit from Japan market rumors are false", O("Bitget")], ["当社の KuCoin 向け送付制限の解除について", J("bitbank")], ["MEXCとの入出金制限を解除しました", J("Zaif")],
  ["Binance Pay now supports transfers to KuCoin users", O("Binance（グローバル）")], ["【定期メンテナンス】全サービス一時停止のお知らせ", J("Coincheck")], ["システムメンテナンスに伴う全サービス停止のお知らせ", J("bitbank")],
  ["Binance Will Suspend All Deposits and Withdrawals During Wallet Maintenance", O("Binance（グローバル）")], ["Bybit x Bitget joint campaign: restrictions apply", O("Bybit")], ["Binance launches new campaign as rivals face sanctions", N("Cointelegraph")]])
  assert.ok(!classify(t, s0) || classify(t, s0).sev < 3, "危ないにしないはず：" + t);
for (const [t, s0, to] of [["株式会社ＤＭＭ Ｂｉｔｃｏｉｎに対する行政処分について", G("金融庁"), "DMM Bitcoin"], ["Bybit hack: $1.5B stolen, ETH price drops 5%", N("The Block"), "Bybit"], ["FTX、出金停止で破綻懸念強まる バイナンスは買収撤回", N("CoinPost"), "FTX"],
  ["Japan's FSA warns Bybit, MEXC, KuCoin over unregistered operations", N("Cointelegraph"), "Bybit"], ["Gate.io users unable to withdraw funds", N("The Block"), "Gate"], ["Bitget Will Stop Providing Services to Users in Japan", O("Bitget")],
  ["HTX Hot Wallet Incident Notice", O("HTX")], ["Binance、MEXCとKuCoinとの取引を停止", N("CoinPost"), "MEXC"], ["MEXC blocks transfers to Binance", N("Cointelegraph"), "Binance（グローバル）"], ["Gate halts withdrawals for users in EU after sanctions", N("Cointelegraph"), "Gate"],
  ["Bybit Will Gradually Restrict Japan-based users", O("Bybit")], ["金融庁、Bybitなど5社のアプリ削除をアップル・グーグルに要請", N("CoinPost"), "Bybit"]]) {
  const c = classify(t, s0); assert.ok(c && c.sev === 3, "危ないで拾うはず：" + t + " " + JSON.stringify(c)); if (to) assert.ok(c.to.includes(to), "相手：" + t);
}
assert.deepEqual(classify("Bybit stolen funds traced to OKX", N("Cointelegraph")).to, ["Bybit"]);
assert.deepEqual(classify("KuCoin banned by EU; Binance cuts off KuCoin", N("Cointelegraph")).to, ["KuCoin"]);
console.log("review3 ok");
// 4回目の審査
for (const [t, s0] of [["Bitget is not leaving Japan, CEO says", N("Cointelegraph")], ["OKX says it was unaffected by the Bybit hack", N("The Block")], ["bitFlyer、流出事件から10年", N("CoinPost")], ["Coincheck hack: 8 years on", N("The Block")],
  ["Arkham: hackers sent stolen funds to eXch and Bybit", N("The Block")], ["SBI VCトレードへの口座移管完了のお知らせ", J("DMM Bitcoin")], ["Hyperliquid rival Aster gets hacked for $5M", N("The Block")]])
  assert.ok(!classify(t, s0) || classify(t, s0).sev < 3, "危ないにしないはず：" + t);
for (const [t, s0] of [["Suspension of Withdrawals for All Users", O("Gate")], ["Temporary Suspension of All Withdrawals", O("MEXC")], ["Announcement on Restricting Services in Japan", O("OKX")], ["Bybit、全サービスを一時停止", N("CoinPost")],
  ["Notice on Suspension of Services in Japan", O("Bybit")], ["India blocks URLs of Binance, KuCoin, OKX", N("Cointelegraph")], ["暗号資産交換業の廃止に関するお知らせ", J("Zaif")], ["Upbit hit with business suspension by FIU", N("The Block")]])
  assert.equal(classify(t, s0)?.sev, 3, "危ないで拾うはず：" + t);
for (const [t, s0] of [["仮想通貨の入出金停止について", J("Zaif")], ["Withdrawals Temporarily Suspended", O("Gate")], ["Philippines SEC orders Binance to exit", N("The Block")], ["SEC sues Binance and CZ over securities violations", N("The Block")]])
  assert.equal(classify(t, s0)?.sev, 3, "危ないで拾うはず：" + t);
assert.deepEqual(classify("DMM Bitcoin、廃業へ　SBI VCトレードに口座移管", N("CoinPost")).to, ["DMM Bitcoin"]);
assert.ok(!classify("Bybit CEO: hack losses fully replenished", N("The Block")));
console.log("review4 ok");
// 2026-12-23 総点検：ほかの取引所の流出のお知らせ・取引を断る相手の一覧を、出した取引所の事故や制裁にしない
{
  const a = classify("Binanceにおける暗号資産の不正流出事案と当社のお客さまの資産管理状況について", J("SBI VCトレード"));
  assert.equal(a.kind, "流出・攻撃"); assert.deepEqual(a.to, ["Binance（グローバル）"]);
  const b = classify("Update to Bybit’s Restricted Counterparty List Following the EU’s 22nd Sanctions Package", O("Bybit"));
  assert.equal(b.kind, "送金の制限"); assert.deepEqual(b.to, []);
  assert.equal(classify("Binance の不正流出を受けた Binance との入出金停止について", J("SBI VCトレード")).kind, "送金の制限");
}
console.log("review 1223 ok");
// 2026-12-29：見逃した2つのお知らせ
{
  const a = classify("MEXCとの暗号資産の入出庫に関する当社の対応について", J("SBI VCトレード"));
  assert.equal(a.sev, 3); assert.equal(a.kind, "送金の制限"); assert.deepEqual(a.to, ["MEXC"]);
  const b = classify("【重要】暗号資産の入出庫制限について", J("OKJ"));
  assert.equal(b.sev, 3); assert.equal(b.kind, "送金の制限"); assert.deepEqual(b.to, []);
  assert.equal(classify("暗号資産の入出庫制限の解除について", J("OKJ")), null);
  assert.ok(!classify("暗号資産の入出庫について", J("OKJ")));
}
console.log("review 1229 ok");
