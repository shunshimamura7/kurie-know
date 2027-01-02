// 見出し1本が「取引所の危ない動き」か（AI を使わない・毎回同じ答え）。2026-12-19 分身
//  sev 3＝危ない（出金・送金の停止や制限・サービス終了・撤退・閉鎖・破綻・流出・制裁・当局の処分や警告）
//  sev 2＝注意（規約・取扱いの変更、送れる宛先の変更、詐欺・なりすましの注意、国の制裁の発表）
//  sev 0＝出さない（銘柄ごとのメンテナンス・アップグレード・上場・キャンペーン・再開・完了 など）
import { exIn } from "./ex.mjs";

const J3 = /アプリ[^。]{0,10}削除|app ?store[^。]{0,20}削除|(全|すべての|全て)の?サービス[^。]{0,6}(一時)?停止|交換業[^。]{0,4}廃止|大規模(な)?障害|取引できず|システム障害|との(取引|送金|入出金|送付)[^。]{0,8}(停止|制限|禁止|中止)|新規(口座開設|登録)[^。]{0,8}(停止|中止)|アプリ[^。]{0,6}削除[^。]{0,20}要請|廃業|(出金|入金|入出金|入出庫|出庫|送付|送金|入出送金|預入|引出|引き出し|送受取|送受金|受取)[^。]{0,14}(停止|制限|中止|停止中|できな|不可|削除|見合わせ|休止|凍結|遅延)|(停止|制限|中止|削除)[^。]{0,6}(出金|入出金|入出庫|送付|送金)|サービス[^。]{0,8}(終了|廃止|停止)|(事業|業務)[^。]{0,6}(終了|撤退|譲渡|停止命令|改善命令)|撤退|閉鎖|破綻|破産|民事再生|会社更生|不正流出|流出|ハッキング|不正アクセス|サイバー攻撃|凍結|制裁|行政処分|業務停止|業務改善|警告|強制決済|移管|日本居住者|日本在住|新規登録[^。]{0,6}停止|取引[^。]{0,4}禁止|取引禁止/;
const J2 = /(送付先|宛先|送金先|通知対象)[^。]{0,16}(追加|変更|削除|見直し|制限)|無登録/;
const E3 = /\bfined\b|罰金|制裁金|\b(exits?|exiting|to exit|leaves|leaving|to leave|pulls? out of|pulling out of|withdraws? from|withdrawing from) (the )?(\w+ )?(market|country|countries|canada|singapore|australia|uk|u\.k\.|us|u\.s\.|eu|europe|japan|india|netherlands|germany|france|korea|south korea|hong kong|thailand|philippines|nigeria|ontario|new york|turkey|russia|brazil|indonesia|vietnam|malaysia|taiwan|china|dubai|uae)\b|withdrawals? (are )?(stuck|delayed)|locked out|suspends? \S+ (operator|operations|license)|(sec|doj|cftc|fca|regulators?|prosecutors?|government)\b[^.]{0,10}\b(sues|charges|indicts)\b|orders? \S+ to (exit|leave|cease|stop)|ordered to (exit|leave|cease|stop|shut)|(sec|regulator|authorit\w*|government|ministry)\b[^.]{0,15}\bblock|^(important( notice)?:? )?(temporary )?suspension of (all )?(deposits|withdrawals)|withdrawals? (temporarily )?(suspended|paused)|block\w*[^.]{0,40}\b(websites?|urls?|domains?)\b|suspension of services|\bleav(e|es|ing) (the )?(us|u\.s\.|japan|eu|uk|market)\b|\bsuspension of\b[^.]{0,30}withdraw|withdraw\w*[^.]{0,20}\bsuspension|business suspension|suspend new (customers|users|registrations)|restrict\w* services? in japan|\boutage\b|\bEU\b[^.]{0,20}(decision|ban)|remov\w* [^.]{0,40}\bapps?\b|block\w* access|\bdetain\w*|\barrest\w* [^.]{0,20}execut|(hot wallet|wallet) incident|\bwarn(s|ed)?\b|unable to withdraw|delay\w* (in )?withdrawals?|halt\w* new (registrations?|sign-?ups?|users)|business improvement order|stop(s|ped)? providing|(hot wallet|security|wallet) incident|all networks|\bblock(s|ed|ing)? (transfers?|withdrawals?|deposits?)|urg\w* [^.]{0,30}withdraw|stop(s|ped)? serving|\bfrozen\b|\bfreez\w*|transactions? with (certain|kucoin|mexc|htx|garantex)|certain (crypto[- ]?asset )?(service providers|platforms|entities)|\bcut(s|ting)? off\b|special measure|money laundering concern|all deposits|security incident|withdrawals?\b[^.]{0,30}\b(suspend|halt|paus|disabl|restrict|freez|delay)|\b(suspend|halt|paus|freez)\w*\b[^.]{0,20}\bwithdrawals?|transfer restrictions?|restrict\w*\b[^.]{0,30}\b(transfers?|users?|services?|access|jurisdiction|region|countr)|\bsanction|\btransaction ban|\bbann?(ed|s)?\b|\bcease\w*|\bshut(s|ting)? ?down|wind(s|ing)?[- ]down|\bexit(s|ing)?\b[^.]{0,20}\b(market|country|japan|eu|europe|uk|us)\b|terminat\w*\b[^.]{0,20}\bservices?|discontinu\w*\b[^.]{0,20}\bservices?|\bhack(ed|ers?)?\b|\bexploit(ed)?\b|security (incident|breach)|\bbreach\b|\bstolen\b|\bdrain(ed)?\b|insolven|bankrupt|chapter 11|\bfrozen\b|\bjapan(ese|-based)? (users|residents)|日本(の|在住の)?(ユーザー|利用者)|廃業\b|\bpolice raid|\barrest/i;
const E2 = /\bwarning\b|\bcaution\b|\bphishing\b|\bimpersonat|\bscam\b|terms of (use|service)|user agreement|\bdesignation|\bcyber-related\b|\bvirtual currency\b|\bcrypto\b/i;
// 銘柄ごとの小さな停止（ネットワークの更新・メンテナンス）・よい知らせ・お祭りは出さない
const NOISE = /旧アプリ|アプリ[^。]{0,6}(移行|終了|アップデート)|営業(日|時間|スケジュール)|年末年始|メンテナンス|アップグレード|ハードフォーク|ネットワーク(の)?(更新|移行)|再開|完了|復旧|解除|キャンペーン|プレゼント|上場|取扱開始|取り扱い開始|新規取扱|ステーキング報酬|エアドロップ|maintenance|upgrade|hard ?fork|network|resum|complet|restor|listing|will list|launch|campaign|airdrop|giveaway|reward|competition|promotion|webinar|token sale|spotlight|launchpool|launchpad|megadrop|hodler|\bdelist|will delist|trading pairs?|perpetual|futures will|margin will|convert|earn\b|loan|copy trad|leaderboard|newsletter|weekly|monthly/i;
// 当局の発表のうち暗号資産・取引所に関係する物
const GOV_CRYPTO = /暗号資産|仮想通貨|交換業|電子決済手段|無登録|crypto|virtual (currency|asset)|digital asset|exchange|bitcoin|stablecoin|cyber-related|russia|belarus|sanctions package|package of sanctions/i;
const GOV_SKIP = /fishing|agricultur|budget|climate|summit|meeting|statement by the (president|high representative) on (?!sanction)/i;
// 報道：振り返り・予想・もしもの話は出さない
const NEWS_NOT_NOW = /\?|？|予想|振り返|解説|とは|なぜ|why|how to|what if|explain|guide|recap|in review|predict|opinion/i;
// 「価格」「懸念」「could」などは、ハッキング・破綻・出金停止の様な強い言葉があれば捨てない
const NEWS_SOFT = /可能性|懸念|could|might|would|price|価格|相場|analyst/i;
const STRONG = /hack|exploit|stolen|drain|流出|ハッキング|不正アクセス|破綻|破産|insolven|bankrupt|出金[^。]{0,6}停止|halt\w* withdrawals|withdrawals? (halted|suspended|frozen)|unable to withdraw/i;
// 統計・年のまとめ・記念日（1つの事件の今の話ではない）
const STATS = /\btops? \$|\$[\d.,]+ ?(b|m|bn|billion|million)\b[^.]{0,30}\bin 20\d\d|anniversary|years? (later|after|ago)|accounts? for|\bin 20\d\d\b|20\d\d年(の|に|上半期|下半期)|上半期|下半期|年間|統計|過去最高|累計|ランキング|まとめ|総額|から\d+年|\d+ years? on|周年/i;
// 解除・再開・まだ使える（よい知らせ）。ただし「一部停止」「引き続き停止」は残す
const RELEASE = /(制限|停止|凍結)[^。]{0,10}解除|解除(しました|のお知らせ|について)|再開済|復旧済|解消済|再開(しました|のお知らせ|について|へ)|\bresum(e|es|ed|ing)\b|\blift(s|ed|ing)?\b[^.]{0,30}\b(restriction|ban|suspension|freeze)|replenish\w*|reimburs\w*|補填|補償(を|は)?(完了|開始|について)|now supports?|can still|again available|restored|(移管|移行)[^。]{0,4}完了|completed? (the )?(migration|transfer)/i;
// 否定（関わっていない・撤退しない・うわさは誤り）
const NEGATE = /\bnot (leaving|exiting|quitting|closing)\b|\bisn'?t (leaving|exiting)\b|not affected|was not (hit|hacked|affected)|wasn'?t (hit|hacked|affected)|影響を受けていない|recover(ed|s)? from|not involved|no involvement|unaffected|will not|won't|not (exit|leave|shut|halt|suspend)|rumou?rs?\b[^.]{0,30}\b(false|untrue|denied)|false rumou?rs?|\bdenies\b|\bdeny\b|デマ|否定|事実無根|関与(していない|なし)|撤退(しない|せず)/i;
// 定期のメンテナンス（全サービスでも、いつもの事）
const MAINT = /メンテナンス|maintenance|定期(点検|保守)|system upgrade|システム(更新|移行)/i;
// 一部の製品だけの終了（NFT・カード・決済・コピー取引など）は取引所の撤退ではない
const PRODUCT = /\bNFT\b|マーケットプレイス|marketplace|\bcard\b|カード|\b(binance|crypto\.com|bybit|okx|kucoin|bitget|mexc) pay\b|\bpay (card|app)\b|launchpad|launchpool|\bearn\b|staking|ステーキング|copy trad|コピートレード|wallet app|ウォレットアプリ|\bAPI\b|アプリ版|web3 wallet|\bP2P\b|サブアカウント|sub-?account/i;
// 関わっただけの取引所（資金の流れ先・凍結に協力・捜査に協力）
const PERIPH = /\bmov(es|ing)\b[^.]{0,30}\b(to|through|via)\b|(stolen|launder\w*|drain\w*)[^.]{0,40}\b(through|via|routed)\b|routed (through|via)|\bsent\b[^.]{0,30}\b(to|through|via)\b|\bmoved\b[^.]{0,30}\b(to|through|via)\b|launder\w* (through|via)|traced to|(funds?|assets?) (moved|sent|flowed) (to|through)|freez\w*[^.]{0,40}(linked|tied|connected|related) to|\bhelps?\b|\bassist\w*|\bcooperat\w*|資金洗浄|に送られ|に移され|凍結に協力|捜査に協力|協力して/i;

