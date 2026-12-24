---
title: Sei（SEI）
aliases: セイ、SEI、Sei Network、Sei Giga
checked: 2026-12-24
sources:
  - https://blog.sei.io/how-the-sei-v2-launch-will-work/
  - https://kucoin.com/news/flash/sei-mainnet-completes-v6-8-upgrade-accelerates-transition-to-pure-evm-chain
  - https://blog.sei.io/announcements/the-sip-3-upgrade-making-way-for-sei-giga/
---
== ひとことで ==
Sei（セイ）は、取引の速さに力を入れた独自のブロックチェーン（L1）だ。もとは Cosmos の部品で作られ、のちに Ethereum と同じ形のアプリを動かせる「EVM」を取り入れた。2026年には、Cosmos 側の機能をやめて EVM だけのチェーンへ移る方針を進めている。SEI はそのトークンで、手数料やステーキングに使う。

== 仕組み ==
Sei の特徴は、取引を順番に1つずつではなく、並べて同時に処理する「並列化した EVM」だ。2024年の「Sei V2」更新で、既存の本番のチェーン（Pacific-1）にこの EVM が加わり、Ethereum 向けのスマートコントラクトを置けるようになった。2024年7月には、つなぎ役のサービスなどもそろい、V2 が安定したと開発会社の Sei Labs が発表した。今後は「Sei Giga」という計画で、毎秒20万件の処理を目標にしている。

== トークン（SEI）の設計 ==
SEI は、ネットワークの手数料の支払いと、検証者に預けて取引の確定を支えるステーキングに使う。2026年の SIP-3 の流れでは、ステーキングの管理も EVM の側から行えるようにした。チェーンが EVM だけになると、取引を始められるのは EVM 形式のアドレスだけになる。古い Cosmos 形式のアドレスでしか SEI を扱ってこなかった人は、案内に沿って移す必要がある。総量や配分の数字は、ここでは確かめていない。

== 歩み ==
Sei はまず Cosmos の部品で作られたチェーンとして動き始めた。2024年5月に V2 の進め方を示し、2024年7月に並列化した EVM が安定したと発表した。2026年1月16日、SIP-3 の計画を公表した。CosmWasm のスマートコントラクトと Cosmos 形式の取引をやめ、IBC での資産の出入りも止める内容だ。テストネットで1月と3月に段階的な版を出し、本番への反映は2026年半ばごろの見込みとされた。2026年11月25日には本番の更新 v6.8 が入り、oracle や token factory など Cosmos 側の部品が外され、CosmWasm を止める手続きも2段階の投票で進める形になった（報道）。値段のデータ（オラクル）も、自前の物から Chainlink・API3・Pyth などに切り替えるとしている。

== リスク・注意点 ==
SIP-3 では、Sei に IBC で持ち込んだ資産を早めに外へ移すよう呼びかけている。USDC.n を持つ人は、ネイティブの USDC へ移す必要がある。仕組みを大きく変える途中の時期は、使えなくなる機能やアプリが出るおそれがある。高速な L1 や EVM のチェーンは多く、競争が激しい。2026年11月の時点でも、EVM だけへの移行は途中だと報じられている。
