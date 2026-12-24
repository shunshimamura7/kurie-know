---
title: IOTA（IOTA）
aliases: アイオータ、IOTA、MIOTA、IOTA Rebased、Tangle、タングル、IOTA財団、TWIN、ADAPT
checked: 2026-12-24
sources:
  - https://blog.iota.org/rebased-mainnet-upgrade/
  - https://docs.iota.org/about-iota/FAQ
  - https://crypto.news/what-to-know-about-iotas-rebased-upgrade/
  - https://blog.iota.org/update-q2-2026/
  - https://www.media.mit.edu/publications/cryptanalysis-of-curl-p-and-other-attacks-on-the-iota-cryptocurrency/
  - https://blog.iota.org/curl-disclosure-beyond-the-headline-1814048d08ef
  - https://blog.iota.org/trinity-attack-incident-part-1-summary-and-next-steps-8c7ccc4d81e8/
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
---
== ひとことで ==
IOTA（アイオータ）は、2015年に始まった暗号資産のプロジェクトで、モノのネットや貿易の書類のやり取りなど、実社会での利用を目指してきた。もとは「Tangle（タングル）」という網の目の形の台帳を使っていたが、2025年5月の「Rebased（リベースド）」という大きな更新で、検証者が合意して記録を作る普通のブロックチェーンに近い形へ作り変えた。開発の中心は非営利の IOTA 財団である。

== 仕組み ==
昔の IOTA は、取引を並べて同時に処理する Tangle を使い、取引の確定は財団が動かす「コーディネーター」という中央のノードに頼っていた。Rebased でこれを無くし、持ち主が検証者に IOTA を預けて選ぶ委任型のプルーフ・オブ・ステーク（DPoS）に移った。台帳は物（オブジェクト）を単位に記録する形になり、Move という言語のスマートコントラクトが第1層で動く。Move は、資産を「物」として安全に扱うために作られたプログラム言語である。合意の方式には Mysticeti を使い、検証者どうしの合意を速く行う。通常時は1秒未満の確定を目指す。2026年4月23日には、新しい合意の仕組み Starfish が本番で動き始めた。

== トークン（IOTA）の設計 ==
もとの IOTA は手数料が無いのが特徴だった。Rebased 後は、ごく小さな手数料がかかり、その手数料は焼却される。公式の FAQ によると、ステーキングの報酬として1つの区切り（エポック）ごとに約76万7,000 IOTA が新しく作られ、始めの年あたりの増え方は約6%になる。報酬は、預けた量と検証者の手数料率に応じて、検証者と預けた人に配られる。更新のときに、持ち主がトークンを移し替える必要は無かった。

== 歩み ==
2015年にプロジェクトが始まった。2017年9月、ボストン大学と MIT の研究者が、IOTA 独自のハッシュ関数 Curl に弱点があるとする論文を公表した。IOTA 側はその前の8月に Curl を Keccak-384 を使う Kerl に置き換えていた。2020年2月12日には公式ウォレット Trinity が外部部品の混入で攻撃され、約50の鍵から資金が盗まれたため、財団がコーディネーターを止めた。2025年5月5日、Stardust から新しいネットワークへ移る Rebased の更新が始まった。検証者は13から段階的に増やす計画だった。古いウォレット Firefly は使えなくなった。2026年4月23日、Starfish が本番で動き出した。同年5月、アフリカの貿易のデジタル化計画「ADAPT」の最初の国として、ケニア・ナイジェリア・モロッコが選ばれた。

== リスク・注意点 ==
Rebased は作りを大きく変えた更新で、昔の解説や古いウォレットの情報は今は当てはまらない事が多い。手数料が無いという以前の特徴も変わった。報酬のための新しい発行があるため、ステーキングしない人の持ち分の割合は薄まる。検証者の数や必要な預け入れの量は資料によって違いがあり、最新の公式資料で確かめる必要がある。貿易などの実社会での利用は、相手国の政府や機関の動きに左右される。

== 日本での扱い ==
国内の登録業者のうち、bitFlyer の取扱の表と bitbank の銘柄一覧には、IOTA は載っていない（2026年12月24日に各社の公式ページで確認）。ほかの業者の扱いは各社の公式の一覧で確かめるのがよい。取扱の有無や売買の方法は業者ごとに違い、後から変わる事もある。海外の取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
