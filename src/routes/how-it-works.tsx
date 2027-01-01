import { createFileRoute } from "@tanstack/react-router";
import { A, Faqs, Page, Start, pageHead, type Qa } from "@/components/PageKit";

const faqs: Qa = [
  ["What exactly is the free preview?", "A homepage concept built from your current website's words and photos. It's a live page, so you can open it on your own phone. The rest of your pages are built after you pay the setup fee."],
  ["How long is the preview link open?", "Two days. If it closes before you've decided, you can reopen it for another 48 hours at no charge."],
  ["Will my email stop working?", "No. Before we switch anything, we copy your existing email and domain settings exactly as they are. Your email stays with the company that runs it today."],
  ["Do I have to hand over my domain?", "No. It stays registered in your name, in your own account, and you keep paying its yearly renewal there."],
  ["What if I don't know my domain password?", "That's common. Use the forgot-password link with the email you bought it with. If you're stuck, reply to our email and we'll help."],
];

export const Route = createFileRoute("/how-it-works")({
  head: () => pageHead({
    path: "/how-it-works",
    title: "How a SwiftSite Website Rebuild Works, Step by Step",
    desc: "From pasting your web address to going live: what we do, what you do, when you pay and what happens to your domain and email. Nothing to pay for the preview.",
    crumb: "How it works", faqs,
  }),
  component: How,
});

const stages: { when: string; title: string; us: string; you: string; pay?: string }[] = [
  { when: "Day 1", title: "You paste your address", you: "Your website and your email. About 30 seconds.", us: "We read your current site: services, photos, hours, contact details." },
  { when: "Within 48 hours", title: "Your preview arrives", you: "Open it on your phone. Show someone who will be honest.", us: "AI rebuilds your homepage from your own words and photos, to rules set by our lead designer.", pay: "Nothing to pay" },
  { when: "Your decision", title: "Keep it or walk away", you: "Like it: pay the setup and choose monthly or yearly care. Don't like it: close the tab.", us: "We wait. The form only asked for your website and email, so there is no phone call to dodge.", pay: "$199 + $25 a month" },
  { when: "Two rounds", title: "You send changes", you: "Go through every page. Send each round of changes in one go.", us: "We build the rest of your pages and make your changes." },
  { when: "Before launch", title: "A 3-minute form", you: "Tell us where your domain and email live.", us: "We copy every existing setting first, then email you a go-live plan." },
  { when: "Launch", title: "Your new site goes live", you: "Update two lines in your domain account. We tell you which two.", us: "We connect the site and check that it's working." },
  { when: "About 3 days later", title: "What to switch off", you: "Cancel the old plan only when our email says it's safe.", us: "We list what to turn off and what to keep, so you don't lose your mailbox by accident." },
];

const checks = [
  ["No card for the preview", "You can't be charged for something you never entered a card for."],
  ["Visit the live sites", "Every launched site on our work page links to the real domain. Open them. Call them if you like."],
  ["Your domain never moves to us", "It stays registered in your name, in your own account."],
  ["Payment goes through Stripe", "You pay on a secure checkout page. We don't see your card number."],
  ["You can leave", "Cancel any time. Your plan runs to the end of the period you've paid for, and we send you your website files."],
];

function How() {
  return (
    <Page>
      <section className="pb-16 pt-12 md:pb-20 md:pt-16">
        <div className="ss-container">
          <h1 className="ss-h1 max-w-[880px] text-balance">From your old web address to a new website</h1>
          <p className="ss-lead mt-6 max-w-[640px]">Here is every step: who does what, when you pay, and what happens to your domain and email.</p>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="ss-container">
          <div className="hidden grid-cols-[200px_1.1fr_1fr_1fr] gap-10 border-b border-hairline pb-4 text-[15px] text-muted-ink lg:grid" aria-hidden="true">
            <span>When</span><span>What happens</span><span>You</span><span>Us</span>
          </div>
          <ol>
            {stages.map((s) => (
              <li key={s.title} className="grid gap-4 border-b border-hairline py-8 lg:grid-cols-[200px_1.1fr_1fr_1fr] lg:gap-10 lg:py-10">
                <p className="text-[15px] font-medium text-blue lg:pt-1.5">{s.when}</p>
                <div>
                  <h2 className="text-[26px] font-light leading-tight tracking-[-0.6px] text-ink">{s.title}</h2>
                  {s.pay && <p className={`tnum mt-3 inline-block rounded-full px-3 py-1 text-[14px] font-medium ${s.pay.startsWith("$") ? "bg-ink text-white" : "bg-[#e7f8f1] text-[#0b6b4c]"}`}>{s.pay}</p>}
                </div>
                <p className="leading-relaxed text-ink-2"><span className="mb-1 block text-[14px] font-medium text-ink lg:hidden">You</span>{s.you}</p>
                <p className="leading-relaxed text-ink-2"><span className="mb-1 block text-[14px] font-medium text-ink lg:hidden">Us</span>{s.us}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[760px] text-[17px] text-ink-2">After launch, <A href="/hosting-and-care">hosting and care</A> includes up to 2 small edits a month. Curious about the total? See <A href="/website-redesign-cost">what a redesign costs in Canada</A>.</p>
        </div>
      </section>

      <section className="ss-section bg-soft">
        <div className="ss-container grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="ss-h2 text-balance">$199 sounds too low. Check us.</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">A careful owner should wonder. The price is low because AI does the slow part, rebuilding pages from a site that already exists. The rules it follows come from a designer with 20 years and 500+ websites behind them. And you see the result before you decide.</p>
            <a href="/work" className="ss-btn ss-btn-ghost mt-8">See the live sites</a>
          </div>
          <dl className="border-t border-[#cfdae7]">
            {checks.map(([t, d]) => (
              <div key={t} className="border-b border-[#cfdae7] py-6">
                <dt className="text-[20px] text-ink">{t}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-2">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Faqs title="Before you start" items={faqs} />
      <Start title="Step one takes 30 seconds." />
    </Page>
  );
}
