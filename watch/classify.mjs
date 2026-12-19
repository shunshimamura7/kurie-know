// 見出し1本が「取引所の危ない動き」か（AI を使わない・毎回同じ答え）。2026-12-19 分身
//  sev 3＝危ない（出金・送金の停止や制限・サービス終了・撤退・閉鎖・破綻・流出・制裁・当局の処分や警告）
//  sev 2＝注意（規約・取扱いの変更、送れる宛先の変更、詐欺・なりすましの注意、国の制裁の発表）
//  sev 0＝出さない（銘柄ごとのメンテナンス・アップグレード・上場・キャンペーン・再開・完了 など）
import { exIn } from "./ex.mjs";

const J3 = /(出金|入金|入出金|入出庫|出庫|送付|送金|入出送金|預入|引出|引き出し|送受取|送受金|受取)[^。]{0,14}(停止|制限|中止|停止中|できな|不可|削除|見合わせ|休止|凍結|遅延)|(停止|制限|中止|削除)[^。]{0,6}(出金|入出金|入出庫|送付|送金)|サービス[^。]{0,8}(終了|廃止|停止)|(事業|業務)[^。]{0,6}(終了|撤退|譲渡|停止命令|改善命令)|撤退|閉鎖|破綻|破産|民事再生|会社更生|不正流出|流出|ハッキング|不正アクセス|サイバー攻撃|凍結|制裁|行政処分|業務停止|業務改善|警告|強制決済|移管|日本居住者|日本在住|新規登録[^。]{0,6}停止|取引[^。]{0,4}禁止|取引禁止/;
const J2 = /(送付先|宛先|送金先|通知対象)[^。]{0,16}(追加|変更|削除|見直し|制限)|無登録/;
const E3 = /urg\w* [^.]{0,30}withdraw|stop(s|ped)? serving|\bfrozen\b|\bfreez\w*|transactions? with (certain|kucoin|mexc|htx|garantex)|certain (crypto[- ]?asset )?(service providers|platforms|entities)|\bcut(s|ting)? off\b|special measure|money laundering concern|all deposits|security incident|withdrawals?\b[^.]{0,30}\b(suspend|halt|paus|disabl|restrict|freez|delay)|\b(suspend|halt|paus|freez)\w*\b[^.]{0,20}\bwithdrawals?|transfer restrictions?|restrict\w*\b[^.]{0,30}\b(transfers?|users?|services?|access|jurisdiction|region|countr)|\bsanction|\btransaction ban|\bbann?(ed|s)?\b|\bcease\w*|\bshut(s|ting)? ?down|wind(s|ing)?[- ]down|\bexit(s|ing)?\b[^.]{0,20}\b(market|country|japan|eu|europe|uk|us)\b|terminat\w*\b[^.]{0,20}\bservices?|discontinu\w*\b[^.]{0,20}\bservices?|\bhack(ed|ers?)?\b|\bexploit(ed)?\b|security (incident|breach)|\bbreach\b|\bstolen\b|\bdrain(ed)?\b|insolven|bankrupt|chapter 11|\bfrozen\b|\bjapan(ese)? (users|residents)\b|\bpolice raid|\barrest/i;
const E2 = /\bwarning\b|\bcaution\b|\bphishing\b|\bimpersonat|\bscam\b|terms of (use|service)|user agreement|\bdesignation|\bcyber-related\b|\bvirtual currency\b|\bcrypto\b/i;
// 銘柄ごとの小さな停止（ネットワークの更新・メンテナンス）・よい知らせ・お祭りは出さない
const NOISE = /旧アプリ|アプリ[^。]{0,6}(移行|終了|アップデート)|営業(日|時間|スケジュール)|年末年始|メンテナンス|アップグレード|ハードフォーク|ネットワーク(の)?(更新|移行)|再開|完了|復旧|解除|キャンペーン|プレゼント|上場|取扱開始|取り扱い開始|新規取扱|ステーキング報酬|エアドロップ|maintenance|upgrade|hard ?fork|network|resum|complet|restor|listing|will list|launch|campaign|airdrop|giveaway|reward|competition|promotion|webinar|token sale|spotlight|launchpool|launchpad|megadrop|hodler|\bdelist|will delist|trading pairs?|perpetual|futures will|margin will|convert|earn\b|loan|copy trad|leaderboard|newsletter|weekly|monthly/i;
// 当局の発表のうち暗号資産・取引所に関係する物
const GOV_CRYPTO = /暗号資産|仮想通貨|交換業|電子決済手段|無登録|crypto|virtual (currency|asset)|digital asset|exchange|bitcoin|stablecoin|cyber-related|russia|belarus|sanctions package|package of sanctions/i;
const GOV_SKIP = /fishing|agricultur|budget|climate|summit|meeting|statement by the (president|high representative) on (?!sanction)/i;
// 報道：振り返り・予想・もしもの話は出さない
const NEWS_NOT_NOW = /\?|？|予想|可能性|懸念|振り返|解説|とは|なぜ|why|how to|could|might|would|what if|explain|guide|recap|in review|price|価格|相場|predict|analyst|opinion/i;

