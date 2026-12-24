---
title: XDC Network（XDC）
aliases: XDCネットワーク、XDC、XinFin、エックスディーシー、XDPoS、マスターノード
checked: 2026-12-24
sources:
  - https://medium.com/xinfin/xinfin-comes-around-with-prominent-changes-with-mainnet-launch-dd7458eeb74a
  - https://docs.xdc.network/learn/xdc-architecture/
  - https://docs.xdc.network/xdcchain/rewards/
  - https://www.xdc.org/articles/ahead-of-curve-4-years-mainnet
  - https://web3.arxiv.org/pdf/2408.02318
  - https://circle.com/blog/now-available-usdc-cctp-v2-on-xdc-network
  - https://fortune.com/press-releases/xdc-network-custody-bitgo-institutional-support-2026-02-01
---
== ひとことで ==
XDC Network（XDCネットワーク）は、貿易金融や資産のトークン化など、企業や金融機関での利用を主な狙いにしたブロックチェーンだ。貿易金融とは、輸出入の代金の支払いや保証を銀行が支える仕組みで、今は紙の書類が多い分野である。XinFin（シンフィン）という組織が2019年6月に本番のネットワークを公開した。Ethereum のアプリの仕組み（EVM）と互換性があり、Solidity で書いたプログラムや Ethereum 向けの道具を使える。XDC はこのチェーンの手数料とステーキングに使うトークンである。

== 仕組み ==
コンセンサスは「XinFin Delegated Proof of Stake（XDPoS）」と呼ばれる委任型のプルーフ・オブ・ステークで、今は改良版の XDPoS 2.0 を使う。ブロックを作るのは「マスターノード」と呼ばれる検証者で、大きな額の XDC を預けた運営者が務め、投票で上位の108ノードが選ばれる。ブロックはおよそ2秒ごとに作られ、公式資料では取引の確定まで2〜4秒とされる。運営は金融の通信の国際規格 ISO 20022 との親和性をうたっているが、規格の側がそれを認めたわけではない。秘密にしたいデータのための許可制の「サブネット」も用意している。サブネットの状態は本体のチェーンに記録される。

== トークン（XDC）の設計 ==
XDC は取引手数料の支払いと、マスターノードの担保に使われる。2019年の本番開始時、総量は当初の白書の1,000億枚から375億枚に減らされた。配分の細かい数字や解除の予定は、公式の資料が更新されており、数字がかみ合わない箇所もある。使う時は最新の公式資料を見る必要がある。本番のネットワークでは、マスターノードにも控えのノードにも、それぞれ1,000万 XDC を預ける事が求められる。報酬は900ブロック（約30分）ごとの区切り（エポック）で計算される。

== 歩み ==
XinFin は2019年6月1日に独自の本番ネットワークを公開した。このとき XDC は新しいチェーンのトークンになり、利用者が自分の秘密鍵を持つ形に移った。運営は XDC Foundation（XDC 財団）が担っている。2024年8月には、ネットワークの分散の度合いや処理能力、安全性を評価する技術報告書が公開された。Circle の公式ブログは、USDC（Circle のステーブルコイン）を CCTP v2 という仕組みで XDC 上に出すと案内している。2026年2月1日には、暗号資産の保管会社 BitGo の信託銀行が XDC の保管に対応すると XDC 側が発表した（有料のプレスリリースで、第三者の確認は無い）。

== リスク・注意点 ==
マスターノードになるには1,000万 XDC という大きな額が要り、検証者の数も108に限られるため、誰もが検証に加われるわけではない。企業や金融機関での利用が広がるかどうかが、トークンの使い道を大きく左右する。XDC 側が語る提携や ISO 20022 への対応は、運営側の発表が中心で、第三者が実際の利用量を確かめた資料は少ない。2024年の技術報告書は、著者が運営側に近く、外部の独立した監査ではない。
