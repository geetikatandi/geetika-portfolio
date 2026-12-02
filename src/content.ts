// All site copy, from the Website Content Plan (2 Dec 2026).
// PLACEHOLDER = stand-in image/video or a fact only Geetika can confirm. Replace before launch.

export type Piece = {
  title: string;
  client: string;
  category: "Social media" | "AI images" | "AI video" | "Video editing" | "Experiments" | "Business & digital";
  what: string;
  did: string;
  tools: string;
  image: string;
  video?: string;
  placeholder: boolean;
};

export const site = {
  name: "Geetika",
  fullName: "Geetika Tandi",
  role: "Digital Media & Content Specialist",
  year: "2026",
  email: "hello@geetikatandi.com", // PLACEHOLDER: set up on her domain
  instagram: "https://instagram.com", // PLACEHOLDER: @handle
  linkedin: "https://linkedin.com", // PLACEHOLDER: /in/handle
  // PLACEHOLDER images (Lorem Picsum / Unsplash). Swap for the final shoot
  heroImage: "/hero-ph.v3.webp",
  footerImage: "/footer-ph.v2.webp",

  hero: {
    kicker: "Digital Media",
    word: "CONTENT",
    // Headline option A from the plan
    pair: ["Real.", "Imagined."],
    subline: "Social content and video edited from real footage, and AI images and video built from the real thing.",
    badge: "SOCIAL CONTENT • REELS • AI VISUALS • ",
    currently: "Currently creating content for a restaurant in London.",
  },

  bio: {
    lead: "I’m Geetika Tandi, a",
    highlight: "Digital Media & Content Specialist",
    rest: ". I help businesses create content that looks as good as they really are, with social media, video editing and AI-generated images and video. I currently run content for a",
    highlight2: "restaurant in London",
    end: ", and I’m always testing new creative tools on real work.",
  },

  statement: ["Real photos,", "made better", "with AI"],

  // PLACEHOLDER: self-rated levels, confirm or remove
  skills: [
    { name: "Social content", detail: "Posts, carousels & captions", level: 90 },
    { name: "Video editing", detail: "Hooks, pacing & captions", level: 85 },
    { name: "AI images", detail: "Posters, menus & products", level: 92 },
    { name: "AI video", detail: "Image-to-video & motion", level: 80 },
    { name: "Content planning", detail: "Monthly plans & calendars", level: 88 },
    { name: "Reporting", detail: "Excel trackers & summaries", level: 75 },
  ],

  // PLACEHOLDER: invented quotes, replace with real ones (ask Gifto’s first)
  testimonials: [
    { quote: "Our feed finally looks like the food tastes.", name: "Restaurant owner", place: "London" },
    { quote: "Fast, organised and full of ideas every single month.", name: "Café manager", place: "Manchester" },
    { quote: "She turned one product photo into a whole campaign.", name: "Brand founder", place: "Dubai" },
  ],

  whatIDo: [
    { title: "Social content", text: "Posts, carousels, reels and captions planned around what your customers actually care about." },
    { title: "AI images and video", text: "Real photos turned into campaign visuals, posters and short videos, without a full photoshoot every week." },
    { title: "Video editing", text: "Short-form edits that hook in the first second and look good with the sound off." },
  ],

  work: [
    {
      title: "Dessert plate, phone photo to poster",
      client: "Gifto’s, London",
      category: "AI images",
      what: "A quick phone photo turned into a campaign poster for the new dessert menu.",
      did: "Relit the plate, deepened the shadows and styled it for print and Instagram.",
      tools: "Higgsfield · Canva",
      image: "/work/w999.jpg",
      placeholder: true,
    },
    {
      title: "Pour-over, morning reel",
      client: "Gifto’s, London",
      category: "Video editing",
      what: "A 15-second reel cut from the café’s own phone footage.",
      did: "Hooked in the first second, captioned for sound off, cut to the pour.",
      tools: "CapCut",
      image: "/work/w1060.jpg",
      video: "/work/v1060.mp4",
      placeholder: true,
    },
    {
      title: "Cookie box carousel",
      client: "Gifto’s, London",
      category: "Social media",
      what: "A five-slide carousel for the new cookie box, with caption.",
      did: "Planned the slides, wrote the copy and designed it to fit the feed.",
      tools: "Canva · ChatGPT",
      image: "/work/w835.jpg",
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
      placeholder: true,
    },
    {
      title: "Tea steam, 10-second ad",
      client: "Personal project",
      category: "Experiments",
      what: "Can AI turn one still photo into a usable ad?",
      did: "Built the ad from a single image: motion, text and pacing.",
      tools: "Higgsfield · CapCut",
      image: "/work/w225.jpg",
      video: "/work/v225.mp4",
      placeholder: true,
    },
    {
      title: "Honey jar product shot",
      client: "Personal project",
      category: "Experiments",
      what: "A product test: one jar, styled for a premium campaign.",
      did: "Restyled the light and backdrop to match a premium brand look.",
      tools: "ChatGPT · Higgsfield",
      image: "/work/w312.jpg",
      placeholder: true,
    },
  ] satisfies Piece[],

  caseRing: "WHERE REAL PHOTOS MEET IMAGINATION  •  AND CONTENT BECOMES CRAVING  •  ",
  // PLACEHOLDER: all case studies below use stand-in images and numbers until the real ones arrive
  caseStudies: [
    {
      client: "Gifto’s, London",
      teaser: "Phone photos from the kitchen, turned into posters, reels and menu visuals every week.",
      before: "/work/case1b-before.jpg",
      after: "/work/case1b.jpg",
    },
    {
      client: "Crumb & Co, Manchester",
      teaser: "One overhead photo became a launch carousel, a story set and two short ads.",
      before: "/work/case2-before.jpg",
      after: "/work/case2.jpg",
    },
    {
      client: "Saffron Room, Dubai",
      teaser: "Dim, mixed-light photos cleaned up and restyled into one consistent menu look.",
      before: "/work/case3-before.jpg",
      after: "/work/case3.jpg",
    },
  ],

  process: [
    { title: "Look", text: "I study your page, your competitors and what your customers say about you." },
    { title: "Plan", text: "A month of content ideas, built around your best dishes, products or moments." },
    { title: "Make", text: "Posts, reels and AI visuals, made from your real photos and footage." },
    { title: "Improve", text: "Each month I see what worked and do more of it." },
  ],

  // Prices from the Foundation Kit (UK ranges). PLACEHOLDER: confirm before launch
  services: [
    {
      name: "Content Creation",
      line: "A monthly batch of ready-to-post content. You post it.",
      includes: ["8 posts or carousels", "4 reels", "Captions for everything"],
      price: "from £350/month",
      cta: "Get started",
    },
    {
      name: "Social Media & Content",
      line: "I plan it, make it and post it for you.",
      includes: ["Everything in Content Creation", "Monthly content plan", "Posting on 1–2 platforms", "Monthly summary"],
      price: "from £550/month",
      cta: "Get started",
    },
    {
      name: "AI Media & Creative",
      line: "Project or white-label work for brands and agencies.",
      includes: ["AI campaign visuals", "Image-to-video clips", "Product or menu imagery", "Reel editing"],
      price: "from £150/project",
      cta: "Tell me about your project",
    },
  ],

  about: {
    heading: "Hi, I’m Geetika.",
    text: "I come from business, so I care about what content does, not just how it looks. I learn by testing new tools on real work, then sharing what I find.",
    facts: [
      ["Background", "BBA"],
      ["Currently", "Content for a London restaurant"],
      ["Works with", "Restaurants, consumer brands, agencies"],
      ["Works", "Remotely, in English"],
    ],
  },

  contact: {
    heading: "Have something to make?",
    text: "Send me a few lines about your business. I’ll reply with ideas, even if we don’t end up working together.",
  },

  footerLine: "Made with real photos, good ideas and a little AI.",
};
