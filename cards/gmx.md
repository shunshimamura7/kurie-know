---
title: GMX
aliases: ジーエムエックス、GMX、GLP、GLV
checked: 2026-12-29
sources:
  - https://gmxio.substack.com/p/frequently-asked-questions
  - https://gov.gmx.io/t/gmx-bbd-b-proposal-2026/5024
  - https://cointelegraph.com/news/decentralized-exchange-gmx-suffers-565k-price-manipulation-exploit
  - https://www.theblock.co/post/361806/hacker-drains-42-million-from-decentralized-perpetual-exchange-gmx
  - https://www.theblock.co/post/362164/gmx-token-surges-14-after-hacker-begins-returning-funds-from-40-million-exploit
  - https://www.theblock.co/news/ecosystems/2025-08-14-gmx-44-million-compensation-plan-366890
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
---
== ひとことで ==
GMX（ジーエムエックス）は、Arbitrum や Avalanche の上で動く分散型の先物（無期限先物）取引所だ。無期限先物とは、期限なしで価格の上げ下げに賭ける取引である。利用者どうしが板で売り買いするのではなく、流動性を出す人が集めた資金のプールが取引の相手になる。GMX はこの仕組みの運営と報酬に関わるトークンだ。2025年7月に旧版（V1）が大きなハッキングを受けた。

== 仕組み ==
トレーダーは担保を入れて、レバレッジつきで価格の上げ下げに賭ける。その相手は、流動性提供者が資金を預けたプールである。旧版では GLP というプールのトークンを使い、新しい V2 では GM プールや、それをまとめた GLV という保管庫を使う。トレーダーが負ければプールが得をし、勝てばプールが払う。価格は外部のオラクルから取り込む。取引の手数料の一部は、プールの提供者や GMX をステーキングした人への報酬になる。V2 のスマートコントラクトは2022年10月に公開された（公式 FAQ）。

== トークン（GMX）の設計 ==
公式の FAQ によると、GMX の最大供給量は1,325万枚である。それを超えて発行するには、厳しい条件と DAO の投票、28日の待ち時間（タイムロック）が要る。実際の供給は、2026年2月のガバナンス掲示板の提案文で約1,038万枚、うちステーキング中が約798万枚とされている。GMX は Arbitrum One と Avalanche C-Chain の両方にある。ステーキングの報酬として売れない「esGMX」が配られてきたが、GMX ステーカーへの esGMX の配布は2023年3月に終わった。以後の報酬は、プロトコルの収益で買い戻した GMX を配る形（BBD）である。ステーキング以外の初期配分は、確かめた資料に載っていない。

== 歩み ==
2022年9月、GMX は Avalanche の価格操作で約56万5,000ドルを失った（報道）。2025年7月9日、Arbitrum 上の V1 の GLP プールが攻撃され、The Block によると4,000万ドル超が流出した。原因は再入と呼ばれる種類の欠陥とされた。GMX は、48時間以内に資金を返せば10%を報奨金として渡し、法的な追及もしないと呼びかけ、攻撃者は返還を始めた。2025年8月、GMX は被害を受けた GLP 保有者に約4,400万ドル分を GLV で配る補償の計画を決めた。2026年2月1日、一人の投稿者が、収益の半分で GMX を買い戻して焼却し、残り半分を ETH か USDC でステーカーに配る案（BBD&B）をフォーラムに出した。投票結果は、確かめた資料に載っていない。

== リスク・注意点 ==
レバレッジ取引は損失が大きくなりやすい。流動性提供者は、トレーダーが大きく勝つとプールの価値が減る形で損をする。2022年の価格操作や2025年の V1 のハッキングのように、仕組みの欠陥で資金が流出した前例がある。価格はオラクルに頼るため、価格データの不具合の影響を受けうる。ステーカーへの報酬が GMX で支払われる間は、受け取った GMX が売られる圧力になるとの指摘が、提案文にある。分散型の先物取引所には dYdX や Hyperliquid など競合が多い。

== 日本での扱い ==
国内の登録業者のうち、bitFlyer の売買単位の表と bitbank の取扱一覧（2026年12月29日確認）には、GMX は載っていない。bitFlyer の表は完全な取扱一覧とは限らず、ほかの業者の扱いは各社の公式の一覧で確かめる必要がある。取扱の有無や売買の方法は業者ごとに違い、後から変わる事もあるので、口座を作る前に公式の一覧で今の状況を確かめるのがよい。
