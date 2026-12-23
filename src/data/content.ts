export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const site = {
  name: "Terrence",
  /** Canonical origin. Used by metadata, the sitemap and robots.txt. */
  url: "https://terrence-builds.vercel.app",
  heroHeadline: "I build websites and apps.",
  heroLine:
    "I'm Terrence, a full-stack developer in Enugu. I build what your customers see and the dashboard you run it from.",
  aboutHeadline: "I came into tech sideways.",
  aboutLead:
    "I build websites and apps, usually the whole thing rather than just the layer people see. Motion and interaction are the part I enjoy most.",
  /** Homepage teaser. Its job is to earn the click through to /contact. */
  ctaLead: "Got a project",
  ctaHighlight: "in mind?",
  ctaBody:
    "I'm taking on new projects. Tell me what you're building and we'll see if it's a fit.",
  /**
   * The /contact page itself. Deliberately different from the teaser above:
   * arriving here means the decision is already made, so this says what happens
   * next rather than repeating the pitch the visitor just read.
   */
  contactLead: "Tell me what",
  contactHighlight: "you're building.",
  contactBody:
    "Fill this in and it lands in my inbox. If you'd rather email or call, that works too.",
  email: "terryokeke@gmail.com",
  phone: "+2348083080650",
  socials: [
    { label: "GitHub", href: "https://github.com/Koukarai" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/maduabuchi-okeke-413002174/",
    },
    { label: "Instagram", href: "https://www.instagram.com/terrenceokeke" },
  ],
};

/**
 * The project brief. Each list is offered on the contact form and validated
 * against on the server, so the two can't drift. Type and budget are required:
 * they're what tells a real project from a passing question. Timeline is
 * optional.
 */
export const projectTypes = [
  "Website",
  "Web app or dashboard",
  "Online store",
  "Mobile app",
  "Rebuild or rescue",
  "Something else",
] as const;

/**
 * The lowest band is the number people anchor to, so it's a floor, not a
 * bargain. Change these when your rates change.
 */
export const budgetOptions = [
  "₦500k to ₦1.5M",
  "₦1.5M to ₦3M",
  "₦3M to ₦6M",
  "₦6M and up",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "Under a month",
  "1 to 3 months",
  "3 months or more",
  "Not sure yet",
] as const;

export const footer = {
  tagline: "Terrence is an independent developer building websites and apps.",
  ctas: [
    { label: "Call Terrence", sub: "Let's work together", href: `tel:${site.phone}` },
    { label: "Download Resume", sub: "See my full background", href: "/resume.pdf" },
  ],
};

/** One stop on the /about timeline. */
export type Stop = {
  /** Left out when it's the same as the stop before. */
  year?: string;
  title: string;
  where: string;
  when: string;
  body?: string;
  /** The turning point after this stop, set larger. */
  turn?: string;
  /** Slugs of projects to show screens from. */
  projects?: string[];
};

export const about = {
  headshot: "/images/headshot.webp",
  /** The story in date order. /about travels along it sideways. */
  timeline: [
    {
      year: "2015",
      title: "B.Sc. Computer Science",
      where: "Bells University of Technology, Ogun State, Nigeria",
      when: "Sep 2015 to Jun 2021",
    },
    {
      year: "2018",
      title: "Property Management Intern",
      where: "COPEN Group",
      when: "Jul 2018 to Jul 2021",
      body: "My first job was designing marketing material and managing property listings for a real estate group.",
    },
    {
      year: "2023",
      title: "Database Administrator",
      where: "International Hearing Center Nigeria",
      when: "Feb 2023 to now",
      body: "After that I spent years as a database administrator at a hearing clinic, mostly writing queries and keeping patient records locked down, plus the internal dashboards the staff ran the place on.",
      turn: "At some point I got tired of only owning the data layer. I wanted to build the thing sitting on top of it too, so I taught myself frontend and kept going until I could ship a whole product on my own. Interface, auth, payments, the admin screens nobody sees.",
    },
    {
      year: "2026",
      title: "Independent Developer",
      where: "Box 55, Highend Escapes",
      when: "Feb 2026 to now",
      projects: ["box55", "highend-escapes"],
    },
    {
      title: "Co-founder and CTO",
      where: "AZAP",
      when: "Apr 2026 to now",
      body: "Twice now I've finished building something and then gone back through it looking for ways in. On AZAP I found a policy that let any user make themselves an admin by editing their own profile. Four days later I did the same on Box 55, which was already live and taking real payments, and found a booking endpoint that trusted whatever price the browser sent it. Nobody had reported either one. I went looking because nobody else was going to, and because the alternative is hearing about it from a customer.",
      projects: ["azap"],
    },
  ] as Stop[],
  workingStyle:
    "On everything I've shipped so far I've been the only engineer, and I work slowly on purpose. I'd rather spend an extra week on auth and the edge cases than hand something over that demos well and then breaks the first time two people use it at once.",
  resumeUrl: "/resume.pdf",
};

/** A headed run of paragraphs in a project's deep dive. */
export type StudySection = {
  heading: string;
  body: string[];
};

/**
 * The optional deep dive. Only projects with decisions worth explaining carry
 * a narrative; the rest can take the meta rail alone and let the gallery talk.
 * Every field is optional so a half-written study renders as far as it goes
 * instead of shipping a placeholder.
 */
