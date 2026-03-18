import { Post, PlatformSummary, TrendDataPoint, ContentInsight, Platform } from "./types";

export const posts: Post[] = [
  // Instagram
  {
    id: "ig-1",
    platform: "instagram",
    contentType: "reel",
    title: "Morning routine that changed my life (5AM club) ☀️",
    thumbnail: "https://picsum.photos/seed/ig1/400/400",
    publishedAt: "2026-03-15T08:00:00Z",
    metrics: { views: 2840000, likes: 187400, comments: 4320, shares: 28900, saves: 52100 },
    engagementRate: 9.6,
    tags: ["lifestyle", "productivity", "morning", "routine"],
    url: "#",
  },
  {
    id: "ig-2",
    platform: "instagram",
    contentType: "carousel",
    title: "10 UI design mistakes you're probably making",
    thumbnail: "https://picsum.photos/seed/ig2/400/400",
    publishedAt: "2026-03-12T14:00:00Z",
    metrics: { views: 1560000, likes: 142000, comments: 2890, shares: 41200, saves: 89400 },
    engagementRate: 17.6,
    tags: ["design", "ui", "tips", "tutorial"],
    url: "#",
  },
  {
    id: "ig-3",
    platform: "instagram",
    contentType: "image",
    title: "Behind the scenes: NYC photo shoot 📸",
    thumbnail: "https://picsum.photos/seed/ig3/400/400",
    publishedAt: "2026-03-10T11:00:00Z",
    metrics: { views: 890000, likes: 78200, comments: 1240, shares: 5600, saves: 12300 },
    engagementRate: 10.9,
    tags: ["photography", "bts", "nyc", "photoshoot"],
    url: "#",
  },
  // TikTok
  {
    id: "tt-1",
    platform: "tiktok",
    contentType: "video",
    title: "POV: You finally understand how compound interest works 💸",
    thumbnail: "https://picsum.photos/seed/tt1/400/400",
    publishedAt: "2026-03-16T19:00:00Z",
    metrics: { views: 8420000, likes: 1240000, comments: 18700, shares: 214000 },
    engagementRate: 17.5,
    tags: ["finance", "money", "investing", "education"],
    url: "#",
  },
  {
    id: "tt-2",
    platform: "tiktok",
    contentType: "video",
    title: "This cooking hack will save you 30 minutes every day",
    thumbnail: "https://picsum.photos/seed/tt2/400/400",
    publishedAt: "2026-03-14T12:00:00Z",
    metrics: { views: 5670000, likes: 892000, comments: 12400, shares: 178000 },
    engagementRate: 19.2,
    tags: ["cooking", "hack", "food", "tips"],
    url: "#",
  },
  {
    id: "tt-3",
    platform: "tiktok",
    contentType: "video",
    title: "I tried working only 4 hours a day for 30 days",
    thumbnail: "https://picsum.photos/seed/tt3/400/400",
    publishedAt: "2026-03-11T16:00:00Z",
    metrics: { views: 4210000, likes: 621000, comments: 24800, shares: 98400 },
    engagementRate: 17.7,
    tags: ["productivity", "work", "experiment", "lifestyle"],
    url: "#",
  },
  // YouTube
  {
    id: "yt-1",
    platform: "youtube",
    contentType: "video",
    title: "I built a $10K/month passive income stream in 6 months (full breakdown)",
    thumbnail: "https://picsum.photos/seed/yt1/400/400",
    publishedAt: "2026-03-13T15:00:00Z",
    metrics: { views: 1240000, likes: 62400, comments: 8900, shares: 14200, clicks: 287000 },
    engagementRate: 7.0,
    tags: ["income", "business", "passive", "entrepreneur"],
    url: "#",
  },
  {
    id: "yt-2",
    platform: "youtube",
    contentType: "video",
    title: "React vs Next.js in 2026 — Which should you learn?",
    thumbnail: "https://picsum.photos/seed/yt2/400/400",
    publishedAt: "2026-03-09T10:00:00Z",
    metrics: { views: 892000, likes: 47800, comments: 5670, shares: 8940, clicks: 198000 },
    engagementRate: 6.9,
    tags: ["programming", "react", "nextjs", "webdev"],
    url: "#",
  },
  // Twitter/X
  {
    id: "tw-1",
    platform: "twitter",
    contentType: "text",
    title: "The single habit that separates top 1% performers from everyone else (thread) 🧵",
    thumbnail: "https://picsum.photos/seed/tw1/400/400",
    publishedAt: "2026-03-17T09:00:00Z",
    metrics: { views: 4100000, likes: 89200, comments: 4180, shares: 31400 },
    engagementRate: 3.0,
    tags: ["productivity", "mindset", "thread", "selfimprovement"],
    url: "#",
  },
  {
    id: "tw-2",
    platform: "twitter",
    contentType: "image",
    title: "Built my first SaaS to $5K MRR. Here's everything I did (and didn't do)",
    thumbnail: "https://picsum.photos/seed/tw2/400/400",
    publishedAt: "2026-03-15T14:00:00Z",
    metrics: { views: 2870000, likes: 54600, comments: 2340, shares: 18900 },
    engagementRate: 2.6,
    tags: ["saas", "startup", "building", "indie"],
    url: "#",
  },
  // LinkedIn
  {
    id: "li-1",
    platform: "linkedin",
    contentType: "text",
    title: "After 10 years in tech, here are the 7 lessons nobody tells you about career growth",
    thumbnail: "https://picsum.photos/seed/li1/400/400",
    publishedAt: "2026-03-14T08:30:00Z",
    metrics: { views: 890000, likes: 42100, comments: 3240, shares: 8900, clicks: 67200 },
    engagementRate: 6.9,
    tags: ["career", "tech", "lessons", "growth"],
    url: "#",
  },
  {
    id: "li-2",
    platform: "linkedin",
    contentType: "carousel",
    title: "How I went from $40K to $180K salary in 3 years (6 slides)",
    thumbnail: "https://picsum.photos/seed/li2/400/400",
    publishedAt: "2026-03-11T09:00:00Z",
    metrics: { views: 1240000, likes: 68900, comments: 5410, shares: 21400, clicks: 94000 },
    engagementRate: 7.7,
    tags: ["salary", "career", "negotiation", "finance"],
    url: "#",
  },
  // Facebook
  {
    id: "fb-1",
    platform: "facebook",
    contentType: "video",
    title: "Home garden transformation: from dead lawn to food forest in 90 days",
    thumbnail: "https://picsum.photos/seed/fb1/400/400",
    publishedAt: "2026-03-12T13:00:00Z",
    metrics: { views: 3420000, likes: 187000, comments: 14200, shares: 89400 },
    engagementRate: 8.5,
    tags: ["garden", "diy", "nature", "transformation"],
    url: "#",
  },
  {
    id: "fb-2",
    platform: "facebook",
    contentType: "image",
    title: "Recipe: 5-ingredient chocolate lava cake that everyone loves ❤️",
    thumbnail: "https://picsum.photos/seed/fb2/400/400",
    publishedAt: "2026-03-10T17:00:00Z",
    metrics: { views: 2140000, likes: 142000, comments: 8970, shares: 67800 },
    engagementRate: 10.2,
    tags: ["recipe", "baking", "chocolate", "dessert"],
    url: "#",
  },
];

