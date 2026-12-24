---
title: Pendle（PENDLE）
aliases: ペンドル、PENDLE、sPENDLE、vePENDLE、Boros、PT、YT
checked: 2026-12-24
sources:
  - https://docs.pendle.finance/Introduction
  - https://docs.pendle.finance/ProtocolMechanics/Mechanisms/Tokenomics
  - https://www.theblock.co/news/ecosystems/2026-01-20-pendle-retires-vependle-multi-year-lockups-as-spendle-staking-goes-live-386255
  - https://www.blockworks.com/news/boros-pendle-tokenizes-funding-rates
  - https://www.redstone.finance/blog/pendle-the-golden-defi-protocol-of-2024-why-what-and-how-part-1
---
== ひとことで ==
Pendle（ペンドル）は、利回りを生む暗号資産の「元本」と「利回り」を分けて売買できるようにする DeFi のプロトコルである。これにより、満期までの受取額があらかじめ見える形で持ったり、将来の利回りの上げ下げに賭けたりできる。PENDLE はその運営と報酬に使うトークンである。創業は2020年で、TN Lee 氏と Vu Nguyen 氏が始めた。中心はイーサリアムだが、Arbitrum など複数のチェーンでも動く。

== 仕組み ==
利回りを生む資産（ステーキング済みのトークンなど）を、共通の形式の SY に包み、元本にあたる PT と、利回りにあたる YT に分ける。PT は満期に元本だけを受け取る債券に似ている。たとえば満期に100の価値になる PT を95で買って満期まで持てば、元の資産が無事なら差額の5が利回りにあたる（途中で売ると値段は動き、元の資産が壊れればこの前提は崩れる）。YT は満期までに生まれる利回りを受け取る権利で、値動きが大きい。PT と YT は Pendle 独自の AMM（自動で値段を決める取引の仕組み）で売買される。2025年8月に始めた Boros は、先物の資金調達率（ファンディングレート）を売買する場で、関連：無期限先物。

== トークン（PENDLE）の設計 ==
PENDLE は流動性提供者への報酬と運営の投票に使われる。公式文書では、チームの持ち分は2023年4月までに解け、週ごとの発行量は2022年10月時点で667,705枚、毎週1.1%ずつ減って2026年4月まで続き、その後は年2%を上限とする余地が残る。以前は数年単位でロックする vePENDLE だったが、2026年1月に sPENDLE へ切り替え、引き出しは14日で済む。PENDLE の買い戻しなど、収益の使い道は運営の提案で変わりうるため、最新の公式文書で確かめる必要がある。

== 歩み ==
2020年に創業し、2021年6月17日に最初の版（V1）の本番を始めた。当初はあまり注目されなかったが、その後の改良版 V2 で仕組みが作り直された。2024年には利用が急に広がったと報じられた（RedStone のブログ）。2025年8月に Boros を公開した。2026年1月20日に sPENDLE のステーキングが始まり、1月29日に vePENDLE の新規ロックが止まった。既存の vePENDLE は sPENDLE に替えられた（The Block の報道）。

== リスク・注意点 ==
PT や YT の値段は、元になる資産の利回りの動きで変わる。YT は満期が近づくと価値が減り、利回りが下がると大きく損をすることがある。元になる資産そのものが壊れたり、ペッグが外れたりすると、PT や YT も影響を受ける。スマートコントラクトの不具合の危険もある。Boros はレバレッジを使えるため、損失が膨らみやすい。仕組みが複雑で、初心者には分かりにくい面がある。
