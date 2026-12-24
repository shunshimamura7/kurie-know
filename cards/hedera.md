---
title: Hedera（HBAR）
aliases: ヘデラ、ヘデラハッシュグラフ、Hedera Hashgraph、HBAR、エイチバー
checked: 2026-12-24
sources:
  - https://docs.hedera.com/learn/getting-started/what-is-hedera
  - https://hedera.com/blog/a-new-era-for-hedera
  - https://www.exodus.com/assets/docs/hedera-whitepaper.pdf
  - https://hedera.com/blog/analysis-remediation-of-the-precompile-attack-on-the-hedera-network
  - https://hedera.com/blog/introducing-native-staking-phase-1-on-the-hedera-network
  - https://hedera.com/blog/lg-joins-hedera-governing-council-to-accelerate-innovation-and-adoption-of-public-dlt-globally
  - https://www.businesswire.com/news/home/20251028164577/en
---
== ひとことで ==
Hedera（ヘデラ）は、ブロックチェーンとは違う「ハッシュグラフ」という仕組みで動く公開の分散台帳だ。大企業などでつくる評議会が運営を担う点が大きな特徴である。HBAR はその基軸トークンで、手数料の支払いと、ネットワークを守るためのステーキングに使う。企業向けの記録、資産のトークン化、決済などの用途を狙っている。

== 仕組み ==
ハッシュグラフでは、ノードどうしが「誰から何を聞いたか」という情報まで噂話のように伝え合い、それをもとに取引の順番を計算で決める。公式の説明では、ABFT と呼ばれる強い耐障害性を持ち、取引は3〜5秒で確定する。手数料は米ドル建てで決まり、その時の換算で HBAR で払う。このため、HBAR の値動きがあっても手数料のドル換算はぶれにくい。白書は、送金1件の費用を約0.0001ドルと見込んでいた。手数料は、受け付けるノード・ネットワーク・サービスの3つに分かれる。Ethereum と同じ形のスマートコントラクトも動かせる。

== トークン（HBAR）の設計 ==
白書（2020年版）によると、HBAR の総量は500億枚で固定され、2018年8月のネットワーク始動時に全部が作られて、財務口座（トレジャリー）に入った。最初の配分は、トレジャリーが54.91%、従業員やサービス提供者への権利が16.30%、投資家向けの契約が14.50%、Swirlds（スワールズ）が5.00%、そのほかが少しずつである。トレジャリーの HBAR を動かすには、評議会の過半数の承認が要る。2020年初めに出回っていたのは約4%だった。現在の流通量は公式資料で確かめる必要がある。ステーキングは、公式が「ネイティブステーキング」として段階的に導入した。

== 歩み ==
2018年に Swirlds 社の技術をもとにネットワークが始動し、2019年9月に一般に開かれた。2023年3月9日、スマートコントラクトのコードの不具合を突かれ、分散取引所の資金プールから約60万ドル分のトークンが盗まれた。個人の財布は影響を受けず、3月11日の更新で修正された。2024年、Hedera のコード全体が、Linux Foundation の分散型の技術の部門に「Hiero」として寄付された。2025年5月8日、HBAR Foundation は Hedera Foundation に、Hedera Governing Council は Hedera Council に名前を変えた。2025年10月28日、Canary Capital が現物の HBAR ETF の取引開始を発表した。

== リスク・注意点 ==
運営は評議会という限られた組織が担い、公式の発表でも評議会の運営は「許可制」と説明されている。評議会には LG や Dentons（法律事務所）などの企業が加わっている。このため、誰でも参加できる型のブロックチェーンと比べ、分散の度合いが低いとの見方がある。総量の半分超が当初トレジャリーにあり、その放出の使い方も評議会が決める。2023年の件のように、スマートコントラクトの不具合で資金が盗まれた例がある。ハッシュグラフは他のチェーンと仕組みが違い、使える道具や開発者の数では大手のチェーンに差をつけられている。企業の採用の発表が、そのまま利用の多さにつながるとは限らない。
