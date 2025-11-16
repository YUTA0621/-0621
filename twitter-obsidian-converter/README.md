# Twitter to Obsidian Converter

XのツイートURLからObsidian用のマークダウンノートを自動生成するCLIツールです。

## 機能

- ツイートURLからツイート情報を取得
- Obsidian形式のマークダウンノートに変換
- フロントマター（メタデータ）の自動生成
- ハッシュタグ、メンション、メディアURLの抽出
- エンゲージメント情報（いいね、リツイート、リプライ数）の記録
- カスタマイズ可能な出力先とファイル名

## インストール

### 必要な環境

- Node.js 18以上
- npm または yarn

### セットアップ

```bash
# リポジトリをクローン
cd twitter-obsidian-converter

# 依存関係をインストール
npm install

# TypeScriptをビルド
npm run build
```

## Twitter API設定

このツールを完全に利用するには、Twitter APIのBearer Tokenが必要です。

1. [Twitter Developer Portal](https://developer.twitter.com/) にアクセス
2. アプリケーションを作成し、Bearer Tokenを取得
3. `.env`ファイルを作成:

```bash
cp .env.example .env
```

4. `.env`ファイルにBearer Tokenを設定:

```
TWITTER_BEARER_TOKEN=your_actual_bearer_token_here
```

**注意**: APIキーがない場合でも基本的な機能は動作しますが、ツイート本文やエンゲージメント情報は取得できません。

セットアップガイドを表示:
```bash
npm start setup
```

## 使い方

### 基本的な使用方法

```bash
# ツイートを変換（デフォルト出力先: ./obsidian-tweets）
npm start convert "https://twitter.com/username/status/1234567890"

# または x.com のURL
npm start convert "https://x.com/username/status/1234567890"
```

### オプション

```bash
# 出力先を指定
npm start convert "https://twitter.com/username/status/1234567890" -o ./my-notes

# カスタムファイル名を指定
npm start convert "https://twitter.com/username/status/1234567890" -f "my-tweet-note"

# 両方を指定
npm start convert "https://twitter.com/username/status/1234567890" -o ./my-notes -f "important-tweet"
```

### グローバルにインストール（オプション）

```bash
npm install -g .

# その後、どこからでも実行可能
tweet2obs convert "https://twitter.com/username/status/1234567890"
```

## 出力例

生成されるマークダウンファイルの例:

```markdown
---
date: 2024-01-15
author: "山田太郎"
username: taro_yamada
url: https://twitter.com/taro_yamada/status/1234567890
tags:
  - tweet
  - author/taro_yamada
  - プログラミング
  - TypeScript
---

# Tweet - 山田太郎 - 今日はTypeScriptで新しいプロジェクトを始めました！

> 今日はTypeScriptで新しいプロジェクトを始めました！
> Obsidianとの連携ツールを作っています。
> #プログラミング #TypeScript

## メタ情報

- **投稿者**: 山田太郎 (@taro_yamada)
- **投稿日時**: 2024/01/15 14:30
- **URL**: https://twitter.com/taro_yamada/status/1234567890

## エンゲージメント

- いいね: 42
- リツイート: 8
- リプライ: 3

## ハッシュタグ

#プログラミング #TypeScript

## メモ

<!-- ここにツイートに関するメモを記入 -->
```

## プロジェクト構造

```
twitter-obsidian-converter/
├── src/
│   ├── index.ts          # CLIエントリーポイント
│   ├── twitter.ts        # Twitter API連携
│   ├── obsidian.ts       # Obsidianノート生成
│   └── types.ts          # 型定義
├── dist/                 # ビルド出力
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
└── README.md
```

## 開発

```bash
# 開発モードで実行
npm run dev convert "https://twitter.com/username/status/1234567890"

# ビルド
npm run build

# ビルド後実行
npm start convert "https://twitter.com/username/status/1234567890"
```

## トラブルシューティング

### Twitter API エラー

```
Twitter API error: 401 - Unauthorized
```

- `.env`ファイルにBearer Tokenが正しく設定されているか確認
- Bearer Tokenの有効期限が切れていないか確認

### ツイートURLが認識されない

```
Invalid tweet URL
```

- URLが正しい形式か確認（`https://twitter.com/username/status/数字` または `https://x.com/username/status/数字`）
- URLが完全な形式であることを確認

## ライセンス

MIT

## 貢献

プルリクエストやイシューの報告を歓迎します！

## 今後の改善案

- [ ] バッチ処理（複数ツイートを一度に変換）
- [ ] Obsidianのデイリーノートへの自動追加
- [ ] スレッド全体の取得と変換
- [ ] 画像の自動ダウンロード
- [ ] カスタムテンプレート対応
- [ ] Webインターフェース
