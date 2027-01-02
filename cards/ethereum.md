---
title: Ethereum（ETH）
aliases: イーサリアム、イーサ、ETH、Ether
checked: 2027-01-03
sources:
  - https://ethereum.org/en/upgrades/merge/issuance/
  - https://ethereum.org/eth/supply/
  - https://blog.ethereum.org/2024/02/27/dencun-mainnet-announcement
  - https://ethereum.org/en/roadmap/pectra
  - https://ethereum.org/de/roadmap/fusaka/
  - https://www.theblock.co/news/ecosystems/2025-12-03-fusaka-rollout-ethereum-twice-year-hard-fork-schedule-381285
  - https://ethereum.org/en/roadmap/glamsterdam/
  - https://www.theblock.co/news/markets/2024-07-23-spot-ethereum-etfs-begin-trading-today-heres-what-you-need-to-know-306812
  - https://www.theblock.co/news/business/2025-10-06-grayscale-spot-ethereum-etfs-solana-product-staking-373511
  - https://bitflyer.com/ja-jp/virtual-currency-list
  - https://bitbank.cc/guide/pair
  - https://raw.githubusercontent.com/ethereum/consensus-specs/master/configs/mainnet.yaml
---
== ひとことで ==
Ethereum（イーサリアム）は、スマートコントラクトという自動で動くプログラムを載せられるブロックチェーンだ。ETH（イーサ）はその中心のトークンで、手数料の支払いとステーキング（預けて報酬を得る事）に使う。DeFi（銀行などを通さない金融の仕組み）や NFT（1点ごとに区別できるトークン）、レイヤー2（L2、本体の外で取引をまとめて処理する仕組み）の多くがこの上に作られている。開発は特定の会社ではなく、世界の複数のチームが分担して進めている。

== 仕組み ==
2022年9月の The Merge で、マイニング（PoW）からステーキングによる PoS（預けた量に応じて承認役を選ぶ方式）に移った。バリデーター（承認役）は ETH を預けてブロックの提案と承認を担い、不正をすると預けた ETH を削られる。1つのバリデーターの基本は 32 ETH である。手数料（ガス代）は、取引を処理してもらう代金で、混むほど上がる。取引の処理量を増やす役は主に L2 が担う。L2 はまとめた結果だけを本体に書き、本体（L1）は L2 のデータ置き場と最終的な決済の場になる方向で開発が進んでいる。大きな変更は「ハードフォーク」（全体の決まりを切り替える更新）として、年2回ほどの頻度でまとめて入れる方針をとる。

== トークン（ETH）の設計 ==
ETH には発行の上限が決まっていない。新しい ETH はステーキング報酬としてだけ出る。公式サイトの試算では、Merge（2022年9月）の直後の新規発行は年およそ0.5%で、PoW の時代から約9割減った。預けられる ETH が増えると、発行も増える。一方、2021年8月の London アップグレード（EIP-1559）から、手数料のうち「基本料金」は焼却（使えなくする事）され、市場から消える。焼却が発行を上回れば総量は減り、下回れば増える。どちらになるかはネットワークの混み具合で決まる。2023年4月の更新（Shanghai/Capella）以降、ステーキングした ETH は引き出せる。

== 歩み ==
2015年7月に始動した。2024年3月13日の Dencun で、L2 向けの安いデータ枠「blob」（取引データを一時的に置く場所）が入った。2024年7月23日、米国で現物 ETH の ETF（証券口座で売買できる投資信託）が取引を始めた。2025年5月7日の Pectra では、普通のアドレスにもスマートコントラクトのような機能を持たせる EIP-7702（EIP は改善案の番号）などが入った。2025年10月、Grayscale の現物 ETH ETF がステーキングを始めた。2025年12月3日の Fusaka では、データの一部だけを確かめる PeerDAS で blob の枠を広げた。次の大きな更新 Glamsterdam は、ブロックを提案する役と中身を組み立てる役の分担を本体の決まりに組み込み、取引を同時に処理しやすくする。テストネット（試験用のネットワーク）では、Sepolia で2026年10月6日、Hoodi で同年12月15日から動いている。{{日:2027-01-27|本番のネットワーク（メインネット）では、世界標準時の2027年1月26日14時40分（日本時間 23時40分）に始まる予定である（公式の設定ファイル consensus-specs、2027年1月3日に確認）。|メインネットで始まる予定の時刻は、世界標準時の2027年1月26日14時40分（日本時間 23時40分）だった。予定どおり始まったかは ethereum.org で確かめる必要がある。}}

== リスク・注意点 ==
スマートコントラクトの不具合や、ブリッジ（別のチェーンへ資産を移す仕組み）や DeFi へのハッキングでの損失は過去に何度も起きている。ステーキングは Lido（ステーキングをまとめて引き受けるサービス）などの大手や取引所に集中しやすい。L2 が増えた事で、利用者や手数料が L1 の外に分かれるとの指摘もある。アップグレードは延期される事が多く、予定日は変わりうる。ETF のステーキング対応などの扱いは、国や商品ごとに違う。

== 日本での扱い ==
{{国内:ETH}}税の面では、暗号資産どうしの交換や、ETH で物を買った時も課税の対象になる。