export type Study = {
  /**
   * Two or three outcomes, shown first. Only numbers and facts the write-up
   * below backs up: a reader who checks should find them there.
   */
  results?: { value: string; label: string }[];
  /** Same viewport, same page, before and after. Only real screenshots. */
  beforeAfter?: { before: string; after: string; beforeLabel: string; aspect: string };
  role?: string;
  timeline?: string;
  status?: string;
  problem?: string[];
  sections?: StudySection[];
};

/** Heading given to a study's `problem`, which always opens the story. */
export const STUDY_START = "Where it started";

export type GalleryImage = {
  src: string;
  /** What the screen actually shows. Don't repeat the project title here. */
  alt: string;
  /**
   * The chapter of the write-up this screen sits beside, by its heading.
   * STUDY_START is the opening one. Left out, it goes in a gallery at the end.
   */
  chapter?: string;
};

export type Project = {
  slug: string;
  index: string;
  category: string;
  year: string;
  title: string;
  description: string;
  image: string;
  gallery: GalleryImage[];
  galleryAspect?: string;
  /**
   * Draws a device bezel around each gallery image. Only for raw screenshots;
   * anything with a frame already baked in would come out double framed.
   */
  galleryFrame?: "phone";
  /** The button label is derived from this host, so no separate label field. */
  liveUrl?: string;
  tools: string[];
  caseStudy: string;
  study?: Study;
};

