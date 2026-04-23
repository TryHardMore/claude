const PLATFORMS = {
  instagram: {
    name: 'Instagram',
    discoveryQuery: 'instagram user posts profile scraper',
    handleHint: 'username (without @)',
    handleToUrl: (h) => `https://www.instagram.com/${h.replace('@', '')}/`,
    normalizePost: (raw) => ({
      id: raw.id ?? raw.shortCode ?? raw.postId,
      text: raw.caption ?? raw.text ?? raw.description ?? '',
      publishedAt: raw.timestamp ?? raw.takenAtTimestamp ?? raw.createdAt ?? raw.date,
      url: raw.url ?? raw.postUrl ?? (raw.shortCode ? `https://instagram.com/p/${raw.shortCode}` : undefined),
      mediaType: raw.type ?? raw.productType ?? (raw.isVideo ? 'video' : 'image'),
      metrics: {
        likes: raw.likesCount ?? raw.likeCount ?? raw.likes ?? 0,
        comments: raw.commentsCount ?? raw.commentCount ?? raw.comments ?? 0,
        shares: raw.sharesCount ?? raw.shares ?? 0,
        views: raw.videoViewCount ?? raw.videoPlayCount ?? raw.playsCount ?? raw.views ?? 0,
        saves: raw.savesCount ?? raw.saves ?? 0,
      },
    }),
  },

  facebook: {
    name: 'Facebook',
    discoveryQuery: 'facebook page posts scraper',
    handleHint: 'page URL or username',
    handleToUrl: (h) => h.startsWith('http') ? h : `https://www.facebook.com/${h}/`,
    normalizePost: (raw) => ({
      id: raw.id ?? raw.postId,
      text: raw.message ?? raw.text ?? raw.content ?? raw.description ?? '',
      publishedAt: raw.createdTime ?? raw.created_time ?? raw.timestamp ?? raw.date,
      url: raw.url ?? raw.postUrl ?? raw.permalink ?? raw.link,
      mediaType: raw.type ?? raw.postType ?? 'post',
      metrics: {
        likes: raw.likesCount ?? raw.reactions?.summary?.total_count ?? raw.likes ?? 0,
        comments: raw.commentsCount ?? raw.comments?.summary?.total_count ?? raw.comments ?? 0,
        shares: raw.sharesCount ?? raw.shares?.count ?? raw.shares ?? 0,
        views: raw.videoViews ?? raw.viewCount ?? raw.views ?? 0,
        saves: 0,
      },
    }),
  },

  threads: {
    name: 'Threads',
    discoveryQuery: 'threads posts profile scraper',
    handleHint: 'username (without @)',
    handleToUrl: (h) => `https://www.threads.net/@${h.replace('@', '')}/`,
    normalizePost: (raw) => ({
      id: raw.id ?? raw.pk ?? raw.postId,
      text: raw.text ?? raw.caption ?? raw.content ?? '',
      publishedAt: raw.takenAt ?? raw.taken_at ?? raw.timestamp ?? raw.createdAt,
      url: raw.url ?? raw.postUrl,
      mediaType: raw.mediaType ?? raw.media_type ?? 'text',
      metrics: {
        likes: raw.likeCount ?? raw.like_count ?? raw.likes ?? 0,
        comments: raw.replyCount ?? raw.reply_count ?? raw.comments ?? 0,
        shares: raw.repostCount ?? raw.repost_count ?? raw.shares ?? 0,
        views: raw.viewCount ?? raw.view_count ?? raw.views ?? 0,
        saves: 0,
      },
    }),
  },

  twitter: {
    name: 'X (Twitter)',
    discoveryQuery: 'twitter user tweets profile scraper',
    handleHint: 'username (without @)',
    handleToUrl: (h) => `https://x.com/${h.replace('@', '')}/`,
    normalizePost: (raw) => ({
      id: raw.id ?? raw.tweetId ?? raw.id_str,
      text: raw.text ?? raw.full_text ?? raw.fullText ?? '',
      publishedAt: raw.createdAt ?? raw.created_at ?? raw.date ?? raw.timestamp,
      url:
        raw.url ??
        raw.tweetUrl ??
        (raw.author?.userName
          ? `https://x.com/${raw.author.userName}/status/${raw.id}`
          : undefined),
      mediaType: raw.media?.[0]?.type ?? raw.extendedEntities?.media?.[0]?.type ?? 'text',
      metrics: {
        likes: raw.likeCount ?? raw.favoriteCount ?? raw.favorite_count ?? raw.likes ?? 0,
        comments: raw.replyCount ?? raw.reply_count ?? raw.comments ?? 0,
        shares: raw.retweetCount ?? raw.retweet_count ?? raw.retweets ?? raw.shares ?? 0,
        views: raw.viewCount ?? raw.impressionCount ?? raw.impressions ?? raw.views ?? 0,
        saves: raw.bookmarkCount ?? raw.bookmarks ?? 0,
      },
    }),
  },

  youtube: {
    name: 'YouTube',
    discoveryQuery: 'youtube channel videos scraper',
    handleHint: 'channel handle (e.g. @channelname) or URL',
    handleToUrl: (h) =>
      h.startsWith('http')
        ? h
        : `https://www.youtube.com/${h.startsWith('@') ? h : '@' + h}`,
    normalizePost: (raw) => ({
      id: raw.id ?? raw.videoId,
      text: raw.title ?? raw.name ?? '',
      description: raw.description ?? '',
      publishedAt: raw.publishedAt ?? raw.publishDate ?? raw.date ?? raw.uploadDate,
      url: raw.url ?? raw.videoUrl ?? (raw.id ? `https://youtube.com/watch?v=${raw.id}` : undefined),
      mediaType: 'video',
      metrics: {
        likes: raw.likes ?? raw.likeCount ?? raw.statistics?.likeCount ?? 0,
        comments: raw.comments ?? raw.commentCount ?? raw.statistics?.commentCount ?? 0,
        shares: raw.shares ?? 0,
        views: raw.views ?? raw.viewCount ?? raw.statistics?.viewCount ?? raw.numberOfViews ?? 0,
        saves: 0,
      },
    }),
  },
};

module.exports = { PLATFORMS };
