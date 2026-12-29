---
title: Starknet（STRK）
aliases: スタークネット、STRK、StarkWare、スタークウェア
checked: 2026-12-24
sources:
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
---
== ひとことで ==
Starknet（スタークネット）は、ゼロ知識証明の一種「STARK」を使った、Ethereum の「レイヤー2（L2）」だ。開発したのは StarkWare という会社で、CEO は Eli Ben-Sasson 氏である。STRK はその手数料・ステーキング・投票に使うトークンである。2025年には、L2 の分散の段階で「Stage 1」に達したと公式は説明している。STARK の証明は、「計算が正しく行われた」事を示す検算書のような物で、書かれた計算結果が間違っていれば Ethereum が受け付けない。ただし取引の順番を決める役が止まった時の動きまでは保証しない。

== 仕組み ==
多くの取引を Starknet の上で処理し、その正しさを示す証明を Ethereum に出す「ZK ロールアップ」の方式をとる。2025年9月の「Grinta」更新（v0.14.0）で、取引を並べる役（シーケンサー）を3つに増やして順番に回すようにし、ブロックの間隔を30秒から約4秒に縮めた。ただし3つとも、今は StarkWare が動かしている。2025年10月末からは、STRK に加えて Bitcoin（BTC）も預けて安全を支えられるようになり、重みは STRK が75%、BTC が25%とされた。

== トークン（STRK）の設計 ==
STRK は100億枚が作られ、2022年11月30日にチェーン上で発行された。最初の配分は、初期の貢献者20.04%、出資者18.17%、StarkWare 10.76%、助成金など12.93%、コミュニティへの配布と払い戻しが各9%などである。出資者と初期の貢献者の分は毎月15日に少しずつロックが解け、2025年4月から2027年3月までは毎月最大1億2,700万枚が解ける。ステーキングなどの報酬のため、新しい STRK も発行される。2025年9月からは、手数料は STRK だけで払う。

== 歩み ==
2022年11月に STRK がチェーン上で発行され、2024年2月には STRK の配布（エアドロップ）が行われたが、受け取り条件が批判された。2024年11月26日にステーキングの第1段階が、2025年5月に「Stage 1」の到達があった。2025年9月に Grinta 更新を入れたが、約9時間乱れた。10月末に BTC のステーキングを始め、11月に証明の仕組み「S-two」を本番に入れた。2026年1月5日にも、約4時間半ブロックが止まった。2026年12月、StarkWare は、Ethereum に代わる決済の層として、量子コンピュータにも強い署名とプルーフ・オブ・ワークを使う独自のレイヤー1「Starknet L1」のコードを公開し、2027年第1四半期の本番を目標にしたと報じられた。新しい層は STRK の保有と送金が中心で、アプリは今の L2 に残る計画である。

== リスク・注意点 ==
シーケンサーはまだ StarkWare だけが動かしており、運営は集中している。2025年9月と2026年1月にブロックが止まる事が続き、どちらも取引を実行する部品の不具合が関わっていた。2026年1月の件では、誤った実行は証明の段階で見つかり、Ethereum 側には届かなかったと公式は説明した。出資者や初期の貢献者の分のロック解除が2027年3月まで毎月続き、出回る STRK が増え続ける。L2 の分野は Arbitrum や Base など競争が激しい。

== 日本での扱い ==
bitFlyer の売買単位の表と bitbank の通貨ペアの表には、2026年12月29日時点で STRK は載っていない。つまり、この2社では日本円で STRK を売り買いできない。bitFlyer の表は完全な取扱一覧とは限らない。ほかの登録業者の扱いは、各社の公式の一覧で確かめる必要がある。取扱の有無は変わるので、取引の前に最新の表を見たい。
