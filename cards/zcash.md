---
title: Zcash（ZEC）
aliases: ジーキャッシュ、ゼットキャッシュ、ZEC
checked: 2027-01-03
sources:
  - https://dailycoin.com/zcash-nu8-upgrade-quantum-security-sapling-funding/
  - https://www.okx.com/en-us/help/okx-to-list-zcash-zec-for-spot-trading
  - https://theblock.co/learn/ecosystems/what-is-zcash-zec-435779
  - https://zodl.com/zcash-halvening-nu6-embracing-the-new-dev-fund
  - https://support.gemini.com/hc/en-us/articles/31178576402971-Zcash-Halving-NU6-Network-Upgrade
  - https://www.theblock.co/news/ecosystems/2026-01-08-zcash-developers-form-new-company-384737
  - https://cointelegraph.com/news/zcash-devs-split-from-electric-coin-company-plan-to-create-new-firm
  - https://www.theblock.co/news/ecosystems/2026-07-28-zcash-ironwood-upgrade-launching-new-shielded-pool-after-orchard-vulnerability-409934
  - https://decrypt.co/374577/zcash-activates-ironwood-upgrade-counterfeiting-scare
  - https://www.theblock.co/news/markets/2023-12-29-okx-privacy-coins-delisting-269613
  - https://blockworks.com/news/crypto-exchanges-delisting-privacy-coins
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://www.theblock.co/news/markets/2026-11-06-zcashs-nu7-goes-live-435807
  - https://theblock.co/news/regulation/2026-08-25-grayscale-debuts-zcash-etf-412654
  - https://www.theblock.co/amp/post/392878/zcash-open-development-lab-raises-25-million-crypto-investors-paradigm-a16z-others
  - https://cryptoslate.com/zcash-activates-quantum-protection-but-roughly-12-million-zec-may-need-to-move/
---
== ひとことで ==
Zcash（ジーキャッシュ）は、ゼロ知識証明という暗号の技術を使い、送り手・受け手・金額を隠した取引ができる暗号資産だ。2016年10月に始まった。Bitcoin のコードをもとに、大学の研究者たちの秘匿の研究から生まれた。隠す取引と、Bitcoin のように中身が見える取引のどちらも選べる点が特徴である。ゼロ知識証明とは、中身を見せずに「正しい」と示す技術だ。たとえば、パスワードそのものを見せずに、知っていると相手に納得させるようなものである。単位は ZEC。

== 仕組み ==
マイニング（PoW。計算の競争で取引を承認する方式）を使う。アドレスは大きく2種類ある。「透明なアドレス」は Bitcoin と同じく中身が見える。一方「シールド（隠した）アドレス」の間の取引は、中身を隠したまま正しさだけを証明する。2022年5月の更新で、隠した取引の置き場「Orchard」が加わった。ここで使う新しい証明の方式により、仕組みを始める前に秘密の値を作る儀式が要らなくなった。

== トークン（ZEC）の設計 ==
ZEC の上限は2,100万枚で、Bitcoin と同じだ。新しい ZEC は採掘の報酬として出て、約4年ごとに半分になる。2024年11月の2回目の半減期で、1ブロックの報酬は1.5625 ZEC になった。同じ時の更新で、報酬の80%が採掘者へ、8%が助成金の団体へ、12%が積立に回るようになり、この12%は保有者の投票で助成先を決める基金に使われている。8%の助成金は2026年12月の更新 NU8 で終わり、将来の開発などのための積立に回る形に変わるとされた（DailyCoin、2026年12月）。この時、開発会社への直接の配分はなくなった。2026年11月5日の更新で、ブロックの間隔は75秒から25秒になった。1ブロックの報酬も約3分の1になり、新しく出る量の速さや半減期の予定はほぼ変わらない。次の半減期は2028年11月ごろの予定である。取引手数料の60%はいったん流通から外して積み立て、2031年ごろから報酬として出し直す予定だ。

== 歩み ==
2026年1月、長く開発を担ってきた Electric Coin Company（ECC）の社員全員が、親団体の理事会との対立から辞め、新しい会社を作ると発表した（The Block・Cointelegraph）。その会社 Zcash Open Development Lab は、3月に2,500万ドルを超える資金を集めたと報じられた（The Block、2026年3月）。5月、研究者の Taylor Hornby 氏が Orchard に偽の ZEC を作れるおそれのある弱点を見つけ、6月に開発者が緊急の修正を入れた（Decrypt）。7月28日に、隠した取引の新しい置き場（プール）「Ironwood」が動き出し、古い置き場 Orchard からの引き出しには量を確かめる仕組みが付いた。8月には米国で Grayscale の Zcash の ETF（証券口座で売買できる投資信託、銘柄記号 ZCSH）が始まった（The Block）。12月半ばの更新 NU8 では、量子コンピュータでも破りにくいとされる署名「Bonsai」を使う、新しい透明なアドレスが加わった。今ある透明なアドレスの ZEC は自動では守られず、対応するウォレットで新しいアドレスへ移す必要がある。隠した取引の ZEC は、この守りの対象外である（CryptoSlate、2026年12月）。同じ更新で、古い隠した置き場 Sapling には新しく入れられなくなり、引き出しだけができるとされた（DailyCoin、2026年12月）。

== リスク・注意点 ==
取引を隠せる性質から、規制の面で厳しく見られている。海外の取引所 OKX は2024年1月5日付で ZEC の取引ペアを廃止すると発表し（The Block、2023年12月）、2025年11月24日に現物の取引を再び始めた。開発の体制は2026年に大きく揺れたが、辞めた社員の側は、仕組みそのものに影響はないとした。Orchard の弱点について Decrypt は、使われた形跡は示されていないが、隠した取引なので悪用の有無は証明できないと伝えた。2026年11月の更新で、最も古い置き場「Sprout」に残っていた ZEC は使えなくなった。

== 日本での扱い ==
{{国内:ZEC}}
