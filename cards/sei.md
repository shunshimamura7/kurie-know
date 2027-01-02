---
title: Sei（SEI）
aliases: セイ、SEI、Sei Network、Sei Giga
checked: 2026-12-24
sources:
  - https://kucoin.com/news/flash/sei-mainnet-completes-v6-8-upgrade-accelerates-transition-to-pure-evm-chain
  - https://blog.sei.io/how-the-sei-v2-launch-will-work/
  - https://blog.sei.io/announcements/the-sip-3-upgrade-making-way-for-sei-giga/
  - https://docs.sei.io/learn/general-staking
  - https://blockworks.com/token-transparency/filing/sei
  - https://bitbank.cc/guide/pair
  - https://bitflyer.com/ja-jp/commission
---
== ひとことで ==
Sei（セイ）は、取引の速さに力を入れた独自のブロックチェーン（L1）だ。もとは Cosmos（コスモス）という開発キットで作られ、のちに Ethereum と同じ形のアプリを動かせる「EVM」を取り入れた。いまは Cosmos 側の機能をやめ、EVM だけのチェーンへ移る途中にある。SEI はそのトークンで、手数料の支払いとステーキングに使う。

== 仕組み ==
Sei の特徴は、取引を1つずつ順に処理せず、並べて同時に処理する「並列化した EVM」だ。2024年の「Sei V2」更新で、既存の本番チェーン（Pacific-1）にこの EVM が加わり、Ethereum 向けのスマートコントラクトを置けるようになった。2024年7月には、周辺のサービスもそろい V2 が安定したと開発会社の Sei Labs が発表した。次の計画「Sei Giga」は、毎秒20万件の処理を目標にしている。これは目標の値で、実際の使われ方での実績ではない。

== トークン（SEI）の設計 ==
Blockworks の開示ページによると、総量は100億 SEI で、上限も同じだ。配分は、エコシステム準備金が48%（うち3%は第1期のエアドロップ用）、チームが20%、私募の投資家が20%、財団が9%、Binance Launchpool が3%である。2023年8月15日の配布開始時に18%が解放された。チームと私募分は1年のロックのあと、2024年8月下旬から毎月少しずつ解放されている。準備金も長い期間で解放され、2030年8月以降にも総量の約5.6%が残る。ステーキングの報酬は、手数料と配布開始時のトークン解放が元手だとドキュメントにある。ステーキングを解く待ち期間は、2026年11月30日の提案#131（SIP-7）で、21日から7日に短くなった。

== 歩み ==
Sei は Cosmos の部品で作られたチェーンとして始まり、2023年8月15日にトークンの配布が始まった。2024年5月に V2 の進め方を示し、2024年7月に並列化した EVM が安定したと発表した。2025年5月に、EVM だけにする SIP-3 がコミュニティに承認された。2026年1月16日、公式ブログが具体的な計画を公表した。CosmWasm（Cosmos 側のスマートコントラクト）と Cosmos 形式の取引をやめ、IBC（他の Cosmos 系チェーンとの資産の出入り）も止める内容だ。値段のデータ（オラクル）は、自前の物から Chainlink・API3・Pyth に替える。段階的な版が2026年1月と3月にテストネットへ出た。本番には少しずつ入っていて、2026年11月の v6.8 で Cosmos 側の機能の一部を外し、CosmWasm を止める投票の手続きが始まったと報じられた。全部は終わっていない。

== リスク・注意点 ==
SIP-3 では、IBC で Sei に持ち込んだ資産（USDC.n や ATOM など）を早めに外へ移すよう呼びかけている。USDC.n を持つ人は、ネイティブの USDC へ移す必要がある。EVM だけになると、取引を始められるのは EVM 形式のアドレスだけになる。仕組みを大きく変える途中の時期は、使えなくなる機能やアプリが出るおそれがある。Sui や Aptos など高速なL1、EVM のチェーンは多く、競争が激しい。チームと私募分は解放が続いており、市場に出る量が増える要因になる。

== 日本での扱い ==
{{国内:SEI}}国内の登録業者が扱う銘柄は、金融庁への届出と日本暗号資産等取引業協会（JVCEA）の審査を経て決まる。
