---
title: Filecoin（FIL）
aliases: ファイルコイン、FIL
checked: 2026-12-24
sources:
  - https://filecoin.io/blog/filecoin-circulating-supply
  - https://docs.filecoin.io/basics/what-is-filecoin/crypto-economics
  - https://www.filecoin.io/blog/filecoin-in-2025-year-in-review
  - https://cryptobriefing.com/filecoin-six-year-vesting-ends-fil-issuance/
  - https://www.kucoin.com/blog/filecoin-fil-tokenomics-vesting-supply-cut
  - https://filecoin.io/blog/filecoins-nv28-fire-horse-network-upgrade-is-here
---
== ひとことで ==
Filecoin（ファイルコイン）は、ネット上の空きストレージを持つ人と、データを預けたい人をつなぐ分散型の保存ネットワークだ。保存を引き受ける「ストレージプロバイダー」は、データを本当に持ち続けている事を暗号の証明で示し、その見返りに FIL を受け取る。IPFS を作った Protocol Labs が始めた計画である。

== 仕組み ==
ストレージプロバイダーは、ディスクを「セクター」という単位でネットワークに約束する。セクターの約束は最短180日で、期限は最長1,278日先まで決められる。保存を続けている事は WindowPoSt という定期的な証明で示す。証明を出せないとセクターは故障扱いになり、罰則を受ける。新しいブロックを作る権利は WinningPoSt という証明で決まり、勝ったプロバイダーがブロック報酬と手数料を得る。2023年にはスマートコントラクトを動かす FVM（Filecoin Virtual Machine）が加わった。

== トークン（FIL）の設計 ==
FIL はネットワーク手数料、保存の支払い、プロバイダーの担保（pledge）に使う。検証済みの客のデータを預かる契約（FIL+）は報酬の重みが10倍になり、良質な需要を呼ぶ工夫とされる。公式ブログによると、採掘報酬は「ベースライン発行」が最大7億7,000万 FIL、半減期6年の「シンプル発行」が3億3,000万 FIL である。将来の報酬用の予備が3億 FIL ある。Protocol Labs に3億 FIL、Filecoin Foundation に1億 FIL が割り当てられ、どちらも開始から6年かけて少しずつ解放された。この解放は2026年10月に終わり、報道では年間の新規供給が約75％前後減ると伝えられた。初期の投資家（SAFT）の分は最長3年で解放された。採掘報酬は25%がすぐ使え、残りは180日かけて解放される。罰則の分は焼却される。

== 歩み ==
2017年のトークン販売（ICO）で約2.5億ドルを集め、2020年10月15日にメインネットが動き始めた。2023年3月に FVM が入り、Filecoin の上で DeFi などのアプリを作れるようになった。2025年には、ブロックの確定を速める Fast Finality（F3）、データを持っている事を手軽に示す PDP（Proof of Data Possession）、ネットワーク更新の NV25〜NV27 が入った。2025年には、保存と支払いをまとめて扱う「Filecoin Onchain Cloud」も発表された。2026年5月には更新 NV28「Fire Horse」が入り、パスキーでの署名への対応や手数料の決め方の変更などが加わった。

== リスク・注意点 ==
仕組みが複雑で、担保や罰則のルールを理解しないままプロバイダーになると損をする事がある。保存の需要が報酬に見合うかどうかは、長く議論されてきた点だ。2020年10月からの6年の解放で供給が増え続けた時期があり、解放後も採掘報酬による発行は続く。分散型ストレージには Arweave などの競合があり、普通のクラウド保存とも比べられる。ネットワークの更新は頻繁で、仕様が変わる事もある。
