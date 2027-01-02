---
title: オラクル（価格の取り込み・Mango Markets 事件）
aliases: オラクル、ブロックチェーンオラクル、オラクル問題、価格フィード、プライスフィード、オラクル操作、Mango Markets、マンゴーマーケッツ、MNGO、アイゼンバーグ
checked: 2027-01-03
sources:
  - https://www.theblock.co/news/ecosystems/2026-07-30-ostium-post-mortem-exploit-410122
  - https://decrypt.co/373566/defi-exploit-ostium-oracle-hack
  - https://chain.link/education/blockchain-oracles
  - https://www.justice.gov/usao-sdny/pr/man-convicted-110-million-cryptocurrency-scheme
  - https://www.justice.gov/opa/pr/man-charged-110-million-cryptocurrency-scheme
  - https://www.axios.com/2024/04/18/avi-eisenberg-convicted-crypto-defi-mango-markets
  - https://www.theblock.co/news/regulation/2025-05-24-u-s-judge-overturns-fraud-convictions-of-mango-markets-exploiter-eisenberg-determining-improper-venue-355666
  - https://www.dlnews.com/articles/defi/prosecutors-appeal-acquittal-of-mango-markets-exploiter/
---
== ひとことで ==
オラクルは、ブロックチェーンの外にある情報を、チェーン上のスマートコントラクト（自動で動くプログラム）に届ける仕組みだ。暗号資産の値段、為替、スポーツの結果などが例になる。DeFi（会社を通さない金融の仕組み）の貸し借りや先物は、担保の値打ちや強制決済（担保が足りなくなった取引を自動で閉じる事）の判断をオラクルの値段に頼るので、値段が狂うと大きな損につながる。2022年の Mango Markets 事件は、この弱点を突いた例として知られる。

== 仕組み ==
ブロックチェーンは改ざんを防ぐために外の世界から切り離されていて、自分では外のデータを取りに行けない。これを「オラクル問題」と呼ぶ。1つの業者だけが値段を届ける形だと、その業者が止まれば古い値段のまま動き、誤った値段を送れば取り消せない結果になる。そこで、複数の独立した運営者が複数のデータ元から値段を集め、まとめた値をチェーンに書き込む分散型のオラクルが使われる。Chainlink の価格フィード（値段を届け続けるサービス）はこの形の代表例である。

== 操作の手口 ==
オラクルの値段が、売買の少ない市場の値段をそのまま使っていると、大きな売買でその値段を一時的に動かせる。動かした値段で担保の値打ちが高く見えれば、その担保で多くの資産を借りて持ち去る事ができる。値段が元に戻った時には、仕組みの側に返ってこない借金と、値打ちの無い担保だけが残る。売買の少ないトークンを担保として認めるほど、この危険は大きくなる。

== Mango Markets 事件 ==
Mango Markets は、MNGO トークンの持ち主が投票で運営を決める分散型の取引所だった。2022年10月11日、アヴラハム・アイゼンバーグ氏は一連の取引で MNGO とその先物（値段の上げ下げに賭ける取引）の値段をつり上げ、ふくらんだ持ち高（取引で持っている分）を担保に他の暗号資産を借りて引き出した。米司法省によると、取られた額は約1億1,000万ドル分である。同氏は2024年4月に陪審で商品詐欺、相場操縦、通信詐欺の有罪とされた。しかし2025年5月、担当判事は有罪の判断を取り消した。理由の1つは、裁判をニューヨークで開いたのは不適切だったという事で、罪の一部については無罪とも判断した。検察はこれを不服として控訴した（DL News、2026年1月）。2027年1月の時点で、結果は確かめられていない。

== 2026年の例（Ostium） ==
2026年7月15日、株や商品の値段に賭ける先物を扱う分散型取引所 Ostium で、約2,375万 USDC（米ドルに連動するトークン）が流出した（当初の報道は約1,800万ドル。The Block、2026年7月）。値段の報告に署名する鍵が奪われ、未来の日付を付けた値段の報告で偽の利益が作られたとされる。Ostium は取引を止め（Decrypt、2026年7月）、同月23日に再開した。市場の値段を動かさなくても、値段を届ける側の鍵が破られれば同じ被害が起きる例である。

== リスク・注意点 ==
DeFi を使う時は、その仕組みがどのオラクルを使い、値段をどこから取っているかが安全性を大きく左右する。分散型のオラクルでも万全ではない。止まりや遅れで、強制決済が遅れたり、正しくない値段で行われたりする事がある。Mango Markets の件のように、損が出た後に法的な責任を問えるかどうかが、はっきりしない場合もある。
