---
title: リステーキング（EigenLayer・Symbiotic など）
aliases: リステーキング、restaking、EigenLayer、アイゲンレイヤー、Symbiotic、シンビオティック、AVS、共有セキュリティ、shared security
checked: 2027-01-03
sources:
  - https://thedefiant.io/news/defi/etherfi-removes-restaking-from-weeth-nearing-full-eigenlayer-exit
  - https://www.theblock.co/news/ecosystems/2026-05-12-kelp-dao-aave-resume-rseth-401060
  - https://www.dlnews.com/articles/defi/renzos-ezeth-loses-ether-peg-drops-79-in-under-one-hour/
  - https://cointelegraph.com/news/eigenlayer-slashing-restakers-april
  - https://thedefiant.io/news/blockchains/eigenlayer-activates-mainnet-slashing-on-april-17-implementing-elips-002-004-ecb683e0
  - https://thedefiant.io/restaking-pioneer-eigenlayer-pivots-to-ai
  - https://theblock.co/news/markets/2026-12-17-eigen-labs-proposes-ending-token-inflation-scaling-back-crypto-operations-focus-on-ai-455974
  - https://www.theblock.co/news/business/2024-04-24-renzos-ezeth-depegs-18-3-following-rez-tokenomics-announcement-on-binance-290709
  - https://resources.symbiotic.fi/symbiotic-arrives-on-mainnet
  - https://ethereum.org/en/staking/
  - https://blog.eigencloud.xyz/a-new-era-of-eigen-incentives
  - https://theblock.co/news/defi/2026-07-01-symbiotic-officially-pivots-to-collateral-markets-with-core-v2-launch-406862
---
== ひとことで ==
リステーキングは、すでにステーキング（トークンを預けてチェーンの安全を支える事）で担保になっているトークンを、別のサービスの安全を守る担保としても使う仕組みである。1つの担保で複数の役目を負うため、報酬の上乗せを狙える。その代わり、没収（スラッシング）される条件も増える。イーサリアムの上で作られた EigenLayer（アイゲンレイヤー。運営側は EigenCloud の名前も使う）と Symbiotic（シンビオティック）が代表的なプロトコル（ブロックチェーン上のサービス）である。

== 仕組み ==
新しいサービスが自前で検証者を集め、担保を積ませるのは手間がかかる。リステーキングでは、ステーキングする人が資産をプロトコルに預け、オペレーター（ノード＝ネットワークに参加する計算機を動かす事業者）に任せる。オペレーターは、外部のサービスの検証作業を引き受けて報酬を得る。決めた仕事を正しく行わなければ、預けた担保の一部が没収される。この「安全の貸し借り」を共有セキュリティと呼ぶ事もある。預けた引き換えに証しのトークンを受け取り、それを売買や貸し借りに使える形もある。これをリキッドリステーキングと呼ぶ。

== 主なプロトコル ==
Symbiotic は2025年1月28日に本番を始めた。資産を入れる「ボールト」、仕事を発注する「ネットワーク」、仕事を任される「オペレーター」に分かれ、担保の種類や報酬、没収の条件をネットワークごとに決められる設計である。2026年7月には、新しい版 Core V2 を出し、預けられた担保を使う金融の市場向けの事業へ軸を移したと報じられた（The Block、2026年7月）。EigenLayer の預かり額は、The Block の2026年12月の報道では、2024年6月の200億ドル超から約30億ドルに減ったとされる。2026年8月には、預かりサービスの ether.fi が、主力の証しのトークン weETH からリステーキングを外し、Symbiotic を使う別のトークン weETHs に分けた（The Defiant、2026年8月）。

== 歩み ==
2024年4月24日、リステーキングのサービス Renzo の証しのトークン ezETH が急に売られ、値段が本来の値打ちから大きく外れた。Renzo が投票用トークン REZ の配り方を発表した翌日だった。取引の場によっては一時8割近く下がったと報じられた（DL News）。2025年4月17日、EigenLayer で没収の機能が本番で使えるようになった。2026年4月18日、Kelp の証しのトークン rsETH を別のチェーンへ移すブリッジ（橋渡しの仕組み）が攻撃され、約2億9,200万ドル分が流出した（The Block、2026年5月）。2026年12月17日、開発会社の Eigen Labs は、EigenLayer のトークン EIGEN の新規発行を2027年2月1日にゼロにする案（提案番号 ELIP-21）などを出した。The Block によると、案には約6,000万枚の EIGEN の焼却（使えなくする事）も含まれる。案では、データを置くサービス「EigenDA」も終え、AI の製品へ力を移す。実施は2027年第1四半期の見込みとされた。2027年1月の時点で、結果は確かめられていない。

== リスク・注意点 ==
1つの担保に複数のサービスの没収条件が重なるため、どこか1つでの失敗が担保全体に響きうる。本体のステーキングのリスクに、リステーキング用のスマートコントラクト（チェーン上で自動で動くプログラム）の欠陥、オペレーターの運用の誤り、外部サービス側の設計ミスが加わる。報酬の多くは外部サービスが払う物で、その需要が続くとは限らない。預けた証しのトークンは、ezETH のように売りが集中すると価格が本体からずれる事がある。別のチェーンへ移すと、ブリッジが攻撃される危険も加わる。需要が細れば、代表的なプロトコルでも事業の方針が変わりうる。引き出しに待ち時間がある事も多い。偽のサイトに注意し、公式のアドレスを確かめる。

== 日本での扱い ==
{{国内:EIGEN}}
