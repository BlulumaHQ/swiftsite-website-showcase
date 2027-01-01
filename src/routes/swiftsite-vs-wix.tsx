import { createFileRoute } from "@tanstack/react-router";
import { A, Faqs, Page, Start, pageHead, type Qa } from "@/components/PageKit";

const faqs: Qa = [
  ["Is SwiftSite cheaper than Wix or Squarespace?", "Not in the first year. Their entry plans are $252 for the year, and ours comes to $449 with setup. From the second year, ours is $250 and theirs is $252 on the same plan. What you're buying from us is the building and the looking after."],
  ["Can you redesign my Wix or Squarespace site?", "Yes. Send us the address. We rebuild it as a new SwiftSite website and connect it to your domain. If your domain was bought through Wix or Squarespace, we check how it's tied to their plan before you cancel anything."],
  ["Can I edit a SwiftSite website myself?", "You email us and we make the change. Up to 2 small edits a month are included. If you want to change pages yourself every week, a builder will suit you better."],
  ["Can you just fix my Wix site?", "Yes. A Quick Fix is $99 for up to 5 small fixes, and your site stays on Wix."],
];

export const Route = createFileRoute("/swiftsite-vs-wix")({
  head: () => pageHead({
    path: "/swiftsite-vs-wix",
    title: "SwiftSite vs Wix and Squarespace in Canada (2027)",
    desc: "Build it yourself on Wix or Squarespace, or have it rebuilt for you? Canadian prices, who does the work, and an honest list of who should pick which.",
    crumb: "SwiftSite vs Wix and Squarespace", faqs,
  }),
  component: Versus,
});

const rows: [string, string, string][] = [
  ["Who builds it", "We do, from your current website", "You do, starting from a template"],
  ["First year", "$449 ($199 setup + $250 care)", "$252 to $384, entry or second-tier plan"],
  ["Each year after", "$250", "$252 to $384"],
  ["Before you pay", "You see your own new homepage", "You try the editor"],
  ["Changing the text later", "Email us. 2 small edits a month included", "Log in and change it, as often as you like"],
  ["Online store", "No. We link to the one you have", "Yes, on the plans that include it"],
  ["If you leave", "We send you your website files", "Ask first how much of your site you can take with you"],
];

function Versus() {
  return (
    <Page>
      <section className="pb-16 pt-12 md:pb-20 md:pt-16">
        <div className="ss-container text-center">
          <h1 className="ss-h1 mx-auto max-w-[900px] text-balance">SwiftSite or Wix? Ask who will do the work.</h1>
          <p className="ss-lead mx-auto mt-6 max-w-[660px]">Wix and Squarespace are good tools. You still have to be the one using them. Here is the difference in dollars and in work.</p>
        </div>
      </section>

      <section className="pb-10">
        <div className="ss-container">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[14px] border border-hairline bg-soft p-8 md:p-10">
              <h2 className="text-[30px] font-light tracking-[-0.7px] text-ink">Pick Wix or Squarespace if</h2>
              <ul className="mt-7 space-y-4 text-[17px] leading-relaxed text-ink-2">
                <li>You enjoy making things and have a few free evenings.</li>
                <li>You post new pages, products or events every week.</li>
                <li>You sell online and want the store built in.</li>
                <li>You have no website yet, so there is nothing for us to rebuild.</li>
              </ul>
            </div>
            <div className="rounded-[14px] bg-ink p-8 text-white md:p-10">
              <h2 className="text-[30px] font-light tracking-[-0.7px]">Pick SwiftSite if</h2>
              <ul className="mt-7 space-y-4 text-[17px] leading-relaxed text-[#c3d3ea]">
                <li>You have a website and it's embarrassing you.</li>
                <li>You started a builder account once and never finished.</li>
                <li>Your pages change a few times a year: hours, prices, photos.</li>
                <li>You want one email address for anything to do with the site.</li>
              </ul>
              <a href="#start" className="ss-btn ss-btn-primary mt-9">Get my free preview</a>
            </div>
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <h2 className="ss-h2">Side by side</h2>
          <table className="mt-10 w-full border-collapse text-left text-[17px]">
            <thead className="max-md:sr-only">
              <tr className="border-b border-ink text-ink">
                <th scope="col" className="w-[24%] py-4 font-normal text-muted-ink">What you get</th>
                <th scope="col" className="w-[38%] py-4 pr-6 font-medium">SwiftSite</th>
                <th scope="col" className="py-4 font-medium">Wix or Squarespace</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([k, a, b]) => (
                <tr key={k} className="border-b border-hairline align-top max-md:block max-md:py-5">
                  <th scope="row" className="py-5 pr-6 font-normal text-muted-ink max-md:block max-md:p-0 max-md:text-[15px]">{k}</th>
                  <td className="tnum py-5 pr-6 text-ink max-md:block max-md:p-0 max-md:pt-2"><span className="text-blue md:hidden">SwiftSite: </span>{a}</td>
                  <td className="tnum py-5 text-ink-2 max-md:block max-md:p-0 max-md:pt-1.5"><span className="text-muted-ink md:hidden">Wix or Squarespace: </span>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 max-w-[900px] text-[14px] leading-relaxed text-muted-ink">Canadian dollars, before tax and domain renewal. Wix Light and Core, Squarespace Basic and Core, yearly billing, as reported in December 2026 by <A href="https://www.kootenaymade.ca/blog/canadian-website-builders">Kootenay Made</A> and <A href="https://www.lambdadevs.com/squarespace-website-cost">Lambda Devs</A>. Check their pricing pages before you buy. Wix and Squarespace are trademarks of their owners, and SwiftSite isn't affiliated with either.</p>
        </div>
      </section>

      <section className="ss-section bg-soft">
        <div className="ss-container grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="ss-h2 text-balance">Moving from a builder? Watch the domain.</h2>
          <div className="space-y-5 text-[18px] leading-relaxed text-ink-2">
            <p>If you bought your web address inside Wix or Squarespace, it may be tied to your website plan there. Cancel the plan too early and you can lose track of when the domain renews.</p>
            <p>So we ask about it before launch, confirm that your domain renews on its own, and email you about three days after launch with exactly what to switch off. Until then, leave the old plan running.</p>
            <p>The full order is in <A href="/how-it-works">how it works</A>.</p>
          </div>
        </div>
      </section>

      <Faqs title="Builder questions" items={faqs} />
      <Start title="Compare it with the site you have now." />
    </Page>
  );
}
