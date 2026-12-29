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
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
---
== ひとことで ==
Pendle（ペンドル）は、利回りを生む暗号資産の「元本」と「利回り」を分けて売買できるようにする DeFi のプロトコルである。これにより、満期までの受取額があらかじめ見える形で持ったり、将来の利回りの上げ下げに賭けたりできる。PENDLE はその運営と報酬に使うトークンである。創業は2020年で、TN Lee 氏と Vu Nguyen 氏が始めた。中心はイーサリアムだが、Arbitrum など複数のチェーンでも動く。

== 仕組み ==
利回りを生む資産（ステーキング済みのトークンなど）を、共通の形式の SY に包み、元本にあたる PT と、利回りにあたる YT に分ける。PT は満期に元本だけを受け取る債券に似ている。たとえば満期に100の価値になる PT を95で買って満期まで持てば、元の資産が無事なら差額の5が利回りにあたる（途中で売ると値段は動き、元の資産が壊れればこの前提は崩れる）。YT は満期までに生まれる利回りを受け取る権利で、値動きが大きい。PT と YT は Pendle 独自の AMM（自動で値段を決める取引の仕組み）で売買される。2025年8月に始めた Boros は、先物の資金調達率（ファンディングレート）を売買する場である。

== トークン（PENDLE）の設計 ==
公式文書によると、チームの持ち分は2023年4月までかけて解除される設計だった。報酬としての発行量は、2022年10月時点で週に667,705枚で、毎週1.1%ずつ減らして2026年4月まで続け、その後は年2%を終端の発行率（報酬用）として想定する。2023年4月以降に流通量が増えるのは、報酬とエコシステムの育成によるものだけとされる。これらは governance（投票）で変えられる。総量の上限を示す数字は、確かめた公式ページに載っていない（2026年12月時点で未確認）。

== 歩み ==
2020年に創業し、2021年に最初の版（V1）を出した。その後の改良版 V2 で仕組みが作り直され、RedStone のブログは2024年を、利用が大きく広がった年として紹介した。2025年8月に Boros を公開した。2026年1月20日、PENDLE を預ける sPENDLE のステーキングが始まった。The Block によると、複数年ロックの vePENDLE は解消が始まり、新規ロックは1月29日に止まり、既存の vePENDLE は最大4倍の倍率つきで sPENDLE に替えられた。引き出しの待ち時間は14日に短縮されると報じられた。

== リスク・注意点 ==
PT や YT の値段は、元になる資産の利回りの動きで変わる。YT は満期が近づくと価値が減り、利回りが下がると大きく損をすることがある。元になる資産そのものが壊れたり、ペッグが外れたりすると、PT や YT も影響を受ける。スマートコントラクトの不具合の危険もある。Boros はレバレッジを使えるため、損失が膨らみやすい。The Block は、vePENDLE に預けられたのが供給の約2割で、同種の仕組みの中で最も低い参加率だと伝えた。仕組みが複雑で、初心者には分かりにくい。

== 日本での扱い ==
bitFlyer の売買単位の表と bitbank の取扱銘柄一覧（どちらも2026年12月29日に確認）には、PENDLE は載っていない。ほかの国内業者の扱いは、各社の公式の銘柄表で確かめる必要がある。海外の取引所や DeFi で買う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
