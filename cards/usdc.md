---
title: USD Coin（USDC）
aliases: USDC、ユーエスディーシー、USDコイン、Circle、サークル、CRCL、ステーブルコイン
checked: 2027-01-03
sources:
  - https://cointelegraph.com/news/circle-arc-mainnet-launch-usdc-native-gas
  - https://www.theblock.co/news/ecosystems/2026-09-16-circle-launches-arc-mainnet-blackrock-and-visa-among-validators-mints-10-billion-arc-tokens-415250
  - https://www.circle.com/transparency
  - https://www.circle.com/pressroom/3-3-billion-of-usdc-reserve-risk-removed-dollar-de-peg-closes
  - https://www.cnbc.com/2023/08/22/coinbase-takes-stake-in-stablecoin-firm-circle-shuts-down-usdc-consortium.html/
  - https://www.aol.com/news/stablecoin-issuer-circle-raises-1-220139359.html
  - https://www.theblock.co/news/regulation/2026-07-10-stablecoin-firm-circle-wins-final-occ-approval-to-open-national-trust-bank-407876
  - https://www.cov.com/en/news-and-insights/insights/2025/07/the-genius-act-becomes-law-key-provisions-from-the-federal-stablecoin-regulatory-framework
  - https://www.fsa.go.jp/common/diet/217/02/gaiyou.pdf
  - https://prtimes.com/main/html/rd/p/000000144.000059421.html
  - https://www.theblock.co/news/business/2025-03-25-circle-to-launch-usdc-stablecoin-in-japan-through-sbi-vc-trade-other-local-exchanges-to-follow-347896
  - https://cointelegraph.com/news/japan-s-sbi-vc-trade-launches-retail-usdc-lending-as-stablecoin-use-grows
  - https://bitbank.cc/knowledge/breaking/article/d04c59sa7d
  - https://crypto.news/circle-renews-coinbase-usdc-deal-rules-out-dividends/
  - https://www.mofo.com/resources/insights/261028-occ-finalizes-rule-implementing
---
== ひとことで ==
USD Coin（USDC）は、1枚が1米ドルと同じ価値を保つように作られたステーブルコイン（円やドルなど国のお金に値を連動させた暗号資産）である。米国の Circle（サークル）が発行している。USDT に次ぐ大きさのドル連動コインとして、取引や送金、DeFi（運営会社を通さず、プログラムで貸し借りや交換をする仕組み）で広く使われている。ユーロに連動する EURC も同じ会社が出している。

== 仕組み ==
Circle は、発行した USDC と同じ額のドル建て資産を準備金として持つ。公式の透明性ページによれば、準備金の大半は Circle Reserve Fund という、米証券取引委員会（SEC）に登録された、米国債などで運用する投資信託（政府型 MMF）に置かれ、残りは大手銀行などの現金である。内訳は毎週公表され、会計事務所による確認報告は毎月出る。Circle の財務諸表の監査は、2022年度から大手会計事務所の Deloitte（デロイト）が担っている。Circle に口座を持つ事業者などは、USDC を1対1で米ドルに換えられる。一般の人は、扱う取引所などを通して売る。

== トークン（USDC）の設計 ==
USDC はドルに連動するトークンで、持っているだけでは利息は付かず、投票の権利も無い。発行量は需要に合わせて増減し、上限はない。ドルを預けると新しく発行され、ドルに戻すと消える。複数のチェーンにあるため、送る時は受け取り側が同じチェーンに対応しているかを確かめる必要がある。

== 歩み ==
2018年、Circle が USDC を始めた。2023年3月、準備金のうち33億ドル（全体の約8%）を預けていたシリコンバレー銀行が破綻し、USDC は一時1ドルを割った。預金の全額保護が決まると、ずれは解消に向かった。2023年8月、運営の決まりを話し合う組織 Centre（米国の取引所 Coinbase も関わった）は閉じられ、Coinbase が Circle の株を持つ形に変わった。2025年6月、Circle は株式記号 CRCL でニューヨーク証券取引所に上場した。2025年7月18日に米国でステーブルコインの法律「GENIUS 法」が成立した。

== 歩み（2025年12月以降） ==
2025年12月に、Circle は米通貨監督庁（OCC）から国法信託銀行（国の免許で資産を預かる銀行）の仮承認を受け、2026年7月に最終承認を得た。2026年8月には、準備金から出る収入を Coinbase と分け合う契約を、同じ条件で2029年まで3年延ばしたと発表した（crypto.news、2026年8月）。2026年9月16日には、手数料を USDC で払う自社のブロックチェーン「Arc」の本番を始めたと報じられた（The Block、2026年9月）。

== 米国の規制 ==
GENIUS 法は、支払い用ステーブルコインの発行体（発行する会社）に、ドルや米国債などでの1対1の準備、準備の分離管理、準備の月次の証明、払い戻しの方針の公開を求める。{{日:2027-01-18|施行日は2027年1月18日の予定である|施行日は2027年1月18日とされた}}（OCC の発表）。OCC は2026年10月21日に細かい規則を決め、払い戻しは原則2営業日以内とした。発行体が利息を払う事は同法で禁じられている（法律事務所 Morrison Foerster の解説、2026年10月）。USDT を出す Tether は米国外の会社で、米国向けには別のコイン USAT を始めている。

== リスク・注意点 ==
発行元の Circle は、法令への対応などで、特定のアドレスの USDC を使えなくする（凍結する）事ができる。USDC の価値は、Circle の準備金と換金の仕組みへの信用に頼っている。準備金を預けた銀行に問題が起きると、1ドルからずれる事がある。プログラムの不具合や、各国の規制の影響も受ける。利息を得るために USDC を会社へ貸す場合は、ただ持つのとは危険が違う。銀行の預金ではなく、貸した先が行き詰まると戻らないおそれがある。

== 日本での扱い ==
日本では USDC は暗号資産ではなく「電子決済手段」として扱われる。SBI VCトレードは電子決済手段等取引業者として登録し、一般の利用者向けに USDC を扱っている（2025年3月26日からと発表）。2026年3月には、USDC を期間を決めて貸し、利息を受け取るサービスを始めたと報じられた（Cointelegraph、2026年3月）。取り扱いを始める時の案内では入出金はイーサリアムのチェーンだけで、1回の取引や出金は100万円までなどの制限があった。違うチェーンで送ると失うおそれがあるので、今の対応は送る前に公式の案内で確かめる。
