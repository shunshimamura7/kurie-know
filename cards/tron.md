---
title: TRON（TRX）
aliases: トロン、TRX、トロンネットワーク
checked: 2027-01-03
sources:
  - https://developers.tron.network/docs/super-representatives
  - https://developers.tron.network/docs/tron-economic-model
  - https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26496
  - https://theblock.co/post/407792/usdt-on-tron-exceeds-90-billion-as-tron-leads-usdt-transfer-volume-with-4-2-trillion-ytd
  - https://www.theblock.co/post/401252/tether-tron-trm-labs-freeze-over-450-million-in-illicit-crypto-assets
  - https://www.dlnews.com/articles/regulation/half-of-illicit-crypto-activity-in-2024-was-on-tron-trm-labs
  - https://bitflyer.com/ja-jp/commission
  - https://www.theblock.co/amp/post/392509/sec-dismisses-claims-against-justin-sun-and-tron-foundation-bittorrent-developer-rainberry-agrees-to-pay-10m-fine
  - https://bitbank.cc/guide/pair
  - https://www.tronweekly.com/u-s-court-issues-final-judgment-in-justin-sun-c/
---
== ひとことで ==
TRON（トロン）は、手数料の安い送金とアプリの利用を目指すレイヤー1のブロックチェーン（アプリが乗る土台の台帳）だ。TRX はその基軸トークンで、ネットワークの資源の確保や、運営者を選ぶ投票に使う。創業者は Justin Sun（ジャスティン・サン）氏である。ステーブルコイン（ドルなどの値段に合わせたコイン）の USDT の送金の場として最もよく使われるチェーンの1つで、Ethereum と同じ形のプログラムも動かせる。

== 仕組み ==
DPoS（委任型のプルーフ・オブ・ステーク）で動く。TRX の持ち主が投票で「スーパー代表（SR）」を選び、上位27者が順番にブロックを作る。27枠を一回りするのに約81秒かかり、1ブロックはおよそ3秒になる。取引には「帯域（Bandwidth）」と「エネルギー（Energy）」という資源を使う。帯域は送金のデータ量、エネルギーはプログラムの計算量に対応する。たとえると、決まった量までは追加の支払いなしで使え、超えた分は使った量だけ払う料金プランに近い。TRX をステーキング（預ける事）すると資源と投票の力が得られ、足りない時は TRX を払って補う。

== トークン（TRX）の設計 ==
TRX は毎ブロック新しく発行される。公式資料によると、ブロックを作った SR に8 TRX、上位127者（ブロックを作る27者の SR と、報酬だけを受ける100者のパートナー）に、得票に応じて合わせて128 TRX が配られる。受け取った側は、初期の設定では2割を自分の分にし、8割を投票した人へ渡す。一方、資源が足りずに TRX で払った分は焼却（使えなくして消す事）される。公式の数字では、帯域は1バイトあたり0.001 TRX、エネルギーは1単位0.0001 TRX である。総量は固定ではなく、発行と焼却のどちらが多いかは日々の利用量で変わる。ステーキングを解く時は、チェーンの設定で決まる日数を待つ。

== 歩み ==
2017年にトークンを売り出して始まった。2023年3月22日、米証券取引委員会（SEC）は Justin Sun 氏と TRON 財団などを訴え、関連会社が2018〜2019年に TRX の取引量を見かけ上ふくらませる取引をしたなどと主張した。2026年3月5日、SEC は和解を発表した。Sun 氏、TRON 財団、BitTorrent 財団への請求は取り下げられ、関連会社の Rainberry は1,000万ドルの民事制裁金を払う。その後、米裁判所が最終判決を出して支払いを命じたと報じられた（TronWeekly、2026年）。2026年7月、TRON DAO（TRON の普及を担う団体）は Tron 上の USDT が900億ドルを超えたと発表した（The Block 掲載のスポンサー記事。同団体の主張）。

== リスク・注意点 ==
ブロックを作る SR は27者と少なく、分散が足りないとの指摘がある。創業者の影響力が強い。USDT の利用が多い分、不正な資金の移動にも使われやすい。分析会社 TRM Labs の報告として、2024年の不正な暗号資産の流れの約半分が Tron 上だったと DL News が報じた（同社は不正な流れの割合が減っている点も示している）。対策として、Tether・TRON・TRM Labs が作った T3 金融犯罪対策ユニットは、2026年5月までに4億5,000万ドル超を凍結したと発表した。USDT は発行元の Tether が凍結できる（動かせなくできる）点にも注意がいる。規制の扱いは国によって違う。資源の仕組みは独特なので、思わぬ額の TRX が手数料としてかかる事がある。

== 日本での扱い ==
{{国内:TRX}}
