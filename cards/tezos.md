---
title: Tezos（XTZ）
aliases: テゾス、XTZ、tez、テズ、Etherlink
checked: 2027-01-03
sources:
  - https://tezos.com/media-center/2025/tezos-rio-is-live/
  - https://tezos.com/media-center/2026/tallinn-upgrade/
  - https://tezos.com/media-center/2026/ushuaia-is-live/
  - https://research-development.nomadic-labs.com/ushuaia-announcement.html
  - https://octez.tezos.com/docs/rio/adaptive_issuance.html
  - https://spotlight.tezos.com/two-years-of-adaptive-issuance/
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://coinranking.com/news/tezos-schedules-ushuaia2-security-upgrade-december-1-orders-bakers
  - https://cryptobriefing.com/tezos-quantum-protection-upgrades-vote/
  - https://bitcoinworld.co.in/tezos-vienna-upgrade-heads-to-baker-vote-ahead-of-2027-activation/
---
== ひとことで ==
Tezos（テゾス）は、2018年に動き始めたプルーフ・オブ・ステーク（PoS）のブロックチェーンだ。PoS は、通貨を預けた人がブロック作りを担う方式である。最大の特徴は、仕組みの更新を、チェーンが分かれる事なく、チェーン上の投票で提案・採用・反映できる「自己修正」の作りだ。通貨の単位は tez（記号 XTZ）。

== 仕組み ==
取引の承認とブロック作りは、「ベイカー」と呼ばれる検証者が受け持つ。tez を持つ人は、ベイカーに任せる（委任）か、自分の tez を預ける（ステーキング）事で報酬を受け取れる。更新案に投票するのもベイカーである。土台のチェーン（L1）の上で動く別のチェーンを L2 と呼ぶ。Tezos の L2 の「Etherlink」は、Ethereum と同じ形のアプリを動かせ、取引の受け付けは50ミリ秒未満、L1 での確定は約12秒とされる。

== トークン（XTZ）の設計 ==
新しい tez は、報酬として毎年発行される。2024年6月の更新「Paris」で、発行率が自動で動く「適応型発行」が入った。ステーキングされた割合が目標の50%に近づくほど発行率が下がり、上限は10%、下限は0.25%と定められている。適応型発行の開始から約2年を振り返る公式ブログは、ステーキングの割合が約7%から約29%へ増え、発行率が約4.5%から3%未満へ下がったと伝えた。2025年の更新「Rio」からは、報酬の10%を、L2 などのデータを置く層（DAL）の参加者にも回している。

== 歩み ==
2014年に構想が示され、2017年にトークンを先に売る資金集め（ICO）が行われた。その後、内部の対立や訴訟が報じられ、立ち上げが遅れた。2018年に本番のネットワークが始まった。2025年5月の18回目の更新（上の「Rio」）では、報酬を計算する区切り（サイクル）を約3日から1日に縮めた。2026年1月の20回目「Tallinn」では、ブロックの間隔が6秒になり、アプリの保存費用が最大100分の1に下がった。2026年6月の21回目「Ushuaia」で、DAL が1秒に運べるデータの量が約15倍の10MB になった。この時点では、液体ステーキング（預けた証明のトークンを使える仕組み）と、量子計算機でも破られにくい署名の鍵は、試験用のチェーンの段階だった。

== 最近の動き ==
安全のための更新「Ushuaia2」は、投票を経ずに2026年12月1日に入れる予定と報じられた（Coinranking、2026年11月）。12月には、量子計算機に備える2つの更新案がベイカーの投票にかけられ、2027年2月下旬の導入を目指すと報じられた（Cryptobriefing・BitcoinWorld、2026年12月）。これらの更新が実際にどうなったかは、2027年1月の時点で確かめられていない。

== リスク・注意点 ==
更新が頻繁なため、ベイカーや取引所などは毎回それに対応する必要がある。投票による運営は、参加するベイカーの考えに左右される。発行率が動くため、報酬の率は将来も同じとは限らない。L2 の Etherlink は L1 とは別の仕組みで動くため、別種のリスクがある。自分で預ける（ステーキング）形では、ベイカーが決まりを破ると預けた分の一部を没収される事があり、引き出すにも数日待つ。任せるだけ（委任）なら没収は無い。反応しないベイカーは休止扱いになるので、預け先の選び方も大事だ。高速な PoS のチェーンは多く、競争が激しい。

== 日本での扱い ==
{{国内:XTZ}}
