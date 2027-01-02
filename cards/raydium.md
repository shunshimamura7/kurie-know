---
title: Raydium（RAY）
aliases: レイディウム、RAY、LaunchLab、ローンチラボ
checked: 2027-01-03
sources:
  - https://docs.raydium.io/products/launchlab/creator-fees
  - https://docs.raydium.io/ray/ray-token-white-paper
  - https://docs.raydium.io/ray/ray-buybacks
  - https://blockworks.com/token-transparency/filing/raydium
  - https://blockworks.com/news/raydium-token-holder-report
  - https://www.theblock.co/post/195712/solana-based-exchange-raydium-suffers-2-million-exploit
  - https://www.theblock.co/post/347360/pump-fun-launches-dex-called-pumpswap-to-instantly-migrate-graduated-tokens
  - https://bitflyer.com/ja-jp/commission
  - https://bitbank.cc/guide/pair
  - https://www.theblock.co/news/ecosystems/2026-06-10-raydium-dex-1-34-million-exploit-retired-amm-program-treasury-cover-losses-404304
---
== ひとことで ==
Raydium（レイディウム）は、ソラナ（Solana）上で動く分散型取引所（DEX）である。注文板ではなく、資金をためたプールを相手に交換する AMM（自動で値段を決める仕組み）を使う。資金を入れて手数料を受け取る人を流動性提供者と呼ぶ。新しいトークンを立ち上げる場 LaunchLab も運営する。RAY はこの取引所のトークンで、手数料の一部で買い戻されている。

== 仕組み ==
プールは3種類ある。昔からの型（AMM v4）、作りを簡単にした型（CPMM）、価格の範囲を決めて資金を置ける型（CLMM、集中流動性）である。手数料は AMM v4 が取引額の0.25%、CLMM が0.01〜2%、CPMM が0.25〜4%の範囲だ。LaunchLab では誰でもトークンを作って売り出せる。買われるほど値段が上がる仕組み（ボンディングカーブ）で取引し、手数料は1%。作り手が受け取る手数料が設定される事もあり、その上限は2026年12月7日の更新で0.5%から1%に上がった（公式文書）。条件を満たすと通常のプールに移る。本人確認済みの人だけが取引できる、現実資産（株や債券などをトークンにした物）向けのプールもある。

== トークン（RAY）の設計 ==
総量は5億5,500万枚で固定され、追加発行は無い。公式の資料の配分は、流動性の提供者に報酬を出すための備蓄34%、提携・エコシステム（関連する取り組み）30%、チーム20%、初期の流動性8%、コミュニティ6%、助言者2%である。チームなどの分は毎日少しずつ解除され、その解除は2024年2月21日に終わった。エアドロップ（無料の配布）は行っていない。取引手数料は、AMM v4 では88%が流動性提供者、12%が RAY の買い戻しに回る。CLMM と CPMM では、84%が流動性提供者、12%が買い戻し、4%が運営の資金になる。

== 歩み ==
2021年2月に始まった。2022年12月、運営用のアドレスが乗っ取られ、8つのプールから約440万ドル相当が引き出された（The Block が伝えた事後報告による）。ミームコイン（話題で売買されるコイン）の発行の場 Pump.fun では、条件を満たしたトークンが Raydium へ移っていた。2025年3月に Pump.fun が自前の取引所 PumpSwap を始め、Raydium へ移るトークンは減ったと報じられた。同年4月に LaunchLab を始め、9月に投資商品の会社 21Shares が RAY の上場商品（ETP。証券の取引所で売り買いする投資商品）を出した。2026年6月には、使わなくなった古い AMM のプログラムから約134万ドルが流出した。Raydium は運営の資金で補うと説明した（The Block、2026年6月）。

== リスク・注意点 ==
運営の鍵や、残っている古いプログラムが狙われる危険がある。管理の権限が少数の鍵に集まっていると、被害が大きくなりやすい。LaunchLab のような場には、すぐに値が崩れる物や詐欺まがいの物も混じる。名前をまねた偽のトークンや偽サイトにも注意したい。流動性提供者は値動きで損をする事がある。取引量は相場、とくにミームコインの熱に左右され、手数料や買い戻しの量も変わる。競合の Pump.fun などに流れが移る事もある。

== 日本での扱い ==
{{国内:RAY}}海外の取引所を使う場合は、日本の登録業者ではないため、利用者を守る仕組みが違う点に注意が要る。
