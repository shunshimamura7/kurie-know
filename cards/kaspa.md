---
title: Kaspa（KAS）
aliases: カスパ、KAS
checked: 2026-12-19
sources:
  - https://kaspa.org/?p=55179
  - https://kaspa.org/?p=53214
  - https://wiki.kaspa.org/en/tokenomics
  - https://newreleases.io/project/github/kaspanet/rusty-kaspa/release/v2.0.0
  - https://newreleases.io/project/github/kaspanet/rusty-kaspa/release/v2.0.1
  - https://kaspahub.github.io/post/kaspa-toccata-hard-fork/
  - https://coinranking.com/news/kaspa-cuts-block-rewards-1-8354-kas-december-5-emission
  - https://buttondown.com/kaspalytics/archive/issue-1-toccata-live-covenant-usage-a-block/
  - https://bitflyer.com/ja-jp/virtual-currency-list
---
== ひとことで ==
Kaspa（カスパ）は、マイニング（PoW）で動く暗号資産で、ブロックを一本の鎖でなく網の目のようにつなぐ「ブロック DAG」という形をとる。1秒に10個という速さでブロックを作れるのが特徴だ。2021年11月7日に動き始めた。公式は、事前に作って身内に配る分（プレマイン）がない「フェアローンチ」だったと説明している。単位は KAS である。

== 仕組み ==
Bitcoin のような一本の鎖では、同時にできたブロックの片方は捨てられる。Kaspa の blockDAG では、同時にできた複数のブロックもまとめて取り込み、あとから順番を決める。こうしてブロックの間隔を大きく縮める事を狙っている。2026年12月時点の公式の説明では、ブロックは毎秒10個作られる。2026年6月30日には「Toccata」という更新が入り、L1 の上で使い道を縛る「コベナンツ」の仕組みと、ゼロ知識証明を使うアプリのための土台が加わった。

== トークン（KAS）の設計 ==
新しい KAS はマイニングの報酬としてだけ出る。総量はおよそ287億枚で、30年あまりかけて出し切る計算だ。報酬は Bitcoin のように4年ごとに半分になるのではなく、毎月約5.6%ずつ減り、1年でほぼ半分になる。たとえば2026年12月5日、1ブロックあたりの報酬は約1.94 KAS から約1.84 KAS に下がった。報道によれば、2026年11月時点で総量の約97%がすでに掘られている。残りは長い期間をかけて少しずつ出る。

== 歩み ==
2021年11月7日、事前の配分なしで本番のネットワークが始まった。その後、ノードのソフトを Rust で書き直した版（rusty-kaspa）に移り、ブロックの速さを毎秒1個から毎秒10個に引き上げた。2026年6月30日、Toccata 更新が入り、L1 でのプログラムの機能と、ゼロ知識証明を使う仕組みへの対応が加わった。ノードの運営者は、Toccata に対応した rusty-kaspa v2.0 系への入れ替えが必要になった。

== リスク・注意点 ==
PoW のため、計算の力が一部に集まると攻撃を受けるおそれがある。発行の大半が済んでおり、今後は採掘者の収入のうち手数料の割合が重くなる。Toccata で加わった機能は新しく、使われ方や不具合の有無はこれから分かる。国内の登録業者の主な一覧（bitFlyer・bitbank）には、2026年12月時点で KAS は載っていない。
