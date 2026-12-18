# kurie-know

[Kurie Nova](https://kurie-nova.kurie88nova-bitcoin.workers.dev/) の AI アシスタント（クリエ）が使う「知識の帳」を作るリポジトリです。

- 公開されている文（Wikipedia 日本語版・英語版、ethereum.org 日本語版）を段落に分け、[BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3) で向き（埋め込み）にして `data` ブランチに置きます。
- 一覧は `list.txt`。作り方は `know.py`。週1回と手動で作り直します（`.github/workflows/build.yml`）。

## ライセンス・出典
- Wikipedia の文：CC BY-SA 4.0（各記事の執筆者）。`data` ブランチの段落は各記事からの抜粋で、出典（記事名・URL）を付けて使います。
- ethereum.org の文：CC BY 4.0（ethereum.org の寄稿者）。
- 知識カード（`cards/`）：Kurie Nova が公式資料などを読んで自分の言葉で書いた文。CC BY 4.0。読んだ資料はカードの頭の sources に書く。
- このリポジトリのコード：MIT。
