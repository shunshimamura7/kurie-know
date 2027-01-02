---
title: Aave（AAVE）
aliases: アーベ、AAVE、Aave V4、GHO
checked: 2027-01-03
sources:
  - https://cryptobriefing.com/aave-dao-resolves-weth-deficit-rseth/
  - https://aave.com/docs/developers/safety-module
  - https://aave.com/help/umbrella/stake
  - https://thedefiant.io/news/defi/aave-confirms-aavenomics-3-0-live-buybacks-dao-spending-cut
  - https://aave.com/docs/ecosystem/aave
  - https://theblock.co/news/defi/2020-07-29-defi-lending-aave-token-73336
  - https://cointelegraph.com/news/aave-buyback-proposal-passes-among-holders
  - https://www.theblock.co/news/defi/2025-10-22-aave-dao-token-buyback-program-revenue-zeller-aci-375677
  - https://www.theblock.co/post/395617/aave-v4-launches-ethereum-mainnet
  - https://www.theblock.co/post/397138/aave-dao-approves-25-million-aave-labs-funding-grant-in-binding-aave-will-win-vote
  - https://cointelegraph.com/news/aave-weighs-treasury-contribution-clear-kelp-exploit-debt
  - https://finance.yahoo.com/markets/crypto/articles/aave-dao-approves-39-639-013400166.html
  - https://thedefiant.io/news/defi/aave-dao-makes-usd50-million-annual-token-buybacks-permanent
  - https://thedefiant.io/news/defi/aave-dao-votes-to-consolidate-all-revenue-under-aave-token
  - https://unchainedcrypto.com/aave-dao-passes-aave-will-win-proposal-directing-100-of-product-revenue-to-token-holders-unchained/
  - https://theblock.co/news/business/2026-11-05-payward-affiliated-fund-clients-buy-aave-token-stake-secondary-market-aave-says-434798
---
== ひとことで ==
Aave（アーベ）は、暗号資産を預けて利息を得たり、担保を入れて借りたりできる分散型の貸し借りプロトコル（決まりに沿って動くサービス）である。銀行のような運営者はおらず、スマートコントラクト（自動で動くプログラム）が金利や清算（担保を売って返済にあてる事）を処理する。AAVE はその運営の投票に使うガバナンストークンである。預けた AAVE を不足の穴埋めに使う、保険のような役目もあったが、新しい仕組みへ移りつつある。イーサリアムを中心に、多くのチェーンで使われている。

== 仕組み ==
預けた資産は共同のプールに集まり、借りる人はそこから担保の範囲内で借りる。金利はプールの使われ具合に応じて自動で動く。担保の価値が下がり一定の線を割ると、他の人が担保を安く買い取る形で清算される。2026年3月に Ethereum の本番環境で始まった V4（4番目の版）は「ハブ・アンド・スポーク」型である。資金を集めるハブを置き、個々の市場（スポーク）がハブから決まった上限まで資金を借りる。最初はリスクの度合いが違う3つのハブで始まった。独自のステーブルコイン（ドルなどに値を合わせたコイン）GHO も発行している。

== トークン（AAVE）の設計 ==
総量は1,600万 AAVE である。2020年に旧トークン LEND を100対1で AAVE に替え、約1,300万枚がこの交換に充てられた。残りは DAO（投票で運営する組織）が管理する準備金に置かれた。AAVE と、ステーク（預け入れ）した stkAAVE は投票に使える。ステークされた AAVE は、プロトコルに穴が空いた時の備え（セーフティモジュール）になり、その代わりに報酬が出る。

== 歩み ==
前身は LEND を使った貸付サービスである。2020年7月に LEND から AAVE への移行を発表した。2025年4月に、AAVE の買い戻し（市場から買う事）が始まった。同年10月には年5,000万ドルで続ける案が出て、11月には恒久の仕組みにすると DAO が決めたと報じられた（The Defiant）。

== 2026年の出来事 ==
2026年4月には、「Aave Will Win」という案が約75%の賛成で可決された。Aave の名前が付く製品の収益をすべて DAO の金庫に入れ、開発会社の Aave Labs には開発資金を出す内容である（Unchained、2026年4月）。4月18日には、Kelp というサービスのトークン rsETH（預けた ETH の代わりに受け取るトークン）をチェーン間で移す橋が攻撃され、裏付けの無い rsETH が担保に入れられて不良債権（返らない貸し付け）が生じた。6月には自動で買い戻す新しい形（Aavenomics 3.0）が始まったと報じられた（The Defiant）。11月5日には、取引所 Kraken の親会社 Payward の系列ファンドと顧客が、市場で AAVE を買ったと発表された。量と金額は明かされていない（The Block、2026年11月）。12月17日には、この不良債権の穴埋めのため DAO の金庫から最大3万9,639 ETH を出す案が出て、賛成99.18%で可決されたと同月28日に報じられた（Yahoo Finance、2026年12月）。その後に穴埋めが行われ、Ethereum の中心の市場の不足は無くなったと30日に報じられた（Crypto Briefing、2026年12月）。

== リスク・注意点 ==
スマートコントラクトの不具合や、オラクル（外の価格をチェーンに取り込む仕組み）の誤りで損失が出る危険がある。相場が急に動くと担保が清算され、預けた資産を失うことがある。V4 は新しい設計で、運用の歴史がまだ短い。不足を埋める備えには「Umbrella」という新しい仕組みもあり、預けた資産の証（aToken）や GHO をここに入れると、不足の時に自動で没収される。AAVE を預けるセーフティモジュールは、報酬が出る代わりに、不足の時は一部を没収される決まりで始まった。公式の文書は、Umbrella が十分な大きさになれば AAVE の没収は止めるとしている。今も没収の対象かは、預ける前に公式の案内で確かめたい。2026年には、収益の扱いなどをめぐる DAO 内の対立も表に出た。多くのチェーンに展開しており、チェーンごとの危険も重なる。

== 日本での扱い ==
{{国内:AAVE}}
