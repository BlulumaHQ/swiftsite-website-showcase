import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { insights } from "@/data/insights";
import { formatDay } from "@/components/InsightArticle";

const TITLE = "Website Rebuild Insights for Canadian Small Businesses | SwiftSite";
const DESC = "Plain answers about rebuilding a small business website: what you keep, what changes and what to check before you switch.";

export const Route = createFileRoute("/insights/")({
  head: () => ({
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:url", content: `${SITE_URL}/insights` },
        { property: "og:type", content: "website" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:site_name", content: "SwiftSite" },
        { name: "twitter:image", content: OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/insights` }],
  }),
  component: Insights,
});

function Insights() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main className="pb-24 pt-12 md:pb-32 md:pt-16"><div className="ss-container">
        <h1 className="ss-h1 max-w-[860px] text-balance">Before you rebuild your website</h1>
        <p className="ss-lead mt-6 max-w-[640px]">Plain answers for Canadian shop owners: what you keep, what changes and what to check first.</p>
        <div className="mt-14 space-y-16">
          {insights.map((a) => (
            <a key={a.slug} href={`/insights/${a.slug}`} className="group grid items-center gap-7 md:grid-cols-[1.4fr_1fr] md:gap-12">
              <img src={a.cover.src} width={a.cover.w} height={a.cover.h} alt={a.cover.alt} className="h-auto w-full rounded-[14px]" />
              <span className="block">
                <span className="ss-small block">{formatDay(a.date)}</span>
                <h2 className="mt-2 text-[30px] font-light leading-[1.15] tracking-[-0.6px] text-ink group-hover:text-blue">{a.title}</h2>
                <span className="mt-4 block text-[17px] leading-relaxed text-ink-2">{a.description}</span>
              </span>
            </a>
          ))}
        </div>
      </div></main>
      <SiteFooter />
    </div>
  );
}
