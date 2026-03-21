import { google } from "googleapis";
import { GeneratedPost } from "./types";

function getAuth() {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.replace(/\\n/g, "\n");

  if (!clientEmail || !privateKey) {
    throw new Error(
      "Missing Google credentials. Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_SERVICE_ACCOUNT_KEY."
    );
  }

  return new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/documents"],
  });
}

export function isGoogleDocsConfigured(): boolean {
  return !!(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
    process.env.GOOGLE_SERVICE_ACCOUNT_KEY &&
    process.env.GOOGLE_DOC_ID
  );
}

export async function appendPostsToDoc(posts: GeneratedPost[]): Promise<void> {
  const docId = process.env.GOOGLE_DOC_ID;
  if (!docId) throw new Error("GOOGLE_DOC_ID is not set");

  const auth = getAuth();
  const docs = google.docs({ version: "v1", auth });

  // Get current document end index
  const doc = await docs.documents.get({ documentId: docId });
  const content = doc.data.body?.content ?? [];
  const lastElement = content[content.length - 1];
  const endIndex = (lastElement?.endIndex ?? 1) - 1;

  const timestamp = new Date().toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // Build batch update requests
  const requests: object[] = [];
  let insertAt = endIndex;

  const separator = `\n\n${"─".repeat(60)}\n📅 AI News Digest — ${timestamp}\n${"─".repeat(60)}\n\n`;
  requests.push({
    insertText: { location: { index: insertAt }, text: separator },
  });
  insertAt += separator.length;

  for (const post of posts) {
    const sourceLabel =
      post.article.source === "hackernews"
        ? "Hacker News"
        : `Reddit r/${post.article.subreddit}`;

    const articleHeader = `🔗 Source: ${post.article.title}\n${post.article.url} [${sourceLabel}]\n\n`;
    requests.push({
      insertText: { location: { index: insertAt }, text: articleHeader },
    });
    insertAt += articleHeader.length;

    const postText = post.linkedInContent + "\n\n";
    requests.push({
      insertText: { location: { index: insertAt }, text: postText },
    });
    insertAt += postText.length;

    const divider = `- - -\n\n`;
    requests.push({
      insertText: { location: { index: insertAt }, text: divider },
    });
    insertAt += divider.length;
  }

  await docs.documents.batchUpdate({
    documentId: docId,
    requestBody: { requests },
  });
}
