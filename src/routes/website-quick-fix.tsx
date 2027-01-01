import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import { A, Dash, Faqs, Page, Start, Tick, pageHead, type Qa } from "@/components/PageKit";

const faqs: Qa = [
  ["What counts as one fix?", "One small thing in one place: a broken button, a form that doesn't send, a wrong phone number, a layout that breaks on phones. We confirm your list with you before you pay."],
  ["Which platforms do you work on?", "WordPress, Wix, Squarespace, Shopify, GoDaddy and custom code. If you can give us access, we can work on it."],
  ["How fast is it?", "Within 48 hours of getting access to your website."],
  ["Do I need a monthly plan?", "No. A Quick Fix is $99 once. Your website stays where it is."],
  ["What isn't included?", "Redesigns, new pages, new features, and any plugin or theme licence fees."],
];

export const Route = createFileRoute("/website-quick-fix")({
  head: () => pageHead({
    path: "/website-quick-fix",
    title: "Website Repair in Canada: 5 Small Fixes for $99 | SwiftSite",
    desc: "Broken form, wrong hours or a layout that falls apart on phones? Up to 5 small website fixes for $99 CAD, done within 48 hours of access. No monthly plan.",
    crumb: "Website Quick Fix", faqs, service: { name: "Website Quick Fix", price: "99" },
  }),
  component: QuickFix,
});

const problems = [
  "The contact form doesn't send",
  "The phone number can't be tapped",
  "The hours or prices are wrong",
  "A button or link goes nowhere",
  "The layout breaks on phones",
  "The map shows the wrong place",
  "Leftover template text is showing",
  "An old photo or staff member is still up",
];

function Picker() {
  const [picked, setPicked] = useState<string[]>([]);
  const full = picked.length >= 5;
  const body = `My website: \n\nWhat needs fixing:\n${picked.map((p, i) => `${i + 1}. ${p}`).join("\n") || "1. "}\n\nAnything else: `;
  return (
    <div className="rounded-[14px] bg-ink p-6 text-white sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[22px] font-light">What's broken?</h2>
        <p className="tnum text-[15px] text-mint" aria-live="polite">{picked.length} of 5</p>
      </div>
      <ul className="mt-5 grid gap-2">
        {problems.map((p) => {
          const on = picked.includes(p);
          return (
            <li key={p}>
              <label className={`flex min-h-12 items-center gap-3 rounded-[10px] border px-4 py-2.5 text-[16px] transition-colors ${on ? "border-mint bg-white/10" : "border-dark-border hover:bg-white/5"} ${!on && full ? "opacity-50" : "cursor-pointer"}`}>
                <input type="checkbox" checked={on} disabled={!on && full} onChange={() => setPicked(on ? picked.filter((x) => x !== p) : [...picked, p])} className="h-5 w-5 shrink-0 accent-[#5fe0c6]" />
                {p}
              </label>
            </li>
          );
        })}
      </ul>
      <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Quick Fix request")}&body=${encodeURIComponent(body)}`} className="ss-btn mt-6 w-full bg-mint text-ink hover:bg-white">Email this list</a>
      <p className="mt-4 text-center text-[14px] text-muted-dark">Opens your email app. Or write to {CONTACT_EMAIL}</p>
    </div>
  );
}

const steps = [
  ["Send the list", "Tick what's broken, add your website address and email it over."],
  ["We confirm it", "We check each item and tell you if something won't fit in a Quick Fix. Then you pay the $99."],
  ["Give us access", "Add us as a user where your platform allows it. That way you can remove us when the work is done."],
  ["We fix it", "Within 48 hours of getting access."],
];

function QuickFix() {
  return (
    <Page>
      <section className="pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="ss-container grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h1 className="ss-h1 text-balance">Keep your website. Fix what's broken.</h1>
            <p className="ss-lead mt-6 max-w-[540px]">A customer fills in your form and hears nothing. They call someone else. Most of these problems are small. Send us up to five.</p>
            <p className="mt-9 flex items-baseline gap-3"><span className="tnum text-[72px] font-light leading-none tracking-[-3px] text-ink">$99</span><span className="text-ink-2">CAD, once. No monthly plan.</span></p>
            <p className="mt-6 text-[15px] text-ink-2">WordPress · Wix · Squarespace · Shopify · GoDaddy · custom code</p>
          </div>
          <Picker />
        </div>
      </section>

      <section className="ss-section bg-soft">
        <div className="ss-container">
          <h2 className="ss-h2">How it goes</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-t-2 border-blue pt-5">
                <span className="tnum text-[15px] text-blue">{i + 1}</span>
                <h3 className="mt-2 text-[21px] font-normal text-ink">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink-2">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <h2 className="ss-h2 max-w-[760px] text-balance">When a fix is money well spent, and when it isn't</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="ss-card-title">Fix it</h3>
              <ul className="mt-5 space-y-3 text-[17px] text-ink-2">
                {["You still like how the site looks", "It works on phones, apart from one or two spots", "The problems fit on a short list", "You can still log in and edit it"].map((x) => <li key={x} className="flex gap-3"><Tick />{x}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="ss-card-title">Replace it</h3>
              <ul className="mt-5 space-y-3 text-[17px] text-ink-2">
                {["You have to pinch and zoom to read it", "Nobody knows the login any more", "You avoid sending people to it", "You'd fix five things and still see ten more"].map((x) => <li key={x} className="flex gap-3"><Dash />{x}</li>)}
              </ul>
              <p className="mt-6 text-[17px] text-ink-2">Then compare <A href="/website-redesign-cost">what a full redesign costs</A>, or read <A href="/insights/signs-you-need-a-new-website">how to tell it's time</A>.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-hairline"><Faqs title="Quick Fix questions" items={faqs} /></div>
      <Start title="More than five things wrong? See a new one free." />
    </Page>
  );
}
