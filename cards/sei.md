---
title: Sei（SEI）
aliases: セイ、SEI、Sei Network、Sei Giga
checked: 2027-01-03
sources:
  - https://kucoin.com/news/flash/sei-mainnet-completes-v6-8-upgrade-accelerates-transition-to-pure-evm-chain
  - https://blog.sei.io/how-the-sei-v2-launch-will-work/
  - https://blog.sei.io/announcements/the-sip-3-upgrade-making-way-for-sei-giga/
  - https://docs.sei.io/learn/general-staking
  - https://blockworks.com/token-transparency/filing/sei
  - https://bitbank.cc/guide/pair
  - https://bitflyer.com/ja-jp/commission
  - https://raw.githubusercontent.com/sei-protocol/sei-docs/main/learn/sip-03-migration.mdx
---
== ひとことで ==
Sei（セイ）は、取引の速さに力を入れた独自のブロックチェーン（L1。土台になる台帳）だ。もとは Cosmos（コスモス）という開発キットで作られ、のちに Ethereum と同じ形のアプリを動かせる仕組み「EVM」を取り入れた。いまは Cosmos 側の機能をやめ、EVM だけのチェーンへ移る途中にある。SEI はそのトークンで、手数料の支払いとステーキング（預けて運営を支え、報酬を受ける事）に使う。

== 仕組み ==
Sei の特徴は、取引を1つずつ順に処理せず、並べて同時に処理する「並列化した EVM」だ。2024年の「Sei V2」更新で、既存の本番チェーン（Pacific-1）にこの EVM が加わり、Ethereum 向けのスマートコントラクトを置けるようになった。次の計画「Sei Giga」は、毎秒20万件の処理を目標にしている。これは目標の値で、実際の使われ方での実績ではない。

== トークン（SEI）の設計 ==
Blockworks の開示ページによると、総量は100億 SEI で、上限も同じだ。配分は、エコシステム（周辺の開発や利用）向けの準備金が48%（うち3%は第1期の無料配布用）、チームが20%、一部の投資家向けの販売分が20%、財団が9%、Binance Launchpool（取引所で預けた人に配る企画）が3%である。2023年8月15日の配布開始時に18%が解放された。チームと投資家の分は1年のロックのあと、2024年8月下旬から毎月少しずつ解放されている。準備金も長い期間で解放され、2030年8月の時点でも、総量の約5.6%はまだ解放されていない予定である。ステーキングの報酬の元手は、取引の手数料と、最初に割り当てを決めてあったトークンの解放分だと公式の文書にある。ステーキングを解く待ち期間は、2026年11月30日の提案#131で、21日から7日に短くなった。

== 歩み ==
Sei は Cosmos の部品で作られたチェーンとして始まり、2023年8月15日にトークンの配布が始まった。2024年5月に V2 の進め方を示し、同年7月には、周辺のサービスもそろって安定したと開発会社の Sei Labs が発表した。2025年5月に、EVM だけにする改良の提案 SIP-3 がコミュニティに承認された。2026年1月16日、公式ブログが具体的な計画を公表した。CosmWasm（Cosmos 側のスマートコントラクト）と Cosmos 形式の取引をやめ、IBC（他の Cosmos 系チェーンとの資産の出入り）も止める内容だ。本番には少しずつ入っている。IBC は、まず Sei に入る向きが止められ、2026年7月31日に可決された提案#121で出る向きも止まった（公式文書）。新しい CosmWasm のプログラムも置けなくなった。2026年11月の v6.8 で Cosmos 側の機能の一部を外し、CosmWasm を止める投票の手続きが始まったと報じられた。移行は全部は終わっておらず、この投票について2027年1月の時点で、結果は確かめられていない。

== リスク・注意点 ==
IBC は止まったため、IBC で持ち込んだ資産（ATOM、USDC.n、USDT.kava、WBTC など）は、もう元のチェーンへ戻せない。USDC.n は持ち込まれた形の USDC で、Sei で直接発行された USDC とは別物だ。Sei の中での送金や交換はできるが、交換できる量は限られ、減るおそれがある。EVM だけになると、取引を始められるのは 0x で始まる EVM 形式のアドレスだけになる。sei1 で始まるアドレスを使う人は、移行の前に資産を 0x 側へ移すよう公式文書が案内している。移行の途中は、使えなくなる機能やアプリが出るおそれがある。高速なチェーンは多く、競争が激しい。解放が続くため、市場に出る量は増えていく。

== 日本での扱い ==
{{国内:SEI}}
