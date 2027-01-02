---
title: Base（Coinbase の L2）
aliases: ベース、Base チェーン、Base L2、Coinbase L2
checked: 2027-01-03
sources:
  - https://www.theblock.co/news/ecosystems/2026-07-15-coinbases-jesse-pollak-hands-base-app-leadership-to-cobie-social-bets-fell-short-408504
  - https://www.theblock.co/news/ecosystems/2023-08-09-base-mainnet-onchain-summer-243899
  - https://www.theblock.co/news/ecosystems/2025-09-15-coinbase-incubated-base-network-beginning-to-explore-native-token-creator-jesse-pollak-says-370668
  - https://thedefiant.io/base-inks-profit-sharing-deal-with-optimism
  - https://www.theblock.co/post/390380/coinbase-incubated-base-network-to-ditch-optimism-for-unified-solution
  - https://www.theblock.co/news/ecosystems/2026-05-29-base-launches-azul-on-mainnet-pushing-coinbases-ethereum-l2-toward-full-decentralization-403003
  - https://theblock.co/news/ecosystems/2026-06-25-coinbase-incubated-base-blockchain-suffers-unsafe-head-stall-interrupting-block-production-406213
  - https://www.theblock.co/post/406409/base-suffers-second-mainnet-stall-in-two-days
  - https://cointelegraph.com/news/base-post-mortem-reveals-sequencer-bug-behind-back-to-back-outages
  - https://primexbt.com/news/base-exits-optimism-revenue-sharing-as-arbitrum-pitches-a-standardized-10-share/
  - https://docs.base.org/upgrades/overview.md
  - https://www.kucoin.com/news/flash/base-activates-cobalt-upgrade-to-enhance-tokenized-asset-controls
---
== ひとことで ==
Base（ベース）は、米国の大手取引所 Coinbase が育てた、Ethereum の「レイヤー2（L2）」と呼ばれるチェーンだ。Ethereum を「本館」にたとえるなら、L2 は混雑を避けて手続きをまとめて行い、結果だけを本館に届ける別館だ。Ethereum の安全性に頼りながら、取引をより安く速く処理する事を目指している。手数料は ETH（イーサリアムのコイン）で払う。

== 仕組み ==
Base はロールアップ（取引をまとめて処理し、結果を Ethereum に書き込む方式）の L2 である。初めは別の L2 の Optimism が開発した共通の部品「OP Stack」で作られ、同じ部品を使うチェーンの集まりの一員だった。今は OP Stack を離れ、自前のプログラムへ移っている。2023年8月の取り決めでは、Base は収益の一部（粗利の15%か総収益の2.5%の大きい方）を Optimism の共同体に払い、Optimism のトークン OP を、OP の供給量の最大2.75%分受け取れるとされた。この収益の分け合いもやめたと報じられた（PrimeXBT、2026年7月）。

== トークンの設計 ==
Base には2026年12月時点で、自前のトークンがない。Coinbase は以前、出す予定はないと話していた。2025年9月15日、Base を作った Jesse Pollak（ジェシー・ポラック）氏が、トークンを「検討し始めた」と述べた。Coinbase の Brian Armstrong CEO も検討中だと認めたが、この時点で、どちらも「はっきりした計画はない」としていた。トークンを出すかどうかの結論は、2027年1月の時点で確かめられていない。公式の発表がないトークンを、Base の物と思い込まないよう注意がいる。

== 歩み ==
2023年2月にテストネット（お試し版）を公開し、8月9日に本番を一般に公開した。その後、誰でも不正を指摘できる仕組み（不正証明）を入れ、L2 の分散の度合いを3段階で見る目安の真ん中「Stage 1」に達したと報じられた。2026年2月18日ごろ、自前のプログラムへ移る方針を発表した。取引の正しさを示す方法も、安全装置つきの計算機（TEE）やゼロ知識証明（ZK、中身を見せずに正しさを示す技術）を使う独自の方式にするとした。5月には、自前のプログラムでの最初の大型更新「Azul」が本番に入り、取引の正しさを複数の方法で示す仕組みも加わったと報じられた（The Block）。6月25日にはブロックが作られなくなる停止が起き、2日のうちに2回目も起きた（The Block）。原因は取引を並べる装置（シーケンサー）の不具合で、止まった時間は1回目が116分、2回目が20分だったと報じられた（Cointelegraph）。7月15日、Pollak 氏は、SNS 型の機能に力を入れた方針がうまくいかなかったと認め、利用者向けの「Base アプリ」の責任者を Jordan Fish 氏（通称 Cobie）に譲った。自身はチェーンの土台作りに専念し、取引・ステーブルコイン（ドルなどに値を合わせたコイン）の支払い・AI エージェント（自動で作業する AI）を優先するとした（The Block、2026年7月）。

== リスク・注意点 ==
Base は Coinbase という一つの企業の影響が強く、運営の分散はまだ途中である。取引を並べる装置が止まると、チェーン全体が使えなくなるおそれがある。自前のプログラムへ移ってからは日が浅く、更新で不具合が出る事も考えられる。
