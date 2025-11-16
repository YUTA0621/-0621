export interface TweetData {
  id: string;
  text: string;
  authorName: string;
  authorUsername: string;
  createdAt: string;
  likeCount?: number;
  retweetCount?: number;
  replyCount?: number;
  url: string;
  mediaUrls?: string[];
  hashtags?: string[];
  mentions?: string[];
}

export interface ObsidianNote {
  title: string;
  content: string;
  frontmatter: {
    date: string;
    author: string;
    username: string;
    url: string;
    tags: string[];
  };
}
