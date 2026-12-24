---
title: Hyperliquid（HYPE）
aliases: ハイパーリキッド、HYPE、ハイパー、HyperCore、HyperEVM、HLP
checked: 2026-12-24
sources:
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hyperevm.md
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/vaults/protocol-vaults.md
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hyperliquid-improvement-proposals-hips/hip-3-builder-deployed-perpetuals.md
  - https://www.theblock.co/post/328631
  - https://www.theblock.co/post/348314/hyperliquid-delists-jellyjelly-memecoin-whale-manipulation
  - https://www.theblock.co/post/383880/hype-tokens-unstaked-for-hyperliquid-labs-first-allocation
  - https://cointelegraph.com/news/hyperliquid-validators-vote-assistance-fund-supply
  - https://www.theblock.co/news/markets/2026-05-14-bitwise-hyperliquid-etf-to-start-trading-on-nyse-this-friday-401384
  - https://www.crowdfundinsider.com/2026/09/306361-hyperliquid-extends-hip-3-with-opt-in-permissioned-perpetual-markets/
  - https://crypto.news/hyper-foundation-confirms-hype-burn-as-validators-back-assistance-fund-vote/
  - https://blockworks.com/news/hip-3-equity-perps
  - https://www.theblock.co/news/web3/2026-04-15-hip-3-open-interest-2-billion-demand-24-7-tokenized-equity-exposure-397276
  - https://www.theblock.co/news/ecosystems/2026-09-08-hyperliquid-open-interest-climbs-14-3-billion-hype-hits-an-all-time-high-413855
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
---
== ひとことで ==
Hyperliquid（ハイパーリキッド）は、無期限先物（パーペチュアル）と現物の取引所を、専用のレイヤー1チェーンの上で動かすプロジェクトだ。注文板（買いと売りの注文を価格順に並べた表。オーダーブック）をすべてチェーン上で処理するのが特徴である。HYPE はこのチェーンのネイティブトークンで、ステーキングやガス代に使われる。トークンの配分に私的投資家の枠を置かなかった点でも知られる。

== 仕組み ==
チェーンは HyperBFT という独自の合意方式で動く。中心は HyperCore で、ここに先物と現物の注文板、清算などの機能がある。HyperEVM はイーサリアム互換の実行環境で、別のチェーンではなく同じ合意方式で守られる。HyperEVM のアプリは HyperCore の価格を読み取れる。公式ドキュメントは HyperEVM を段階的に機能を広げる途中の段階と説明している。HLP（Hyperliquidity Provider）は利用者が資金を預ける共同の保管庫（ボールト）である。この資金でマーケットメイク（売り買いの注文を常に出す役）や清算を担い、損益を預け主で分け合う。預けた資金は最後の入金から4日間引き出せない。2025年10月には HIP-3 が本番で始まり、HYPE を50万枚ステークした者が独自の先物市場を開けるようになった。

== トークン（HYPE）の設計 ==
総量の上限は10億 HYPE とされた。配分は、ジェネシスでのエアドロップ31.0%、将来の発行とコミュニティ報酬38.8%、コア貢献者23.8%、Hyper Foundation 6.0% である。私的投資家や取引所への配分は無いと発表された。コア貢献者分は1年のロック後、毎月6日ごろに配られている。ステーキングは委任型で、解除には7日かかる。取引手数料の多くは Assistance Fund という仕組みで自動的に HYPE に換えられ、システム用アドレスに送られる。報道ではこの割合を約99%とする推計がある。このアドレスの HYPE は取り出す手段が無い。

== 歩み ==
2024年11月29日、ジェネシスで HYPE を配布し取引が始まった。2025年3月、ミームコイン JELLYJELLY の先物で価格操作とみられる動きがあり、HLP が大きな含み損を抱え、投票で上場廃止となった。2025年10月、HIP-3 が本番で始まった。2025年12月、Assistance Fund の HYPE を「焼却済み」と扱う案が、ステーク量で重みづけした投票で賛成85%となり、総供給から外された。2026年5月12日には、21Shares の現物 HYPE ファンド（THYP）が米国で取引を始めた。Bitwise の BHYP も5月中旬に続いた。2026年は HIP-3 が広がり、The Block はHIP-3 の建玉が4月に20億ドルを超え、Hyperliquid 全体の建玉が9月に143億ドルになったと報じた。9月には許可制の市場の案も出た。

== リスク・注意点 ==
JELLYJELLY の件では、バリデーターが市場を止めて決済したことに「中央集権的だ」との批判が出た。HLP は清算や相手方を引き受けるため、急な値動きで損失を出し得る。チームへの配分は2026年以降も続けて解除されており、市場に出る量が増える面がある。先物取引は高いレバレッジを使えるため、損失が急に膨らみやすい。各国の規制は先物取引所に厳しく、利用できる地域が今後変わる可能性もある。

== 日本での扱い ==
国内の登録業者のうち、bitFlyer の取扱の表と bitbank の銘柄一覧には、HYPE は載っていない（2026年12月24日に各社の公式ページで確認）。Hyperliquid 自体は海外の分散型の取引所で、日本の暗号資産交換業者ではない。利用する時は、各国の規制や利用できる地域を自分で確かめる必要がある。
