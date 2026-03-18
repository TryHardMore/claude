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