export const projects: Project[] = [
  {
    slug: "box55",
    index: "01",
    category: "Full stack development",
    year: "2026",
    title: "Box 55",
    description:
      "A booking site for a shortlet operator in Enugu. Guests see live availability and book instantly, and staff run everything else from the dashboard behind it.",
    image: "/images/case-studies/box55-hero.webp",
    gallery: [
      { src: "/images/case-studies/box55-hero.webp", alt: "The public home page" },
      {
        src: "/images/case-studies/box55-dashboard.webp",
        alt: "The staff dashboard",
        chapter: "Where it stands",
      },
      {
        src: "/images/case-studies/box55-active-listings.webp",
        alt: "Active listings in the dashboard",
        chapter: "Taking the money seriously",
      },
      {
        src: "/images/case-studies/box55-reservation.webp",
        alt: "A single reservation in the ledger",
        chapter: "Small things that turned out to matter",
      },
    ],
    liveUrl: "https://box55enugu.com/",
    tools: ["Astro", "React", "Tailwind CSS", "Supabase", "Paystack", "Vercel"],
    caseStudy:
      "Box 55 operates serviced apartments in Enugu. I designed and built the whole platform: a public site where guests see live availability and book a stay instantly, and a dashboard where staff run listings, reservations, guest reviews and their own team accounts. It's live and taking real bookings at box55enugu.com.",
    study: {
      results: [
        { value: "Paper to online", label: "Bookings moved off a paper ledger" },
        { value: "Server-side", label: "Every price recalculated before a card is charged" },
        { value: "Live", label: "Taking real bookings since March 2026" },
      ],
      role: "Design and build",
      timeline: "March to July 2026",
      status: "Live at box55enugu.com",
      problem: [
        "Box 55 kept their bookings in a paper ledger. Two things went wrong with that. Guests got double booked, which is a mistake you only get to apologise for after someone has already travelled. And nothing about a guest outlived their stay, so a returning customer turned up as a stranger every time.",
        "What they needed was a site where a guest could see live availability, pay for a stay, and get an instant confirmation without a member of staff in the loop. That sounds simple until you notice the site is now handling money, and that everything a browser sends you is a suggestion rather than a fact.",
      ],
      sections: [
        {
          heading: "Taking the money seriously",
          body: [
            "The booking endpoint is the part I'd point at if someone asked what I actually do. It treats every request as a lie until proven otherwise.",
            "It recalculates the rate from the database instead of accepting the total the browser sent. It looks up the unit's nightly rate, works out the nights between check in and check out, applies the five percent long stay discount when a booking runs five nights or more, then adds the ₦50,000 caution fee. It calls Paystack to confirm the payment reference is real, that it succeeded, that it was in naira, and that the amount matches to the kobo. It checks that reference hasn't already been used on another reservation. It checks the unit's availability again at the moment of payment rather than trusting what the guest saw on screen a minute earlier. Only then does it write a row, and it writes an explicit list of fields rather than spreading whatever JSON arrived.",
            "There's a rate limit on it too, three attempts per IP every fifteen minutes, because a public booking form wired to a payment provider will get poked at.",
          ],
        },
        {
          heading: "The part I got wrong first",
          body: [
            "None of that was there on day one. I shipped the booking flow in March and it worked, in the sense that real bookings came through it. In July I went back through the whole codebase looking for holes, and found several.",
            "The admin API that manages staff accounts wasn't properly checking who was calling it. Guest names and review text were being written into admin pages without escaping, so anyone who could type into a form could put script into a page a staff member would later open. The magic link flow would forward you to whatever URL it was handed. The password reset page would let you set a new password without a valid token. And the booking endpoint trusted the price the browser sent it.",
            "I fixed them across three commits in one day. I'm including this because a portfolio full of things that went right isn't very informative. The useful signal is that I went looking, in my own code, on a site that was already live and taking payments.",
          ],
        },
        {
          heading: "Small things that turned out to matter",
          body: [
            "The Supabase project sits on a tier that pauses after a stretch of inactivity, which for a booking site means the first guest of a quiet week meets a cold database. A Vercel cron hits a keep alive endpoint once a day and reads a single row, purely to keep the project awake.",
            "Staff were working out reservation totals by hand and typing them in, so I put a calculator into the ledger they book from. It pulls the unit's nightly rate, counts the nights and shows the breakdown. The total stays editable, because they negotiate.",
            "Booking confirmations go out through nodemailer once the reservation is written, wrapped so a mail failure can't take down a booking that already succeeded and was already paid for.",
          ],
        },
        {
          heading: "Why Astro",
          body: [
            "Astro runs in server mode here, so this isn't a static site. I picked it for the zero JavaScript default. Pages render on the server and ship no client bundle unless something on them genuinely needs one, and I hydrate only those pieces. In practice that's a single component, and the rest of the site arrives as plain HTML.",
          ],
        },
        {
          heading: "Where it stands",
          body: [
            "Box 55 have been running on it since launch and report a substantial increase in bookings, most of them now coming through the site rather than around it. Staff accounts and guest records both live in the dashboard, so a returning guest is finally someone the business can recognise.",
            "The ledger is still called the ledger. It just isn't paper anymore.",
          ],
        },
      ],
    },
  },
  {
    slug: "azap",
    index: "02",
    category: "Product & development",
    year: "2026",
    title: "AZAP",
    description:
      "A home services marketplace where customers, providers and admins each get their own app. Underneath is an escrow ledger, so money only moves once a job is actually finished.",
    image: "/images/case-studies/azap-hero.png",
    // Ordered to follow the write-up: customer flow, then provider flow, then
    // the money. AZAP is the one project a reader can't go and try, so it
    // carries a fuller gallery than the others.
    //
    // All eight come from Azap-screens/, which are raw 1170x2532 captures with
    // no bezel; the frame is drawn in CSS. Don't add screenshots that already
    // have a phone baked in, or they'll come out double framed.
    // NOTE: these filenames are case sensitive on Vercel but not on macOS.
    gallery: [
      {
        src: "/images/case-studies/Azap-screens/Azap-Explore.webp",
        alt: "The customer explore screen, listing nearby providers with ratings and call out fees",
        chapter: STUDY_START,
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-urgent.webp",
        alt: "Requesting an urgent, same day job",
        chapter: STUDY_START,
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-schedule.webp",
        alt: "Scheduling a job for a later date",
        chapter: STUDY_START,
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-provider-home.webp",
        alt: "The provider side of the app, which is a different product to the customer's",
        chapter: "Three apps, one codebase",
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-jobs.webp",
        alt: "A provider's job feed",
        chapter: "Three apps, one codebase",
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-Ledger.webp",
        alt: "The provider ledger, showing held escrow, disputed funds and secured pay as separate balances",
        chapter: "Money between strangers",
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-receipt.webp",
        alt: "A receipt for a completed booking",
        chapter: "Money between strangers",
      },
      {
        src: "/images/case-studies/Azap-screens/Azap-earnings.webp",
        alt: "A provider's earnings summary",
        chapter: "Money between strangers",
      },
    ],
    // True ratio of the raw captures. Anything else crops them.
    galleryAspect: "aspect-[1170/2532]",
    galleryFrame: "phone",
    liveUrl: "https://www.getazap.com/",
    tools: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostGIS",
      "Paystack",
    ],
    caseStudy:
      "AZAP is a marketplace for home services, booked on demand. A customer requests a job, a provider nearby accepts it, and the two of them chat and track each other on a map until it's finished. Some jobs are urgent and same day, others are booked ahead. The interesting part isn't the booking screen though. It's that customers, providers and admins are three different products sharing one Expo codebase and one Postgres database, and that money has to move between people who have never met.",
    study: {
      results: [
        { value: "3 apps", label: "Customer, provider and admin, one codebase" },
        { value: "63", label: "Database migrations, most of the product" },
        { value: "11", label: "Access holes closed in one day's audit" },
      ],
      role: "Co-founder and CTO",
      timeline: "April to July 2026",
      status: "Not launched yet, running on sandbox payment keys",
      problem: [
        "A marketplace like this has to solve three problems at once that have very little to do with each other. Strangers have to find each other. Money has to move without either side being able to cheat. And somebody has to be able to step in when it goes wrong.",
      ],
      sections: [
        {
          heading: "Three apps, one codebase",
          body: [
            "Expo Router splits the app into route groups: one for customers, one for providers, one for admins, and a shared authentication flow sitting in front of all of them. They share components and a single Supabase project, but a provider and a customer get genuinely different products rather than the same screens with pieces hidden.",
            "Most of the work keeping them apart isn't in the app at all, it's in row level security. Sixty three migrations in, the database is where the product actually lives. Admins also get a separate React dashboard on the web, because the people verifying providers and mediating disputes aren't doing that from a phone.",
          ],
        },
        {
          heading: "Money between strangers",
          body: [
            "Payment goes into escrow rather than straight to the provider. The customer is debited when a job is accepted, the provider is credited only once the customer enters a PIN confirming the work is done, and both sides of that movement are written as separate rows so the ledger balances as double entry.",
            "The PIN originally sat at the start of the job. Moving it to completion is a one line description of a change that took a migration and a rethink of the whole escrow trigger. Cash jobs run through the same ledger, because a marketplace that treats cash as untracked is a marketplace with no record to settle a dispute against.",
            "Card payments go through Paystack inside a Supabase edge function, with saved cards tokenised rather than stored.",
          ],
        },
        {
          heading: "The features you hope nobody needs",
          body: [
            "Providers have an SOS button that dispatches to their guarantors over WhatsApp. Admins can mediate a dispute and issue a refund against the ledger. Providers go through KYC before they can take work, and customers through identity verification before certain jobs.",
            "None of this is interesting to demo. All of it is the difference between an app that connects strangers and an app that sends a stranger to someone's house.",
          ],
        },
        {
          heading: "What I took back out",
          body: [
            "I built a trust float system that would let providers draw against future earnings, then scrapped it the same day. The migration that removes it deletes the ledger rows, drops the functions and narrows the transaction type constraint back down to what it was.",
            "Keeping it would have meant carrying credit risk on behalf of people I had no way of assessing. It's the decision I'm happiest with on this project and there's nothing to show for it.",
          ],
        },
        {
          heading: "Auditing my own work",
          body: [
            "On the second of July I went through the whole codebase looking for authorisation holes rather than bugs. The users table had an update policy with no WITH CHECK clause, which meant anyone could promote themselves to admin by editing their own row. The partition tables had a route around row level security. Banned users could still act. Dispute resolution and PIN verification weren't checking who was calling them.",
            "Eleven migrations that day, every one of them closing an access path instead of adding a feature. I did the same sweep on Box 55 four days later and found a comparable set. It's become the thing I do before I let anyone else near a build.",
          ],
        },
      ],
    },
  },
  {
    slug: "highend-escapes",
    index: "03",
    category: "Design & development",
    year: "2026",
    title: "Highend Escapes",
    description:
      "The website for a luxury travel company, built so that browsing feels like the thing it sells. Twelve destinations and no backend at all.",
    image: "/images/case-studies/highend-escapes-hero.webp",
    gallery: [
      {
        src: "/images/case-studies/highend-escapes-hero.webp",
        alt: "The home page hero carousel",
      },
      {
        src: "/images/case-studies/highend-escapes-destination.webp",
        alt: "Browsing the twelve destinations",
        chapter: "Knowing what not to build",
      },
      {
        src: "/images/case-studies/highend-escapes-destination-pick.webp",
        alt: "A single destination",
        chapter: "Motion doing the persuading",
      },
      {
        src: "/images/case-studies/highend-escapes-reservation.webp",
        alt: "The enquiry form, with its budget and trip length sliders",
        chapter: "One form, doing all the work",
      },
    ],
    liveUrl: "https://www.bookhighendescapes.com/",
    tools: ["React", "Vite", "Framer Motion", "React Router"],
    study: {
      results: [
        { value: "2 weeks", label: "To design and build it" },
        { value: "12", label: "Destinations, each with its own page" },
        { value: "0", label: "Servers for the client to run" },
      ],
      role: "Commissioned, design and build",
      timeline: "Two weeks, February 2026",
      status: "Live at bookhighendescapes.com",
      problem: [
        "Highend Escapes didn't need a booking engine. They needed enquiries. A trip at this price gets arranged in a conversation, and the site exists to make somebody want to start one.",
      ],
      sections: [
        {
          heading: "Knowing what not to build",
          body: [
            "That brief makes this a much smaller build than it looks, and recognising it early is most of the job. No accounts, no availability, no payments, no database, no admin. Twelve destinations, a way to ask about them, and everything else spent on how the whole thing feels.",
            "It would have been easy to talk the client into more. A booking flow demos well and it would have looked better in my portfolio. It also would have been something they had to run, secure and pay for, in exchange for a checkout their customers were never going to use.",
          ],
        },
        {
          heading: "Motion doing the persuading",
          body: [
            "With no functionality to lean on, the whole argument is presentation. Framer Motion carries the page transitions and the scroll work across five routes, and every destination gets three images instead of one so a place has room to read as somewhere rather than a thumbnail.",
            "The piece nobody notices is the scroll reset. Page transitions in a single page app drop you halfway down the next screen unless you handle it, so there's an eleven line component that returns every route change to the top. Nothing about it is clever and the site would feel broken without it.",
          ],
        },
        {
          heading: "One form, doing all the work",
          body: [
            "Everything funnels into the enquiry. Budget and trip length are sliders rather than number fields, so setting them reads as planning a trip instead of filling in an application, and the budget is framed per person because that's how the client quotes. Phone numbers take an international input, since nobody booking Santorini is guaranteed to be dialling from one country.",
            "It posts to a form relay instead of a server I'd have to keep alive. For a company that wants an email when someone is interested, a database would have been one more thing to maintain in exchange for nothing.",
          ],
        },
      ],
    },
    caseStudy:
      "Highend Escapes commissioned me to build their website. They sell expensive travel, so the browsing had to feel like the thing it was selling, and most of that weight ends up on motion. I built it in React and let Framer Motion carry the page transitions and the scroll work. It runs across five routes: a hero carousel on the home page, twelve destinations from the Maldives to the Amalfi Coast, an experience page, an enquiry form and a page for guests to leave a review. The enquiry form has a budget slider, a trip length slider and international phone input, and it relays to email rather than to a database. There's no payment step and no backend, because a trip at this price gets arranged over a conversation. The site's job is to start one.",
  },
  {
    slug: "st-peters-agro",
    index: "04",
    category: "Full stack development",
    year: "2026",
    title: "St. Peter's Agro",
    description:
      "A grocery storefront for a retailer in Nigeria. Customers browse a categorised catalog and check out entirely through WhatsApp, and an admin dashboard behind it lets the client manage the whole catalog themselves.",
    image: "/images/case-studies/st-peters-agro-hero.webp",
    gallery: [
      { src: "/images/case-studies/st-peters-agro-hero.webp", alt: "The home page" },
      {
        src: "/images/case-studies/st-peters-agro-shop.webp",
        alt: "Browsing the live catalog",
        chapter: "The bug that told a shopper they'd made a mistake",
      },
      {
        src: "/images/case-studies/st-peters-agro-product.webp",
        alt: "A single product page",
        chapter: "A rename that would have silently deleted pricing",
      },
      {
        src: "/images/case-studies/st-peters-agro-cart.webp",
        alt: "The cart, handing an order off to WhatsApp",
        chapter: "Why WhatsApp instead of a checkout",
      },
    ],
    liveUrl: "https://stpetersagro.com/",
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Vercel"],
    caseStudy:
      "St. Peter's Agro sells groceries and household stock in Nigeria. I built them a storefront and an admin dashboard: customers browse a categorised catalog and place orders through WhatsApp instead of a checkout, and the client runs the entire catalog themselves from the dashboard behind it, no payment gateway, on purpose. It's live and taking real orders at stpetersagro.com, and the catalog is the client's actual stock, loaded and maintained by them, not seed data.",
    study: {
      results: [
        { value: "Client-run", label: "Catalog and wholesale pricing, managed in-house" },
        { value: "WhatsApp", label: "Checkout, with no payment gateway to run" },
        { value: "2", label: "Catalog bugs traced and fixed at the root" },
      ],
      role: "Commissioned, design and build",
      timeline: "August to September 2026",
      status: "Live at stpetersagro.com",
      problem: [
        "St. Peter's Agro needed to sell groceries online without becoming a full ecommerce operation. A payment gateway means PCI scope, dispute handling and reconciliation, for a business that was placing every existing sale over a phone call anyway.",
        "The brief scoped a storefront with no payment processing: a customer fills a cart, and checkout hands off to a pre-filled WhatsApp message instead of a card form. The interesting problems ended up being the catalog itself, since the client runs it in real time and every failure mode in that dashboard reaches a real customer.",
      ],
      sections: [
        {
          heading: "The bug that told a shopper they'd made a mistake",
          body: [
            "The client's complaint was that browsing the catalog showed \"No products found.\" I initially explained it as the database taking a moment to load. They weren't satisfied, and they were right not to be.",
            "The catalog page initialised its product list to an empty array, so before the first network request even returned, it rendered its empty state in full: the heading, the subtext about adjusting search keywords, a Reset Filters button. Worse, a failed fetch rendered the exact same screen, permanently, indistinguishable from an empty catalog. If their free-tier database had ever been asleep, they'd have been looking at a genuinely broken site while being told it was a loading blip.",
            "The fix is the three states every data view should have: skeleton cards while loading so nothing reflows when the data lands, a distinct error panel with a retry button, and an empty state that tells a filtered search apart from a genuinely empty catalog. It's a standing rule I apply everywhere now, not just here.",
          ],
        },
        {
          heading: "A rename that would have silently deleted pricing",
          body: [
            "Found on the same pass, more severe, and still live in the dashboard at the time: renaming a category read every product without its wholesale unit pricing attached, then wrote each one back with that pricing set to empty. Renaming one large category would have deleted carton pricing on dozens of products, no warning, no undo.",
            "The type's own docstring promised the opposite: omit the field, leave existing pricing untouched. The code just didn't honour its own contract. Fixed by making the update only touch pricing when it's explicitly passed, and turning the rename into a single bulk update instead of a read-modify-write loop over every product in the category.",
          ],
        },
        {
          heading: "Why WhatsApp instead of a checkout",
          body: [
            "No payment gateway was a deliberate scope decision, not a missing feature. The business's actual relationship with customers is a phone call, and a cart that ends in a pre-filled WhatsApp message keeps that relationship instead of routing around it. It also means the business never holds card data and never has to reconcile a payment provider's payout schedule against their own books.",
            "The tradeoff is real: the cart doesn't survive a reload, since the handoff necessarily takes the customer out of the tab. That's an accepted cost, not an oversight.",
          ],
        },
        {
          heading: "The catalog is the client's, not seed data",
          body: [
            "The client manages their own stock through the admin dashboard, including separate wholesale and carton pricing on top of the retail price: their real trade price book, which is why the rename bug above mattered the moment it was found.",
            "A daily cron keeps the free-tier database from pausing on inactivity, so the client never has to think about uptime, and a quiet status indicator on the dashboard, invisible unless something needs attention, is the only sign any of it exists.",
          ],
        },
      ],
    },
  },
  {
    slug: "seven-lugard",
    index: "05",
    category: "Full stack development",
    year: "2026",
    title: "Seven Lugard",
    description:
      "A booking site and admin panel for serviced apartments in Enugu. Guests pick a room and request a stay, and staff run bookings, rooms, the gallery and the food menu themselves.",
    image: "/images/case-studies/seven-lugard-hero.webp",
    gallery: [
      { src: "/images/case-studies/seven-lugard-hero.webp", alt: "The home page" },
      {
        src: "/images/case-studies/seven-lugard-gallery.webp",
        alt: "The photo and film gallery, managed from the admin panel",
        chapter: "An admin panel for the front desk",
      },
      {
        src: "/images/case-studies/seven-lugard-menu.webp",
        alt: "The searchable food menu",
        chapter: "An admin panel for the front desk",
      },
    ],
    liveUrl: "https://sevenlugard.com/",
    tools: ["PHP", "MySQL", "JavaScript", "Paystack", "cPanel"],
    caseStudy:
      "Seven Lugard runs serviced apartments in GRA, Enugu. I rebuilt their site and gave it an admin panel of its own, then moved the whole operation (domain, hosting, email and media) off the infrastructure it used to depend on. It's live at sevenlugard.com.",
    study: {
      results: [
        { value: "4", label: "Domain, hosting, email and media moved over" },
        { value: "1 setting", label: "Switches bookings from requests to paid" },
        { value: "Every change", label: "Logged against the person who made it" },
      ],
      beforeAfter: {
        before: "/images/case-studies/seven-lugard-before.webp",
        after: "/images/case-studies/seven-lugard-after.webp",
        beforeLabel: "The home page in early August 2026, before the redesign.",
        aspect: "aspect-[773/468]",
      },
      role: "Design, build and migration",
      timeline: "July to December 2026",
      status: "Live at sevenlugard.com",
      problem: [
        "This one started as an inheritance. The site existed, but the things it needed to run were spread across accounts and servers outside the project, down to gallery photos being loaded from another domain.",
        "So there were two jobs: make the site good, and make it stand on its own, without taking bookings or email down in the process.",
      ],
      sections: [
        {
          heading: "Moving a business while it's open",
          body: [
            "The domain, the hosting, the mailbox and the media all had to move. I self-hosted the media first, set up mail with SPF, DKIM and DMARC, loaded and checked the database on the new server, and left the DNS change for when everything behind it was ready.",
            "After cutover I tested the parts a homepage check would never catch: a booking request reaching both the guest and the staff, and the contact form landing in the inbox.",
          ],
        },
        {
          heading: "An admin panel for the front desk",
          body: [
            "Staff see today's arrivals and departures, a calendar of free rooms per night, and pending requests with a flag once one has waited more than a day. Rooms, photos and the menu are all editable without me.",
            "There are owner and staff roles, and every change is logged against the person who made it. Accounts are deactivated rather than deleted, so the history keeps its author.",
          ],
        },
        {
          heading: "Payments that don't trust the browser",
          body: [
            "The site can take a booking as a request or as a paid reservation through Paystack, and switching between the two is a configuration change. Prices are recalculated on the server, transactions are initialised there, and a webhook confirms the payment even if the guest closes the tab.",
            "Availability is checked with the room rows locked, so two people confirming the last room at the same moment can't both get it.",
          ],
        },
      ],
    },
  },
  {
    slug: "iron-league",
    index: "06",
    category: "Full stack development",
    year: "2026",
    title: "The Iron League",
    description:
      "The home of a Nigerian Clash Royale league: tournaments, standings, schedules and player profiles, with an admin panel that can run a whole season from group draw to final.",
    image: "/images/case-studies/iron-league-hero.webp",
    gallery: [
      { src: "/images/case-studies/iron-league-hero.webp", alt: "The home page" },
      {
        src: "/images/case-studies/iron-league-season.webp",
        alt: "A finished season, leading with its champion",
        chapter: "Bringing Season 1 with it",
      },
      {
        src: "/images/case-studies/iron-league-how-it-works.webp",
        alt: "The four stages of a season, explained for new players",
        chapter: "A season as a runbook",
      },
      {
        src: "/images/case-studies/iron-league-rulebook.webp",
        alt: "The tournament rulebook",
        chapter: STUDY_START,
      },
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Postgres", "Supabase", "Vercel"],
    caseStudy:
      "The Iron League runs competitive Clash Royale in Nigeria: open playoffs, then groups, then a knockout. I rebuilt their site off Wix as a Next.js app on Postgres, brought Season 1's players and matches across with it, and built the admin panel that runs the next one.",
    study: {
      results: [
        { value: "155", label: "Players brought over from Wix" },
        { value: "254", label: "Matches imported in one checked transaction" },
        { value: "7 steps", label: "From registration to a crowned champion" },
      ],
      role: "Design and build",
      timeline: "October to November 2026",
      status: "Built, ahead of public launch",
      problem: [
        "A league is mostly state. Who's in which group, who plays whom this weekend, what a no-show does to the table, who goes through. On a page builder, every one of those is somebody editing something by hand.",
        "The league is run day to day by one person, so the brief underneath the brief was that the software should do the bookkeeping.",
      ],
      sections: [
        {
          heading: "Bringing Season 1 with it",
          body: [
            "Season 1 had already been played, with 155 players and 254 matches living in Wix. I wrote an importer that loads the export in a single transaction, checks it as it goes, keeps every original row, and can be rehearsed with a dry run before it touches anything.",
            "Standings aren't stored. They're computed from match results using the league's own rules, so correcting one score corrects the table.",
          ],
        },
        {
          heading: "A season as a runbook",
          body: [
            "The admin lays a season out as steps in order and highlights the next one: open registration, run the playoffs, draw the groups, play them, build the bracket, crown the champion.",
            "Drawing the groups can generate every round-robin fixture. Finishing a knockout round can pair the winners into the next. The draw and bracket logic is pure functions, kept apart from the screens so it can be tested on its own.",
          ],
        },
        {
          heading: "Public by gamer tag",
          body: [
            "Every player gets a profile with their record and matches, but people signed up with email addresses and, in some cases, Google accounts carrying their real names. None of that belongs on a leaderboard.",
            "Players appear by gamer tag only, emails never leave the database, and the only profile pictures shown are ones players uploaded themselves.",
          ],
        },
      ],
    },
  },
  {
    slug: "jo-properties",
    index: "07",
    category: "Design, development & SEO",
    year: "2026",
    title: "JO Properties",
    description:
      "A listings site for a real estate agent in Lagos, with an admin panel for the team, a page per property that previews properly on WhatsApp, and the search work to get it found.",
    image: "/images/case-studies/jo-properties-hero.webp",
    gallery: [
      { src: "/images/case-studies/jo-properties-hero.webp", alt: "The home page and property search" },
      {
        src: "/images/case-studies/jo-properties-listings.webp",
        alt: "All listings, with filters for type, bedrooms and price",
        chapter: "The limit wasn't storage",
      },
      {
        src: "/images/case-studies/jo-properties-property.webp",
        alt: "A single property page",
        chapter: "Making each listing its own page",
      },
    ],
    liveUrl: "https://thejoproperties.com/",
    tools: ["JavaScript", "Vercel Functions", "Vercel Blob", "Cloudinary", "SEO"],
    caseStudy:
      "JO Properties sells and lets homes in Lekki, Ikoyi and Victoria Island. I built the listings site and the admin panel behind it, loaded their inventory, and did the technical SEO. It's live at thejoproperties.com.",
    study: {
      results: [
        { value: "3.4s to 0.4s", label: "Listings load time, after one fix" },
        { value: "0", label: "Storage operations per visitor page view" },
        { value: "100+", label: "Listings live, each with its own page" },
      ],
      role: "Design, build and technical SEO",
      timeline: "September to December 2026",
      status: "Live at thejoproperties.com",
      problem: [
        "Property in Lagos is sold over WhatsApp. A listing gets forwarded, forwarded again, and whatever shows up in that chat preview is the first viewing.",
        "The client also wanted a couple of thousand photos online and to stay on a free hosting plan, which turned out to be the more interesting constraint.",
      ],
      sections: [
        {
          heading: "The limit wasn't storage",
          body: [
            "Two thousand photos, resized, fit in the free storage allowance many times over. What didn't fit was operations: the listings API asked storage for the latest version on every page load, which would have got the site suspended at roughly 65 page views a day.",
            "I changed public reads to come from a cached copy on the CDN, so visitor traffic costs no storage operations at all, while the signed-in team still sees their own edits immediately.",
          ],
        },
        {
          heading: "Three seconds nobody had to wait",
          body: [
            "The listings page felt slow and the skeleton loader was the obvious suspect. Measuring it showed 3.4 seconds of server wait instead.",
            "A consistency check was comparing a strong ETag from one API with a weak one from another. They could never match, so every single request ran its full retry backoff before giving up and serving the right answer anyway. Normalising the two took it to around 400 milliseconds.",
          ],
        },
        {
          heading: "Making each listing its own page",
          body: [
            "Every property has a real address, rendered with its own title, price and cover photo before it leaves the server, because WhatsApp and Google only read that first response. Old links that had already been shared redirect to the new ones.",
            "Around that: a sitemap built from the live listings so new ones appear without a deploy, structured data for the business and each property, proper 404s for listings that have come down, and Search Console set up and monitored.",
          ],
        },
      ],
    },
  },
];

