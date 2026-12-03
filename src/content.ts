// All site copy, from the Website Content Plan (2 Dec 2026).
// PLACEHOLDER = stand-in image/video or a fact only Geetika can confirm. Replace before launch.

export type Piece = {
  title: string;
  client: string;
  category: "Social media" | "AI images" | "AI video" | "Video editing" | "Ads" | "SEO & writing" | "Data & automation" | "Experiments" | "Business & digital";
  what: string;
  did: string;
  tools: string;
  image?: string;
  video?: string;
  result?: string; // one line under the carousel, e.g. "£4.10 per sale"
  placeholder: boolean;
};

export const site = {
  name: "Geetika",
  fullName: "Geetika Tandi",
  role: "Digital Marketing, Content & AI Specialist",
  year: "2026",
  email: "geetikatandi67@gmail.com",
  // Web3Forms public access key: contact form messages go to the email above. Safe to keep in code.
  formKey: "0685a64a-b9d7-4fda-8752-8d0114a3be5f",
  instagram: "https://instagram.com", // PLACEHOLDER: @handle
  linkedin: "https://linkedin.com", // PLACEHOLDER: /in/handle
  whatsapp: "https://wa.me/440000000000", // PLACEHOLDER: her WhatsApp number
  callLink: "https://cal.com", // PLACEHOLDER: Calendly / Cal.com link for a free 20-minute call
  availability: "Booking new projects from January", // PLACEHOLDER: keep current
  // PLACEHOLDER images (Lorem Picsum / Unsplash). Swap for the final shoot
  heroImage: "/hero-geetika.v3.webp", // tablets + phones
  heroImageDesktop: "/hero-geetika.v3.webp",
  footerImage: "/footer-geetika.v2.webp",

  hero: {
    kicker: "Digital Media",
    word: "CONTENT",
    // Headline option A from the plan
    pair: ["Real.", "Imagined."],
    subline: "Social media, ads, SEO and AI-made content for businesses in any field, plus the data and automation that keep it running.",
    badge: "SOCIAL • ADS • SEO • AI CONTENT • DATA • ",
    currently: "Currently creating content for a restaurant in London.",
  },

  bio: {
    lead: "I’m Geetika Tandi, a",
    highlight: "digital marketer and content specialist",
    rest: ". I help businesses in any field get seen and grow: social media, paid ads, blogs and SEO, AI-made images and video, and the spreadsheets, dashboards and automations behind it all. Right now I run content for a",
    highlight2: "restaurant in London",
    end: ", and I bring the same approach to shops, clinics, salons, startups and personal brands.",
  },

  // who she works with, shown as one line under the bio
  industries: ["Food & hospitality", "Retail & e-commerce", "Beauty & wellness", "Health & clinics", "Startups & tech", "Local services", "Personal brands", "Agencies"],

  statement: ["Real photos,", "made better", "with AI"],

  // Everything she covers. PLACEHOLDER: confirm the tool lists are ones she actually uses
  expertise: [
    {
      name: "Social media",
      line: "Strategy, content calendars, posting and community, so your pages stay active without you thinking about it.",
      tools: ["Instagram", "TikTok", "LinkedIn", "Facebook", "Meta Business Suite"],
      image: "/work/social.jpg",
    },
    {
      name: "Paid ads",
      line: "Meta and Google campaigns with clear goals, tested creative and a weekly look at what every pound brings back.",
      tools: ["Meta Ads Manager", "Google Ads", "Pixel & conversion tracking"],
      image: "/work/ads.jpg",
    },
    {
      name: "Content & copy",
      line: "Blog posts, captions, website copy, emails and video scripts, written to sound like you.",
      tools: ["Google Docs", "Notion", "Canva", "CapCut"],
      image: "/work/writing.jpg",
      more: "#capabilities",
    },
    {
      name: "SEO",
      line: "Keyword research, on-page fixes and blog plans, so people find you on Google, not just on Instagram.",
      tools: ["Search Console", "Google Analytics", "Semrush", "WordPress"],
      image: "/work/seo.jpg",
      more: "#capabilities",
    },
    {
      name: "AI creative",
      line: "Images and short videos made from your real products: campaign visuals, product shots and ads, without a weekly shoot.",
      tools: ["ChatGPT", "Midjourney", "Runway", "Higgsfield"],
      image: "/work/w431.jpg",
      video: "/work/v431.mp4",
      more: "#capabilities",
    },
    {
      name: "Data & automation",
      line: "Dashboards that show what’s working, and automations that take the repetitive admin off your plate.",
      tools: ["Excel", "Google Sheets", "Tableau", "Zapier", "Make"],
      image: "/work/data.jpg",
      more: "#capabilities",
    },
  ],

  // PLACEHOLDER: invented quotes, replace with real ones (ask Gifto’s first)
  testimonials: [
    { quote: "Our feed finally looks like the food tastes.", name: "Restaurant owner", place: "London" },
    { quote: "Our ad costs dropped and bookings went up in the first month.", name: "Salon owner", place: "Manchester" },
    { quote: "She built a dashboard that finally shows where our sales come from.", name: "Startup founder", place: "Dubai" },
  ],

  whatIDo: [
    { title: "Social content", text: "Posts, carousels, reels and captions planned around what your customers actually care about." },
    { title: "AI images and video", text: "Real photos turned into campaign visuals, posters and short videos, without a full photoshoot every week." },
    { title: "Video editing", text: "Short-form edits that hook in the first second and look good with the sound off." },
  ],

  // Everything a business might hire her for, grouped the way owners think about it.
  // PLACEHOLDER: Geetika to remove anything she doesn't want to sell
  capabilities: [
    {
      name: "Social media",
      when: "When your pages are quiet, or eating your evenings.",
      items: ["Strategy and monthly content calendars", "Posts, carousels, reels and stories", "Captions, hashtags and posting", "Comments, DMs and community", "Creator, influencer and UGC outreach", "Monthly analytics and insights"],
    },
    {
      name: "Paid ads",
      when: "When you’re boosting posts and hoping for the best.",
      items: ["Meta ads (Facebook and Instagram)", "Google Search and Performance Max", "TikTok ads", "Retargeting and lookalike audiences", "Creative and copy A/B testing", "Pixel and conversion tracking setup", "Budget, ROAS and cost-per-sale reporting"],
    },
    {
      name: "Search & SEO",
      when: "When customers can’t find you on Google.",
      items: ["SEO audits", "Keyword and competitor research", "On-page and technical fixes", "Local SEO and Google Business Profile", "Review strategy", "Blog and content plans"],
    },
    {
      name: "Content & copy",
      when: "When you know what to say but never get round to writing it.",
      items: ["Blog articles and guides", "Website and landing-page copy", "Product and menu descriptions", "Newsletters and email copy", "Video scripts and captions", "Brand voice guides"],
    },
    {
      name: "Email & CRM",
      when: "When your customer list is sitting there doing nothing.",
      items: ["Mailchimp and Klaviyo setup", "Welcome and abandoned-basket flows", "Regular newsletters", "Lead magnets and sign-up forms", "Customer segments and tagging", "HubSpot and CRM setup"],
    },
    {
      name: "Websites",
      when: "When the website is out of date, slow or hard to update.",
      items: ["Sites on Shopify, WordPress, Wix and Squarespace", "Landing pages for campaigns", "Online shop and product setup", "Booking and enquiry forms", "Speed, mobile and UX fixes"],
    },
    {
      name: "AI & creative",
      when: "When you need fresh visuals every week without a photoshoot.",
      items: ["AI product and food photography", "AI video, reels and motion", "Photo editing and retouching", "Custom GPT assistants for your team", "AI tools training for staff", "AI workflow audits"],
    },
    {
      name: "Automation & ops",
      when: "When the same admin eats hours every week.",
      items: ["Zapier and Make workflows", "Enquiries straight into a CRM", "Booking reminders and review requests", "Invoice and admin automations", "Notion and ClickUp setups", "Processes written down as SOPs"],
    },
    {
      name: "Data & analytics",
      when: "When you’re not sure what’s actually working.",
      items: ["GA4 and Tag Manager setup", "Dashboards in Looker Studio, Tableau and Power BI", "Excel and Sheets trackers and models", "Sales and marketing reports", "Market and competitor research", "KPI tracking"],
    },
    {
      name: "Brand & design",
      when: "When everything looks a little different everywhere.",
      items: ["Canva brand kits and templates", "Social media templates", "Menus, posters and flyers", "Pitch decks and presentations", "Simple brand guidelines"],
    },
  ],

  // PLACEHOLDER: confirm she's comfortable with each of these
  tools: [
    ["Instagram", "TikTok", "LinkedIn", "Pinterest", "Meta Ads Manager", "Google Ads", "TikTok Ads", "Google Analytics 4", "Tag Manager", "Search Console", "Semrush", "Ahrefs", "Google Business Profile", "Looker Studio", "Tableau", "Power BI", "Excel", "Google Sheets", "HubSpot", "Mailchimp"],
    ["Klaviyo", "Shopify", "WordPress", "Wix", "Squarespace", "Webflow", "Canva", "CapCut", "Premiere Pro", "Lightroom", "ChatGPT", "Claude", "Midjourney", "Runway", "Higgsfield", "ElevenLabs", "Zapier", "Make", "Notion", "ClickUp"],
  ],

  // A cross-section of everything she does. PLACEHOLDER: clients and numbers are stand-ins
  work: [
    {
      title: "Instagram, run end to end",
      client: "Gifto’s, London",
      category: "Social media",
      what: "The restaurant’s whole Instagram: plan, posts, reels, captions and replies.",
      did: "Built a monthly plan around the menu, shot and edited on site, posted on schedule.",
      tools: "Meta Business Suite · CapCut · Canva",
      image: "/work/social.jpg",
      result: "Reach up 38% in three months",
      placeholder: true,
    },
    {
      title: "New-season launch on Meta ads",
      client: "Rack & Thread, Manchester",
      category: "Ads",
      what: "A local campaign for a fashion boutique’s new collection: shop visits and online orders, not just likes.",
      did: "Wrote and designed the ads, set tight local targeting, tested three versions.",
      tools: "Meta Ads Manager · Canva",
      image: "/work/ads.jpg",
      result: "£4.10 per sale, down from £18",
      placeholder: true,
    },
    {
      title: "Dessert plate, phone photo to poster",
      client: "Gifto’s, London",
      category: "AI images",
      what: "A quick phone photo turned into a campaign poster for the new dessert menu.",
      did: "Relit the plate, deepened the shadows and styled it for print and Instagram.",
      tools: "Higgsfield · Canva",
      image: "/work/w999.jpg",
      result: "Used on the menu, the window and Instagram",
      placeholder: true,
    },
    {
      title: "Ranking a clinic on Google",
      client: "Northside Physio, Leeds",
      category: "SEO & writing",
      what: "Local SEO so people searching for help nearby find the clinic first.",
      did: "Keyword research, rewrote the service pages, fixed the basics, set a blog plan.",
      tools: "Search Console · Semrush · WordPress",
      image: "/work/seo.jpg",
      result: "980 visits a month from Google, up from 310",
      placeholder: true,
    },
    {
      title: "Weekly sales dashboard",
      client: "Crumb & Co, Manchester",
      category: "Data & automation",
      what: "One screen that shows what sold, where it came from and what to do next.",
      did: "Cleaned the till and online-order exports in Excel, built the dashboard in Tableau.",
      tools: "Excel · Tableau",
      image: "/work/data.jpg",
      result: "One weekly view instead of four spreadsheets",
      placeholder: true,
    },
    {
      title: "Latte art, still to motion",
      client: "Gifto’s, London",
      category: "AI video",
      what: "One still photo turned into a looping motion clip for stories.",
      did: "Enhanced the photo, animated it and timed it for a 5-second loop.",
      tools: "Google Flow · Higgsfield",
      image: "/work/w431.jpg",
      video: "/work/v431.mp4",
      result: "One photo, a week of stories",
      placeholder: true,
    },
    {
      title: "Blog series for a café",
      client: "Corner Café, Bristol",
      category: "SEO & writing",
      what: "Monthly articles that bring in search traffic and sound like the owner.",
      did: "Picked topics people actually search for, wrote and optimised each post.",
      tools: "Semrush · Google Docs · WordPress",
      image: "/work/writing.jpg",
      result: "Page one for “café loyalty ideas”",
      placeholder: true,
    },
    {
      title: "Enquiry-to-booking automation",
      client: "Northside Physio, Leeds",
      category: "Data & automation",
      what: "Every website enquiry logged, answered and followed up without anyone typing.",
      did: "Connected the form, sheet, email and WhatsApp so the team only handles bookings.",
      tools: "Zapier · Google Sheets · Gmail",
      image: "/work/automation.jpg",
      result: "About 6 hours of admin saved every week",
      placeholder: true,
    },
  ] satisfies Piece[],

  // the four prints in the "Real photos, made better with AI" section
  statementImages: ["/work/w1060.jpg", "/work/w431.jpg", "/work/w835.jpg", "/work/w999.jpg"],

  caseRing: "WHERE REAL PHOTOS MEET IMAGINATION  •  AND CONTENT BECOMES CRAVING  •  ",
  // PLACEHOLDER: all case studies below use stand-in images and numbers until the real ones arrive
  caseStudies: [
    {
      client: "Gifto’s, London",
      field: "Restaurant · social & AI content",
      teaser: "Phone photos from the kitchen, turned into posters, reels and menu visuals every week.",
      before: "/work/case1b-before.jpg",
      after: "/work/case1b.jpg",
    },
    {
      client: "Rack & Thread, Manchester",
      field: "Fashion boutique · Meta ads",
      teaser: "Boosted posts swapped for a proper launch campaign: tested creative and tight local targeting.",
      image: "/work/ads.jpg",
      result: { label: "Cost per sale", from: "£18", to: "£4.10" },
    },
    {
      client: "Northside Physio, Leeds",
      field: "Clinic · SEO & blog",
      teaser: "Service pages rewritten and a monthly blog plan, so local searches find them first.",
      image: "/work/seo.jpg",
      result: { label: "Visits from Google / month", from: "310", to: "980" },
    },
  ],

  // one sentence, verbs set in the display face
  process: [
    ["Each month I ", "look", " at your numbers and what your customers care about, "],
    ["", "plan", " around your best products and moments, "],
    ["", "make", " the posts, ads, pages and visuals, then "],
    ["", "improve", " whatever the data says worked."],
  ] as [string, string, string][],

  // No public prices: each card says how it works, the quote comes after a chat
  services: [
    {
      name: "Social & Content",
      line: "Your social media, planned, made and posted for you.",
      includes: ["Monthly content plan", "12 posts, carousels or reels", "Captions and community replies", "Posting on 1–2 platforms", "Monthly results summary"],
      term: "Monthly",
      cta: "Get started",
    },
    {
      name: "Ads & Growth",
      line: "Paid campaigns that earn back their budget.",
      includes: ["Meta and/or Google ads setup", "Ad creative and copy", "Audience and A/B testing", "Weekly optimisation", "Monthly report in plain English"],
      term: "Monthly, plus ad spend",
      cta: "Get started",
    },
    {
      name: "SEO, AI & Systems",
      line: "One-off projects that make the business run better.",
      includes: ["SEO audit and blog posts", "AI visuals and short videos", "Excel or Tableau dashboards", "Workflow automations"],
      term: "Per project",
      cta: "Tell me about your project",
    },
  ],

  about: {
    heading: "Hi, I’m Geetika.",
    text: "I come from business, so I care about what content does, not just how it looks. I learn by testing new tools on real work, then sharing what I find.",
    facts: [
      ["Background", "BBA"],
      ["Currently", "Content for a London restaurant"],
      ["Works with", "Businesses of any size, in any field"],
      ["Works", "Remotely, in English"],
    ],
  },

  contact: {
    heading: "Have something to make?",
    text: "Send me a few lines about your business. I’ll reply with ideas, even if we don’t end up working together.",
  },

  footerLine: "Made with real photos, good ideas and a little AI.",
};
