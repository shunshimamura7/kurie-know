---
title: Uniswap（UNI）
aliases: ユニスワップ、UNI、ユニ、Unichain、ユニチェーン、UNIfication
checked: 2027-01-03
sources:
  - https://www.bankless.com/read/news/uniswap-passes-v4-fee-overhaul-for-hooked-pools-and-five-more-chains
  - https://blog.uniswap.org/uni
  - https://blog.uniswap.org/unichain-mainnet-is-here
  - https://www.theblock.co/post/338223
  - https://www.theblock.co/post/383742/uniswap-passes-unification-proposal
  - https://cointelegraph.com/news/uniswap-executes-100m-uni-burn-after-fee-switch-approval
  - https://theblock.co/post/408836/uni-burn-poised-to-grow-as-uniswap-governance-votes-on-v4-fees-and-robinhood-chain-expansion
  - https://thedefiant.io/uniswap-revenue-is-soaring-after-v4-fee-switch
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://vote.uniswapfoundation.org/proposals/99
---
== ひとことで ==
Uniswap（ユニスワップ）は、イーサリアムなどで動く分散型取引所（DEX）の仕組みである。取引所の運営者を介さず、スマートコントラクト（自動で動くプログラム）の資金プールを相手にトークンを交換できる。開発は主に Uniswap Labs が担う。UNI はその運営方針を投票で決めるガバナンストークンで、2025年末からは手数料で UNI を焼却（使えなくして減らす事）する仕組みとも結びついた。

== 仕組み ==
交換の相手は人ではなく資金プールで、自動販売機のように決まった式で応じる。価格は注文板ではなく、プールにある2種類のトークンの量から自動で決まる（AMM という方式）。プールに資金を入れた流動性提供者（LP）は、取引手数料を受け取る。v3（3番目の版）では価格の範囲を指定して資金を置ける。2025年1月末に公開された v4 は、全プールを1つのコントラクトにまとめ、手数料などを細かく変えられる「フック」という拡張を加えた。Unichain（ユニチェーン）は Uniswap Labs が作ったイーサリアムのレイヤー2（本体の外で取引をまとめて安く処理するチェーン）で、別のレイヤー2「Optimism」の技術を使うチェーン群の一員として2025年2月に本番が始まった。

== トークン（UNI）の設計 ==
2020年9月に10億 UNI が発行された。配分はコミュニティ60%、チームと将来の従業員約21.3%、投資家約18.0%、助言者約0.7%で、4年かけて解除された（売れるようになった）。4年の解除期間が終わった後は、投票で決めれば、年2%を上限に新しく発行できる。初期の利用者には1アドレス400 UNI が配られた。2025年末に始まった「UNIfication」という改革で、取引手数料の一部をプロトコル（仕組みそのもの）が受け取り、それで UNI を焼却する。Unichain の手数料も、必要経費を除いて焼却に回る。

== 歩み ==
2025年11月、Uniswap Labs と Uniswap Foundation が UNIfication を提案し、12月の投票で賛成99.9%で可決した。この可決で1億 UNI の焼却も実行された（手数料の仕組みを最初から動かしていた場合の見積もり量とされる）。

== 2026年の動き ==
手数料をかける対象は、2026年にかけて多くのチェーンに広がった。2026年7月には、v4 のプールの手数料を有効にする提案（第100号）と、Robinhood Chain（米国の株の売買アプリ会社 Robinhood のチェーン）で v2・v3 の手数料を有効にする提案（第99号）が、7月26日までの期間で最終の投票にかけられた（The Block）。どちらも有効になり、Robinhood Chain の分は7月27日に実行された。2026年12月には、v4 のフックを使うプールの手数料の見直しと、手数料をかけるチェーンをさらに5つ増やす事が可決されたと報じられた（Bankless、2026年12月）。

== リスク・注意点 ==
スマートコントラクトの不具合や、v4 のフックに悪意あるコードが入る危険がある。LP は価格が動くと、ただ保有していた場合より損をすることがある（インパーマネントロスという）。誰でも新しいトークンの売買の場を作れるため、詐欺トークンも並ぶ。本物そっくりの偽サイトもあるので、接続や承認の前に URL と内容を確かめる。プロトコル手数料の導入で、LP の取り分が減るのではとの議論もある。UNI の投票は大口の保有者の影響が大きい。焼却の量は取引量しだいで変わり、決まった額ではない。

== 日本での扱い ==
{{国内:UNI}}海外の取引所や分散型取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
