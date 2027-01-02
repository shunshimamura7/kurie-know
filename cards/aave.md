---
title: Aave（AAVE）
aliases: アーベ、AAVE、Aave V4、GHO
checked: 2027-01-03
sources:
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
---
== ひとことで ==
Aave（アーベ）は、暗号資産を預けて利息を得たり、担保を入れて借りたりできる分散型の貸し借りプロトコルである。銀行のような運営者はおらず、スマートコントラクトが金利や清算を自動で処理する。AAVE はその運営を投票で決めるガバナンストークンで、保険の役目も持つ。イーサリアムを中心に、多くのチェーンで使われている。

== 仕組み ==
預けた資産は共同のプールに集まり、借りる人はそこから担保の範囲内で借りる。金利はプールの使われ具合に応じて自動で動く。担保の価値が下がり一定の線を割ると、他の人が担保を安く買い取る形で清算される。2026年3月に Ethereum 本番で始まった V4 は「ハブ・アンド・スポーク」型である。資金を集めるハブを置き、個々の市場（スポーク）がハブから決まった上限まで資金を借りる。最初はリスクの度合いが違う3つのハブで始まった。独自のステーブルコイン GHO も発行している。

== トークン（AAVE）の設計 ==
総量は1,600万 AAVE である。2020年に旧トークン LEND を100対1で AAVE に替え、約1,300万枚がこの交換に充てられた。残りは DAO が管理する準備金に置かれた。AAVE と、ステークした stkAAVE は投票に使える。ステークされた AAVE は、プロトコルに穴が空いた時の備え（セーフティモジュール）になり、その代わりに報酬が出る。プロトコルの収益で AAVE を市場から買い戻す事業がある。買い戻しは2025年4月に始まり、同年10月には、週25万〜175万ドル・年5,000万ドルで続ける形にする提案が出た（The Block）。2026年6月に、自動で買い戻す新しい形（Aavenomics 3.0）が始まったと報じられた（The Defiant）。

== 歩み ==
前身は LEND を使った貸付サービスである。2020年7月に LEND から AAVE への移行を発表し、のちに交換が始まった。2024年8月に買い戻しが承認され、2025年4月に実行が始まった。2026年3月に V4 が公開された。同年4月12日には「Aave Will Win」案のうち Aave Labs への資金提供が約75%の賛成で可決された。4月18日には Kelp の rsETH の橋が攻撃され、裏付けの無い rsETH が担保に入れられて不良債権が生じた。12月17日には穴埋めのため金庫から最大3万9,639 ETH を出す案が出て、12月28日の報道では、賛成99.18%で可決された。

== リスク・注意点 ==
スマートコントラクトの不具合や、オラクル（外の価格をチェーンに取り込む仕組み）の誤りで損失が出る危険がある。相場が急に動くと担保が清算され、預けた資産を失うことがある。V4 は新しい設計で、実際の運用の歴史がまだ短い。セーフティモジュールに預けた AAVE は、不足が出た時に一部を没収される決まりで始まった。公式の文書は、新しい備え「Umbrella」が十分な大きさになれば、この没収は止めるとしている（今の扱いは公式で確かめる）。今は別に、預けた資産の証（aToken）や GHO を備えに回す「Umbrella」もあり、こちらも不足が出ると自動で没収される。2026年は運営の主体や資金の配分をめぐって DAO 内の対立が表に出たほか、他社トークンの不具合が不良債権として波及する事も示された。多くのチェーンに展開しており、チェーンごとの危険も重なる。
