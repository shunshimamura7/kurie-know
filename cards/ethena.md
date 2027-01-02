---
title: Ethena（ENA・USDe）
aliases: イーサナ、エセナ、ENA、USDe、sUSDe、合成ドル
checked: 2026-12-24
sources:
  - https://cryptoslate.com/ethenas-usde-has-51-2-of-backing-in-lending-making-redemption-liquidity-the-key-test/
  - https://tokenomist.ai/research/ethena-bought-out-its-sellers-and-deleted-the-investor-unlock-calendar-the-buyback-replacing-it-arms-at-7-5b-usde
  - https://docs.ethena.fi/
  - https://docs.ethena.fi/overview/ena/tokenomics.md
  - https://docs.ethena.fi/overview/ena.md
  - https://docs.ethena.fi/protocol-overview/reserve-fund.md
  - https://docs.ethena.fi/overview/genesis-story.md
  - https://cointelegraph.com/news/ethena-usde-market-cap-drops-october-crash-deleveraging
  - https://unchainedcrypto.com/ethena-buys-out-seed-investors-who-sold-ena-but-buybacks-need-usde-to-nearly-double/
  - https://techflowpost.com/en-US/newsletter/134832
  - https://cryptoslate.com/ena-holders-eye-potential-yields-over-5-as-ethena-confirms-fee-switch-thresholds-met/
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
---
== ひとことで ==
Ethena（イーサナ）は、米ドルに価値を合わせた「合成ドル」USDe を発行するプロトコルである。銀行に預けたドルではなく、暗号資産とその値動きを打ち消す先物の売りを組み合わせて価値を保つのが特徴だ。ENA は Ethena の運営に関わるトークンである。USDe を預けると報酬の付く sUSDe も出している。公式の説明は、2023年3月の Arthur Hayes（アーサー・ヘイズ）氏の論文「Dust on Crust」を思想の出発点に挙げている。

== 仕組み ==
USDe の裏付けは、始めは暗号資産と、それに対応する先物の売り持ち（ショート）が中心だった。今は変わり、LlamaRisk の2026年10月12日時点の数字では、貸し出しが51.2%、ステーブルコインが24.9%、暗号資産と先物の組み合わせが17.6%である（報道）。現物が値下がりしても先物で利益が出るため、合計の価値がほぼ一定になる。たとえば ETH を買い、同じ額の ETH 先物を売れば、ETH の値動きは打ち消し合う。裏付け資産は複数の規制された保管業者に取引所の外で預ける。USDe をステークした sUSDe の報酬の元は、先物の資金調達率、DeFi や機関向けの貸し出し、短期国債などをトークン化した資産である。USDe を直接発行・償還できるのは承認済みの業者に限られ、一般の利用者は取引所などで売買する。sUSDe は EU・EEA の居住者には提供されていない。

== トークン（ENA）の設計 ==
ENA は運営の投票に使う統治トークンで、預けると sENA を受け取れ、引き出しには待ち時間がある。公式の資料では、中心の開発者に30%、エコシステムの育成と配布に30%が配られ、投資家に25%、財団に残りの15%が配られた。開発者の分は、1年の据え置きの後、2028年3月まで毎月解除される。投資家の分は、財団の発表では2026年10月5日にまとめて解除され、毎月の解除は終わった。起点は2024年3月5日のトークン発行（TGE）である。保険にあたる準備金（リザーブファンド）は、収益がマイナスになった時の穴埋めに使う。公式ページによれば、収益から新しく積み立てる割合は今は0%である（残高が0という意味ではない）。

== 手数料の買い戻し（フィースイッチ） ==
2025年9月、Ethena は事前に決めた条件（USDe の供給、累計の収益、先物取引所への対応）が満たされたと伝え、リスク委員会の承認と保有者の投票を経て手数料の買い戻しを始める見込みだと述べた（CryptoSlate）。2026年8月、財団は、ENA を多く売っていた初期の投資家の、まだ解除されていない分を買い取り、残る投資家の分は10月5日に一括で解除して毎月の解除を終えると発表した（Unchained）。収入で ENA を買い戻す仕組みは、決めた目標を満たしてから段階的に始まるとされる。純収益の95%を買い戻しに使う案も報じられている。

== 歩み ==
2023年3月の論文を受けて、USDe の構想が広まった。2024年3月5日に ENA のトークンが発行された。2025年10月10日の暗号資産の急落では、大量の強制決済が起き、Binance 上で USDe の値段が一時1ドルを大きく下回った。創業者のガイ・ヤング氏は、取引所内部の価格の取り方の問題で、裏付け資産や償還には問題が無かったと説明した。この時、24時間で約20億ドルが償還されたと報じられた（Cointelegraph）。その後、USDe の発行量は大きく減った。

== リスク・注意点 ==
USDe は銀行預金で裏付けられた通貨ではない。貸し出した分が返らない・すぐ引き出せない危険もあり、ペッグが外れる危険がある。資金調達率がマイナスになると、報酬が減ったり、損失が出たりし得る。先物を持つ取引所や資産を預ける保管業者が破綻する危険もある。2025年10月の急落時のように、取引所によって値段が大きくずれることがある。準備金への新しい積み立ては今は0%なので、収益が悪い時に備える残高は、公式の画面で確かめたい。国や地域によって使える機能に制限がある。

== 日本での扱い ==
{{国内:ENA}}国内の登録業者が扱う銘柄は、金融庁への届出と日本暗号資産等取引業協会（JVCEA）の審査を経て決まる。
