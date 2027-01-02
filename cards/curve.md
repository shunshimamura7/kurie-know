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
Curve Finance（カーブ・ファイナンス）は、分散型取引所（DEX。会社に預けず、プログラムを相手に交換する場）である。ステーブルコイン（ドルなどに値段を合わせるトークン）同士など、値動きの近い資産を少ない価格のずれ（スリッページ）で交換するのが得意だ。独自のステーブルコイン crvUSD や、貸し借りの場「Llamalend（ラマレンド）」も運営する。CRV は投票や報酬に使うトークンだ。

== 仕組み ==
交換は、利用者が資金を出し合った「プール」を相手に行う。資金を入れた流動性提供者（LP）は、手数料と CRV を受け取る。crvUSD は暗号資産を担保に発行する。担保の値が下がっても、一度に清算（担保を強制的に売って返済に充てる事）せず、担保を少しずつ crvUSD に換え、値が戻れば担保の暗号資産に換え直す。Llamalend では crvUSD を借りられる。

== トークン（CRV）の設計 ==
CRV は2020年8月にイーサリアムで発行され、上限は約30.3億枚である。配分は、コミュニティ向け発行57%、コアチーム26.4%、初期ユーザー5%、コミュニティ準備5%、投資家3.6%、従業員3%である。チームや投資家などの分は、2024年8月の最後の解除ですべて解除済みと公式の資料にある。新しく出る CRV の量は、毎年8月に約16%ずつ減る。2026年8月には年約9,700万枚になったと報じられた（Tapbit、2026年9月）。CRV を1週間から最長4年ロックする（引き出せないように預ける）と、投票権の veCRV になり、長くロックするほど多くもらえる。veCRV を持つと収益の分配を受け、報酬の上乗せや、どのプールに報酬を多く配るかの投票ができる。

== 2023年の事故 ==
2023年7月30日、スマートコントラクト（自動で動くプログラム）を書く言語 Vyper の古い版の不具合を突かれ、再入攻撃（処理の途中で同じ機能を呼び直す攻撃）を防ぐ仕組みが働かず、複数のプールから資産が抜かれた。Cointelegraph の報道では被害は6,100万ドル超とされ、返せば一部を報酬にするという呼びかけなどで一部は返されたが、全額ではない。この時、創業者のマイケル・エゴロフ氏が CRV を担保に多額（約1億ドルと報じられた）を借りており、CRV の下落で清算が連鎖する恐れが出た。同氏は CRV を取引所を通さず相手に直接、割安で売って返済に充て、危機は収まった。

== 歩み ==
CRV の発行後、crvUSD と Llamalend が加わった。2025年5月12日、旧ドメイン curve.fi が DNS（アドレスと接続先を結ぶ仕組み）の乗っ取りを受け、利用者は curve.finance へ移った。公式はコントラクトに被害は無かったとしている。Curve のブログによると、2025年6月、収益の10%を DAO（持ち主の投票で運営する組織）の金庫に入れる事が決まった。2025年9月には DAO の投票で、エゴロフ氏の新しいサービス YieldBasis に crvUSD の借り入れ枠が認められ、まもなく本番の市場が始まった。YieldBasis は、借り入れを使って大きくした資金をプールに出し、値動きで目減りする損をなくす事を狙う仕組みだ。2026年5月には、別のサービスのトークンへの攻撃が Llamalend の一部の市場に及んだ。Curve は借り手に返済を促し、自らのコントラクトに被害は無いとした。2026年6月には貸し借りの新版 Llamalend v2 が、まず Optimism（Ethereum の外で処理して手数料を抑えるチェーン）で始まったと報じられた（The Block、2026年6月）。同年12月には約5万5,000ドルの攻撃を受け、古いプール100個の価格基準の自動調整を止める案が投票にかけられた（BitcoinKE、2026年12月）。交換や引き出しは止めない。{{日:2027-01-04|締め切りは1月3日。|結果は2027年1月の時点で確かめられていない。}}

== リスク・注意点 ==
スマートコントラクトの不具合や、ウェブサイトの乗っ取りによる被害の危険がある。正しいアドレスを確かめることが大切である。crvUSD や Llamalend で借りる人は、担保が少しずつ入れ替えられている間にも損が出る。値下がりが続けば清算される。借り入れを使う仕組み（YieldBasis など）は、相場の動きで損失が大きくなり得る。報酬の配り先は veCRV の投票で決まるため、大口の保有者の影響が大きくなりやすい。ロック中の CRV はすぐには引き出せない。

== 日本での扱い ==
{{国内:CRV}}
