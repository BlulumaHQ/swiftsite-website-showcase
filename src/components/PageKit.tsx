import type { ReactNode } from "react";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { SiteHeader, SiteFooter, StickyCta } from "@/components/SiteChrome";
import { UrlForm } from "@/components/UrlForm";

export type Qa = readonly (readonly [string, string])[];

const ld = (data: unknown) => ({ type: "application/ld+json", children: JSON.stringify(data).replace(/</g, "\\u003c") });

/** Head for a marketing page: title, description, share tags, canonical, breadcrumb and (if shown on the page) FAQ schema. */
export function pageHead({ path, title, desc, crumb, faqs, service }: {
  path: string; title: string; desc: string; crumb: string; faqs?: Qa; service?: { name: string; price: string };
}) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: desc },
      { property: "og:title", content: title },
      { property: "og:description", content: desc },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:site_name", content: "SwiftSite" },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      ld({
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SwiftSite", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: crumb, item: url },
        ],
      }),
      ...(faqs ? [ld({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      })] : []),
      ...(service ? [ld({
        "@context": "https://schema.org", "@type": "Service", name: service.name, url,
        provider: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "SwiftSite", url: SITE_URL },
        areaServed: { "@type": "Country", name: "Canada" },
        offers: { "@type": "Offer", price: service.price, priceCurrency: "CAD" },
      })] : []),
    ],
  };
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <StickyCta />
    </div>
  );
}

export function Tick({ className = "text-success" }: { className?: string }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Dash() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-muted-ink"><path d="M6 12h12" strokeLinecap="round" /></svg>;
}

/** Text link inside copy. */
export const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-blue underline decoration-[#b9cff8] underline-offset-4 hover:decoration-blue" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener nofollow" } : {})}>{children}</a>
);

/** Question list. Native <details>, so every answer is in the page for search engines and works without JavaScript. */
export function Faqs({ title, items }: { title: string; items: Qa }) {
  return (
    <section className="ss-section">
      <div className="ss-container grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <h2 className="ss-h2 text-balance">{title}</h2>
        <div className="border-t border-hairline">
          {items.map(([q, a]) => (
            <details key={q} className="group border-b border-hairline">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-[19px] text-ink [&::-webkit-details-marker]:hidden">
                {q}<span aria-hidden="true" className="text-2xl font-light text-blue transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-10 text-[17px] leading-relaxed text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Start({ title, note = "One preview, in your inbox within 48 hours. No credit card." }: { title: string; note?: string }) {
  return (
    <section id="start" className="ss-section bg-ink text-white">
      <div className="ss-container grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="ss-h2 text-balance">{title}</h2>
          <p className="mt-5 text-[18px] text-[#c3d3ea]">{note}</p>
        </div>
        <div className="[&_.ss-error]:text-[#ffb4a8]"><UrlForm /></div>
      </div>
    </section>
  );
}
