export type Platform = "instagram" | "tiktok" | "youtube" | "twitter" | "linkedin" | "facebook";

export type ContentType = "video" | "image" | "carousel" | "text" | "reel" | "story";

export interface Post {
  id: string;
  platform: Platform;
  contentType: ContentType;
  title: string;
  thumbnail: string;
  publishedAt: string;
  metrics: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves?: number;
    clicks?: number;
  };
  engagementRate: number;
  tags: string[];
  url: string;
}

export interface PlatformSummary {
  platform: Platform;
  followers: number;
  totalPosts: number;
  avgEngagement: number;
  topPost: Post;
  weeklyGrowth: number;
}

export interface TrendDataPoint {
  date: string;
  instagram: number;
  tiktok: number;
  youtube: number;
  twitter: number;
  linkedin: number;
  facebook: number;
}

export interface ContentInsight {
  type: ContentType;
  avgEngagement: number;
  totalPosts: number;
  trend: "up" | "down" | "stable";
  recommendation: string;
}

// --- News Aggregator ---

export interface NewsArticle {
  id: string;
  title: string;
  url: string;
  source: "hackernews" | "reddit";
  subreddit?: string;
  score: number;
  fetchedAt: string;
}

export interface GeneratedPost {
  id: string;
  article: NewsArticle;
  linkedInContent: string;
  generatedAt: string;
  publishedToDoc: boolean;
}

export interface AggregatorRun {
  id: string;
  startedAt: string;
  completedAt?: string;
  articlesFound: number;
  postsGenerated: number;
  publishedToDoc: boolean;
  error?: string;
}

export interface AggregatorState {
  lastRunAt: string | null;
  nextRunAt: string | null;
  isRunning: boolean;
  recentPosts: GeneratedPost[];
  runs: AggregatorRun[];
  intervalHours: number;
}
