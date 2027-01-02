---
title: Ethereum Classic（ETC）
aliases: イーサリアムクラシック、ETC
checked: 2027-01-03
sources:
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1110
  - https://ethereumclassic.org/blog/2023-02-09-ethereum-classic-course-8-ethereum-classics-monetary-policy
  - https://ethereumclassic.org/blog/2025-12-16-the-etc-fee-market-debate
  - https://www.theblock.co/news/ecosystems/2020-08-31-ethereum-classic-etc-third-51-attack-76431
  - https://decrypt.co/44768/ethereum-classics-gambit-to-stifle-51-attacks-make-a-mess
  - https://ecips.ethereumclassic.org/ECIPs/ecip-1121
  - https://raw.githubusercontent.com/ethereumclassic/ECIPs/master/_specs/ecip-1017.md
  - https://raw.githubusercontent.com/ethereumclassic/ECIPs/master/_specs/ecip-1111.md
  - https://www.boerse-express.com/news/articles/ethereum-classic-fifthening-zwischen-august-und-oktober-2026-901282
---
== ひとことで ==
Ethereum Classic（イーサリアムクラシック）は、2016年7月に Ethereum と分かれたブロックチェーンだ。当時、The DAO という大きな資金流出の事件を受けて Ethereum がチェーンを書き換えた際、書き換えない元のチェーンを続けたのが始まりである。「コードこそが法」という考えを掲げ、今もマイニング（計算の競争で取引を承認する事。PoW と呼ぶ）を続けている。単位は ETC である。

== 仕組み ==
Ethereum と同じ形のスマートコントラクト（自動で動くプログラム）が動く。ただし Ethereum が2022年にステーキング（PoS。トークンを預けて承認に参加する方式）へ移ったのに対し、ETC は採掘者が計算で取引を承認する PoW のままだ。手数料の仕組みは Ethereum の昔の形に近く、手数料は採掘者が受け取る。

== トークン（ETC）の設計 ==
ETC は総量に上限がある。公式の提案書 ECIP-1017 の決まりでは、総量は約2億1,070万枚を超えず、実際はそれより少なくなりうる。1ブロックの報酬は最初の500万ブロックが5 ETC で、その後は500万ブロックごとに20%ずつ減る。決まりから計算すると、ブロック2,000万番の後は2.048 ETC、2,500万番の後は1.6384 ETC、3,000万番の後は約1.31 ETC になる。2,500万番には2026年の8〜10月ごろに届くと見込まれていた（Boerse Express、2026年）が、実際に届いた日は確かめられていない。今の報酬は、ブロックエクスプローラ（チェーンの記録を見るサイト）で最新のブロック番号を見ると分かる。2,500万番を過ぎて3,000万番より前なら1.6384 ETC である。新しい ETC は採掘の報酬としてだけ出る。

== 歩み ==
2016年7月20日、Ethereum と ETC に分かれた。2017年12月、ブロック500万番で、総量に上限を設ける発行の決まりが始まった。2020年8月には、計算の力の過半数を握った攻撃者による「51%攻撃」を1か月に3回受けた。3回目では7,000ブロック以上が組み替えられた。対策として、大きな組み替えほど受け入れる条件を厳しくする仕組み MESS が、同年10月10日に有効になった。ただし、2024年の更新で既定では使わない設定になり、今はこの守りは働いていない。2025年から2026年にかけては、手数料の決まりを変える「Olympia」案が出た。混み具合に応じて基本の手数料が自動で動く仕組みにし、その一部を共同の資金に回す案である。反対する側は、創設時の決まりが変わり、運営が一部に握られるおそれがあると主張し、手数料をすべて採掘者に渡す別の案を出した。公式の提案書の置き場では、2027年1月の時点でも、この仕組みの提案（ECIP-1111）は草案のままである。

== リスク・注意点 ==
PoW のチェーンとしては計算の力が比較的小さく、過半数の力を握られると取引が書き換えられる危険がある。発行の報酬は段階的に減るので、採掘者の収入をどう保つかが課題だ。手数料の決まりをめぐる意見の対立が、開発の進み方に影響する可能性もある。

== 日本での扱い ==
{{国内:ETC}}
