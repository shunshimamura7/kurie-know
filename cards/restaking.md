---
title: リステーキング（EigenLayer・Symbiotic など）
aliases: リステーキング、restaking、EigenLayer、アイゲンレイヤー、Symbiotic、シンビオティック、AVS、共有セキュリティ、shared security
checked: 2026-12-24
sources:
  - https://cointelegraph.com/news/eigenlayer-slashing-restakers-april
  - https://thedefiant.io/news/blockchains/eigenlayer-activates-mainnet-slashing-on-april-17-implementing-elips-002-004-ecb683e0
  - https://thedefiant.io/restaking-pioneer-eigenlayer-pivots-to-ai
  - https://theblock.co/news/markets/2026-12-17-eigen-labs-proposes-ending-token-inflation-scaling-back-crypto-operations-focus-on-ai-455974
  - https://www.theblock.co/news/business/2024-04-24-renzos-ezeth-depegs-18-3-following-rez-tokenomics-announcement-on-binance-290709
  - https://resources.symbiotic.fi/symbiotic-arrives-on-mainnet
  - https://ethereum.org/en/staking/
---
== ひとことで ==
リステーキングは、すでにステーキング（トークンを預けてチェーンの安全を支える事）で担保になっているトークンを、別のサービスの安全を守る担保としても使う仕組みである。1つの担保で複数の役目を負うため、報酬の上乗せを狙える。その代わり、没収（スラッシング）される条件も増える。イーサリアムの上で作られた EigenLayer（アイゲンレイヤー）と Symbiotic（シンビオティック）が代表的なプロトコルである。

== 仕組み ==
新しいサービスが自前で検証者を集め、担保を積ませるのは手間がかかる。リステーキングでは、ステーカーが資産をプロトコルに預け、オペレーター（ノードを動かす事業者）に任せる。オペレーターは、外部のサービスの検証作業を引き受けて報酬を得る。EigenLayer では、こうした外部サービスを AVS（能動的に検証されるサービス）と呼ぶ。決めた仕事を正しく行わなければ、預けた担保の一部が没収される。この「安全の貸し借り」を共有セキュリティと呼ぶ事もある。ETH を直接預けず、預けた証しのトークンを使う形もあり、これをリキッドリステーキングと呼ぶ。

== 主なプロトコル ==
EigenLayer は、リステークされた資産のプールで第三者のサービスを守る仕組みである。没収の機能は2025年4月17日にメインネットで有効になり、機能がそろった。Symbiotic は2025年1月28日にメインネットに出た。資産を入れる「ボールト」、仕事を発注する「ネットワーク」、委任を受ける「オペレーター」に分かれ、担保の種類や報酬、没収の条件をネットワークごとに決められる設計である。発表の時点でオペレーターは78あった。預かり額は、The Block の2026年12月の報道では、2024年6月の200億ドル超から約30億ドルに減ったとされる。

== 歩み ==
2024年4月24日、Renzo のリキッドリステーキング用トークン ezETH が、ガバナンストークン REZ の配分発表の翌日に急に売られ、取引所の価格が一時18.3%下がった（一部の取引所での一時的な値で、全体の規模を示すものではない）。2025年4月17日、EigenLayer の没収が始まった。2025年12月、Eigen Labs は新しいネイティブ ETH のリステーキングの受付を終えると伝えられた。2026年12月17日、Eigen Labs は EIGEN の新規発行を2027年2月1日にゼロにする案（ELIP-21）などを出した。約6,000万枚の EIGEN を焼却する内容も含まれると The Block は伝え、EigenDA は縮小して AI の製品へ力を移す内容で、2027年第1四半期の実施が見込まれる。まだ提案の段階である。

== リスク・注意点 ==
1つの担保に複数のサービスの没収条件が重なるため、どこか1つでの失敗が担保全体に響きうる。本体のステーキングのリスクに、リステーキング用のスマートコントラクトの欠陥、オペレーターの運用の誤り、外部サービス側の設計ミスが加わる。報酬の多くは外部サービスが払う物で、その需要が続くとは限らない。The Block は2026年12月に、引き出し待ちの列に約169万 ETH があると伝えた（同紙のみの報道）。リキッドトークンは、ezETH のように売りが集中すると価格が本体からずれる事がある。需要が細れば、代表的なプロトコルでも事業の方針が変わりうる。

== 日本での扱い ==
EIGEN は、bitFlyer の取扱銘柄の表と bitbank の通貨ペアの一覧には載っていない（2026年12月に各社の公式ページで確認）。bitFlyer の表は売買単位の表で、取扱銘柄の完全な一覧とは限らない。国内で扱う他の業者は、各社の公式の一覧で確かめる必要がある。取扱は後から変わる事もある。
