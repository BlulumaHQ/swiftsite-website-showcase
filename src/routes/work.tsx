import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { Portfolio } from "@/components/Portfolio";

const TITLE = "Small Business Website Redesigns in Canada | SwiftSite Work";
const DESC = "Small business website redesigns in Canada: real before-and-after sites rebuilt by SwiftSite, designer-checked and launched on clients' own domains.";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: `${SITE_URL}/work` },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "SwiftSite — Same business. Brand-new website. $199." },
      { property: "og:site_name", content: "SwiftSite" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/work` }],
  }),
  component: Work,
});

function Work() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <section className="ss-container pb-12 pt-12 md:pt-16">
          <p className="ss-eyebrow">Work</p>
          <h1 className="ss-h1 mt-4 max-w-[860px]">Real Canadian businesses. Brand-new websites.</h1>
          <p className="ss-lead mt-6 max-w-[640px]">Every site here was rebuilt from the client's own words and photos, checked by a designer, and launched on their domain.</p>
        </section>

        <Portfolio variant="all" />

        <section className="ss-section text-center">
          <div className="ss-container flex flex-col items-center">
            <h2 className="ss-h2 max-w-[720px]">See your new website before you spend a dollar.</h2>
            <p className="ss-lead mt-4 max-w-[640px]">
              Learn <a href="/#how" className="text-blue hover:underline">how our small business website redesign works</a>, see <a href="/#pricing" className="text-blue hover:underline">$199 setup and $25/month hosting pricing</a>, or read the <a href="/#faq" className="text-blue hover:underline">website redesign FAQ</a>.
            </p>
            <a href="/#start" className="ss-btn ss-btn-primary mt-8">Get my free preview</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