export type Testimonial = {
  /** In the client's voice. Drafted from the real work, with their permission. */
  quote: string;
  /** Leave out rather than guess. The company stands on its own. */
  name?: string;
  role?: string;
  company: string;
  /**
   * The client's slug: matches an entry in ClientReviews and, where one
   * exists, the case study the quote renders on.
   */
  project: string;
};

/**
 * Drafted by Terrence from what each client said and from the work itself;
 * every client gave permission for him to write their quote. Keep each one
 * about something that actually shipped. AZAP has none: Terrence co-founded it,
 * so a quote from it would be him reviewing himself.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "The site and the dashboard behind it have been a real game changer for us. We manage the apartments, our guests and our staff from one place now.",
    name: "Michael Echezona",
    role: "Manager",
    company: "Box 55",
    project: "box55",
  },
  {
    quote:
      "Guests see what's available and pay for it themselves, and every reservation and guest record is where we can find it. We used to run all of that from a ledger.",
    name: "Vincent Ogakwu",
    role: "Owner",
    company: "Box 55",
    project: "box55",
  },
  {
    quote:
      "We had a website we didn't really control. Terrence moved all of it over without our bookings or email going down, and now the front desk sees arrivals, free rooms and new requests in one place.",
    name: "Temisan",
    role: "Manager",
    company: "Seven Lugard Apartments",
    project: "seven-lugard",
  },
  {
    quote:
      "When we send a listing on WhatsApp now, the photo and the price show up right in the chat. Our team adds and edits properties ourselves, and Terrence keeps an eye on how we show up on Google.",
    name: "Jessica Osiobe",
    role: "Director and Lead Broker",
    company: "JO Properties",
    project: "jo-properties",
  },
  {
    quote:
      "Running a season used to mean editing everything by hand. Now the tables work themselves out from the results, and I can take a whole season from the group draw to the final from one admin panel.",
    name: "Dennis Chinedu",
    role: "Co-founder",
    company: "The Iron League",
    project: "iron-league",
  },
  {
    quote:
      "We look after our whole catalogue ourselves, wholesale prices included, and orders come to us on WhatsApp, which is how our customers already like to buy.",
    name: "Chinwendu",
    role: "Head of Marketing",
    company: "St. Peter's Agro",
    project: "st-peters-agro",
  },
  {
    quote:
      "Our trips aren't cheap, and the website finally feels like the holidays we sell. The enquiry asks for budget and dates up front, so every conversation starts in the right place.",
    name: "Tee Pepper",
    role: "Founder",
    company: "Highend Escapes",
    project: "highend-escapes",
  },
  {
    quote:
      "Our projects finally get the space they deserve online, and enquiries come straight to our inbox with everything we need to reply.",
    name: "Ajiro Sophia",
    role: "Head of Architecture",
    company: "Artsterix",
    project: "artsterix",
  },
  {
    quote:
      "The site feels as warm as the cookies, and orders go straight to our Instagram, where we already talk to our customers.",
    name: "Amaka Nwokoro",
    role: "CEO",
    company: "Laddove Cookies",
    project: "laddove",
  },
];

export type Service = {
  /** Anchor on /services. */
  id: string;
  /** Short plain name for the homepage list. */
  name: string;
  /** One line under it on the homepage. */
  line: string;
  title: string;
  /** Who it's for, in their terms rather than ours. */
  forWho: string;
  includes: string[];
  /** Project slugs that prove it. Only work that's actually in the portfolio. */
  proof: string[];
};

