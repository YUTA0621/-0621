import { TweetData, ObsidianNote } from './types';

/**
 * ツイートデータをObsidian用のマークダウンノートに変換
 */
export function convertToObsidianNote(tweetData: TweetData): ObsidianNote {
  const date = new Date(tweetData.createdAt);
  const formattedDate = date.toISOString().split('T')[0];
  const formattedDateTime = date.toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  // タグの生成
  const tags = ['tweet', `author/${tweetData.authorUsername}`, ...tweetData.hashtags || []];

  // フロントマターの作成
  const frontmatter = {
    date: formattedDate,
    author: tweetData.authorName,
    username: tweetData.authorUsername,
    url: tweetData.url,
    tags,
  };

  // タイトルの生成（ツイートの最初の50文字程度）
  const title = generateTitle(tweetData);

  // コンテンツの生成
  const content = generateContent(tweetData, formattedDateTime);

  return {
    title,
    content,
    frontmatter,
  };
}

/**
 * タイトルを生成
 */
function generateTitle(tweetData: TweetData): string {
  const maxLength = 50;
  let text = tweetData.text.replace(/\n/g, ' ').trim();

  if (text.length > maxLength) {
    text = text.substring(0, maxLength) + '...';
  }

  return `Tweet - ${tweetData.authorName} - ${text}`;
}

/**
 * マークダウンコンテンツを生成
 */
function generateContent(tweetData: TweetData, formattedDateTime: string): string {
  let content = '';

  // 本文
  content += `> ${tweetData.text.split('\n').join('\n> ')}\n\n`;

  // メタ情報
  content += `## メタ情報\n\n`;
  content += `- **投稿者**: ${tweetData.authorName} (@${tweetData.authorUsername})\n`;
  content += `- **投稿日時**: ${formattedDateTime}\n`;
  content += `- **URL**: ${tweetData.url}\n`;

  // エンゲージメント情報
  if (tweetData.likeCount !== undefined || tweetData.retweetCount !== undefined) {
    content += `\n## エンゲージメント\n\n`;
    if (tweetData.likeCount !== undefined) {
      content += `- いいね: ${tweetData.likeCount}\n`;
    }
    if (tweetData.retweetCount !== undefined) {
      content += `- リツイート: ${tweetData.retweetCount}\n`;
    }
    if (tweetData.replyCount !== undefined) {
      content += `- リプライ: ${tweetData.replyCount}\n`;
    }
  }

  // メディア
  if (tweetData.mediaUrls && tweetData.mediaUrls.length > 0) {
    content += `\n## メディア\n\n`;
    tweetData.mediaUrls.forEach((url, index) => {
      content += `![media-${index + 1}](${url})\n`;
    });
  }

  // ハッシュタグ
  if (tweetData.hashtags && tweetData.hashtags.length > 0) {
    content += `\n## ハッシュタグ\n\n`;
    content += tweetData.hashtags.map(tag => `#${tag}`).join(' ') + '\n';
  }

  // メモセクション
  content += `\n## メモ\n\n`;
  content += `<!-- ここにツイートに関するメモを記入 -->\n`;

  return content;
}

/**
 * Obsidianノートを完全なマークダウン文字列に変換
 */
export function formatObsidianNote(note: ObsidianNote): string {
  let markdown = '---\n';

  // フロントマター
  markdown += `date: ${note.frontmatter.date}\n`;
  markdown += `author: "${note.frontmatter.author}"\n`;
  markdown += `username: ${note.frontmatter.username}\n`;
  markdown += `url: ${note.frontmatter.url}\n`;
  markdown += `tags:\n`;
  note.frontmatter.tags.forEach(tag => {
    markdown += `  - ${tag}\n`;
  });

  markdown += '---\n\n';
  markdown += `# ${note.title}\n\n`;
  markdown += note.content;

  return markdown;
}

/**
 * ファイル名を生成（Obsidian用）
 */
export function generateFileName(tweetData: TweetData): string {
  const date = new Date(tweetData.createdAt);
  const dateStr = date.toISOString().split('T')[0];
  const safeUsername = tweetData.authorUsername.replace(/[^a-zA-Z0-9]/g, '_');
  const safeId = tweetData.id.substring(0, 10);

  return `${dateStr}-tweet-${safeUsername}-${safeId}.md`;
}
