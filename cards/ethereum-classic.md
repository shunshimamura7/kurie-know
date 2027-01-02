---
title: Ethereum Classic（ETC）
aliases: イーサリアムクラシック、ETC
checked: 2027-01-03
sources:
  - https://www.bitget.com/news/detail/12560605502682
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
Ethereum Classic（イーサリアムクラシック）は、2016年7月に Ethereum と分かれたブロックチェーンだ。当時、「The DAO」という投資の仕組みから大量の資金が流出した事件を受けて Ethereum がチェーンを書き換えた際、書き換えない元のチェーンを続けたのが始まりである。「コードこそが法」という考えを掲げている。単位は ETC である。

== 仕組み ==
Ethereum と同じ形のスマートコントラクト（自動で動くプログラム）が動く。ただし Ethereum が2022年にステーキング（PoS。トークンを預けて承認に参加する方式）へ移ったのに対し、ETC は今もマイニング（計算の競争で取引を承認する事。PoW と呼ぶ）を続けている。手数料の仕組みは Ethereum の昔の形に近く、手数料は採掘者が受け取る。

== トークン（ETC）の設計 ==
ETC は総量に上限がある。公式の提案書（ECIP-1017）の決まりでは、総量は約2億1,070万枚を超えず、実際はそれより少なくなりうる。1ブロックの報酬は最初の500万ブロックが5 ETC で、その後は500万ブロックごとに20%ずつ減る。決まりから計算すると、ブロック2,500万番の後の報酬は1.6384 ETC、3,000万番の後は約1.31 ETC になる。2026年7月13日の時点で2,500万番まで残り8万ブロック弱で、7月22日ごろに届く見込みと報じられた（CoinEdition、2026年7月）。この速さなら2027年1月にはもう過ぎている計算である。実際に届いた日は確かめられていないので、ブロックエクスプローラ（チェーンの記録を見るサイト）で最新の番号を見るとよい。新しい ETC は採掘の報酬としてだけ出る。

== 歩み ==
2016年7月20日、Ethereum と ETC に分かれた。2017年12月、ブロック500万番で、総量に上限を設ける発行の決まりが始まった。2020年8月には、計算の力の過半数を握った攻撃者による「51%攻撃」を1か月に3回受けた。3回目では7,000ブロック以上の記録が書き換えられた。対策として、大きな書き換えほど受け入れる条件を厳しくする仕組みが、同年10月10日に有効になった。ただし、2024年の更新で既定では使わない設定になり、今はこの守りは働いていない。2025年から2026年にかけては、手数料の決まりを変える「Olympia（オリンピア）」という案が出た。混み具合に応じて基本の手数料が自動で動く仕組みにし、その一部を共同の資金に回す案である。反対する側は、創設時の決まりが変わり、運営が一部に握られるおそれがあると主張し、手数料をすべて採掘者に渡す別の案を出した。公式の提案書の置き場では、2027年1月の時点でも、混み具合で手数料を決める提案（ECIP-1111）は草案のままである。

== リスク・注意点 ==
PoW のチェーンとしては計算の力が比較的小さく、過半数の力を握られると取引が書き換えられる危険がある。発行の報酬は段階的に減るので、採掘者の収入をどう保つかが課題だ。手数料の決まりをめぐる意見の対立が、開発の進み方に影響する可能性もある。

== 日本での扱い ==
{{国内:ETC}}