// 報道の読み物（使い方・入金方法・対処法・評判の紹介）は、今起きた停止ではない（2027-01-02：「Bitget入金方法｜…入金できない時の対処法も紹介」が Bitget の「出金・送金の停止」になっていた）
const HOWTO = /(入金|出金|入出金|送金|送付|登録|口座開設|本人確認|取引)(の)?(方法|手順|やり方|仕方)|対処法|使い方|始め方|評判|口コミ|(手数料|メリット|特徴)[^。]{0,12}(紹介|比較)|how[- ]to\b|\b(tutorial|step[- ]by[- ]step)\b/i;

/** 見出し1本を見る。src は出所（sources.mjs の1行）。返すのは null か { sev, kind, to } */
export function classify(title, src) {
  const t = String(title || "").normalize("NFKC").replace(/\s+/g, " ").trim();
  if (!t) return null;
  if (NEGATE.test(t)) return null;
  if (RELEASE.test(t) && !/一部停止|停止中|引き続き|再停止|改めて停止|また停止|一部(サービス)?の?(停止|制限)/.test(t)) return null;
  if (src.kind === "news" && STATS.test(t)) return null;
  if (src.kind === "news" && HOWTO.test(t) && !/流出|ハッキング|不正アクセス|破綻|破産|撤退|制裁|hack|exploit|stolen|insolven|bankrupt|sanction/i.test(t)) return null;
  if (src.kind === "news" && PERIPH.test(t) && !/制裁|sanction|ban\b|撤退|破綻|bankrupt/i.test(t)) {
    // 「Hacker … launders through Binance」「Bybit stolen funds traced to OKX」：流れ先の取引所は対象から外す
    const m = t.match(PERIPH);
    const after = exIn(t.slice(m.index));
    const before = exIn(t.slice(0, m.index));
    if (/freez|help|assist|cooperat|協力/i.test(m[0]) || !before.length) return null;
    const r0 = classify0(t, src);
    if (!r0) return null;
    const to = (r0.to || []).filter((n) => !after.includes(n) || before.includes(n));
    return to.length ? { ...r0, to, by: [] } : null;
  }
  const r0 = classify0(t, src);
  if (!r0) return null;
  // by＝見出しに出てくる「止めた側」の取引所（報道の「ビットバンクは KuCoin との入出金を制限」の bitbank）
  let r = { ...r0, by: exIn(t).filter((n) => n !== src.ex && !(r0.to || []).includes(n)) };
  const bigNow = /制裁|sanction|transaction ban|hack|exploit|stolen|流出|ハッキング|不正アクセス|破綻|破産|insolven|bankrupt|撤退|日本居住者|japan/i.test(t);
  // システムの障害（流出・停止の言葉が無い物）は「注意」
  if (/障害|outage|取引できず/i.test(t) && !STRONG.test(t) && !/出金|送金|withdraw/i.test(t)) r = { ...r, sev: 2, kind: "システム障害" };
  // 「Hyperliquid rival Aster gets hacked」：rival の前の名前は比べに出ただけ
  const rv = t.match(/(\S+)\s+rivals?\b/i);
  if (rv) { const nn = exIn(rv[1]); const to = (r.to || []).filter((n) => !nn.includes(n)); if (!to.length && (r.to || []).length) return null; r = { ...r, to }; }
  // 「SBI VCトレードに口座移管」の移管先は受け入れた側。相手から外す。「〜からの口座移管」（受け入れ側の知らせ）は注意
  const mv = t.match(/([^、。]{1,24}?)(に|へ)(の)?(口座|顧客口座|資産)?(の)?移管/);
  if (mv) { const dst = exIn(mv[1]); const to = (r.to || []).filter((n) => !dst.includes(n)); r = { ...r, to, by: (r.by || []).filter((n) => !dst.includes(n)) }; }
  if (/からの(口座|顧客口座)?移管/.test(t) && src.kind !== "news") r = { ...r, sev: Math.min(r.sev, 2) };
  // 破綻した会社の財産の配り（FTX の配当など）は後始末の話
  if (/\bestate\b|distribution|creditors?|管財|配当|弁済/i.test(t) && r.kind !== "破綻") return null;
  // 「注意」の種類（中身の分からない物）は危ないにしない
  if (r.sev >= 3 && r.kind === "注意") r = { ...r, sev: 2 };
  // ほかの取引所の話のついで・キャンペーン（「rivals face sanctions」「joint campaign: restrictions apply」）
  if (/\b(rivals?|competitors?)\b|campaign|キャンペーン|promotion|\bjoint\b/i.test(t) && !/hack|流出|破綻|bankrupt/i.test(t)) return null;
  // 定期のメンテナンスは出さない（制裁・流出・撤退などは別）
  if (MAINT.test(t) && !bigNow) return null;
  // NFT・カードなど一部の製品だけの終了は「注意」
  if (r.sev >= 3 && r.kind === "撤退・終了" && PRODUCT.test(t) && !/全(サービス|事業)|all services|日本居住者|japan/i.test(t)) r = { ...r, sev: 2, kind: "一部サービスの終了" };
  // 案・提案の段階（まだ決まっていない制裁・指定）は「注意」に下げる。決まった時に改めて危ないで出る
  if (r.sev >= 3 && /\bpropos(al|ed|es)\b|提案|案を公表|検討/i.test(t) && !/impos(e|ition)|adopt|final rule|発動|決定/i.test(t)) r = { ...r, sev: 2 };
  // 個人情報・メールの流出（お金ではない）は「注意」の札に下げる
  if (r.kind === "流出・攻撃" && /個人情報|顧客情報|メール|委託先|personal (data|information)|customer (data|info\w*)|data breach|vendor|third[- ]party|ファミマ/i.test(t)) r = { ...r, sev: 2, kind: "情報の流出" };
  return r;
}
function classify0(t, src) {
  // 他社への送付の制限（相手の名前なし）は「注意」で出す
  if (/他社[^。]{0,10}(への|との)[^。]{0,10}(送付|送金|入出金|出金)[^。]{0,10}(制限|停止)/.test(t) && !/装|なりすまし|詐欺/.test(t)) return { sev: 2, kind: "送金の制限", to: [] };
  if (!(src.kind === "news" && STRONG.test(t) && !/ご注意|注意喚起|beware/i.test(t)) && /よくある(ご)?質問|よくある間違い|したい$|ですか[？?]?$|方法$|成年年齢|加盟店|パスキー|二段階|二要素|BIMI|DMARC|同意(期限|の(お願い|ご案内))|再同意|口座の譲渡|譲渡・貸与|iOS|Android|外国為替|FX|不審な電話|偽アカウント|フィッシング|なりすまし|装った|騙る|詐欺|phishing|impersonat|\bscam|本人確認(方法|書類)|ビットレ君|税法上の居住地国|取引残高報告書|確定申告|源泉|年末年始|営業日|他社|報道を受けて|お問い合わせについて/i.test(t)) return null;
  if (/not a hack|no (funds|assets) (were )?(lost|affected)|影響(は)?(ない|ありません|なし)|被害(は)?(ない|ありません|なし)|withdraw(n|al of)( the)? (proposal|rule)/i.test(t)) return null;
  if (/rescind|撤回/i.test(t) && !STRONG.test(t)) return null;
  if (/cease(d|s)? support for (deposits|withdrawals)|selected networks|via \w+ (mainnet|network)|旧アプリ|アプリ[^。]{0,6}(移行|終了|アップデート)|年末年始|年末(年始)?の|営業スケジュール/i.test(t)) return null;
  // 銘柄ごとの話（取扱廃止・送付の一時停止・ネットワーク）は取引所の危なさではないので出さない。制裁・流出・撤退・破綻などは別
  const COIN = /（[A-Z0-9]{2,10}）|\([A-Z0-9]{2,10}\)|[A-Z0-9]{2,10}・[A-Z0-9]{2,10}|ネットワーク|チェーン|\b(chain|network|token|deposits? of|withdrawals? of)\b|取扱[いい]?[^。]{0,4}(廃止|終了)|上場廃止|delist/i;
  const BIGWORD = /all networks|全ネットワーク|制裁|撤退|閉鎖|破綻|破産|流出|ハッキング|不正アクセス|日本居住者|日本在住|行政処分|業務停止|業務改善|sanction|transaction ban|cease|shut ?down|wind[- ]down|exit|insolven|bankrupt|hack|exploit|breach|japan/i;
  if (src.kind !== "news" && src.kind !== "gov" && COIN.test(t) && !BIGWORD.test(t)) return null;
  const names = exIn(t);
  const others = names.filter((n) => n !== src.ex);
  const strongOther = others.length > 0;
  const j3 = J3.test(t), e3 = E3.test(t), j2 = J2.test(t), e2 = E2.test(t);
  const noise = NOISE.test(t) && !/一部停止|停止中|引き続き|再停止|改めて停止|また停止/.test(t);
  if (src.kind === "news") {
    if (!names.length || NEWS_NOT_NOW.test(t) || (NEWS_SOFT.test(t) && !STRONG.test(t))) return null;
    if (!(j3 || e3)) return null;
    if (noise && !/制裁|sanction|ban\b|撤退|破綻|bankrupt|hack|ハッキング|流出/i.test(t)) return null;
    return { sev: 3, kind: kindOf(t), to: targets(t, names) };
  }
  if (src.kind === "gov") {
    if ((!GOV_CRYPTO.test(t) && !names.length) || GOV_SKIP.test(t)) return null;
    if (!names.length && !/制裁|sanction|警告|無登録|行政処分|transaction ban|mixing|ミキシング|special measure/i.test(t)) return null; // 取引所の名前の無い一般の規則（ステーブルコインの決まり など）は出さない
    const sev = /制裁|sanction|行政処分|業務停止|業務改善命令|business improvement order|警告|無登録|designation|cyber-related|special measure|money laundering concern/i.test(t) ? (names.length || /暗号資産|仮想通貨|crypto|virtual/i.test(t) ? 3 : 2) : 2;
    return { sev, kind: kindOf(t), to: names };
  }
  // 取引所の公式
  // 「取引を断る相手の一覧を更新」（Bybit's Restricted Counterparty List）は、出した取引所が制裁を受けた話ではなく、ほかとの送金を止めた話（2026-12-23 Bybit を「EU の制裁」と出していた）
  if (/restricted counterpart(y|ies)/i.test(t)) return { sev: 3, kind: "送金の制限", to: others };
  // ほかの取引所で起きた流出のお知らせ（「Binance における不正流出事案と当社の資産管理状況」）は、送金を止めた話ではない（2026-12-23 SBI VCトレードを「Binance との送金を止めた」と出していた）
  if (strongOther && /流出|ハッキング|不正アクセス|hack|exploit|breach/i.test(t) && !/入出金|入出庫|出金|入金|出庫|入庫|送付|送金|受取|取引を?(制限|停止)|transfer|withdraw|deposit|transaction/i.test(t))
    return { sev: 3, kind: "流出・攻撃", to: others };
  // 「MEXCとの暗号資産の入出庫に関する当社の対応について」（SBI VCトレード 12/25）：制限・停止の言葉が見出しに無くても、相手を名指しした送金の対応は制限の知らせ
  if (strongOther && src.kind === "jp" && /との[^。]{0,10}(入出金|入出庫|送付|送金|取引)[^。]{0,8}(当社の対応|対応方針)/.test(t)) return { sev: 3, kind: "送金の制限", to: others };
  // 「暗号資産の入出庫制限について」（OKJ 12/23）：相手の名前は本文にだけある。危ないで拾い、名前は本文から読む（sources の detail）
  if (!strongOther && src.kind === "jp" && /(暗号資産|仮想通貨)の(入出金|入出庫)(の)?制限(に関する|について|の?お知らせ)/.test(t)) return { sev: 3, kind: "送金の制限", to: [] };
  if (strongOther && !/移管|サービス[^。]{0,8}終了|撤退|閉鎖|日本居住者|wind[- ]down|cease operations/i.test(t) && (j3 || e3 || /ご注意|注意|制限|停止|削除|できなく|restrict|suspend|sanction|transfer/i.test(t)))
    return { sev: 3, kind: "送金の制限", to: others };
  if (j3 || e3) {
    // 銘柄・チェーンだけの停止（「BTC の入出金停止（アップグレード）」）は出さない。取引所ぜんぶ・制裁・撤退・終了などは出す
    const big = /(暗号資産|仮想通貨|全取扱|全銘柄)[^。]{0,12}(入出金|入出庫|出庫|送付|出金|預入)[^。]{0,8}停止|^(important( notice)?:? )?(temporary )?suspension of (all )?(deposits|withdrawals)|withdrawals? (temporarily )?(suspended|paused)|交換業[^。]{0,4}廃止|suspension of services|suspension of (all )?withdrawals|\bEU\b[^.]{0,20}(decision|ban)|japan-based|hot wallet|wallet incident|all networks|廃業|制裁|撤退|閉鎖|破綻|破産|流出|ハッキング|不正アクセス|(全|すべての|全て)の?サービス|事業|日本居住者|日本在住|行政処分|業務停止|業務改善|警告|強制決済|(口座|資産)[^。]{0,8}移管|すべて|全て|全銘柄|sanction|ban\b|banned|cease|shut ?down|wind[- ]down|exit|terminat|discontinu|hack|exploit|breach|stolen|insolven|bankrupt|japan|all (deposits|withdrawals|services)|transactions? with|certain (crypto[- ]?asset )?(service providers|platforms|entities)|cut(s|ting)? off|special measure|security incident|jurisdiction|region|countr|transaction ban|transfer restriction/i.test(t);
    const own = names.includes(src.ex) || /当社|弊社/.test(t);
    const big2 = big || (own && /サービス[^。]{0,6}(終了|廃止)|移管|事業譲渡/.test(t));
    if (noise && !big2) return null;
    const tn = t.replace(/[A-Za-z.]*(bitflyer|coincheck|bitbank|bitpoint|binance|kucoin|mexc|bybit|bitget|okx|okj|htx|zaif|gmo|sbi|vc|bittrade|crypto\.com|eu|us|uk)[A-Za-z.]*/gi, " ");
    if (!big2 && /[A-Z]{2,8}\b|（[A-Z]{2,8}）|\([A-Z]{2,8}\)/.test(tn) && !/\b(BTC|ETH|JPY|EU|US|UK|AML|KYC|API|USDT|USDC)\b/.test(tn)) return null; // 銘柄名だけの停止
    const caution = (/ご注意|注意喚起|にご注意|お気をつけ|beware/i.test(t) && !/発生|被害|流出しました|判明/.test(t)) || /他社|報道を受けて|お問い合わせについて|を装った|なりすまし/.test(t);
    return { sev: big2 && !caution ? 3 : 2, kind: caution ? "詐欺の注意" : kindOf(t), to: others };
  }
  if (src.kind === "os" && /users? in japan|japan(ese|-based)? (users|residents)|日本(の|在住)/i.test(t) && /important|update|notice|announcement|お知らせ/i.test(t)) return { sev: 2, kind: "日本の利用者への告知", to: others };
  if (j2 || (src.kind === "os" && e2 && /japan|jurisdiction|restricted (region|countr)/i.test(t))) {
    if (noise) return null;
    return { sev: 2, kind: kindOf(t), to: others };
  }
  return null;
}

