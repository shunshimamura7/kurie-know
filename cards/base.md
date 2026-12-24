---
title: Base（Coinbase の L2）
aliases: ベース、Base チェーン、Base L2、Coinbase L2
checked: 2026-12-24
sources:
  - https://www.theblock.co/news/ecosystems/2023-08-09-base-mainnet-onchain-summer-243899
  - https://www.theblock.co/news/ecosystems/2025-09-15-coinbase-incubated-base-network-beginning-to-explore-native-token-creator-jesse-pollak-says-370668
  - https://thedefiant.io/base-inks-profit-sharing-deal-with-optimism
  - https://www.theblock.co/post/390380/coinbase-incubated-base-network-to-ditch-optimism-for-unified-solution
---
== ひとことで ==
Base（ベース）は、米国の大手取引所 Coinbase が育てた、Ethereum の「レイヤー2（L2）」と呼ばれるチェーンだ。Ethereum を「本館」にたとえるなら、L2 は混雑を避けて手続きをまとめて行い、結果だけを本館に届ける別館だ。Ethereum の安全性に頼りながら、取引をより安く速く処理する事を目指している。2023年8月に一般公開された。手数料は ETH で払い、2026年12月時点で Base 専用のトークンは出ていない。

== 仕組み ==
Base はロールアップという方式の L2 である。多くの取引を Base の上でまとめて処理し、その結果を Ethereum に書き込む。初めは Optimism の開発した共通の部品「OP Stack」で作られ、同じ部品を使うチェーンの集まり「Superchain」の一員だった。2026年2月、Base は OP Stack から離れ、Base 自身が管理する一つのコードの集まり（base/base）へ移ると発表した。正しさの証明も、TEE や ZK を使う独自の方式へ切り替える計画とされる。当面は OP Stack の仕様との互換を保つとしている。2023年8月の取り決めでは、Base は取引の並べ替え（シーケンシング）で得た収益のうち、粗利の15%か総収益の2.5%の大きい方を Optimism の共同体に払う。見返りに OP トークンの供給量の最大2.75%を受け取れる。

== トークンの設計 ==
Base には2026年12月時点で、自前のトークンがない。手数料（ガス代）は ETH で払う。Coinbase は以前、Base のトークンを出す予定はないと話していた。2025年9月15日、Base を作った Jesse Pollak（ジェシー・ポラック）氏が、トークンを「検討し始めた」と述べた。Coinbase の Brian Armstrong CEO も検討中だと認めたが、どちらも「はっきりした計画はない」としている。公式の発表がないトークンを、Base の物と思い込まないよう注意がいる。

== 歩み ==
2023年2月にテストネットを公開した。2023年7月に開発者向けのメインネットを始め、2023年8月9日に一般に公開した。その後、誰でも不正を指摘できる仕組み（fault proofs）を入れ、L2 の分散の段階で「Stage 1」に達したと報じられた。2025年9月、トークンの検討を始めたと明らかにした。2026年2月18日ごろ、OP Stack から自前のコードへ移る方針を発表し、何回かのハードフォークで移る計画を示した。

== リスク・注意点 ==
Base は一つの企業である Coinbase の影響が強く、運営の分散はまだ途中の段階である。仕組みを自前のコードへ移す作業は大きな変更で、移行の途中で不具合が出るおそれもある。OP Stack から離れる事で、Optimism の Superchain との関係がどう変わるかは、資料からははっきりしない。トークンは検討中にすぎず、出るかどうか・どんな形になるかは決まっていない。
