import axios from 'axios';
import { TweetData } from './types';

/**
 * ツイートURLからツイートIDを抽出
 */
export function extractTweetId(url: string): string | null {
  // https://twitter.com/username/status/1234567890
  // https://x.com/username/status/1234567890
  const regex = /(?:twitter\.com|x\.com)\/\w+\/status\/(\d+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

/**
 * nitter.netを使用してツイート情報を取得（Twitter API不要）
 * 注: より確実な方法として、Twitter APIを使用することを推奨
 */
export async function fetchTweetData(tweetUrl: string): Promise<TweetData> {
  const tweetId = extractTweetId(tweetUrl);
  if (!tweetId) {
    throw new Error('Invalid tweet URL');
  }

  // Twitter APIを使用する場合のプレースホルダー
  // 実際の実装では、環境変数からAPIキーを取得して使用する
  const bearerToken = process.env.TWITTER_BEARER_TOKEN;

  if (bearerToken) {
    return await fetchFromTwitterAPI(tweetId, bearerToken, tweetUrl);
  } else {
    // APIキーがない場合の代替案として、基本情報のみ返す
    console.warn('Warning: TWITTER_BEARER_TOKEN not found. Returning basic tweet data.');
    return createBasicTweetData(tweetId, tweetUrl);
  }
}

/**
 * Twitter API v2を使用してツイート情報を取得
 */
async function fetchFromTwitterAPI(
  tweetId: string,
  bearerToken: string,
  tweetUrl: string
): Promise<TweetData> {
  try {
    const response = await axios.get(
      `https://api.twitter.com/2/tweets/${tweetId}`,
      {
        headers: {
          Authorization: `Bearer ${bearerToken}`,
        },
        params: {
          'tweet.fields': 'created_at,public_metrics,entities',
          'expansions': 'author_id,attachments.media_keys',
          'user.fields': 'name,username',
          'media.fields': 'url,preview_image_url',
        },
      }
    );

    const tweet = response.data.data;
    const includes = response.data.includes;
    const author = includes?.users?.[0];
    const media = includes?.media || [];

    return {
      id: tweet.id,
      text: tweet.text,
      authorName: author?.name || 'Unknown',
      authorUsername: author?.username || 'unknown',
      createdAt: tweet.created_at,
      likeCount: tweet.public_metrics?.like_count,
      retweetCount: tweet.public_metrics?.retweet_count,
      replyCount: tweet.public_metrics?.reply_count,
      url: tweetUrl,
      mediaUrls: media.map((m: any) => m.url || m.preview_image_url).filter(Boolean),
      hashtags: tweet.entities?.hashtags?.map((h: any) => h.tag) || [],
      mentions: tweet.entities?.mentions?.map((m: any) => m.username) || [],
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Twitter API error: ${error.response?.status} - ${error.response?.data?.title || error.message}`);
    }
    throw error;
  }
}

/**
 * APIキーがない場合の基本的なツイートデータを作成
 */
function createBasicTweetData(tweetId: string, tweetUrl: string): TweetData {
  return {
    id: tweetId,
    text: 'Tweet content (requires Twitter API credentials)',
    authorName: 'Unknown',
    authorUsername: 'unknown',
    createdAt: new Date().toISOString(),
    url: tweetUrl,
    mediaUrls: [],
    hashtags: [],
    mentions: [],
  };
}
