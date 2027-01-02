---
title: Ethena（ENA・USDe）
aliases: イーサナ、エセナ、ENA、USDe、sUSDe、合成ドル
checked: 2027-01-03
sources:
  - https://theblock.co/news/business/2026-12-08-ethena-to-lend-usdt-against-bitcoin-ether-and-gold-as-tether-plans-investment-451491
  - https://cryptoslate.com/ethenas-usde-has-51-2-of-backing-in-lending-making-redemption-liquidity-the-key-test/
  - https://tokenomist.ai/research/ethena-bought-out-its-sellers-and-deleted-the-investor-unlock-calendar-the-buyback-replacing-it-arms-at-7-5b-usde
  - https://docs.ethena.fi/
  - https://docs.ethena.fi/overview/ena/tokenomics.md
  - https://docs.ethena.fi/overview/ena.md
  - https://docs.ethena.fi/protocol-overview/reserve-fund.md
  - https://cointelegraph.com/news/ethena-usde-market-cap-drops-october-crash-deleveraging
  - https://unchainedcrypto.com/ethena-buys-out-seed-investors-who-sold-ena-but-buybacks-need-usde-to-nearly-double/
  - https://techflowpost.com/en-US/newsletter/134832
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://theblock.co/news/ecosystems/2026-08-27-ethena-foundation-proposes-fee-switch-ena-token-buybacks-other-updates-412951
  - https://www.kucoin.com/news/flash/ethena-fee-switch-ena-buyback-to-start-when-usde-circulating-supply-hits-7-5-billion
---
== ひとことで ==
Ethena（イーサナ）は、米ドルに価値を合わせた「合成ドル」USDe を発行するプロトコル（決まりに沿って動くサービス）である。裏付けは銀行に預けたドルではなく、貸し出し、ほかのステーブルコイン（ドルなどに値を合わせたコイン）、暗号資産などである。暗号資産の値動きは、先物（将来の値段で売買する契約）の売りで打ち消して価値を保とうとする。中身の割合は時期で変わる。ENA は Ethena の運営に関わるトークンである。USDe を預けると報酬の付く sUSDe も出している。

== 仕組み ==
始めは、持っている暗号資産と、同じ額の先物の売り（値下がりで利益が出る側）の組み合わせが裏付けの中心だった。ETH を持ちながら同じ額の ETH 先物を売ると、値動きは打ち消し合う。今は中身が変わった。2026年10月12日時点では、貸し出し51.2%、ステーブルコイン24.9%、先物との組み合わせ17.6%で、この3つで約94%と報じられた（CryptoSlate、2026年10月）。裏付け資産は、取引所の外の保管業者に預ける。sUSDe の報酬の元は、先物の資金調達料（買う側と売る側が定期的にやり取りするお金）、貸し出しの利息、短期国債などをトークンにした資産の収益である。USDe を直接発行したりドル相当に戻したりできるのは承認された業者だけで、一般の人は取引所などで売買する。

== トークン（ENA）の設計 ==
ENA は運営の投票に使うトークンで、預けると sENA（預けた証のトークン）を受け取る。引き出しには待ち時間がある。公式の資料では、中心の開発者に30%、育成と配布に30%、投資家に25%、財団に15%を配った。開発者の分は、1年の据え置きの後、2028年3月まで毎月解除される（動かせるようになる）。投資家の分は、財団の発表では2026年10月5日にまとめて解除され、投資家向けの毎月の解除は終わった。保険にあたる準備金は、収益がマイナスになった時の穴埋めに使う。公式ページによれば、収益から新しく積み立てる割合は今は0%である（残高が0という意味ではない）。

== 手数料の買い戻し ==
2026年8月、財団は、対象の事業の純収益の95%を ENA の買い戻し（市場から買う事）に使う案を投票にかけた（The Block、2026年8月）。この案は全会一致で可決されたと報じられた（TechFlow）。ただし買い戻しは、USDe の発行量が75億ドルに届いてから始まる条件つきである。条件を満たして始まったかは、2027年1月の時点で確かめられていない。同じ2026年8月には、ENA を多く売っていた初期の投資家の、まだ解除されていない分を財団が買い取るとも発表された（Unchained）。

== 歩み ==
2024年3月5日に ENA が発行された。2025年10月10日の暗号資産の急落では大量の強制決済（取引所が持ち高を閉じる事）が起き、Binance 上で USDe の値段が一時1ドルを大きく下回った。創業者のガイ・ヤング氏は、取引所内部の価格の取り方の問題で、裏付け資産やドル相当に戻す手続き（償還）には問題が無かったと説明した。この時、24時間で約20億ドルが償還されたと報じられた（Cointelegraph）。その後、USDe の発行量は大きく減った。2026年12月には、開発会社の Ethena Labs が、機関投資家に USDT（米ドル連動のコイン）を担保つきで貸す事業を2027年1〜3月に始めると発表した。USDT を出す Tether は Ethena に出資する予定だと報じられた（The Block、2026年12月）。

== リスク・注意点 ==
USDe は銀行預金で裏付けられた通貨ではない。貸した分が返らない、すぐ引き出せないといった事があると、USDe の値段が1ドルから外れる（ペッグが外れる）おそれがある。資金調達料の流れが逆になると、報酬が減ったり損失が出たりし得る。先物を置く取引所や保管業者が破綻する危険もある。2025年10月のように、取引所によって値段が大きくずれる事もある。準備金への新しい積み立てが0%の間は、残高を公式の画面で確かめたい。国や地域で使える機能に制限があり、sUSDe は EU・EEA（欧州経済領域）の居住者には提供されていない。

== 日本での扱い ==
{{国内:ENA}}国内の登録業者が扱う銘柄は、金融庁への届出と日本暗号資産等取引業協会（JVCEA）の審査を経て決まる。