/** 見出し1本を見る。src は出所（sources.mjs の1行）。返すのは null か { sev, kind, to } */
export function classify(title, src) {
  const r0 = classify0(title, src);
  // by＝見出しに出てくる「止めた側」の取引所（報道の「ビットバンクは KuCoin との入出金を制限」の bitbank）
  const r = r0 && { ...r0, by: exIn(title).filter((n) => n !== src.ex && !(r0.to || []).includes(n)) };
  // 個人情報・メールの流出（お金ではない）は「注意」の札に下げる
  // 案・提案の段階（まだ決まっていない制裁・指定）は「注意」に下げる。決まった時に改めて危ないで出る
  if (r && r.sev >= 3 && /\bpropos(al|ed)\b|提案|案を公表|検討/i.test(String(title)) && !/impos(e|ition)|adopt|final rule|発動|決定/i.test(String(title))) return { ...r, sev: 2 };
  if (r && r.kind === "流出・攻撃" && /個人情報|顧客情報|メール|委託先|personal (data|information)|customer data|vendor|third[- ]party|ファミマ/i.test(String(title))) return { ...r, sev: 2, kind: "情報の流出" };
  return r;
}
function classify0(title, src) {
  const t = String(title || "").replace(/\s+/g, " ").trim();
  if (!t) return null;
  if (/よくある(ご)?質問|よくある間違い|したい$|ですか[？?]?$|方法$|成年年齢|加盟店|パスキー|二段階|二要素|BIMI|DMARC|同意(期限|の(お願い|ご案内))|再同意|口座の譲渡|譲渡・貸与|iOS|Android|外国為替|FX|不審な電話|偽アカウント|フィッシング|なりすまし|装った|騙る|詐欺|phishing|impersonat|\bscam|本人確認(方法|書類)|ビットレ君|税法上の居住地国|取引残高報告書|確定申告|源泉|年末年始|営業日|他社|報道を受けて|お問い合わせについて/i.test(t)) return null;
  if (/not a hack|no (funds|assets) (were )?(lost|affected)|影響(は)?(ない|ありません|なし)|被害(は)?(ない|ありません|なし)|withdraw(n|al of)( the)? (proposal|rule)|rescind|撤回/i.test(t)) return null;
  if (/cease(d|s)? support for (deposits|withdrawals)|selected networks|via \w+ (mainnet|network)|旧アプリ|アプリ[^。]{0,6}(移行|終了|アップデート)|年末年始|営業スケジュール/i.test(t)) return null;
  // 銘柄ごとの話（取扱廃止・送付の一時停止・ネットワーク）は取引所の危なさではないので出さない。制裁・流出・撤退・破綻などは別
  const COIN = /（[A-Z0-9]{2,10}）|\([A-Z0-9]{2,10}\)|[A-Z0-9]{2,10}・[A-Z0-9]{2,10}|ネットワーク|チェーン|\b(chain|network|token|deposits? of|withdrawals? of)\b|取扱[いい]?[^。]{0,4}(廃止|終了)|上場廃止|delist/i;
  const BIGWORD = /制裁|撤退|閉鎖|破綻|破産|流出|ハッキング|不正アクセス|日本居住者|日本在住|行政処分|業務停止|業務改善|sanction|transaction ban|cease|shut ?down|wind[- ]down|exit|insolven|bankrupt|hack|exploit|breach|japan/i;
  if (src.kind !== "news" && src.kind !== "gov" && COIN.test(t) && !BIGWORD.test(t)) return null;
  const names = exIn(t);
  const others = names.filter((n) => n !== src.ex);
  const strongOther = others.length > 0;
  const j3 = J3.test(t), e3 = E3.test(t), j2 = J2.test(t), e2 = E2.test(t);
  const noise = NOISE.test(t) && !/一部停止|停止中|引き続き|再停止|改めて停止|また停止/.test(t);
  if (src.kind === "news") {
    if (!names.length || NEWS_NOT_NOW.test(t)) return null;
    if (!(j3 || e3)) return null;
    if (noise && !/制裁|sanction|ban\b|撤退|破綻|bankrupt|hack|ハッキング|流出/i.test(t)) return null;
    return { sev: 3, kind: kindOf(t), to: targets(t, names) };
  }
  if (src.kind === "gov") {
    if ((!GOV_CRYPTO.test(t) && !names.length) || GOV_SKIP.test(t)) return null;
    if (!names.length && !/制裁|sanction|警告|無登録|行政処分|transaction ban|mixing|ミキシング/i.test(t)) return null; // 取引所の名前の無い一般の規則（ステーブルコインの決まり など）は出さない
    const sev = /制裁|sanction|行政処分|業務停止|警告|無登録|designation|cyber-related|special measure|money laundering concern/i.test(t) ? (names.length || /暗号資産|仮想通貨|crypto|virtual/i.test(t) ? 3 : 2) : 2;
    return { sev, kind: kindOf(t), to: names };
  }
  // 取引所の公式
  if (strongOther && !/移管|サービス[^。]{0,8}終了|撤退|閉鎖|日本居住者|wind[- ]down|cease operations/i.test(t) && (j3 || e3 || /ご注意|注意|制限|停止|削除|できなく|restrict|suspend|sanction|transfer/i.test(t)))
    return { sev: 3, kind: "送金の制限", to: others };
  if (j3 || e3) {
    // 銘柄・チェーンだけの停止（「BTC の入出金停止（アップグレード）」）は出さない。取引所ぜんぶ・制裁・撤退・終了などは出す
    const big = /制裁|撤退|閉鎖|破綻|破産|流出|ハッキング|不正アクセス|(全|すべての|全て)の?サービス|事業|日本居住者|日本在住|行政処分|業務停止|業務改善|警告|強制決済|(口座|資産)[^。]{0,8}移管|すべて|全て|全銘柄|sanction|ban\b|banned|cease|shut ?down|wind[- ]down|exit|terminat|discontinu|hack|exploit|breach|stolen|insolven|bankrupt|japan|all (deposits|withdrawals|services)|transactions? with|certain (crypto[- ]?asset )?(service providers|platforms|entities)|cut(s|ting)? off|special measure|security incident|jurisdiction|region|countr|transaction ban|transfer restriction/i.test(t);
    const own = names.includes(src.ex) || /当社|弊社/.test(t);
    const big2 = big || (own && /サービス[^。]{0,6}(終了|廃止)|移管|事業譲渡/.test(t));
    if (noise && !big2) return null;
    const tn = t.replace(/[A-Za-z.]*(bitflyer|coincheck|bitbank|bitpoint|binance|kucoin|mexc|bybit|bitget|okx|okj|htx|zaif|gmo|sbi|vc|bittrade|crypto\.com|eu|us|uk)[A-Za-z.]*/gi, " ");
    if (!big2 && /[A-Z]{2,8}\b|（[A-Z]{2,8}）|\([A-Z]{2,8}\)/.test(tn) && !/\b(BTC|ETH|JPY|EU|US|UK|AML|KYC|API|USDT|USDC)\b/.test(tn)) return null; // 銘柄名だけの停止
    const caution = (/ご注意|注意喚起|にご注意|お気をつけ|beware/i.test(t) && !/発生|被害|流出しました|判明/.test(t)) || /他社|報道を受けて|お問い合わせについて|を装った|なりすまし/.test(t);
    return { sev: big2 && !caution ? 3 : 2, kind: caution ? "詐欺の注意" : kindOf(t), to: others };
  }
  if (j2 || (src.kind === "os" && e2 && /japan|jurisdiction|restricted (region|countr)/i.test(t))) {
    if (noise) return null;
    return { sev: 2, kind: kindOf(t), to: others };
  }
  return null;
}

