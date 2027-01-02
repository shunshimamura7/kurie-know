---
title: Kaspa（KAS）
aliases: カスパ、KAS
checked: 2027-01-03
sources:
  - https://cryptobriefing.com/ledger-patches-seven-apps-move-funds/
  - https://kaspa.org/?p=55179
  - https://kaspa.org/?p=53214
  - https://github.com/kaspanet/rusty-kaspa/releases
  - https://wiki.kaspa.org/en/tokenomics
  - https://eprint.iacr.org/2018/104
  - https://bitflyer.com/ja-jp/virtual-currency-list
  - https://bitbank.cc/guide/pair
  - https://raw.githubusercontent.com/kaspanet/rusty-kaspa/master/README.md
  - https://cryptobriefing.com/kaspa-quantum-resistant-hard-fork-january-2027/
  - https://coinalertnews.com/news/2026/12/21/kaspa-fixed-supply-quantum-fork
  - https://cryptobriefing.com/bitpanda-ledger-kaspa-app-unauthorized-transfer/
  - https://cryptobriefing.com/ledger-private-key-flaw-taproot-accounts
---
== ひとことで ==
Kaspa（カスパ）は、マイニング（計算の競争でブロックを作る方式。PoW）で動く暗号資産で、ブロックを一本の鎖でなく網の目のようにつなぐ「ブロック DAG」（DAG は枝分かれと合流ができるつながり方）という形をとる。ブロックを速く作れるのが特徴だ。2021年11月7日に動き始めた。公式サイトは、公開前に作って身内に配る分（プレマイン）の無い「フェアローンチ」だと説明している。単位は KAS である。

== 仕組み ==
Bitcoin のような一本の鎖では、同時にできたブロックの片方は捨てられる。Kaspa は同時にできた複数のブロックもまとめて取り込み、あとから順番を決める。この順番の決め方は、研究者 Yonatan Sompolinsky（ヨナタン・ソンポリンスキー）氏らの論文が元になっている。

== トークン（KAS）の設計 ==
新しい KAS はマイニングの報酬としてだけ出る。総量はおよそ287億枚で、30年あまりかけて出し切る計算だ。報酬は Bitcoin のように4年ごとに半分になるのではなく、毎月約5.6%ずつ減り、1年でほぼ半分になる。

== 歩み ==
採掘は当初、画像処理用の部品（GPU）でもできたが、のちに採掘専用の機械が主流になった。2025年5月5日の更新（Crescendo）では、ブロックを作る速さを毎秒1個から10個に引き上げた。2026年6月30日の更新（Toccata）では、コインの使い道に条件を付ける仕組み（コベナンツ）と、中身を見せずに正しさを示す技術（ゼロ知識証明）を使うアプリの土台が加わった。{{日:2027-02-01|将来の量子コンピューターに備える更新（ハードフォーク＝ルールの切り替え）を2027年1月下旬に行う計画も報じられた（Crypto Briefing、2026年12月）。|将来の量子コンピューターに備える更新を2027年1月下旬に行う計画も報じられた（Crypto Briefing、2026年12月）。実際に行われたかは確かめられていない。}}

== 2026年12月の流出 ==
2026年12月12日、欧州の取引所 Bitpanda から約15億8,600万 KAS が不正に送られた。同社は、Ledger（鍵を専用の機器で守る財布）の Kaspa 用アプリの欠陥を突かれ、過去の署名から秘密鍵（資産を動かす鍵）を計算されたと説明した。Kaspa の仕組み自体に影響は無く、顧客の残高も守られているとした（Crypto Briefing、2026年12月）。Ledger も Kaspa を含む8つのアプリに署名の欠陥があったと認め、修正を出した。同じアドレスで何度も署名した人には、更新したうえで、資産を新しい口座へ移すよう案内している（Crypto Briefing、2026年12月）。

== リスク・注意点 ==
PoW のため、計算の力が一部に集まると攻撃を受けるおそれがある。専用の機械が要るので、採掘に参加できる人が限られ、一部に偏るおそれもある。新しく出る分が減るにつれ、採掘者の収入のうち手数料の割合が重くなる。追加された機能は新しく、使われ方や不具合の有無はこれから分かる。ルールの切り替えを口実に、復元の言葉（財布を元に戻すための単語の並び）を聞く案内は、詐欺を疑う。

== 日本での扱い ==
{{国内:KAS}}