export const platformSummaries: PlatformSummary[] = [
  {
    platform: "instagram",
    followers: 284000,
    totalPosts: 412,
    avgEngagement: 6.8,
    topPost: posts[0],
    weeklyGrowth: 2.4,
  },
  {
    platform: "tiktok",
    followers: 891000,
    totalPosts: 287,
    avgEngagement: 14.2,
    topPost: posts[3],
    weeklyGrowth: 5.8,
  },
  {
    platform: "youtube",
    followers: 142000,
    totalPosts: 98,
    avgEngagement: 4.1,
    topPost: posts[6],
    weeklyGrowth: 1.2,
  },
  {
    platform: "twitter",
    followers: 67400,
    totalPosts: 1840,
    avgEngagement: 1.8,
    topPost: posts[8],
    weeklyGrowth: 0.9,
  },
  {
    platform: "linkedin",
    followers: 38200,
    totalPosts: 210,
    avgEngagement: 5.4,
    topPost: posts[10],
    weeklyGrowth: 3.1,
  },
  {
    platform: "facebook",
    followers: 124000,
    totalPosts: 640,
    avgEngagement: 3.9,
    topPost: posts[12],
    weeklyGrowth: 0.4,
  },
];

export const trendData: TrendDataPoint[] = [
  { date: "Feb 16", instagram: 4.2, tiktok: 10.8, youtube: 3.2, twitter: 1.4, linkedin: 3.9, facebook: 2.8 },
  { date: "Feb 23", instagram: 5.1, tiktok: 11.4, youtube: 3.8, twitter: 1.6, linkedin: 4.2, facebook: 3.1 },
  { date: "Mar 2",  instagram: 5.8, tiktok: 12.9, youtube: 3.5, twitter: 1.5, linkedin: 4.8, facebook: 3.3 },
  { date: "Mar 9",  instagram: 6.4, tiktok: 13.8, youtube: 4.0, twitter: 1.7, linkedin: 5.1, facebook: 3.6 },
  { date: "Mar 16", instagram: 6.8, tiktok: 14.2, youtube: 4.1, twitter: 1.8, linkedin: 5.4, facebook: 3.9 },
];

