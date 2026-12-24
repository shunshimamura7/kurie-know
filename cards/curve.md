---
title: Curve Finance（CRV・crvUSD）
aliases: カーブ、Curve、CRV、veCRV、crvUSD、Llamalend、YieldBasis
checked: 2026-12-24
sources:
  - https://cointelegraph.com/news/curve-vyper-exploit-whole-story-so-far
  - https://knowledge.curve.finance/user/curve-tokens/crv
  - https://news.curve.finance/curve-2025-year-in-review/
  - https://news.curve.finance/curve-monthly-recap-may-june-2026/
---
== ひとことで ==
Curve Finance（カーブ・ファイナンス）は、ステーブルコイン同士など値動きの近い資産を、少ない価格のずれで交換するのが得意な分散型取引所（DEX）である。独自のステーブルコイン crvUSD や、貸し借りの Llamalend も運営する。CRV は運営の投票や、流動性提供者への報酬に使うトークンである。

== 仕組み ==
Curve のプールは、似た値段の資産を交換する時に、予想より不利な値段で成立する「スリッページ」が小さくなるよう設計されている。資金を入れた流動性提供者（LP）は手数料と CRV の報酬を受け取る。crvUSD は暗号資産を担保に発行するステーブルコインで、担保の値が下がると一度に清算せず、少しずつ担保を入れ替えて危険を下げる仕組みを持つ。Llamalend は crvUSD を借りられる貸付市場で、2025年には創業者マイケル・エゴロフ氏の YieldBasis も crvUSD を使って始まった。

== トークン（CRV）の設計 ==
CRV は2020年8月にイーサリアムで発行され、上限は約30.3億枚である。チームや投資家などの分はすでに全て解除済みである。新しい CRV は LP への報酬として出され、その量は毎年8月に約16%ずつ減る。2025年8月には年約1.37億枚から約1.16億枚に下がった。CRV を1週間から最長4年ロックすると veCRV になり、長くロックするほど多くもらえる。veCRV を持つと収益の分配を受け、報酬の上乗せや、どのプールに報酬を多く配るかの投票ができる。

== 2023年の事故 ==
2023年7月30日、Vyper という言語の古い版（0.2.15・0.2.16・0.3.0）の不具合を突かれ、再入攻撃を防ぐ仕組みが働かず、複数のプールから資産が抜かれた。報道では被害は6,100万ドル超とされ、攻撃者は後に報奨金の申し出を受けて資金を返した。同時に、創業者のエゴロフ氏が CRV を担保に約1億ドルを借りており、CRV の下落で清算が連鎖する恐れが出た。氏は CRV を店頭で割安に売って返済に充て、危機は収まった。

== 歩み ==
2020年8月、CRV が発行された。その後 crvUSD と Llamalend が加わった。2025年5月12日、旧ドメイン curve.fi が DNS の乗っ取りを受け、利用者は curve.finance へ移った。公式はコントラクトに被害は無かったとしている。2025年6月、収益の10%を受け取る DAO の金庫が決まった。2025年には crvUSD の担保に cbBTC などが加わった。対応するチェーンも Hyperliquid や Monad などに広がった。2026年5月27日には StakeDAO の vsdCRV への攻撃が Arbitrum 上の Llamalend の市場に及び、Curve は借り手に返済を促した（公式は Curve のコントラクトに被害は無いとした）。6月には YieldBasis V3 が動き始めた。

== リスク・注意点 ==
スマートコントラクトの不具合や、ウェブサイトの乗っ取りによる被害の危険がある。2025年の DNS 攻撃のように、正しいアドレスを確かめることが大切である。crvUSD や Llamalend は、急な値下がりで担保が減る危険がある。YieldBasis のようにレバレッジを使う仕組みは、相場の動きで損失が大きくなり得る。veCRV は長くロックするほど力が増すため、大口の保有者の影響が大きくなりやすい。ロック中の CRV はすぐには引き出せない。
