import rss from "@astrojs/rss";
import { getPosts } from "../posts";

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: "Barış Yıldız",
    description: "Posts by Barış Yıldız.",
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: `/blog/${p.id}/`,
    })),
  });
}
