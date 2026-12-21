import { prisma } from "@/lib/prisma";
import { BRAND_NAME, BRAND_TAGLINE, SITE_URL } from "@/lib/brand";
import { formatPublicPost } from "@/lib/content/blog";
import { buildLivePostWhere } from "@/lib/blog-scheduling";

function escapeCdata(value: string): string {
  return value.replace(/]]>/g, "]]]]><![CDATA[>");
}

export async function GET() {
  const baseUrl = SITE_URL;

  let posts: {
    title: string;
    slug: string;
    excerpt: string;
    publishedAt: Date | null;
  }[] = [];

  try {
    posts = await prisma.post.findMany({
      where: buildLivePostWhere(),
      orderBy: { publishedAt: "desc" },
      take: 20,
      select: {
        title: true,
        slug: true,
        excerpt: true,
        publishedAt: true,
      },
    });
  } catch (err) {
    console.warn("[feed.xml] DB unavailable during build:", (err as Error).message);
  }

  const rssItemsXml = posts
    .map((post) => {
      const display = formatPublicPost(post);
      const postUrl = `${baseUrl}/blog/${post.slug}`;
      const pubDate = post.publishedAt
        ? new Date(post.publishedAt).toUTCString()
        : new Date().toUTCString();

      return `
    <item>
      <title><![CDATA[${escapeCdata(display.title)}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <description><![CDATA[${escapeCdata(display.leadExcerpt)}]]></description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join("");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${BRAND_NAME} — Website &amp; Growth Guides</title>
    <link>${baseUrl}/blog</link>
    <description>${BRAND_TAGLINE}. Plain-English tips to help customers find, trust, and message your business.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${rssItemsXml}
  </channel>
</rss>`;

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}
