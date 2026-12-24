---
title: Sonic（S）
aliases: MySonic、Sonic Points、ソニックポイント、Sonic Gems、エアドロップ、FTM交換、Andre Cronje、アンドレ・クロニエ、Fantom Foundation、ソニックゲートウェイ、Sonic Gateway、SFC、Fee Monetization、FeeM、ソニック、Sonic、S、Sonic Labs、ソニックラボ、Fantom、ファントム、FTM、フィーマネタイゼーション
checked: 2026-12-24
sources:
  - https://www.soniclabs.com/
  - https://docs.soniclabs.com/llms-full.txt
  - https://decrypt.co/297296
  - https://cryptoslate.com/sonic-labs-launches-ftm-to-s-token-swaps-via-gateway/
---
== ひとことで ==
Sonic（ソニック）は、Sonic Labs が運営する、イーサリアムと同じ形式（EVM 互換）のレイヤー1のブロックチェーンである。基本の通貨が S である。公式は、秒間40万件以上の処理と1秒未満の確定を特徴に挙げている。

== 仕組み ==
平均の手数料は1件あたり約0.001ドルと公式は説明している（2026年12月時点）。一番の特徴は「Fee Monetization」で、アプリを作った開発者が、そのアプリが生んだ手数料の90%を受け取れる。1件の手数料の内訳は、90%が開発者向けの財布、5%が検証者、5%が焼却である。イーサリアムとはブリッジの「Sonic Gateway」でつながる。Gateway は Sonic の検証者が運営する。万一に備え、Gateway か Sonic が14日続けて止まった時は、橋に預けた資産をイーサリアム側で取り戻せる。

== トークン（S）の設計 ==
S は手数料、ステーキング、検証者の運営、投票（ガバナンス）に使う。ブロック報酬として、SFC というコントラクトが1日に約191,965 S（年約7,000万 S）を新しく出す。預けた S を引き出すには14日の待ち時間がある。検証者になるには最低50万 S の自己ステークが要り、上限は自己ステークの16倍である。公式の目安では、預け入れ率50%で年約3.0%の利回りである（検証者の手数料15%を引く前の数字として書かれている）。

== 歩み ==
Sonic のメインネットは2024年12月13日に始まり、Fantom と同じチームが作った。Fantom の CEO だった人が、Fantom は2019年からほぼ100%動き続けたと語っている。FTM を持つ人は、MySonic という画面か Sonic Gateway で、FTM を S に1対1で交換できる。最初の90日間は FTM と S を行き来でき、その後は FTM から S への一方向だけとされた。S の総量は FTM と同じ31.75億で、このほか1.905億 S が、ポイント（利用者向け）とジェム（開発者向け）によるエアドロップで配られると発表された。Fantom のチェーンはその後も動き続けるとされた。

== リスク・注意点 ==
秒間40万件などの速さの数字は公式の主張で、実際の使われ方での数字ではない。Fee Monetization は、開発者に手数料を回す分、検証者の取り分が小さい設計である。ブリッジは安全性の要になる部分で、公式は3社の監査を受けたとしている。