export const contentInsights: ContentInsight[] = [
  {
    type: "video",
    avgEngagement: 14.8,
    totalPosts: 312,
    trend: "up",
    recommendation: "Short-form videos (15–60s) are your top performers. Aim for hooks in the first 2 seconds and post 5–7×/week.",
  },
  {
    type: "carousel",
    avgEngagement: 12.1,
    totalPosts: 98,
    trend: "up",
    recommendation: "Carousels drive the highest saves and shares. Educational step-by-step formats perform best — target 6–10 slides.",
  },
  {
    type: "reel",
    avgEngagement: 9.6,
    totalPosts: 145,
    trend: "up",
    recommendation: "Reels with trending audio get 3× more reach. Repurpose your best TikToks as Reels immediately after posting.",
  },
  {
    type: "text",
    avgEngagement: 4.8,
    totalPosts: 520,
    trend: "stable",
    recommendation: "Threads and long-form posts perform well on LinkedIn & X. Lead with a bold claim or counterintuitive insight.",
  },
  {
    type: "image",
    avgEngagement: 6.2,
    totalPosts: 234,
    trend: "down",
    recommendation: "Static images are declining in reach. Shift budget toward video — reserve images for high-quality visuals only.",
  },
  {
    type: "story",
    avgEngagement: 3.1,
    totalPosts: 890,
    trend: "stable",
    recommendation: "Stories drive DMs and poll engagement but low saves. Use for time-sensitive content and CTA funnels.",
  },
];

export function getTopPosts(limit = 10, platform?: Platform): Post[] {
  let filtered = platform ? posts.filter((p) => p.platform === platform) : posts;
  return [...filtered].sort((a, b) => b.engagementRate - a.engagementRate).slice(0, limit);
}

export function getTotalMetrics() {
  const totals = posts.reduce(
    (acc, p) => ({
      views: acc.views + p.metrics.views,
      likes: acc.likes + p.metrics.likes,
      comments: acc.comments + p.metrics.comments,
      shares: acc.shares + p.metrics.shares,
    }),
    { views: 0, likes: 0, comments: 0, shares: 0 }
  );
  const avgEngagement =
    posts.reduce((sum, p) => sum + p.engagementRate, 0) / posts.length;
  return { ...totals, avgEngagement };
}
