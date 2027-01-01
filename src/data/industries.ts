/** Industry pages (/websites/$slug). Every block is written for that trade: no shared paragraphs between industries. */
export interface IndustryPage {
  slug: string;
  nav: string;
  title: string;
  desc: string;
  h1: string;
  lead: string;
  photo: { src: string; alt: string };
  /** What a customer wants to know before they call, in the order they look for it. */
  looks: { title: string; intro: string; items: [string, string][] };
  /** One thing that matters in this trade and is easy to miss. */
  note: { title: string; body: string[]; link?: { label: string; href: string } };
  fixes: { title: string; items: [string, string][] };
  work: { title: string; sites: { slug: string; name: string; image: string; label: string; url?: string }[] };
  faqs: [string, string][];
  close: string;
}

const CMS = "https://uzdjwpkgldzhnoxjeyrw.supabase.co/storage/v1/object/public/content-images/b237218e-d944-4af0-87b2-09379102e53e/portfolio";
const CONCEPT = "Design concept";

export const industries: IndustryPage[] = [
  {
    slug: "pet-businesses",
    nav: "Pet businesses",
    title: "Websites for Groomers, Walkers & Pet Businesses | SwiftSite",
    desc: "Website redesign for Canadian dog groomers, walkers, trainers, daycares and self-serve washes. Free preview in 48 hours, $199 setup, $25 a month.",
    h1: "A website nervous dog owners trust",
    lead: "Someone is about to hand you their dog. First they look at your website, on a phone, often with the dog pulling on the other arm.",
    photo: { src: "/images/industries/dog-groomer-drying-curly-dog.webp", alt: "A groomer towel-drying a wet curly brown dog on a grooming table" },
    looks: {
      title: "What owners check before they book",
      intro: "Put these on the page and your phone gets calls from people who already know you're a fit.",
      items: [
        ["Will you take my dog?", "Size limits, breeds, puppies, seniors, and dogs who don't like other dogs."],
        ["What do I need to bring?", "Vaccination records, a leash, their own food. Say it before they arrive at the door without it."],
        ["Who will be handling them?", "Your real face and name, and any training you have. This one matters more here than in most trades."],
        ["What does it cost?", "A price by size, or a starting price. \"Call for pricing\" sends people to the next groomer."],
        ["How do pick-up and drop-off work?", "Times, parking, which door, and what happens if they're running late."],
      ],
    },
    note: {
      title: "Your photos are already on your phone",
      body: [
        "You probably have hundreds of good pictures in there, and very few on the website. Real dogs in your real shop do more than any stock photo of a golden retriever on a white background.",
        "Pick ten. Mix big and small dogs, and include one where your hands are in the picture. Ask the owner before you use a photo with a name or a face in it.",
      ],
    },
    fixes: {
      title: "Problems we see on older pet sites",
      items: [
        ["The booking link is at the bottom", "We put it at the top and keep it there on phones. Already using a booking tool? We link straight to it."],
        ["Service names only you understand", "\"Deluxe Spa Package\" becomes \"Bath, dry, nails and ears\"."],
        ["No service area", "Walkers and mobile groomers get calls from too far away. List the neighbourhoods you drive to."],
      ],
    },
    work: {
      title: "Pet websites we've designed",
      sites: [
        { slug: "wild-west-wags", name: "Wild West Wags", image: `${CMS}/_refresh/b268bf99-de69-44b8-aaea-faf5620f1b8b/1798074205247/full.webp`, label: "Live site", url: "https://wildwestwags.ca/" },
        { slug: "mutt-puddles-dog-wash-a", name: "Mutt Puddles Dog Wash", image: `${CMS}/mutt-puddles-dog-wash/a-cloudflare_worker-full.jpg`, label: CONCEPT },
        { slug: "pets2do-a", name: "PET S2DO", image: `${CMS}/_refresh/ad6013a2-2187-475d-a08b-25f617fadae2/1798169639946/full.webp`, label: CONCEPT },
      ],
    },
    faqs: [
      ["Can people book from the new website?", "If you use a booking tool today, we link to it from every page. Building a new booking system is a separate quote."],
      ["I only have an Instagram page. Can you work from that?", "SwiftSite rebuilds websites that already exist. If you have even a one-page site, send it. Instagram alone isn't enough for us to start from."],
      ["Can I change prices when my costs go up?", "Yes. Email us. Up to 2 small edits a month are in the $25 plan."],
    ],
    close: "See your shop the way a new owner should.",
  },
  {
    slug: "contractors-and-trades",
    nav: "Contractors and trades",
    title: "Contractor & Trades Websites in Canada, $199 | SwiftSite",
    desc: "Website redesign for Canadian contractors, plumbers, electricians and renovators. Show your work, your service area and your licence. Free preview in 48 hours.",
    h1: "Look as solid online as you do on site",
    lead: "You did good work and the neighbour got your name. Before they call, they look you up. An old site with three blurry photos makes them wonder.",
    photo: { src: "/images/industries/contractor-measuring-floor-renovation.webp", alt: "A contractor kneeling to measure a floor transition in a half-finished renovation" },
    looks: {
      title: "What homeowners look for before they call",
      intro: "They are comparing two or three of you with the tabs open side by side.",
      items: [
        ["Do you do my kind of job?", "\"Bathroom renovations\" says more than \"quality craftsmanship\". List the jobs you want more of."],
        ["Do you come out here?", "Name the cities and neighbourhoods. It saves you both a phone call."],
        ["Have you done one like mine?", "Photos sorted by type of job, each with one line: where, what, how long."],
        ["Are you licensed and insured?", "Say it plainly, with the number where your trade has one."],
        ["What happens after I call?", "When you call back, whether you visit first, and if the estimate is free."],
      ],
    },
    note: {
      title: "In BC, your licence number belongs on your website",
      body: [
        "Technical Safety BC requires licensed electrical, gas, refrigeration, boiler and elevating contractors to show their licence number in digital and print advertising. Its guidelines count your website.",
        "Send us the number and we'll put it where customers can see it. Other provinces have their own rules, so check with your regulator.",
      ],
      link: { label: "Technical Safety BC advertising guidelines", href: "https://www.technicalsafetybc.ca/regulatory-resources/codes-standards-regulations/advertising-guidelines" },
    },
    fixes: {
      title: "Problems we see on older trades sites",
      items: [
        ["Forty photos, no captions", "A homeowner can't tell a full gut from a repaint. We group them by job."],
        ["A phone number that's an image", "It can't be tapped. On the new site, one touch starts the call."],
        ["A ten-field quote form", "Name, phone, what needs doing. You'll ask the rest when you call back."],
      ],
    },
    work: {
      title: "Trades and construction websites we've designed",
      sites: [
        { slug: "kchenconstruction-b", name: "K. Chen Construction Management", image: `${CMS}/_refresh/3aeecb33-9940-4e8f-b94f-d523d4ea2a6b/1798072407491/full.webp`, label: "Live site", url: "https://kchencm.com/" },
        { slug: "vitaenv-b", name: "Vita Constructions", image: `${CMS}/vitaenv/b-netlify-full.jpg`, label: CONCEPT },
        { slug: "phoenixremodel-b", name: "Phoenix Commercial Remodeling", image: `${CMS}/_refresh/615496dc-e36c-476c-89cd-fbae079e605d/1798070638661/full.webp`, label: CONCEPT },
      ],
    },
    faqs: [
      ["My photos are all from my phone. Is that a problem?", "No. Real photos of your own jobs work well. We size them so they load fast and sort them by type of work."],
      ["Can I add a new project later?", "Yes. Swapping or adding a photo is a small edit, and your plan includes up to 2 a month. A whole new project page is quoted first."],
      ["I'm busy until spring. Can this wait?", "The preview takes you 30 seconds to ask for. If you like it, you need time to read through the pages and send changes."],
    ],
    close: "See it before your next estimate.",
  },
  {
    slug: "restaurants-and-cafes",
    nav: "Restaurants and cafés",
    title: "Restaurant & Café Websites in Canada, $199 | SwiftSite",
    desc: "Website redesign for Canadian restaurants, cafés and food shops: a menu that opens on phones, correct hours and your own order link. Free preview in 48 hours.",
    h1: "Hungry people want three things: menu, hours, map",
    lead: "They're on the sidewalk, deciding. If your menu is a PDF they have to pinch and zoom, the place next door wins.",
    photo: { src: "/images/industries/restaurant-owner-prep-kitchen.webp", alt: "A cook spooning chopped green onions into bowls during prep in a small restaurant kitchen" },
    looks: {
      title: "What the page has to answer in ten seconds",
      intro: "Everything else, including your story, can sit further down.",
      items: [
        ["What do you serve, and how much?", "The menu as real text on the page, with prices. It opens at once and Google can read it."],
        ["Are you open right now?", "Hours by day, and the days you close. Wrong holiday hours cost you a customer who drove over."],
        ["Where are you?", "A map link that opens in their own app, plus where to park."],
        ["Can I order or reserve?", "One button for each, going to the system you already use."],
        ["Can I eat there?", "Vegetarian, halal, gluten-free, nut-free: say what you can do, and what you can't promise."],
      ],
    },
    note: {
      title: "Send regulars to your own order link first",
      body: [
        "Delivery apps are useful for being found. But when someone already knows your name and comes to your website, they don't need an app to find you again.",
        "If you have your own phone number or ordering page for pick-up, we put that button first and the delivery apps after it.",
      ],
    },
    fixes: {
      title: "Problems we see on older restaurant sites",
      items: [
        ["A menu photographed from 2021", "We type it out. Prices change with one email instead of a new scan."],
        ["Music or a full-screen intro", "Nobody opening your site on a bus wants either."],
        ["Different hours in three places", "We fix your website. We'll also remind you to match it on Google and Instagram."],
      ],
    },
    work: {
      title: "Food and drink websites we've designed",
      sites: [
        { slug: "ttop-vancouver-a", name: "TTOP Chicken", image: `${CMS}/_refresh/9495e72e-bfe4-4e1b-85b1-d8549df3b259/1797735428064/full.webp`, label: "Live site", url: "https://ttopchicken.com/" },
        { slug: "presotea-b", name: "Presotea", image: `${CMS}/_refresh/502bd26d-5c03-4909-b65b-2eb0dc76dc73/1798508698337/full.webp`, label: CONCEPT },
        { slug: "genessausage-b", name: "Gene's Sausage Shop", image: `${CMS}/genessausage/b-netlify-full.jpg`, label: CONCEPT },
      ],
    },
    faqs: [
      ["Can you build online ordering?", "SwiftSite links to the ordering or reservation system you already use. Building a new one is a separate quote."],
      ["How do I change the menu?", "Email us the new items or prices. A few changes sent together count as one small edit, and your plan includes up to 2 a month. A full new menu is quoted first."],
      ["My menu is only on paper. Is that enough?", "Once you go ahead, send clear photos of it. We type it into the page."],
    ],
    close: "See your menu on a phone that isn't squinting.",
  },
];
