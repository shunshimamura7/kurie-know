---
title: GMX
aliases: ジーエムエックス、GMX、GLP、GLV
checked: 2027-01-03
sources:
  - https://crypto.news/gmx-solana-pool-loss-repayment/
  - https://coinalertnews.com/news/2026/03/04/gmx-dao-tokenomics-overhaul-rewards-liquidity
  - https://gov.gmx.io/t/a-strategic-plan-to-neutralize-cex-supply-overhang-and-restore-gmx-price-discovery-revised/5042
  - https://gmxio.substack.com/p/frequently-asked-questions
  - https://cointelegraph.com/news/decentralized-exchange-gmx-suffers-565k-price-manipulation-exploit
  - https://www.theblock.co/post/361806/hacker-drains-42-million-from-decentralized-perpetual-exchange-gmx
  - https://www.theblock.co/post/362164/gmx-token-surges-14-after-hacker-begins-returning-funds-from-40-million-exploit
  - https://www.theblock.co/news/ecosystems/2025-08-14-gmx-44-million-compensation-plan-366890
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://thedefiant.io/news/hacks/gmx-hacker-returns-40-million-after-accepting-10-bounty-32a1ae79
  - https://tr.tradingview.com/news/cointelegraph:d26878287094b:0-gmx-halts-trading-token-minting-following-40m-exploit
---
== ひとことで ==
GMX（ジーエムエックス）は、Arbitrum（Ethereum のレイヤー2）、Avalanche、Solana などのチェーンの上で動く、分散型（運営会社にお金を預けない形）の先物（無期限先物）取引所だ。無期限先物とは、期限なしで価格の上げ下げに賭ける取引である。利用者どうしが板（売り注文と買い注文の一覧）で売り買いするのではなく、流動性を出す人が集めた資金のプールが取引の相手になる。同じ名前のトークン GMX は、この仕組みの運営と報酬に関わる。

== 仕組み ==
トレーダーは担保を入れて、レバレッジ（担保より大きな額で取引する事）つきで価格の上げ下げに賭ける。その相手は、流動性提供者が資金を預けたプールである。旧版（V1）は GLP というプールのトークンを使った。今の中心の V2 では、GM プール（V2 の資金のプール）や、それをまとめた GLV という保管庫を使う。トレーダーが負ければプールが得をし、勝てばプールが払う。価格はオラクル（外の価格を届ける仕組み）から取り込む。取引の手数料の一部は、プールの提供者への報酬になる。

== トークン（GMX）の設計 ==
公式の FAQ によると、GMX の最大供給量は1,325万枚である。それを超えて発行するには、厳しい条件と DAO（保有者の投票で運営する組織）の投票、28日の待ち時間（タイムロック。決定をすぐに実行できなくする仕掛け）が要る。実際の供給は、2026年2月に保有者の掲示板に出た提案文で約1,038万枚、うちステーキング（預けて報酬を受ける事）中が約798万枚とされている。ステーキングの報酬として売れない「esGMX」が配られてきたが、GMX を預けた人への esGMX の配布は2023年3月に終わった。その後は、GMX の仕組みが得た収益で買い戻した GMX を配る形だった。2026年3月4日からは、この報酬は配られず、運営の資金庫にたまる形に変わったと報じられた（Coinalert News、2026年3月）。報じられた内容では、たまった報酬が配られるのは GMX の値段が90ドルを超えた時で、受け取れるのは、自分の預けた量を一番多い時の80%以上に保っていた人だけである。

== 歩み ==
2022年9月には、Avalanche 版の GMX で価格操作が起き、約56万5,000ドルの損失が出たと報じられた（Cointelegraph）。2023年8月には V2 が使えるようになった。2025年7月9日、Arbitrum 上の V1 の GLP プールが攻撃され、The Block によると4,000万ドル超が流出した。原因は再入（処理の途中でもう一度呼び出される欠陥）とされた。攻撃の直後、GMX は V1 の取引と GLP の新規発行を止めたと報じられた（Cointelegraph、2025年7月）。GMX は、48時間以内に資金を返せば10%を報奨金として渡し、法的な追及もしないと呼びかけた。攻撃者は報奨金を受け入れ、約4,000万ドルを返したと報じられた（The Defiant、2025年7月）。2025年8月、GMX は被害を受けた GLP 保有者に約4,400万ドル分を GLV で配る補償の計画をまとめた（The Block）。配り終えたかは、2027年1月の時点で確かめられていない。

== リスク・注意点 ==
レバレッジ取引は損失が大きくなりやすく、清算（強制的な決済）されると、預けた担保をほとんど失う。この先物取引は日本の登録業者のサービスではなく、日本の利用者を守る仕組みは無い。流動性提供者は、トレーダーが大きく勝つとプールの価値が減る形で損をする。過去には、仕組みの欠陥で資金が流出した事がある。2026年12月にも、Solana 版で、注文の取り消しの遅れを突いた取引により、プールに約42万ドルの損失が出た。GMX は約40万8,500 USDC をプールに戻し、対策を入れて再開した（crypto.news、2026年12月）。価格はオラクルに頼るため、価格データの不具合の影響を受けうる。分散型の先物取引所には dYdX や Hyperliquid など競合が多い。

== 日本での扱い ==
{{国内:GMX}}
