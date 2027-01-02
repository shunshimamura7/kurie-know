---
title: Mantle（MNT）
aliases: マントル、MNT、Mantle Network、BitDAO、BIT
checked: 2027-01-03
sources:
  - https://blockworks.com/api/investor-report/mantle-token-holder-report-q3-2026/pdf
  - https://www.theblock.co/news/ecosystems/2023-05-19-ethereum-layer-2-mantle-network-merges-with-backer-bitdao-231557
  - https://blockworks.com/news/mantle-network-readies-mainnet
  - https://thedefiant.io/news/blockchains/mantle-becomes-largest-zk-rollup-chain-after-latest-upgrade
  - https://ethbeat.org/layer2s/projects/mantle
  - https://www.mantle.xyz/blog/reviews/two-years-with-mantle-network-blockchain-for-banking
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://forum.mantle.xyz/t/passed-mip-23-mnt-supply-optimization-in-preparation-for-launch/7148
  - https://docs.mantle.xyz/governance/parameters/tokenomics
  - https://www.theblock.co/news/ecosystems/2026-04-24-mantle-proposes-30000-eth-loan-398735
  - https://forum.mantle.xyz/t/passed-mip-34-strategic-credit-facility-for-aave-dao-rseth-exploit/9417
---
== ひとことで ==
Mantle（マントル）は、Ethereum の「レイヤー2（L2）」のチェーンだ。L2 とは、Ethereum の混雑や高い手数料をやわらげるため、取引をまとめて別の場所で処理し、データと結果を Ethereum に記録する仕組みのことである。Mantle Network は、大きな資金を持つ自律分散型の組織（DAO）の BitDAO が自分の資金で育てたもので、2023年に両者が一つになって今の形になった。MNT はその手数料・投票などに使うトークンである。

== 仕組み ==
取引をまとめて処理する方式は、ロールアップと呼ばれる。ETHBEAT（旧 L2BEAT。第三者の評価サイト）によると、結果はゼロ知識証明（ZK。計算が正しい事を短い証拠で示す技術）で確かめる方式で、ほかに、異議が出なければ正しいとみなす方式に切り替える事もできる。同サイトは分散化の段階を、3段階（0〜2）でいちばん下の Stage 0 と評価している。データは Ethereum 上に置かれ、2026年4月16日の更新で、データを外に置くサービス EigenDA を使うのをやめた。

== トークン（MNT）の設計 ==
公式の文書では、MNT は Mantle のガス代（取引の手数料）、助成金、ステーキング（預けて参加する事）、投票に使うと説明されている。2023年6月に可決された提案で、資金庫（DAO の共有の資金）が持つ旧トークン BIT の30億枚は、MNT に換えず、誰も取り出せないアドレスへ送る（焼却する）事になった。まだ出回っていない分も含めた総量は、約92.2億枚から約62.2億枚に下がると見積もられた（Mantle のフォーラム）。実際に焼却されたかは、2027年1月の時点で確かめられていない。いまの総量は、公式の文書の案内では、MNT のコントラクト（自動で動くプログラム）の記録（totalSupply）で調べられる。資金庫の MNT は流通量に数えず、配る時はガバナンス（持ち主の投票で決める仕組み）の承認が要る。公式の文書は、大きなベスティング（期間を決めて少しずつ解除する仕組み）は無いと述べる。買い戻しの計画は、公式文書に見当たらない。

== 歩み ==
2023年5月19日、BitDAO と Mantle Network が一つになると発表され、投票で認められて、BitDAO の投票用トークン BIT は MNT へ名前を変えた。統合の時に資金庫から引き継いだ準備金は、ステーブルコイン（ドルなどに価値を合わせたコイン）約3億ドルと、27万 ETH 超だった（The Block、2023年5月。当時の数字）。2026年4月には、ETH を預かる別のサービス Kelp で起きた不正流出の影響で損を抱えた貸し借りのサービス Aave に、資金庫から最大3万 ETH を貸す案が出され（The Block）、投票で認められた。2026年7月〜2027年6月の開発・運営の予算は、上限4,000万ドルと1.5億 MNT で認められ、前の期（5,200万ドルと2億 MNT）より減った。資金庫は2026年9月末で約24.2億ドルだが、84%は MNT なので、MNT の値段で大きく動く（Blockworks の報告書、2026年7〜9月期）。

== リスク・注意点 ==
ETHBEAT は、コードの更新に待ち時間が無く利用者が逃げる猶予が無い点と、取引を並べてブロックを作る役（シーケンサー）が1つの運営者で、止まると出金も止まりうる点を挙げる。証明の暗号に不具合があれば資金が盗まれる可能性があるとも記す。L2 の分野は Arbitrum・Base・Optimism などと競争が激しい。

== 日本での扱い ==
{{国内:MNT}}海外の取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
