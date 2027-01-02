---
title: Hyperliquid（HYPE）
aliases: ハイパーリキッド、HYPE、ハイパー、HyperCore、HyperEVM、HLP
checked: 2027-01-03
sources:
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/staking
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hyperevm.md
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hypercore/vaults/protocol-vaults.md
  - https://hyperliquid.gitbook.io/hyperliquid-docs/hyperliquid-improvement-proposals-hips/hip-3-builder-deployed-perpetuals.md
  - https://www.theblock.co/post/348314/hyperliquid-delists-jellyjelly-memecoin-whale-manipulation
  - https://www.theblock.co/post/383880/hype-tokens-unstaked-for-hyperliquid-labs-first-allocation
  - https://crypto.news/hyper-foundation-confirms-hype-burn-as-validators-back-assistance-fund-vote/
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://www.falconx.io/newsroom/the-drivers-behind-hyperliquids-next-phase-hype-etfs-hip-4-outcome-markets-priority-fees-and-its-usdc-agreement
  - https://theblock.co/news/ecosystems/2026-05-14-coinbase-hyperliquid-official-deployer-usdc-401233
  - https://www.kucoin.com/news/flash/hyperliquid-s-aqav2-upgrade-approved-by-69-08-of-validators
  - https://www.bankless.com/read/news/hyperliquid-passes-aqa-v2-to-fund-more-hype-buybacks
  - https://bridge.xyz/blog/an-update-on-usdh
  - https://www.kucoin.com/news/flash/native-markets-shuts-down-usdh-website-1-1-redemption-to-continue-for-months
---
== ひとことで ==
Hyperliquid（ハイパーリキッド）は、無期限先物（満期の無い先物）と現物（コインそのもの）の取引所を、専用のレイヤー1（土台となるチェーン）の上で動かすプロジェクトだ。注文板（買いと売りの注文を値段順に並べた表）をすべてチェーン上で処理するのが特徴である。HYPE はこのチェーンのコインで、ステーキング（預けて運営に参加する事）やガス代（処理の手数料）に使う。

== 仕組み ==
チェーンは HyperBFT という独自の合意方式（取引の正しさを決めるやり方）で動く。中心の HyperCore に、注文板や強制決済（担保が足りない持ち高を自動で閉じる事）の機能がある。HyperEVM はイーサリアム向けのアプリを動かせる環境で、同じチェーンの一部である。HLP は利用者が資金を預ける共同の保管庫だ。その資金で常に売り買いの注文を出し、強制決済の引き受けもして、損益は預けた人で分け合う。最後に入金してから4日間は引き出せない。2025年10月からは、HYPE を50万枚預けた者が独自の先物市場を開ける仕組みもある。

== トークン（HYPE）の設計 ==
総量の上限は10億枚とされた。配分は、開始時に利用者へ無料で配った分（エアドロップ）が31.0%、将来の発行とコミュニティ報酬が38.8%、中心の開発者が23.8%、運営を支える財団 Hyper Foundation が6.0%、残りは少額の枠である。個別に出資を受けた投資家や取引所への配分は無いと発表された。開発者の分は1年の売れない期間の後、毎月6日ごろに配られている。取引手数料の多くは Assistance Fund という仕組みで自動的に HYPE に換えられる。その HYPE は取り出す手段が無い。

== 歩み ==
2024年11月29日に HYPE を配り、取引が始まった。2025年3月、ミームコイン（話題で売買されるコイン） JELLYJELLY の先物で価格操作とみられる動きがあり、HLP が大きな含み損（まだ確定していない損）を抱えた。バリデーター（取引を確かめる役）が市場を閉じて決済し、少数の判断で市場が左右される「中央集権的」な形だと批判が出た。2025年12月、Assistance Fund の HYPE を焼却済み（総供給から除く扱い）とする案が、預けた量で重みづけした投票で賛成85%となり、Hyper Foundation は焼却済みと扱う事を確認した。

== 2026年の動き ==
2026年5月、出来事の結果に賭ける市場が始まり、米国で HYPE の現物 ETF（証券の口座で売り買いできる投資信託）が上場した（暗号資産の仲介会社 FalconX、2026年5月）。同じ月に米国の大手取引所 Coinbase は、Hyperliquid で使われるドル連動コイン USDC の裏付け資金を扱う公式の担当になると発表した。その資金が生む利回りを、Hyperliquid 側にも回す仕組みである。2026年6月には、この仕組みを更新する案がバリデーターの投票で賛成69.08%で可決された。費用を調整した後の利回りの90%が Hyperliquid 側に回り、HYPE の買い戻しの元手になると報じられた（KuCoin、2026年6月）。

== USDH の終了 ==
Coinbase が USDC の担当になるのに合わせて、別のドル連動コイン USDH は終える事になった。USDH を発行していた Bridge 社は2026年5月、5月19日から新しい発行を原則やめ、ドルや USDC に交換する窓口は少なくとも数か月は開けると発表した（Bridge、2026年5月）。7月には、USDH を運営していた会社 Native Markets が USDH の公式サイトを閉じた（KuCoin、2026年7月）。USDH を持っている人は、交換の窓口がまだ開いているかを、発行元の Bridge 社の案内で確かめる必要がある。

== リスク・注意点 ==
HLP に預けた資金は、急な値動きで減る事がある。開発者への配分は続いており、市場に出る量が増える面がある。先物は高いレバレッジ（借りた力で大きく賭ける事）を使えるため、損失が急に膨らみやすい。手数料が減れば買い戻しも減る。新しい種類の市場は、各国の規制の判断で扱いが変わりうる。

== 日本での扱い ==
{{国内:HYPE}}Hyperliquid 自体は海外の分散型の取引所で、日本の暗号資産交換業者ではなく、日本の利用者を守る仕組みは無い。利用する時は、各国の規制や利用できる地域を自分で確かめる必要がある。
