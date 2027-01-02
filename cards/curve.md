---
title: Curve Finance（CRV・crvUSD）
aliases: カーブ、Curve、CRV、veCRV、crvUSD、Llamalend、YieldBasis
checked: 2027-01-03
sources:
  - https://cointelegraph.com/news/curve-vyper-exploit-whole-story-so-far
  - https://knowledge.curve.finance/user/curve-tokens/crv
  - https://news.curve.finance/curve-2025-year-in-review/
  - https://news.curve.finance/curve-monthly-recap-may-june-2026/
  - https://www.tapbit.com/pt/learn/article/curve-crv-revenue-emissions-crvusd-llamalend-20260929
  - https://unchainedcrypto.com/curve-founders-new-defi-project-wants-to-eliminate-impermanent-loss-with-leveraged-liquidity/
  - https://news.curve.finance/yieldbasis-on-curve-whats-happened-so-far/
  - https://raw.githubusercontent.com/curvefi/curve-stablecoin/master/curve_stablecoin/AMM.vy
  - https://theblock.co/news/defi/2026-06-10-curve-launches-llamalend-v2-first-optimism-supported-250000-op-token-grant-404144
  - https://bitcoinke.io/2026/12/curve-dao-votes-to-soft-pause-100-pools/
---
== ひとことで ==
Curve Finance（カーブ・ファイナンス）は、分散型取引所（DEX。会社に預けず、プログラムを相手に交換する場）の1つである。ステーブルコイン（ドルなどに値段を合わせるトークン）同士など、値動きの近い資産を少ない価格のずれで交換するのが得意だ。独自のステーブルコイン crvUSD や、貸し借りの Llamalend も運営する。CRV は運営の投票や報酬に使うトークンである。

== 仕組み ==
交換は、利用者が資金を出し合った「プール」を相手に行う。Curve のプールは、予想より不利な値段で成立する「スリッページ」が小さくなるよう設計されている。資金を入れた流動性提供者（LP）は、手数料と CRV の報酬を受け取る。crvUSD は暗号資産を担保に発行する。担保の値が下がっても、一度に清算（担保を強制的に売って返済に充てる事）せず、担保を少しずつ crvUSD に換え、値が戻れば担保の暗号資産に換え直す。Llamalend は crvUSD を借りられる貸付市場である。

== トークン（CRV）の設計 ==
CRV は2020年8月にイーサリアムで発行され、上限は約30.3億枚である。配分は、コミュニティ向け発行57%、コアチーム26.4%、初期ユーザー5%、コミュニティ準備5%、投資家3.6%、従業員3%である。チームや投資家などの分は、2024年8月の最後の解除ですべて解除済みと公式の資料にある。新しく出る CRV の量は、毎年8月に約16%ずつ減る。2025年8月には年約1.37億枚から約1.16億枚に下がった。2026年8月には年約9,700万枚になったと報じられた（Tapbit、2026年9月）。CRV を1週間から最長4年ロックすると veCRV になり、長くロックするほど多くもらえる。veCRV を持つと収益の分配を受け、報酬の上乗せや、どのプールに報酬を多く配るかの投票ができる。

== 2023年の事故 ==
2023年7月30日、Vyper という言語の古い版（0.2.15・0.2.16・0.3.0）の不具合を突かれ、再入攻撃（処理の途中で同じ機能を呼び直す攻撃）を防ぐ仕組みが働かず、複数のプールから資産が抜かれた。Cointelegraph の報道では被害は6,100万ドル超とされ、報奨金の申し出などで一部は返されたが、全額ではない。同時に、創業者のエゴロフ氏が CRV を担保に多額（約1億ドルと報じられた）を借りており、CRV の下落で清算が連鎖する恐れが出た。氏は CRV を店頭で割安に売って返済に充て、危機は収まった。

== 歩み ==
2020年8月に CRV が発行され、その後 crvUSD と Llamalend が加わった。2025年5月12日、旧ドメイン curve.fi が DNS（アドレスと接続先を結ぶ仕組み）の乗っ取りを受け、利用者は curve.finance へ移った。公式はコントラクト（チェーン上のプログラム）に被害は無かったとしている。Curve のブログによると、2025年6月、収益の10%を DAO（持ち主の投票で運営する組織）の金庫に入れる事が決まった。2025年9月には DAO の投票で、創業者マイケル・エゴロフ氏の YieldBasis に crvUSD の借り入れ枠が認められ、まもなく本番の市場が始まった。YieldBasis は、借り入れを使って大きくした資金をプールに出し、値動きで目減りする損をなくす事を狙う仕組みだ。2026年5月27日には、別のサービス StakeDAO のトークン vsdCRV（預けた CRV の代わりの証）への攻撃が、Arbitrum（Ethereum の上のチェーン）の Llamalend の市場に及んだ。Curve は借り手に返済を促し、Curve のコントラクトに被害は無いとした。2026年6月には貸し借りの新版 Llamalend v2 が、まず Optimism（Ethereum の上のチェーン）で始まったと報じられた（The Block、2026年6月）。同年12月には、約5万5,000ドルの攻撃を受け、古いプール100個の機能を一部止める投票が行われていると報じられた（BitcoinKE、2026年12月）。その結果は、2027年1月の時点で確かめられていない。

== リスク・注意点 ==
スマートコントラクトの不具合や、ウェブサイトの乗っ取りによる被害の危険がある。正しいアドレスを確かめることが大切である。crvUSD や Llamalend で借りる人は、担保の入れ替えの間も損が出る。値下がりが続けば清算される。YieldBasis のように借り入れを使う仕組みは、相場の動きで損失が大きくなり得る。報酬の配り先は veCRV の投票で決まるため、大口の保有者の影響が大きくなりやすい。ロック中の CRV はすぐには引き出せない。

== 日本での扱い ==
{{国内:CRV}}
