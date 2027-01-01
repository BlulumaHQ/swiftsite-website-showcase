import { createFileRoute } from "@tanstack/react-router";
import { A, Dash, Faqs, Page, Start, Tick, pageHead, type Qa } from "@/components/PageKit";

const faqs: Qa = [
  ["Is hosting and care required?", "Yes, for every SwiftSite website. We built the site and we keep it running, so the two go together."],
  ["Do unused edits roll over?", "No. Each month starts with 2."],
  ["How do I ask for an edit?", "Email us what should change and attach the new photo or text."],
  ["Can I cancel?", "Any time. Your plan runs to the end of the period you've paid for, with no partial refunds. We send you your website files."],
  ["Does it include my domain or email?", "No. Your domain and mailboxes stay with the companies you have now, and you keep paying them directly."],
  ["Do I need this for a Quick Fix?", "No. A $99 Quick Fix has no monthly plan."],
];

export const Route = createFileRoute("/hosting-and-care")({
  head: () => pageHead({
    path: "/hosting-and-care",
    title: "Website Hosting & Care in Canada: $25 a Month | SwiftSite",
    desc: "What $25 a month buys: hosting, SSL, backups, security updates and 2 small edits. What counts as a small edit, what doesn't, and what happens if you cancel.",
    crumb: "Hosting and care", faqs, service: { name: "Website hosting and care", price: "25" },
  }),
  component: Care,
});

const year: [string, string][] = [
  ["Jan", "Take down the holiday notice"], ["Feb", "New price for a haircut"], ["Mar", "Spring hours"], ["Apr", "Swap the winter photo"],
  ["May", "Closed Victoria Day"], ["Jun", "A new team member"], ["Jul", "Closed Canada Day"], ["Aug", "Two-week vacation notice"],
  ["Sep", "Back to regular hours"], ["Oct", "Closed Thanksgiving"], ["Nov", "Gift cards are in"], ["Dec", "Holiday hours"],
];

function Care() {
  return (
    <Page>
      <section className="relative overflow-hidden pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="ss-container grid items-end gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <h1 className="ss-h1 text-balance">Holiday hours changed? One email.</h1>
            <p className="ss-lead mt-6 max-w-[560px]">Hosting and care keeps your website online, backed up and correct. You don't log in to anything.</p>
          </div>
          <div className="lg:text-right">
            <p className="text-ink"><span className="tnum text-[88px] font-light leading-none tracking-[-4px]">$25</span><span className="ml-2 text-[19px] text-ink-2">a month</span></p>
            <p className="tnum mt-3 text-[17px] text-ink-2">or $250 a year, which is 2 months free. Canadian dollars.</p>
          </div>
        </div>
        <div className="ss-container">
          <ul className="mt-14 grid grid-cols-2 overflow-hidden rounded-[14px] border border-hairline sm:grid-cols-3 lg:grid-cols-6 [&>li]:-mb-px [&>li]:-mr-px">
            {year.map(([m, t]) => (
              <li key={m} className="min-h-[124px] border-b border-r border-hairline p-4">
                <p className="text-[14px] font-medium text-blue">{m}</p>
                <p className="mt-2 text-[16px] leading-snug text-ink">{t}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] text-muted-ink">An example year for a small shop. Each box is one small edit. Your plan includes up to two a month.</p>
        </div>
      </section>

      <section className="ss-section bg-soft">
        <div className="ss-container grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="ss-h2 text-balance">What the $25 pays for</h2>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {[["Hosting", "Your site runs on a fast global network, with SSL so browsers show it as secure."], ["Backups", "If something goes wrong, there is a copy to go back to."], ["Security updates", "Done by us. There are no plugins for you to keep up with."], ["2 small edits a month", "Swap text, swap a photo, change your hours."], ].map(([t, d]) => (
              <div key={t}><dt className="text-[21px] text-ink">{t}</dt><dd className="mt-2 leading-relaxed text-ink-2">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <h2 className="ss-h2 max-w-[700px] text-balance">What counts as a small edit</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="ss-card">
              <h3 className="ss-card-title">Included</h3>
              <ul className="mt-5 space-y-3 text-[17px] text-ink-2">
                {["New opening hours", "A changed price", "A different photo", "A corrected phone number", "A short notice about a closure"].map((x) => <li key={x} className="flex gap-3"><Tick />{x}</li>)}
              </ul>
            </div>
            <div className="ss-card">
              <h3 className="ss-card-title">Quoted first</h3>
              <ul className="mt-5 space-y-3 text-[17px] text-ink-2">
                {["A new page", "A new feature, such as a calculator", "A new layout for an existing page", "An online store or booking system"].map((x) => <li key={x} className="flex gap-3"><Dash />{x}</li>)}
              </ul>
              <p className="mt-6 text-ink-2">You get the price before any work starts.</p>
            </div>
          </div>
          <p className="mt-10 max-w-[760px] text-[17px] text-ink-2">How does that compare with running it yourself? See <A href="/swiftsite-vs-wix">SwiftSite vs Wix and Squarespace</A>.</p>
        </div>
      </section>

      <div className="border-t border-hairline"><Faqs title="Plan questions" items={faqs} /></div>
      <Start title="See the website first. Care starts only if you keep it." />
    </Page>
  );
}
