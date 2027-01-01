import type { Block, Insight } from "@/data/insights";
import { A } from "@/components/PageKit";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";

export const formatDay = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
/** **bold** and [label](href) inside article text. */
const bold = (s: string) => s.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((p, i) => {
  if (p.startsWith("**")) return <strong key={i} className="font-medium text-ink">{p.slice(2, -2)}</strong>;
  const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  return link ? <A key={i} href={link[2] ?? "/"}>{link[1]}</A> : p;
});

function Body({ b }: { b: Block }) {
  if (b.t === "h") return <h2 className="mb-4 mt-14 text-[30px] font-light leading-[1.2] tracking-[-0.6px] text-ink">{b.x}</h2>;
  if (b.t === "p") return <p className="mb-5">{bold(b.x)}</p>;
  if (b.t === "img") return <img src={b.src} width={b.w} height={b.h} alt={b.alt} loading="lazy" className="my-8 h-auto w-full rounded-[14px]" />;
  const List = b.t;
  return <List className={`mb-6 space-y-3 pl-6 ${b.t === "ul" ? "list-disc" : "list-decimal"}`}>{b.items.map((x) => <li key={x}>{bold(x)}</li>)}</List>;
}

export function InsightArticle({ a }: { a: Insight }) {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <article className="pb-20 pt-10 md:pb-28 md:pt-14"><div className="ss-container">
          <p className="ss-small"><a href="/insights" className="text-blue hover:underline">Insights</a> / {formatDay(a.date)}</p>
          <h1 className="ss-h1 mt-4 max-w-[900px] text-balance">{a.title}</h1>
          <img src={a.cover.src} width={a.cover.w} height={a.cover.h} alt={a.cover.alt} className="mt-10 h-auto max-h-[680px] w-full rounded-[14px] object-cover" />
          <div className="mx-auto mt-12 max-w-[700px] text-[18px] leading-[1.75] text-ink-2 md:mt-16">{a.blocks.map((b, i) => <Body key={i} b={b} />)}</div>
        </div></article>
        <section className="ss-section bg-soft">
          <div className="ss-container flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="ss-h2 max-w-[640px] text-balance">{a.cta.title}</h2>
              <p className="ss-lead mt-4">{a.cta.body}</p>
            </div>
            <a href="/#start" className="ss-btn ss-btn-primary">Get my free preview</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
