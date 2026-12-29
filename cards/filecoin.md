---
title: Filecoin（FIL）
aliases: ファイルコイン、FIL
checked: 2026-12-29
sources:
  - https://filecoin.io/blog/filecoin-circulating-supply
  - https://docs.filecoin.io/basics/what-is-filecoin/crypto-economics
  - https://www.filecoin.io/blog/filecoin-in-2025-year-in-review
  - https://cryptobriefing.com/filecoin-six-year-vesting-ends-fil-issuance/
  - https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here
  - https://spec.filecoin.io/systems/filecoin_token/token_allocation/
---
== ひとことで ==
Filecoin（ファイルコイン）は、ネット上の空きストレージを持つ人と、データを預けたい人をつなぐ分散型の保存ネットワークだ。保存を引き受ける「ストレージプロバイダー」は、データを本当に持ち続けている事を暗号の証明で示し、その見返りに FIL を受け取る。IPFS を作った Protocol Labs が始めた計画である。

== 仕組み ==
ストレージプロバイダーは、ディスクを「セクター」という単位でネットワークに約束する。セクターの約束は最短180日で、期限は最長1,278日先まで決められる。保存を続けている事は WindowPoSt という定期的な証明で示す。証明を出せないとセクターは故障扱いになり、罰則を受ける。新しいブロックを作る権利は WinningPoSt という証明で決まり、勝ったプロバイダーがブロック報酬と手数料を得る。2023年にはスマートコントラクトを動かす FVM（Filecoin Virtual Machine）が加わった。

== トークン（FIL）の設計 ==
FIL はネットワーク手数料、保存の支払い、プロバイダーの担保（pledge）に使う。最大供給量は20億 FIL で、配分は採掘（保存の報酬）が70%、Protocol Labs が15%、資金調達が10%、Filecoin Foundation が5%である（公式の仕様書）。採掘分のうち、保存の報酬が11億 FIL、将来用の予備が3億 FIL である。Protocol Labs と財団の分は開始から6年かけて解放され、2026年10月15日に終わる予定と報じられた（記事は10月10日付）。報道は、年間の新規供給が約8,800〜8,900万 FIL から約2,100〜2,200万 FIL に減るとの見積もりを載せている（算出元は記事に書かれておらず、採掘の進み方しだいとされる）。検証済みの客のデータを預かる契約（FIL+）は報酬の重みが10倍になる。

== 歩み ==
2017年にトークン販売（ICO）が行われ、資金調達分の10%のうち7.5%が売られた。2020年10月15日にメインネットが動き始めた。2023年3月に FVM が入り、Filecoin の上で DeFi などのアプリを作れるようになった。2025年には、ブロックの確定を速める Fast Finality（F3）、データを持っている事を手軽に示す PDP、ネットワーク更新の NV25〜NV27 が入り、保存と支払いをまとめて扱う「Filecoin Onchain Cloud」も発表された。2026年5月には更新 NV28「Fire Horse」が入り、パスキーでの署名への対応や手数料の決め方の変更などが加わった。2026年10月15日に Protocol Labs と財団の6年の解放が終わる予定と報じられた。

== リスク・注意点 ==
仕組みが複雑で、担保や罰則のルールを理解しないままプロバイダーになると損をする事がある。保存の需要が報酬に見合うかどうかは、長く議論されてきた点だ。2020年10月からの6年の解放で供給が増え続けた時期があり、解放後も採掘報酬による発行は続く。分散型ストレージには Arweave などの競合があり、普通のクラウド保存とも比べられる。ネットワークの更新は頻繁で、仕様が変わる事もある。

== 日本での扱い ==
国内の登録業者のうち、bitFlyer の売買単位の表（2026年12月29日確認）と bitbank の取扱一覧には、FIL は載っていない。bitFlyer の表は完全な取扱一覧とは限らず、ほかの業者の扱いは各社の公式の一覧で確かめる必要がある。取扱の有無や売買の方法は業者ごとに違い、後から変わる事もあるので、口座を作る前に公式の一覧で今の状況を確かめるのがよい。