export function kindOf(t) {
  if (/制裁|sanction|transaction ban|designation|cyber-related|special measure|money laundering concern/i.test(t)) return "制裁・当局の指定";
  if (/流出|ハッキング|不正アクセス|サイバー攻撃|hack|exploit|breach|stolen|drain|security incident/i.test(t)) return "流出・攻撃";
  if (/transactions? with|certain (crypto|service)|cut(s|ting)? off|との[^。]{0,10}(入出金|送金|送付|取引)/i.test(t)) return "送金の制限";
  if (/破綻|破産|民事再生|会社更生|insolven|bankrupt|chapter 11/i.test(t)) return "破綻";
  if (/撤退|閉鎖|サービス[^。]{0,8}(終了|廃止)|事業[^。]{0,6}(終了|撤退|譲渡)|移管|日本居住者|日本在住|cease|shut ?down|wind[- ]down|exit|terminat|discontinu|japan(ese)? (users|residents)/i.test(t)) return "撤退・終了";
  if (/行政処分|業務停止|業務改善|警告|無登録|warning|police|arrest/i.test(t)) return "当局の処分・警告";
  if (/((出金|入金|入出金|入出庫|出庫|送付|送金)[^。]{0,14}(停止|制限|見合わせ|できな|不可|中止))|(withdraw|transfer|deposit)\w*[^.]{0,20}(suspend|halt|paus|restrict)|(suspend|halt|paus|restrict)\w*[^.]{0,20}(withdraw|transfer|deposit)/i.test(t)) return "出金・送金の停止";
  if (/詐欺|なりすまし|偽サイト|フィッシング|phishing|impersonat|scam/i.test(t)) return "詐欺の注意";
  if (/規約|約款|terms/i.test(t)) return "規約の変更";
  return "注意";
}

/** 報道の見出しの「制限した側」を外す（「Binance restricts KuCoin…」の Binance、「bitbank が KuCoin との…」の bitbank） */
export function targets(t, names) {
  const w = t.match(/([^、。｜|\s]{1,30})(との|への|に対する|向け)/);
  if (w) { const tg = exIn(w[1]); if (tg.length) return tg; }
  const m = t.match(/^(.*?)(\b(restricts?|suspends?|bans?|halts?|cuts? off|blocks?|freezes?|delists?|stops?)\b|が[^。]{0,20}(制限|停止|禁止|止め))/i);
  if (!m) return names;
  const actors = exIn(m[1]);
  const rest = names.filter((n) => !actors.includes(n));
  return rest.length ? rest : names;
}
