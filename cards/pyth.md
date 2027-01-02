---
title: Pyth Network（PYTH）
aliases: パイス、ピス、Pyth、PYTH、パイスネットワーク
checked: 2027-01-03
sources:
  - https://www.pyth.network/blog/understanding-the-pyth-tokenomics
  - https://pyth.network/blog/where-pyth-is-now-looking-towards-2024
  - https://docs.pyth.network/price-feeds/core/how-pyth-works
  - https://www.theblock.co/news/business/2025-12-12-pyth-token-buyback-program-33-dao-treasury-monthly-pyth-purchases-382357
  - https://docs.pyth.network/price-feeds/core/upgrade/how-it-works
  - https://cryptobriefing.com/pyth-dao-approves-100-revenue-pyth-buybacks/
  - https://www.cryptotimes.io/2026/05/22/pyth-network-hit-by-multi-hour-oracle-outage-disrupting-defi-operations-across-chains/
---
== ひとことで ==
Pyth Network（パイス・ネットワーク）は「オラクル」の一つで、暗号資産などの値段のデータをブロックチェーンへ届ける。オラクルとは、チェーンの外の情報を中へ運ぶ仕組みである。「パブリッシャー」（値段の出し手）と呼ばれる取引会社や取引所が、値段を直接出す作りになっている。PYTH は運営の投票などに使うトークンである。

== 仕組み ==
出し手の値段はまとめられ、ばらつきの幅を示す「信頼区間」が付く。まとめた値段には、5つのルーター（値段を集めて署名する装置）のうち3つ以上の署名が付く。使う側のアプリは、必要な時に署名つきの値段を取りに行き、自分のチェーンのプログラムへ渡す。これを「プル型」と呼び、値段を絶えず書き込む型より費用を抑えやすい。値段の取得には API キー（利用者ごとの鍵）が要る。アプリがチェーン上の値段の更新を忘れると、古い値段を使う危険がある。

== トークン（PYTH）の設計 ==
上限は100億枚で、最初に出回ったのは15%だった。配分は、関連する事業や仲間を育てる分が52%、出し手への報酬が22%、開発が10%、非公開の販売が10%、コミュニティと公開時の配布が6%である。残りの85%は動かせない状態（ロック）に置かれ、開始から6・18・30・42か月後の4回に分けて解ける設計である。持ち主は投票で、手数料や報酬の仕組みを決める。2025年12月には、DAO（持ち主の投票で運営する組織）の資金で PYTH を市場から買い戻してためる「PYTH Reserve」が発表された。当初は、毎月、DAO の資金の33%を上限に買う決まりだった。2026年10月には、DAO に入る製品の収益のうち対象と決めた分を、すべて買い戻しに使う決まりへの置き換えが承認されたと発表された。Reserve の保有は約4,100万〜4,200万枚と報じられた（Crypto Briefing、2026年10月）。

== 歩み ==
Pyth は Solana というブロックチェーン上で始まった。2023年11月には、Pyth のデータを使ったアプリの利用者などに向け、9万を超えるウォレットを対象に無料の配布（エアドロップ）が行われた。2025年には機関向けの有料サービス Pyth Pro が始まった。2026年5月22日には、値段を作っていた専用チェーン Pythnet が止まり、4時間を超えて値段の更新が途絶えた。Pyth Pro は動き続けた（CryptoTimes、2026年5月）。同年8月26日の大きな更新で、Pythnet の運用は終わった。署名の役も、Wormhole（チェーン同士で情報を運ぶ別の仕組み）から今のルーターに移った。

== リスク・注意点 ==
ロックの解除は4回に分かれ、3回分の時期（2024年5月・2025年5月・2026年5月ごろ）は過ぎた。{{日:2027-05-21|残る1回は2027年5月ごろの予定で、出回る量がまとまって増えうる。|残る1回の予定の時期（2027年5月ごろ）も過ぎた。}}買い戻しの規模は、売上の伸びに左右される。署名を担うルーターは5つと少ない。値段に誤りがあると、使う DeFi（会社を通さずに貸し借りや交換をするサービス）に大きな影響が出る。オラクルの分野には Chainlink などの競合がある。

== 日本での扱い ==
{{国内:PYTH}}
