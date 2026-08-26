# 稟議紙面テンプレート

AI社員で会社を回す実験で使っている稟議の形を、だれでも使えるように整理しました。決める人が、背景、案、理由、費用を1枚で見られる印刷用テンプレートです。

- MIT Licenseで利用できる
- 6節、承認欄、朱の判子でできている
- 採用しなかった案も残り、後から「なぜ決めたか」を追える

![1枚にまとめる6つの節](figs/six-sections.svg)

## 使い方

1. `template.html` を作業用の名前で複製します。
2. 角括弧のプレースホルダーを置き換え、6節を埋めます。
3. 次のコマンドで配布用の単一HTMLとPDFを作ります。

```bash
bash build.sh examples/sample.html
```

![テンプレートから配布用ファイルを作る流れ](figs/build-flow.svg)

同じディレクトリに `examples/sample.dist.html` が生成されます。実行可能なChromeが見つかれば、`examples/sample.pdf` も生成されます。Chromeの場所は `CHROME` 環境変数で指定できます。

```bash
CHROME="/path/to/chrome" bash build.sh examples/sample.html
```

単一HTMLにはCSSとローカル画像が埋め込まれます。Google Fontsの`<link>`は保持されます。オンラインでは指定フォント、オフラインではOS標準の代替書体で表示されます。

## ジェネレータ（docs/generator/）

`docs/generator/index.html` は、見出しメタと6節をフォームで編集できる静的Webツールです。比較表は最大4選択肢 × 6評価軸です。

![ブラウザで編集して保存する流れ](figs/generator-overview.svg)

- CSS込みの単一HTMLをダウンロードまたは印刷できる
- 下書きはブラウザの `localStorage` にだけ保存される
- 外部送信、決済、外部API、解析タグはない

`base.css` を更新したら、次のコマンドで `generator.js` への再埋め込みとGitHub Pages用コピーを更新します。

```bash
bash build-generator.sh
```

詳細は `docs/generator/README.md` を参照してください。

## 6節

| 節 | 書くこと |
|---|---|
| 1. 承認してほしい事項 | 承認する対象を1行にする |
| 2. 前提知識 | 用語、背景、これまでの流れを初見の人向けに説明する |
| 3. 要点（何を・なぜ） | 内容、目的、規模、期待する効果を短く示す |
| 4. 比較検討 | いくつかの案を同じ軸で比べ、不採用案も残す |
| 5. 推奨と決定理由 | 推す案と理由を書き、決める人が理由を追記する |
| 6. 費用・やらない場合 | 初期・継続費用、時間、見送る影響、主なリスクをまとめる |

特に大切なのは「承認事項1行」「前提知識」「比較検討」です。決める範囲をしぼり、初めて読む人も選べて、後から理由を確かめられる形にします。

## デザイン

テーマは、新聞／エディトリアル × 朱の判子です。

- 書体：Shippori Mincho / Zen Kaku Gothic New / IBM Plex Mono（Google Fonts）
- 配色：生成り `#f4efe4`・墨 `#1b1a17`・朱 `#c8301e`
- 印刷：アニメーションと固定表示を解除し、表や見出しの不自然な改ページを抑える

## 公開前の確認

認証情報、外部サービスの識別子、社内の個人名、顧客名、実際の金額が入っていないことを確認してください。`examples/sample.html` の名称と金額は架空です。

## ライセンス

MIT License。詳細は `LICENSE` を参照してください。

## AI協業の開示

このテンプレートとREADMEは 青木 博資（KADO）がAI社員（Claude / Codex）と制作しました。設計判断と最終確認は人間が行っています。