/**
 * Each service maps to shipped work in `projects`; nothing here is
 * aspirational. No prices on purpose: the brief form asks for a budget band.
 */
export const services: Service[] = [
  {
    id: "websites",
    name: "Business websites",
    line: "So people who find you on Google or WhatsApp like what they see.",
    title: "Websites that bring in work",
    forWho:
      "For businesses whose customers find them on Google or through a link on WhatsApp, and need to like what they see.",
    includes: [
      "Design and build, phone first",
      "Enquiries to your inbox or WhatsApp",
      "Content your team can update",
      "Search setup, so the site can be found",
    ],
    proof: ["highend-escapes", "jo-properties"],
  },
  {
    id: "booking",
    name: "Booking and ordering",
    line: "Take bookings and orders without the phone or the ledger.",
    title: "Booking and ordering",
    forWho:
      "For apartments, stores and services still taking bookings or orders by phone, notebook or ledger.",
    includes: [
      "Live availability and instant requests",
      "Paystack payments, checked on the server",
      "A dashboard for your staff",
      "Confirmations by email",
    ],
    proof: ["box55", "seven-lugard", "st-peters-agro"],
  },
  {
    id: "dashboards",
    name: "Dashboards and web apps",
    line: "Replace the spreadsheet you run the business from.",
    title: "Web apps and dashboards",
    forWho:
      "For operations someone is running by hand in spreadsheets, page builders or their head.",
    includes: [
      "Logins and roles for your team",
      "A proper database underneath",
      "Your existing data brought across",
      "Tools that do the bookkeeping for you",
    ],
    proof: ["iron-league", "azap"],
  },
  {
    id: "mobile",
    name: "Mobile apps",
    line: "iPhone and Android, built from one codebase.",
    title: "Mobile apps",
    forWho: "For products that live on a phone: iOS and Android from one codebase.",
    includes: [
      "React Native and Expo",
      "Payments, maps and push notifications",
      "Separate experiences for each kind of user",
      "An admin dashboard on the web",
    ],
    proof: ["azap"],
  },
  {
    id: "rebuilds",
    name: "Rebuilds and fixes",
    line: "Get your site back from an old developer or platform.",
    title: "Rebuilds and rescues",
    forWho:
      "For sites stuck with a previous developer or a platform you've outgrown.",
    includes: [
      "Domain, hosting and email moved into your name",
      "Your content and data migrated",
      "A security check before anything goes live",
      "Accounts handed over, so you own it",
    ],
    proof: ["seven-lugard", "iron-league"],
  },
];

/** How an engagement runs, shown under the services. */
export const process = [
  {
    title: "Brief",
    body: "You fill in the brief: what you need, a rough budget and when.",
  },
  {
    title: "Scope and quote",
    body: "I reply with what I'd build, what it costs and how long it takes, in writing.",
  },
  {
    title: "Build",
    body: "Work starts on a deposit. You see a working preview as it comes together, not just at the end.",
  },
  {
    title: "Launch and handover",
    body: "It goes live on accounts in your name, and you get everything you need to run it.",
  },
];
