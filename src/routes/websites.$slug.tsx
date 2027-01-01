import { createFileRoute, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { A, Faqs, Page, Start, pageHead } from "@/components/PageKit";
import { ScrollShot } from "@/components/ScrollShot";
import { industries } from "@/data/industries";
import { shotsQuery } from "@/lib/portfolio";

export const Route = createFileRoute("/websites/$slug")({
  loader: ({ params }) => {
    const p = industries.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData: p }) => (p ? pageHead({ path: `/websites/${p.slug}`, title: p.title, desc: p.desc, crumb: p.nav, faqs: p.faqs }) : {}),
  component: Industry,
});

function Industry() {
  const p = Route.useLoaderData();
  const { data: shots } = useQuery(shotsQuery(p.work.sites.map((s) => s.slug)));
  return (
    <Page>
      <section className="pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="ss-container grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h1 className="ss-h1 text-balance">{p.h1}</h1>
            <p className="ss-lead mt-6 max-w-[520px]">{p.lead}</p>
            <a href="#start" className="ss-btn ss-btn-primary mt-8">Get my free preview</a>
            <p className="ss-small mt-4">$199 setup, then $25 a month. Pay only if you like it.</p>
          </div>
          <img src={p.photo.src} srcSet={`${p.photo.src.replace(".webp", "-sm.webp")} 800w, ${p.photo.src} 1400w`} sizes="(max-width: 1023px) 92vw, 600px" alt={p.photo.alt} width={1400} height={933} fetchPriority="high" className="h-auto w-full rounded-[14px] object-cover" />
        </div>
      </section>

      <section className="ss-section bg-soft">
        <div className="ss-container grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <h2 className="ss-h2 text-balance">{p.looks.title}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{p.looks.intro}</p>
          </div>
          <ol className="border-t border-[#cfdae7]">
            {p.looks.items.map(([q, a], i) => (
              <li key={q} className="grid grid-cols-[36px_1fr] gap-4 border-b border-[#cfdae7] py-7">
                <span className="tnum pt-0.5 text-[20px] font-light text-blue">{i + 1}</span>
                <div><h3 className="text-[22px] font-light leading-snug tracking-[-0.4px] text-ink">{q}</h3><p className="mt-2 text-[17px] leading-relaxed text-ink-2">{a}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ss-section bg-ink text-white">
        <div className="ss-container grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="ss-h2 text-balance">{p.note.title}</h2>
          <div className="space-y-5 text-[18px] leading-relaxed text-[#c3d3ea]">
            {p.note.body.map((x) => <p key={x}>{x}</p>)}
            {p.note.link && <p><a href={p.note.link.href} target="_blank" rel="noopener" className="text-mint underline underline-offset-4">{p.note.link.label}</a></p>}
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <h2 className="ss-h2 max-w-[700px] text-balance">{p.work.title}</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {p.work.sites.map((s) => (
              <figure key={s.slug} className="ss-shot-card m-0 min-w-0">
                <ScrollShot src={shots?.[s.slug] || s.image} alt={`${s.name} website homepage`} />
                <figcaption className="mt-4">
                  <p className="text-[18px] text-ink">{s.name}</p>
                  <p className="text-[15px] text-muted-ink">{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 text-blue hover:underline">{s.label}: {new URL(s.url).hostname}</a> : <span className="inline-block py-1.5">{s.label}</span>}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-section border-t border-hairline">
        <div className="ss-container">
          <h2 className="ss-h2 max-w-[700px] text-balance">{p.fixes.title}</h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {p.fixes.items.map(([t, d]) => <div key={t}><dt className="text-[21px] leading-snug text-ink">{t}</dt><dd className="mt-3 text-[17px] leading-relaxed text-ink-2">{d}</dd></div>)}
          </dl>
          <p className="mt-12 text-[17px] text-ink-2">Only one or two of these? <A href="/website-quick-fix">A $99 Quick Fix</A> may do. Want the whole process first? Read <A href="/how-it-works">how it works</A>.</p>
        </div>
      </section>

      <div className="border-t border-hairline"><Faqs title="Questions we expect" items={p.faqs} /></div>
      <Start title={p.close} />
    </Page>
  );
}
