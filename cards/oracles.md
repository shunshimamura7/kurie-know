---
title: オラクル（価格の取り込み・Mango Markets 事件）
aliases: オラクル、ブロックチェーンオラクル、オラクル問題、価格フィード、プライスフィード、オラクル操作、Mango Markets、マンゴーマーケッツ、MNGO、アイゼンバーグ
checked: 2026-12-24
sources:
  - https://chain.link/education/blockchain-oracles
  - https://www.justice.gov/usao-sdny/pr/man-convicted-110-million-cryptocurrency-scheme
  - https://www.justice.gov/opa/pr/man-charged-110-million-cryptocurrency-scheme
  - https://www.axios.com/2024/04/18/avi-eisenberg-convicted-crypto-defi-mango-markets
  - https://www.theblock.co/news/regulation/2025-05-24-u-s-judge-overturns-fraud-convictions-of-mango-markets-exploiter-eisenberg-determining-improper-venue-355666
  - https://www.dlnews.com/articles/defi/prosecutors-appeal-acquittal-of-mango-markets-exploiter/
---
== ひとことで ==
オラクルは、ブロックチェーンの外にある情報を、チェーンの上のスマートコントラクトに届ける仕組みだ。暗号資産の値段、為替、スポーツの結果などが例になる。貸し借りや先物の DeFi（分散型金融）は、担保の値打ちや清算の判断をオラクルの値段に頼っているので、その値段が狂うと大きな損につながる。2022年の Mango Markets 事件は、この弱点を突いた例として知られる。

== 仕組み ==
ブロックチェーンは改ざんを防ぐために外の世界から切り離されていて、自分では外のデータを取りに行けない。これを「オラクル問題」と呼ぶ。1つの業者だけが値段を届ける形だと、その業者が止まれば古い値段のまま動き、誤った値段を送れば取り消せない結果になる。そこで、複数の独立した運営者（ノード）が複数のデータ元から値段を集め、まとめた値をチェーンに書き込む分散型のオラクルネットワークが使われる。Chainlink の価格フィードはこの形の代表例である。

== 操作の手口 ==
オラクルの値段が、取引の少ない市場の値段をそのまま使っていると、大きな売買でその値段を一時的に動かせる。動かした値段で担保の値打ちが高く見えれば、その担保で多くの資産を借りて持ち去る事ができる。値段が元に戻った時には、仕組みの側に返ってこない借金と、値打ちの無い担保だけが残る。取引の薄いトークンを担保として認めるほど、この危険は大きくなる。

== Mango Markets 事件 ==
Mango Markets は、MNGO トークンの持ち主が投票で運営を決める分散型の取引所だった。2022年10月11日、アヴラハム・アイゼンバーグ氏は一連の取引で MNGO と先物の値段を意図的につり上げ、ふくらんだ持ち高を担保に他の暗号資産を借りて引き出し、担保は放置した。米司法省によると、取られた額は約1億1,000万ドル分である。同氏は2024年4月18日に陪審で商品詐欺、相場操縦、通信詐欺の有罪とされた。しかし2025年5月、担当判事は裁判地がニューヨークでは不適切だったなどとして、有罪を取り消した。検察はこの取り消しを不服として控訴したと報じられたが、結果は確かめていない。Mango Markets は2025年初めに運営を終えた。

== リスク・注意点 ==
DeFi を使う時は、その仕組みがどのオラクルを使い、値段をどこから取っているかが安全性を大きく左右する。分散型のオラクルでも、元になる市場が薄ければ値段は動かされうる。オラクルの止まりや遅れで、清算が遅れたり、正しくない値段で清算されたりする事もある。Mango Markets の件のように、損が出た後に法的な責任を問えるかどうかも、はっきりしない場合がある。
