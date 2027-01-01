// Insight articles (English only, like the rest of the site). Newest first.
export type Block =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "img"; src: string; alt: string; w: number; h: number; view?: "before" | "after" };

export interface Insight {
  slug: string;
  date: string;
  title: string;
  seoTitle: string;
  description: string;
  cover: { src: string; w: number; h: number; alt: string; caption?: string };
  blocks: Block[];
  cta: { title: string; body: string };
}

export const insights: Insight[] = [{
  slug: "will-a-new-website-hurt-google-rankings",
  date: "2027-01-01",
  title: "Will a new website hurt my Google rankings?",
  seoTitle: "Will a New Website Hurt My Google Rankings? | SwiftSite",
  description: "It can, if page addresses change and nobody redirects them. What Google says about redirects, how long the wobble lasts and a checklist for launch day.",
  cover: { src: "/images/insights/shop-owner-checking-laptop-counter.webp", w: 1400, h: 933, alt: "A key-cutting shop owner looking down at a laptop behind his counter" },
  blocks: [
    { t: "p", x: "You've been on the first page for \"key cutting near me\" for years. You don't know exactly why, and you don't want to touch it. So the old website stays." },
    { t: "p", x: "A new website can hurt your rankings. It usually happens for a few plain reasons, and you can check every one of them before launch." },
    { t: "h", x: "What goes wrong" },
    { t: "ul", items: [
      "**Page addresses change and nobody forwards them.** Your old price page lived at /prices.html. The new one is at /pricing. Anyone following the old link, Google included, lands on an error.",
      "**Useful pages disappear.** Someone tidies up and removes the page about re-keying car locks. That page was bringing in people.",
      "**The words get thinner.** Three paragraphs about a service become one line and a nice photo.",
      "**The new site tells Google to stay away.** Websites are often hidden from search while they're being built. If that setting isn't removed at launch, you vanish."
    ] },
    { t: "h", x: "What Google says" },
    { t: "p", x: "Google has a public guide for moving pages to new addresses. Three points are worth knowing:" },
    { t: "ul", items: [
      "**A permanent redirect doesn't cost you ranking strength.** It's a forwarding notice from the old address to the new one. Google says 301s and other permanent redirects don't cause a loss in PageRank.",
      "**Expect some movement.** Rankings can go up and down while Google visits the new pages. For a small or medium site, most pages can take a few weeks to settle.",
      "**Leave the forwarding on.** Google suggests at least a year."
    ] },
    { t: "p", x: "Source: [Google Search Central, site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)." },
    { t: "h", x: "The best redirect is the one you don't need" },
    { t: "p", x: "If a page can keep its old address, keep it. Same address, better page, nothing to forward. Save redirects for the pages that really have to move." },
    { t: "h", x: "Before launch" },
    { t: "ol", items: [
      "**List your current pages.** Search Google for site:yourbusiness.ca and write down what comes up.",
      "**Mark the ones that matter.** If you have Google Search Console, sort pages by clicks. If you don't, ask which services people mention when they call.",
      "**Match each old address to a new one.** One old page, one matching page. Sending everything to the homepage helps nobody.",
      "**Keep the words that work.** Service names, city names, answers to real questions."
    ] },
    { t: "h", x: "On launch day" },
    { t: "ol", items: [
      "**Open your five most important old addresses.** Each should land on the right new page.",
      "**Check that the new site can be found.** Ask whoever built it to confirm the \"noindex\" setting is off.",
      "**Make sure your Google Business Profile link still opens.** For a local shop, that listing brings in many of the calls."
    ] },
    { t: "p", x: "Then give it a few weeks before you judge. Nobody can promise you a position on Google, and you should be careful with anyone who does." },
    { t: "h", x: "If we build it" },
    { t: "p", x: "Tell us which pages bring you customers when you send your first round of changes. Your domain stays the same, so your main address doesn't move at all. The rest of the order is in [how it works](/how-it-works)." }
  ],
  cta: { title: "Same address. New website.", body: "See a free preview of your homepage before you decide anything." }
}, {
  slug: "signs-you-need-a-new-website",
  date: "2027-01-01",
  title: "Seven signs your website is turning customers away",
  seoTitle: "7 Signs You Need a New Small Business Website | SwiftSite",
  description: "Seven checks you can do on your own phone in ten minutes, and how to tell whether your website needs a small repair or a full replacement.",
  cover: { src: "/images/insights/plumber-reading-phone-work-van.webp", w: 1400, h: 933, alt: "A plumber sitting in the back of his van reading his phone in the rain" },
  blocks: [
    { t: "p", x: "Nobody calls to tell you your website is hard to use. They just call someone else. So you have to check it yourself. Take out your phone, turn off the Wi-Fi and open your own site like a stranger would." },
    { t: "h", x: "1. You have to pinch and zoom" },
    { t: "p", x: "If the text is too small to read at arm's length, the site was made for a desktop screen. Most visitors won't bother zooming." },
    { t: "h", x: "2. The phone number doesn't dial" },
    { t: "p", x: "Tap it. If nothing happens, someone standing in a flooded basement has to memorize ten digits and type them in." },
    { t: "h", x: "3. You count to three and it's still loading" },
    { t: "p", x: "On mobile data, in a parking lot, a slow page feels broken. Huge photos and old plugins are the usual cause." },
    { t: "h", x: "4. Something on it isn't true any more" },
    { t: "p", x: "Old hours. A price from 2022. A staff photo with two people who left. Each one makes people ask whether you're still open." },
    { t: "h", x: "5. Your own form doesn't reach you" },
    { t: "p", x: "Fill in your contact form with a real question. Then check your inbox and your spam folder. Do this one today, because you can't see the messages you never got." },
    { t: "h", x: "6. You can't get in to change it" },
    { t: "p", x: "The person who built it moved away and nobody has the password. A website you can't edit gets a little more wrong every month." },
    { t: "h", x: "7. You say \"don't look at the website\"" },
    { t: "p", x: "If you send people to your Instagram because the site embarrasses you, you've already decided." },
    { t: "h", x: "Repair or replace?" },
    { t: "ul", items: [
      "**Only 2, 4 or 5?** Repair it. Those are small jobs. Our [Quick Fix](/website-quick-fix) covers up to five of them for $99.",
      "**Number 1, 3 or 7?** Those come from how the site was built. Patching rarely helps for long.",
      "**Number 6?** Recover the domain login first, whatever you decide next. It's the one thing you can't rebuild."
    ] },
    { t: "p", x: "Before you ask for quotes, it helps to know [what a redesign costs in Canada](/website-redesign-cost)." }
  ],
  cta: { title: "Counted more than three?", body: "Send us your address and see a new homepage within 48 hours, free." }
}, {
  "slug": "what-a-website-rebuild-keeps",
  "date": "2026-12-31",
  "title": "New year, new website: what a rebuild keeps",
  "seoTitle": "New Year, New Website: What a Rebuild Keeps | SwiftSite",
  "description": "Rebuilding an old website doesn't mean starting over. What stays yours, what changes, and the four things to check before you switch.",
  "cover": {
    "src": "/images/insights/shop-owner-cleaning-storefront.webp",
    "alt": "A shop owner cleaning the glass above her storefront door",
    "w": 1536,
    "h": 1024
  },
  "blocks": [
    {
      "t": "p",
      "x": "\"If I change my website, will I lose everything?\" That's the worry that keeps a lot of small shops on a site from years ago. The short answer is no, if the rebuild is done in the right order. Here is what stays, what changes, and what to check."
    },
    {
      "t": "h",
      "x": "What stays"
    },
    {
      "t": "ul",
      "items": [
        "**Your web address.** Your domain belongs to you before, during and after. Same address on your van, your cards and your Google listing.",
        "**Your email.** Website and email are separate things, even when one company bills you for both. A careful move checks your email settings first and leaves them alone.",
        "**Your words and photos.** The story about how your dad opened the shop, the service list, the photos of your work. We bring them over and tidy them up.",
        "**Your place on Google.** Old page addresses should lead to the matching new page. If someone saved your price page three years ago, that link should still work."
      ]
    },
    {
      "t": "h",
      "x": "What changes"
    },
    {
      "t": "ul",
      "items": [
        "**It works on a phone.** Text you can read without zooming, a phone number you can tap, a map that opens in the customer's own app.",
        "**People can find the next step.** Call, book or ask a question, on every page.",
        "**It loads quickly.** Older sites often carry years of plugins and oversized photos. A rebuild leaves them behind.",
        "**It looks like your shop today.** Same business, with a look that matches the work you do now."
      ]
    },
    {
      "t": "h",
      "x": "What should go"
    },
    {
      "t": "p",
      "x": "A rebuild is a good time to delete. The 2019 holiday hours, the staff member who left, the service you stopped offering. Every outdated line makes a customer wonder whether you're still open."
    },
    {
      "t": "h",
      "x": "Four checks before you switch"
    },
    {
      "t": "ol",
      "items": [
        "**Who is the domain registered to?** Log in and look. It should be your name or your company's, not a former designer's.",
        "**Where does your email live?** Know this before anyone touches a setting.",
        "**When does the old plan renew?** Turn off auto-renew only after the new site has been running properly.",
        "**Do you have your own copy?** Save your photos and text somewhere you control."
      ]
    },
    {
      "t": "h",
      "x": "How we do it"
    },
    {
      "t": "p",
      "x": "You send us your current address. We rebuild it with AI, which is why it costs less, and an experienced designer checks every site before you see it. You get one live preview within 48 hours and look at it on your own phone. If you don't like it, you owe nothing."
    },
    {
      "t": "p",
      "x": "If you do, setup is $199, and hosting and care is $25 a month, or $250 for the year. That covers security, backups and two small edits a month, so next year's holiday hours take one message. You can cancel at any time, and you keep your domain and your website files."
    }
  ],
  "cta": {
    "title": "Curious what yours would look like?",
    "body": "Send us your website address and see a free preview."
  }
}];
