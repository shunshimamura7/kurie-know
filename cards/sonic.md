---
title: Sonic（S）
aliases: MySonic、Sonic Points、ソニックポイント、Sonic Gems、エアドロップ、FTM交換、Andre Cronje、アンドレ・クロニエ、Fantom Foundation、ソニックゲートウェイ、Sonic Gateway、SFC、Fee Monetization、FeeM、ソニック、Sonic、S、Sonic Labs、ソニックラボ、Fantom、ファントム、FTM、フィーマネタイゼーション
checked: 2026-12-24
sources:
  - https://www.soniclabs.com/
  - https://www.soniclabs.com/blog
  - https://www.soniclabs.com/blog/sonic-airdrop-burn-and-final-claim-deadline
  - https://docs.soniclabs.com/llms-full.txt
  - https://decrypt.co/297296
  - https://cointelegraph.com/news/developer-friendly-blockchain-with-evm-compatibility-launches-mainnet
  - https://cryptoslate.com/sonic-labs-launches-ftm-to-s-token-swaps-via-gateway/
  - https://www.theblock.co/post/378505/sonic-labs-fee-monetization-system
  - https://www.theblock.co/post/405450
  - https://www.cryptotimes.io/2026/09/22/sonic-cancels-all-manual-s-token-mints-and-orders-independent-audit/
  - https://cryptobriefing.com/sonic-audit-s-token-supply-48-higher/
  - https://forklog.com/en/sonic-token-supply-48-higher-than-initially-announced/
  - https://www.hokanews.com/2026/12/sonic-burns-917-million-s-tokens.html
---
== ひとことで ==
Sonic（ソニック）は、Sonic Labs が運営する、イーサリアムと同じ形式（EVM 互換）のレイヤー1ブロックチェーンである。もとは Fantom（ファントム）というチェーンで、その作りを新しくして名前も改めた物だ。FTM を持つ人は1対1で S に交換できた。基本の通貨が S で、2024年12月18日にメインネットが始まった。公式は、秒間40万件の処理と1秒未満の確定を特徴に挙げている。

== 仕組み ==
一番の特徴は「Fee Monetization（FeeM）」で、アプリを作った開発者が、そのアプリが生んだ手数料の多くを受け取れる。公式ドキュメントでは、1件の手数料の90%が開発者向け、5%が検証者、5%が焼却である。2025年11月には、利用量に応じて開発者の取り分を15〜90%の段階にする案が報じられた。イーサリアムとは橋「Sonic Gateway」でつながる。入金の確定はイーサリアム側で約15分、Sonic 側で約1秒だ。Gateway か Sonic が14日続けて止まった時は、預けた資産をイーサリアム側で取り戻せる。

== トークン（S）の設計 ==
S は手数料、ステーキング、検証者の運営、投票に使う。2024年12月の発表の総量は31.75億で、別に1.905億 S をエアドロップ（無料配布）で配るとされた。ブロック報酬として、1日に約191,965 S（年約7,000万 S）が新しく出る。検証者になるには最低50万 S の自己ステークが要る。エアドロップは利用者向けのポイントと開発者向けのジェムで配られ、2026年4月の公式ブログは、未請求の約3,269万 S を同年10月15日の期限後に焼却できるとした。

== 総量の食い違い（2026年11月） ==
2026年11月20日、Ledgity の監査が公表された。チェーン上の S は4,701,361,519枚で、発表時の31.75億より約48%多い。内訳は、FTM からの1対1の交換が約39.6億、事業開発（エアドロップ含む）で出された約5.135億、残りが検証者の報酬である。Sonic Labs は、手動で出す機能を契約から外すこと、未配布エアドロの9,170万 S の焼却、報酬の上限を手数料の焼却後で年約1.48%にすることを示した。焼却は12月15日に実行されたと報じられている（オンチェーンの数字を引いた二次報道）。

== 歩み ==
2024年12月17日に公式がエクスプローラーの公開を告げ、18日にメインネットの開始を発表した（発表文の日付行には13日も混在するが、Decrypt の掲載日が18日で、本文が「本日発表」とあるため18日とした）。2025年9月に Mitchell Demeter 氏が CEO となり、2026年2月に辞任した。2026年6月20日、Andre Cronje 氏ら3人が取締役を退き、Matt Visser 氏が CEO、Kosta Kourkoumelis 氏が COO を務めると発表された。9月22日、Visser 氏は手動の発行をすべて取りやめ、独立した監査を頼むと伝えられた。12月10日の公式ブログは、耐量子の署名への移行を2027年第1四半期から始める計画を示した。

== リスク・注意点 ==
秒間40万件などの速さの数字は公式の主張で、実際の使われ方での数字ではない。発表した総量と監査の数字に約48%の差が出たため、総量はどの時点の出所かを見る必要がある。手動で S を出せる機能が残っていた事は、報道で指摘された論点だった。経営陣は1年ほどで二度交代し、DeFi の預かり額も、2025年5月の11億ドル超から2026年6月に約2,600万ドルへ減ったと報じられた。橋は安全性の要で、公式は3社の監査を受けたとしている。
