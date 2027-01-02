---
title: Sui（SUI）
aliases: スイ、SUI
checked: 2027-01-03
sources:
  - https://www.theblock.co/news/markets/2025-06-08-sui-dex-cetus-protocol-restarts-platform-after-recovering-from-223-million-exploit-357386
  - https://www.sui.io/blog/sui-mainnet-halts-resolved-after-major-upgrade
  - https://docs.sui.io/develop/sui-architecture/tokenomics-overview.md
  - https://www.sui.io/blog/sui-delivers-infrastructure-friendly-tokenomics
  - https://www.sui.io/blog/sui-mainnet-outage-resolution
  - https://www.theblock.co/post/229236/mysten-labs-sui-mainnet
  - https://www.theblock.co/news/defi/2025-05-30-sui-community-passes-governance-vote-to-recover-stolen-cetus-funds-blocked-by-validators-in-223m-heist-356347
  - https://theblock.co/post/390271/first-spot-sui-etf-goes-live-as-canary-capital-launches-suis-fund-with-staking
  - https://bitbank.cc/guide/pair
  - https://bitflyer.com/ja-jp/commission
  - https://sui.io/token-schedule
  - https://crypto.news/sui-consensus-bug-six-hour-network-outage-2025/
---
== ひとことで ==
Sui（スイ）は、Mysten Labs（ミステン・ラボ）が中心となって開発するレイヤー1のブロックチェーンだ。レイヤー1とは、アプリが乗る土台になる独自の台帳の事である。Move（ムーブ）という言語でスマートコントラクト（自動で動くプログラム）を書き、取引を速く安く処理する事を目指す。SUI は手数料の支払いとステーキング（預けて報酬を受ける事）に使う、このチェーンの中心のトークンだ。

== 仕組み ==
データを「オブジェクト」という単位で管理する。オブジェクトは、持ち主のいる1つ1つの物（コインやゲームのアイテム）と考えるとよい。互いに関係しない物の取引は並行して処理できる。DPoS（持ち主がコインを任せた運営役が記録を作る方式）で動く。この運営役を「バリデーター」と呼び、SUI の持ち主はコインを任せて報酬を受け取る。ネットワークは24時間ごとの区切り（エポック）で動き、バリデーターの顔ぶれや預けた量の変更は区切りの始めに反映される。手数料は、計算の分とデータ保存の分の2つがある。

== トークン（SUI）の設計 ==
SUI の総量は100億枚で上限が決まっている。公式ブログによると、50%を超える量が「コミュニティ準備」で、最初は Sui 財団が管理し、開発者への助成やバリデーターへの委任（任せる事）に使う。残りの大半は初期の貢献者や支援者の分である。メインネット（本番のネットワーク）の開始時に出回っていたのは約5%で、残りは予定表に沿って解除される。初期の投資家分には1年のロック期間（その間は受け取れない）があり、2024年5月に明けた。ネットワークの初期は、ステーキング報酬の多くを補助でまかない、利用が増えるにつれ手数料だけの報酬に移す方針だ。データ保存の手数料はストレージファンド（保存の費用に充てる蓄え）に積まれ、データを消すと一部が戻る。

== 歩み ==
Move 言語は、Meta（旧 Facebook）の Diem（ディエム）計画から生まれた。2023年5月3日にメインネットが始まった。2024年11月21日、混雑対策の新機能の不具合で全てのバリデーターが止まり、約2.5時間ネットワークが停止した。2025年5月22日、Sui 上の取引所 Cetus（セタス）がハッキングを受け、約2億2,300万ドルが流出した。うち約1億6,200万ドル分はバリデーターが凍結し（動かせなくし）、5月29日の投票で利用者への返還に充てる案が承認された。Cetus は6月8日に再開し、被害を受けたプール（交換用の資金の置き場）を元の85〜99%まで戻したと発表した。残りは自社のトークン CETUS で12か月かけて渡す計画とした（The Block、2025年6月）。渡し終えたかは、2027年1月の時点で確かめられていない。2026年1月14日には、合意（運営役が記録を一致させる仕組み）の不具合で約6時間止まったと報じられた（crypto.news、2026年1月）。2026年2月18日、米国では、運用会社 Canary の SUIS（Nasdaq に上場）と Grayscale の GSUI（NYSE Arca に上場）が、初の現物型（SUI そのものを持つ型）の SUI ETF（証券の口座で買える投資信託）として取引を始めた。2026年5月28日には、新しい版の不具合で約6時間半止まり、翌29日にも2回（約3時間半と約6時間）止まった。公式は、確定した取引は巻き戻していないと説明している。

== リスク・注意点 ==
Cetus の件の凍結は被害を減らしたが、運営役が資金を止められる事について、中立性や分散の度合いをめぐる議論も起きた。過去の例のように、ソフトの不具合でチェーン全体が止まる事がある。止まっている間は、チェーンの上での送金も、アプリでの交換もできない。予定表に沿った解除で出回る量が増え続ける。開発は Mysten Labs や Sui 財団への依存が大きい。DeFi（仲介者を置かない金融アプリ）のアプリ自体の欠陥による被害は、チェーンの安全とは別に起こりうる。

== 日本での扱い ==
{{国内:SUI}}
