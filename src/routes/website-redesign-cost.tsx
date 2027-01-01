import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { A, Dash, Faqs, Page, Start, Tick, pageHead, type Qa } from "@/components/PageKit";

const faqs: Qa = [
  ["How much does a website redesign cost in Canada?", "For a small business site, Canadian web companies that publish their prices quote roughly $2,000 to $7,500 once. A builder like Wix or Squarespace starts at $21 a month on yearly billing and you build it yourself. SwiftSite is $199 once plus $25 a month, or $250 a year."],
  ["Why do quotes for the same website differ so much?", "You are mostly paying for hours. Meetings, design rounds, copywriting, photos and custom features all add time. Two companies can look at the same five pages and plan for very different amounts of it."],
  ["Is there anything to pay after the $199?", "Yes. Hosting and care is required: $25 a month or $250 a year. It covers hosting, SSL, backups, security updates and up to 2 small edits a month. Your domain renewal stays with the company you bought it from."],
  ["What costs extra with SwiftSite?", "New pages, new features and larger changes are quoted before any work starts. So are online stores and custom booking systems. If you already use a booking or ordering tool, we link to it at no extra charge."],
  ["Can I see it before I pay?", "Yes. You get one free homepage preview within 48 hours. If you don't like it, you owe nothing."],
];

export const Route = createFileRoute("/website-redesign-cost")({
  head: () => pageHead({
    path: "/website-redesign-cost",
    title: "Website Redesign Cost in Canada: 2027 Prices | SwiftSite",
    desc: "What a small business website redesign costs in Canada: builder plans, web company quotes and SwiftSite at $199 plus $25 a month, compared over five years.",
    crumb: "Website redesign cost", faqs,
  }),
  component: Cost,
});

const money = (n: number) => `$${n.toLocaleString("en-CA")}`;
const MAX = 7500;