export function kindOf(t) {
  if (/\bEU\b[^.]{0,20}(decision|ban)|制裁|sanction|transaction ban|designation|cyber-related|special measure|money laundering concern/i.test(t)) return "制裁・当局の指定";
  if (/流出|ハッキング|不正アクセス|サイバー攻撃|hack|exploit|breach|stolen|drain|(security|wallet) incident/i.test(t)) return "流出・攻撃";
  if (/transactions? with|certain (crypto|service)|cut(s|ting)? off|との[^。]{0,10}(入出金|送金|送付|取引|送受取|受取|出金|入金|出庫|入庫)/i.test(t)) return "送金の制限";
  if (/破綻|破産|民事再生|会社更生|insolven|bankrupt|chapter 11/i.test(t)) return "破綻";
  if (/\b(exits?|exiting|to exit|leaves|leaving|to leave|pulls? out of|pulling out of|withdraws? from|withdrawing from) (the )?(\w+ )?(market|country|countries|canada|singapore|australia|uk|u\.k\.|us|u\.s\.|eu|europe|japan|india|netherlands|germany|france|korea|south korea|hong kong|thailand|philippines|nigeria|ontario|new york|turkey|russia|brazil|indonesia|vietnam|malaysia|taiwan|china|dubai|uae)\b|\bleav(e|es|ing) (the )?(us|u\.s\.|japan|eu|uk|market)\b|suspension of services|廃業|urg\w* [^.]{0,30}withdraw|出金[^。]{0,4}(お願い|呼びかけ)|halt\w* new (registrations?|sign-?ups?|users)|stop(s|ped)? providing|stop(s|ped)? serving|新規(口座開設|登録)[^。]{0,8}(停止|中止)|撤退|閉鎖|サービス[^。]{0,8}(終了|廃止)|事業[^。]{0,6}(終了|撤退|譲渡)|移管|日本居住者|日本在住|cease|shut ?down|wind[- ]down|exit|terminat|discontinu|japan(ese|-based)? (users|residents)|users? in japan|services? in japan|交換業[^。]{0,4}廃止|日本(の|在住の)?(ユーザー|利用者)/i.test(t)) return "撤退・終了";
  if (/suspends? \S+ (operator|operations|license)|\bfined\b|罰金|制裁金|(sec|doj|cftc|fca|regulators?|prosecutors?|government)\b[^.]{0,10}\b(sues|charges|indicts)\b|orders? \S+ to (exit|leave|cease|stop)|ordered to (exit|leave|cease|stop|shut)|(sec|regulator|authorit\w*|government|ministry)\b[^.]{0,15}\bblock|アプリ[^。]{0,10}削除|block\w*[^.]{0,40}\b(websites?|urls?|domains?|access)\b|business suspension|suspend new (customers|users)|\borders?\b|remov\w* [^.]{0,40}\bapps?\b|block\w* access|detain|行政処分|業務停止|業務改善|警告|無登録|warning|\bwarn(s|ed)?\b|business improvement order|アプリ[^。]{0,6}削除|police|arrest/i.test(t)) return "当局の処分・警告";
  if (/(全|すべての|全て)の?サービス[^。]{0,6}(一時)?停止|suspension of|all services|\bfrozen\b|\bfreez\w*|unable to withdraw|delay\w* (in )?withdrawals?|\bblock(s|ed|ing)? (transfers?|withdrawals?|deposits?)|((出金|入金|入出金|入出庫|出庫|送付|送金)[^。]{0,14}(停止|制限|見合わせ|できな|不可|中止|遅延))|withdrawals? (are )?(stuck|delayed)|locked out|(withdraw|transfer|deposit)\w*[^.]{0,20}(suspend|halt|paus|restrict)|(suspend|halt|paus|restrict)\w*[^.]{0,20}(withdraw|transfer|deposit)/i.test(t)) return "出金・送金の停止";
  if (/詐欺|なりすまし|偽サイト|フィッシング|phishing|impersonat|scam/i.test(t)) return "詐欺の注意";
  if (/規約|約款|terms/i.test(t)) return "規約の変更";
  return "注意";
}

