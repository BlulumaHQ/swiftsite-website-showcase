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
