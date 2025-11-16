#!/usr/bin/env node

import { program } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import * as dotenv from 'dotenv';
import { fetchTweetData } from './twitter';
import { convertToObsidianNote, formatObsidianNote, generateFileName } from './obsidian';

// 環境変数の読み込み
dotenv.config();

program
  .name('tweet2obs')
  .description('XのツイートURLからObsidian用のマークダウンノートを生成')
  .version('1.0.0');

program
  .command('convert')
  .description('ツイートURLをObsidianノートに変換')
  .argument('<url>', 'ツイートのURL')
  .option('-o, --output <path>', '出力先のディレクトリ', './obsidian-tweets')
  .option('-f, --filename <name>', 'カスタムファイル名（拡張子不要）')
  .action(async (url: string, options) => {
    try {
      console.log('🔍 ツイート情報を取得中...');
      const tweetData = await fetchTweetData(url);

      console.log('📝 Obsidianノートに変換中...');
      const note = convertToObsidianNote(tweetData);
      const markdown = formatObsidianNote(note);

      // 出力先ディレクトリの作成
      const outputDir = path.resolve(options.output);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      // ファイル名の決定
      const fileName = options.filename
        ? `${options.filename}.md`
        : generateFileName(tweetData);
      const filePath = path.join(outputDir, fileName);

      // ファイルの書き込み
      fs.writeFileSync(filePath, markdown, 'utf-8');

      console.log('✅ 完了！');
      console.log(`📄 ファイル: ${filePath}`);
      console.log(`👤 投稿者: ${tweetData.authorName} (@${tweetData.authorUsername})`);
      console.log(`📅 投稿日時: ${new Date(tweetData.createdAt).toLocaleString('ja-JP')}`);
    } catch (error) {
      if (error instanceof Error) {
        console.error('❌ エラー:', error.message);
      } else {
        console.error('❌ 予期しないエラーが発生しました');
      }
      process.exit(1);
    }
  });

program
  .command('setup')
  .description('Twitter APIの設定方法を表示')
  .action(() => {
    console.log(`
📋 Twitter API セットアップガイド

このツールを完全に利用するには、Twitter APIのBearer Tokenが必要です。

1. Twitter Developer Portal にアクセス:
   https://developer.twitter.com/

2. アプリケーションを作成し、Bearer Tokenを取得

3. プロジェクトルートに .env ファイルを作成:
   TWITTER_BEARER_TOKEN=your_bearer_token_here

4. .env ファイルを .gitignore に追加（セキュリティのため）

注意: APIキーがない場合でも、基本的なツイート情報（URL、IDなど）
      のメモを作成できますが、ツイート本文やエンゲージメント情報は
      取得できません。
`);
  });

// デフォルトコマンド（引数なしの場合）
if (process.argv.length === 2) {
  program.help();
}

program.parse();