/** 報道の見出しの「制限した側」を外す（「Binance restricts KuCoin…」の Binance、「bitbank が KuCoin との…」の bitbank） */
export function targets(t, names) {
  // 「；」「｜」で区切った見出しは文ごとに相手を出して合わせる（「KuCoin banned by EU; Binance cuts off KuCoin」）
  // 「FTX、出金停止で…」の様に頭が名前だけの所は次の文とつなぐ
  const raw = t.split(/[;；｜|、]/).map((x) => x.trim());
  const joined = [];
  for (let i = 0; i < raw.length; i++) { if (raw[i].length <= 14 && !(J3.test(raw[i]) || E3.test(raw[i])) && i + 1 < raw.length && !/[;；｜|]/.test(t.slice(t.indexOf(raw[i]) + raw[i].length, t.indexOf(raw[i]) + raw[i].length + 1))) { raw[i + 1] = raw[i] + "、" + raw[i + 1]; continue; } joined.push(raw[i]); }
  const parts = joined.filter((x) => exIn(x).length);
  if (parts.length > 1) {
    const out = [];
    for (const p of parts) { if (!(J3.test(p) || E3.test(p) || /禁止|ban/i.test(p))) continue; for (const n of targets1(p, exIn(p), true)) if (!out.includes(n)) out.push(n); }
    if (out.length) return out;
  }
  return targets1(t, names);
}
function targets1(t, names, strict = false) {
  const w = t.match(/([^、。｜|\s]{1,30})(との|への|に対する|向け)/);
  if (w) { const tg = exIn(w[1].split(/[はもが]/).pop()); if (tg.length) return tg; } // 「バイナンスも16社との」の「バイナンス」は止めた側
  const m = t.match(/^(.*?)(\b(restricts?|suspends?|bans?|halts?|cuts? off|blocks?|freezes?|delists?|stops?)\b|[はも][^。]{0,20}(制限|停止|禁止|止め)|が[^。]{0,20}(制限|停止|禁止|止め))/i);
  if (!m) return names;
  const actors = exIn(m[1]);
  const rest = names.filter((n) => !actors.includes(n));
  // 文の中に相手（〜との・with・to）があり、名前が全部「止めた側」なら、この文の相手は名前の無い業者（「16社との取引を停止」）
  if (!rest.length && strict) return [];
  return rest.length ? rest : names;
}
