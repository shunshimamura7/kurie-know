---
title: Starknet（STRK）
aliases: スタークネット、STRK、StarkWare、スタークウェア
checked: 2027-01-03
sources:
  - https://www.theblock.co/news/ecosystems/2025-09-30-starknet-bitcoin-staking-100m-strk-incentives-re7-btc-yield-372720
  - https://docs.starknet.io/architecture/strk/
  - https://docs.starknet.io/learn/protocol/strk
  - https://www.starknet.io/blog/starknet-2025-year-in-review/
  - https://www.starknet.io/blog/starknet-incident-report-september-2-2025/
  - https://www.starknet.io/blog/starknet-incident-report-january-5-2026/
  - https://www.theblock.co/news/ecosystems/2026-01-05-starknet-outage-second-major-disruption-since-grinta-rollout-384294
  - https://www.theblock.co/news/ecosystems/2024-11-26-starknet-strk-staking-328033
  - https://theblock.co/news/ecosystems/2026-12-09-starknet-open-sources-post-quantum-layer-1-code-plans-early-2027-launch-452637
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://crypto-economy.com/starknet-community-backs-bitcoin-merged-mining-with-94-vote/
  - https://phemex.com/de/news/article/starknet-bitcoin-miner-security-proposal-draws-941-support-in-nonbinding-vote-107958
  - https://cryptobriefing.com/starknet-l1-testnet-40-days-strk
  - https://www.theblock.co/news/business/2026-04-13-starkware-cuts-staff-reorganizes-into-two-units-as-it-targets-revenue-397173
---
== ひとことで ==
Starknet（スタークネット）は、ゼロ知識証明（計算をやり直さなくても正しさを確かめられる数学の証明）の一種「STARK」を使った、Ethereum の「レイヤー2（L2、本体の外で取引を処理する仕組み）」だ。開発したのは StarkWare という会社で、CEO は Eli Ben-Sasson 氏である。STRK はその手数料・ステーキング（預けて運営を支える事）・投票に使うトークンである。

== 仕組み ==
多くの取引をまとめて処理し、その正しさを示す証明を Ethereum に出して記録する「ZK ロールアップ」という方式をとる。証明は検算書のような物で、計算結果が間違っていれば Ethereum が受け付けない。ただし、取引を並べる役が止まらない事までは保証しない。2025年9月の「Grinta」更新で、取引を並べる役（シーケンサー）を3つに増やして順番に回すようにし、ブロックの間隔を30秒から約4秒に縮めた（ブロックは取引をまとめた単位）。2025年9月末からは、STRK に加えて Bitcoin（BTC）も預けて安全を支えられるようになり、安全を支える力の配分は STRK が75%、BTC が25%とされた。

== トークン（STRK）の設計 ==
STRK は100億枚が作られ、2022年11月30日にチェーン上で発行された。最初の配分は、初期の貢献者20.04%、出資者18.17%、StarkWare 10.76%、助成金など12.93%、コミュニティへの配布と払い戻しが各9%などである。出資者と初期の貢献者の分は毎月15日に少しずつロックが解け、2025年4月から2027年3月までは毎月最大1億2,700万枚が解ける。ステーキングなどの報酬のため、新しい STRK も発行される。2025年9月からは、手数料は STRK だけで払う。

== 歩み（〜2025年5月） ==
2024年2月には STRK の配布（エアドロップ。条件を満たす人への無料の配布）が行われたが、受け取り条件が批判された。2024年11月26日にステーキングの第1段階が始まった。2025年5月には、L2 が運営にどれだけ頼らないかを表す3段階（0〜2）の真ん中「Stage 1」に達したと公式は説明した。

== 歩み（2025年9月以降） ==
2025年9月の Grinta 更新の直後には、ネットワークが約9時間不安定になった。11月に新しい証明の仕組み「S-two」を本番に入れた。2026年1月5日にも、約4時間半ブロックが止まった。4月13日、StarkWare は人員の削減と、収入を狙うアプリの部門と Starknet の開発部門の2つに分ける再編を発表した。最高執行責任者（COO）も退く事になった（The Block、2026年4月）。

== 独自の L1 の計画 ==
2026年12月、StarkWare は、Ethereum の代わりに取引を最後に確定させる土台として、独自のチェーン「Starknet L1」（レイヤー1）のコードを公開し、2027年第1四半期の本番を目標にしたと報じられた。量子コンピュータにも強い署名と、計算の作業で記録を守る方式（プルーフ・オブ・ワーク）を使うという。この L1 は STRK の保有と送金が中心で、アプリは今の L2 に残る計画である。12月9日の時点では、公開の試験網（本番前の試し用）を40日後に始める予定とされた（Crypto Briefing、2026年12月）。この L1 を Bitcoin の採掘者と一緒に守る設計は、拘束力の無いコミュニティ投票で約94%の支持を得たと報じられた（Crypto Economy、2026年12月）。

== リスク・注意点 ==
3つのシーケンサーはまだ StarkWare だけが動かしており、運営は集中している。2025年9月と2026年1月の停止には、どちらも取引を実行する部品の不具合が関わっていた。2026年1月の件では、誤った実行は証明の段階で見つかり、Ethereum 側には届かなかったと公式は説明した。ロック解除が続く間は、出回る STRK が増える。Arbitrum や Base など、ほかの L2 との競争が激しい。独自の L1 は計画の段階で、時期や中身は変わりうる。

== 日本での扱い ==
{{国内:STRK}}
