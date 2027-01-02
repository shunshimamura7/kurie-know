---
title: Wormhole（W）
aliases: ワームホール、W、Portal、ワームホールブリッジ
checked: 2027-01-03
sources:
  - https://wormhole.com/blog/wormhole-announces-w-token-2-0-upgrade
  - https://www.theblock.co/news/defi/2022-02-03-wormhole-replenishes-its-blockchain-bridge-after-325-million-exploit-132909
  - https://www.theblock.co/news/ecosystems/2025-09-17-wormhole-rolls-out-strategic-w-token-reserve-funded-by-onchain-and-off-chain-protocol-revenue-371103
  - https://wormhole.com/docs/learn/infrastructure/guardians
  - https://wormhole.com/blog/wormhole-w-tokenomics
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://blockworks.com/news/jump-crypto-wormhole-hack-recovery
  - https://cryptobriefing.com/?p=414884
---
== ひとことで ==
Wormhole（ワームホール）は、別々のブロックチェーンの間でメッセージやトークンを受け渡すための仕組みだ。Solana や Ethereum をはじめ、40を超えるチェーンをつないでいる。資産を移すアプリ「Portal」もこの上で動く。チェーン同士の橋（ブリッジ）は、別の国へ送金する時の「両替と受け渡しの窓口」のようなものだ。W はその運営の投票やステーキング（預けて参加する事）に使うトークンである。

== 仕組み ==
あるチェーンで起きた出来事を、「ガーディアン」と呼ばれる検証役の集まりが見張り、署名をつけて別のチェーンへ伝える。公式資料によると、ガーディアンは19あり、そのうち13以上の署名がそろって初めて、伝えた内容が有効になる。受け取る側は、署名が十分そろっているかを確かめてから処理する。この土台の上に、トークンを移すための共通の決まり（規格）、メッセージの送受信、他のチェーンのデータを問い合わせる機能などが載っている。W 自身もこの規格を使い、Ethereum 系と Solana の両方で発行されている。

== トークン（W）の設計 ==
W の上限は100億枚で、新しい発行はしない。2024年2月の公式の説明では、配分は、周辺のアプリや開発者を育てる分が31%、財団の財源が23.3%、中核の開発者が12%、戦略的な参加者が11.6%、利用者への配布や公開時の分が17%、ガーディアンが5.1%である。開始時に出回ったのは18億枚で、残りはロック（動かせないように止める事）され、4年かけて解ける予定だった。2025年9月に発表された刷新策「W 2.0」では、収入で W をためる準備金「Wormhole Reserve」、投票に加わる人への年4%を目安とする報酬（保証はない）、多くのロックを年1回から2週間ごとの解除に変える事が示された。中核の開発者の分は、契約上、年1回のままである。出資者とガーディアンのロックは2028年10月まで延びた。この準備金は始まったと報じられた（The Block、2025年9月）。

== 歩み ==
2020年10月ごろに仕組みが始まり、のちに Wormhole Foundation（財団）が運営を支えた。2022年2月2日、Solana 側の署名を確かめる部分の不備を突かれ、12万 ETH 分（約3億2,500万ドル）が不正に作られた。直後に Jump Crypto（投資会社）が12万 ETH を穴埋めした。2023年2月には、英国の裁判所の命令を受けた操作で、盗まれた資金の一部（正味で約1億4,000万ドル分）が取り戻されたと報じられた。受け取ったのは Jump Crypto とみられるが、確かめられておらず、Jump Crypto はコメントを控えた（Blockworks、2023年2月）。2024年4月に W の配布が始まった。2025年9月の W 2.0 の発表の時点で、出回っていた W は約47億6,000万枚だった（公式の発表）。2026年11月には、Linea・Moca・Plume の3つのチェーンへの対応を12月2日で終えると発表したと報じられた（期限はもう過ぎている）。安全と、続けやすさを高めるためだという。同じ年には Berachain・X Layer・Mantle・Injective・Fantom への対応も終えている（Crypto Briefing、2026年11月）。

== リスク・注意点 ==
チェーンをつなぐ橋は多くの資産が集まるため、2022年の事件のように攻撃の的になりやすい。安全はガーディアンの集まりが正しく動く事に頼っている。W はロックの解除が続き、出回る量が増えていく。Reserve や報酬の仕組みは始まってからまだ日が浅く、続くかどうかは収入しだいである。対応が終わったチェーンからは、橋で移した資産を Wormhole で戻せなくなるおそれがある。橋のアプリを使う時は、偽サイトでないか、公式のアドレスかを確かめる。

== 日本での扱い ==
{{国内:W}}
