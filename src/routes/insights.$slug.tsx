import { createFileRoute, notFound } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";
import { insights } from "@/data/insights";
import { InsightArticle } from "@/components/InsightArticle";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const a = insights.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData: a }) => {
    if (!a) return {};
    const url = `${SITE_URL}/insights/${a.slug}`;
    const image = `${SITE_URL}${a.cover.src}`;
    const org = { "@type": "Organization", name: "SwiftSite", url: SITE_URL };
    return {
      meta: [
        { title: a.seoTitle },
        { name: "description", content: a.description },
        { property: "og:title", content: a.seoTitle },
        { property: "og:description", content: a.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: image },
        { property: "og:site_name", content: "SwiftSite" },
        { name: "twitter:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.description, image,
            datePublished: a.date, dateModified: a.date, mainEntityOfPage: url, author: org, publisher: org,
          }),
        },
      ],
    };
  },
  component: () => <InsightArticle a={Route.useLoaderData()} />,
});
