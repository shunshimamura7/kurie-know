---
title: Celestia（TIA）
aliases: セレスティア、TIA、ティア、LazyLedger
checked: 2027-01-03
sources:
  - https://coinranking.com/news/celestia-v11-emergency-release-passes-validator-signalling-threshold
  - https://github.com/celestiaorg/celestia-app/blob/main/docs/release-notes/release-notes.md
  - https://www.theblock.co/news/ecosystems/2023-10-31-modular-network-celestia-goes-live-on-mainnet-260167
  - https://docs.celestia.org/learn/TIA/staking-governance-supply/
  - https://blog.celestia.org/matcha/
  - https://www.theblock.co/post/364155/polychain-sells-remaining-62-5-million-tia-stake-to-celestia-foundation-amid-criticism-of-staking-reward-sales-in
  - https://status.celestia.org//incidents/01K4X4ZM53ZPWVTWSMBCQ3VDA7
  - https://cryptobriefing.com/celestia-activates-fibre-validator-uploads-rollups/
---
== ひとことで ==
Celestia（セレスティア）は、他のチェーンのために「データを置いて、誰でも確かめられる状態にする」役目に絞ったブロックチェーンだ。取引の計算はロールアップ（取引をまとめて処理する別のチェーン）などに任せ、Celestia はデータの公開（データ可用性、DA）と順番の確定を受け持つ。たとえるなら、計算は各ロールアップという店が行い、Celestia は全員の帳簿を貼り出す公開の掲示板になる分業だ。この考え方は「モジュラー」と呼ばれる。

== 仕組み ==
ロールアップは、取引のデータを Celestia に「ブロブ」（データのかたまり）として載せ、手数料を TIA で払う。Celestia の特徴は「データ可用性サンプリング」だ。ブロック全体を落とさなくても、一部を抜き取って調べる事で、データがちゃんと公開されているかを確かめられる。取引の承認は、トークンを預けた検証者が行う方式（プルーフ・オブ・ステーク、PoS）で、75の検証者で始まった。2025年11月の大型更新「Matcha」では、ブロックの上限を8MB から最大128MB へ引き上げる仕組みを入れた。2026年10月には更新「v10」で「Fibre」が本番で動き始めたと報じられた。大きなデータを検証者のサーバーへ直接送り、チェーンには支払いの情報や署名などだけを残す仕組みである（Crypto Briefing、2026年10月）。

== トークン（TIA）の設計 ==
始まった時の量は10億 TIA である。配分は、研究開発とエコシステム26.79%、初期の貢献者17.64%、出資者の分のうち後の回が19.67%、最初期の回が15.90%、一般向け20.00%（うちエアドロップ〈無料配布〉とお試し版の参加報酬が7.41%）だ。一般向けは開始時に全て解除された。ほかの分は年月をかけて解除する決まりである（時期は歩みを参照）。このほかに、TIA は毎年新しく発行される。当初の計画は、年8%で始め、率を毎年1割ずつ小さくするものだった。2025年7月の更新「Lotus」で年約5%へ、Matcha で年約2.5%へ下げた。その後、率は毎年、前の年の6.7%分ずつ小さくなり、1.5%で止まる。TIA は、データを載せる手数料、ステーキング（預けて承認に参加する事）、投票（ガバナンス）に使う。Lotus では、ロックされたトークンから出るステーキング報酬も、元のトークンと同じ日までロックする決まりにした。

== 歩み ==
2019年ごろ、前身の LazyLedger の論文が出た。2023年10月31日に本番の最初の版（メインネット・ベータ）が始まり、TIA の取引も始まった。2024年10月30日には、貢献者と出資者の分の3分の1が解除され、残りは少しずつ連続で解除された。2025年7月24日、出資者の Polychain Capital が残りの TIA を Celestia Foundation（財団）に約6,250万ドルで売ったと発表された。解除は、出資者の分が2025年10月、初期の貢献者の分が2026年10月に終わった。研究開発の分は2027年まで続く。2026年11月、ウォレット「Keplr」などで使われていたログインの仕組み（Web3Auth）の問題で、一部の利用者の鍵が外に漏れた。Celestia は緊急の更新「v11」で、対象の41,963の口座を、決まった1つの宛先にしか送れない形などにした（公式の更新の記録／coinranking、2026年11月）。Keplr を SNS などのログインで使っていた人は、公式の案内を確かめる必要がある。

== リスク・注意点 ==
ロールアップ向けにデータの置き場を出す仕組みは他にもあり、競争がある。2025年には、早くから関わった出資者が、ロック中のトークンから出る報酬を売っていたと批判された。発行は年々下がるが、量はまだ増え続けている。Matcha では、検証者が預けた人の報酬から取る手数料の最低の割合を5%から10%へ上げ、引き出しの待ち期間を約14日に短くした。預ける人の取り分に関わる変更である。

== 日本での扱い ==
{{国内:TIA}}