function Compare() {
  const [years, setYears] = useState(1);
  const rows = [
    { name: "SwiftSite", who: "Built and looked after for you", from: 199 + 250 * years, to: 199 + 250 * years, note: "$199 setup, then $250 a year", ours: true },
    { name: "Wix or Squarespace", who: "You build it, you update it", from: 252 * years, to: 384 * years, note: "Entry to second-tier plan, paid yearly", ours: false },
    { name: "Canadian web company", who: "Built for you", from: 2000, to: 7500, note: "Build only. Hosting and updates are extra", ours: false },
  ];
  return (
    <div className="min-w-0 rounded-[14px] border border-hairline bg-white p-5 shadow-[0_20px_50px_-25px_rgba(11,27,51,.35)] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p id="yrs" className="text-[17px] text-ink">Total after</p>
        <div role="group" aria-labelledby="yrs" className="flex gap-1.5">
          {[1, 2, 3, 5].map((y) => (
            <button key={y} type="button" aria-pressed={years === y} onClick={() => setYears(y)}
              className={`tnum min-h-11 whitespace-nowrap rounded-full px-3.5 sm:px-4 text-[15px] transition-colors ${years === y ? "bg-ink text-white" : "border border-hairline text-ink-2 hover:border-blue hover:text-blue"}`}>
              {y}<span className="sm:hidden"> yr</span><span className="hidden sm:inline"> {y === 1 ? "year" : "years"}</span>
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-8 space-y-7" aria-live="polite">
        {rows.map((r) => (
          <li key={r.name}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[17px] font-medium text-ink">{r.name}</p>
              <p className="tnum whitespace-nowrap text-right text-[20px] sm:text-[22px] font-light tracking-[-0.5px] text-ink">{r.from === r.to ? money(r.from) : `${money(r.from)}–${money(r.to)}`}</p>
            </div>
            <div className="relative mt-2 h-3 rounded-full bg-soft">
              <span className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ${r.ours ? "bg-blue" : "bg-[#9fb0c6]"}`} style={{ width: `${(r.from / MAX) * 100}%` }} />
              {r.to > r.from && <span className="absolute inset-y-0 rounded-r-full bg-[#9fb0c6]/45 transition-all duration-500" style={{ left: `${(r.from / MAX) * 100}%`, width: `${((r.to - r.from) / MAX) * 100}%` }} />}
            </div>
            <p className="mt-2 text-[14px] text-muted-ink">{r.who}. {r.note}.</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const moves = [
  ["Number of pages", "Five pages and thirty pages are different jobs. Count what you have, then cross out what nobody reads."],
  ["Who writes the words", "Copywriting is often a separate line. Keeping your own text, tidied up, costs the least."],
  ["Photos", "A photo shoot is a day of someone's time. Good phone photos of real work beat stock pictures for most trades and shops."],
  ["Selling or booking online", "Carts, payments and calendars need building, testing and looking after. This is where quotes climb fastest."],
  ["Who looks after it later", "Updates, backups and small changes carry on for years. Ask for that number in writing before you compare the build price."],
];

const ask = [
  "What is the total for the first year, hosting included?",
  "What will year two cost?",
  "Whose name is the domain in?",
  "If I leave, do I get my website files?",
  "How much is a small text change?",
  "How many rounds of changes are included?",
];

function Cost() {
  return (
    <Page>
      <section className="pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="ss-container grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="lg:pt-6">
            <h1 className="ss-h1 text-balance">What a website redesign costs in Canada</h1>
            <p className="ss-lead mt-6 max-w-[520px]">Three ways to replace an old small business site, in Canadian dollars. Pick a number of years. The cheapest start is not always the cheapest finish.</p>
            <a href="#start" className="ss-btn ss-btn-primary mt-8">Get my free preview</a>
          </div>
          <Compare />
        </div>
        <div className="ss-container">
          <p className="mt-8 max-w-[900px] text-[14px] leading-relaxed text-muted-ink">
            Before tax and domain renewal. Builder prices are Wix Light and Core and Squarespace Basic and Core on yearly billing, as reported in December 2026 by <A href="https://www.kootenaymade.ca/blog/website-cost-guide">Kootenay Made</A> and <A href="https://www.lambdadevs.com/squarespace-website-cost">Lambda Devs</A>. The web company range combines published prices from <A href="https://www.kootenaymade.ca/blog/website-cost-guide">Kootenay Made</A> and <A href="https://shift8web.ca/?p=9533">Shift8</A>. Your own quote may fall outside it.
          </p>
        </div>
      </section>

      <section className="ss-section bg-soft">
        <div className="ss-container">
          <h2 className="ss-h2 max-w-[680px] text-balance">What pushes a quote up</h2>
          <dl className="mt-12 border-t border-[#cfdae7]">
            {moves.map(([t, d]) => (
              <div key={t} className="grid gap-2 border-b border-[#cfdae7] py-7 md:grid-cols-[1fr_1.7fr] md:gap-10">
                <dt className="text-[22px] font-light tracking-[-0.4px] text-ink">{t}</dt>
                <dd className="text-[17px] leading-relaxed text-ink-2">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container grid gap-6 md:grid-cols-2">
          <div className="ss-card">
            <h2 className="ss-card-title">What $199 covers</h2>
            <ul className="mt-6 space-y-3 text-ink-2">
              {["A new website rebuilt from your current one", "Your words, photos and pages moved over", "Mobile-ready and fast-loading pages", "2 rounds of changes before launch", "Connection to your domain, email untouched"].map((x) => <li key={x} className="flex gap-3"><Tick />{x}</li>)}
            </ul>
            <p className="mt-6 text-ink-2">Then <A href="/hosting-and-care">$25 a month for hosting and care</A>, which is required.</p>
          </div>
          <div className="ss-card">
            <h2 className="ss-card-title">When you should pay someone more</h2>
            <ul className="mt-6 space-y-3 text-ink-2">
              {["You sell online and need a full store", "You need custom booking, logins or member pages", "You want a photo shoot and a copywriter", "You are starting a new brand with no website yet"].map((x) => <li key={x} className="flex gap-3"><Dash />{x}</li>)}
            </ul>
            <p className="mt-6 text-ink-2">SwiftSite rebuilds informational websites. Only a few things broken? <A href="/website-quick-fix">A $99 Quick Fix</A> may be enough.</p>
          </div>
        </div>
      </section>

      <section className="ss-section border-t border-hairline">
        <div className="ss-container grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <h2 className="ss-h2 text-balance">Six questions for any quote</h2>
            <p className="mt-5 text-[17px] text-ink-2">Ask us too. Our answers are on this page and in our <A href="/terms">terms</A>.</p>
          </div>
          <ol className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {ask.map((q, i) => <li key={q} className="flex gap-4 text-[18px] leading-snug text-ink"><span className="tnum font-light text-blue">{i + 1}</span>{q}</li>)}
          </ol>
        </div>
      </section>

      <div className="border-t border-hairline"><Faqs title="Cost questions" items={faqs} /></div>
      <Start title="See what $199 looks like on your own business." />
    </Page>
  );
}
