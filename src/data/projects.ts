/**
 * ============================================================================
 * projects.ts — Shared Project Data
 * ============================================================================
 *
 * This file contains all project data used by both:
 *   - /projects page (ProjectsContent.tsx) — filterable grid
 *   - /projects/[slug] page (ProjectDetail.tsx) — individual case study
 *   - /projects/[slug]/page.tsx — static params generation (server-side)
 *   - Homepage work grid (V2Work.tsx), in this order
 *   - Funnel page project showcase (FunnelContent.tsx)
 *
 * This file is NOT marked 'use client' so it can be imported on both
 * the server (generateStaticParams, generateMetadata) and client.
 *
 * Project order in this file is the order shown on the site. Featured
 * projects come first, then the rest in reverse-chronological order.
 *
 * ============================================================================
 */

export interface ProjectData {
  title: string;
  category: string;
  year: string;
  desc: string;
  challenge: string;
  solution: string;
  results: string;
  /**
   * Headline numbers for the case study: shown as a results strip at the
   * top of the project page and as the first chip on work cards. Keep each
   * value short ("$191k", "5.0", "200%") and the label under ~40 chars.
   */
  metrics?: { value: string; label: string }[];
  /** Source, date range and metric scope behind the numbers, one line each. */
  sources?: string[];
  heroImage: string | null;
  gallery: (string | null)[];
  nextSlug: string | null;
  url?: string;
  mobileImage?: string | null;
  /**
   * True if the live site allows being embedded in an iframe (no
   * X-Frame-Options DENY/SAMEORIGIN, no restrictive frame-ancestors).
   * Verified by a HEAD request — re-check whenever a client changes
   * their security headers. Falls back to a screenshot when false.
   */
  embeddable?: boolean;
  /**
   * Set to false to suppress the entire live-preview section on the
   * project case-study page (no iframe, no screenshot). Useful for
   * client sites we can't embed and don't want a screenshot for.
   */
  livePreview?: boolean;
  /**
   * When true, the iframe loads through /api/proxy/[slug] instead of
   * directly hitting project.url. This bypasses X-Frame-Options on
   * sites we don't control. Cart/login/search may break under proxy
   * because of cross-origin CORS — this is a visual browsing layer.
   */
  useProxy?: boolean;
  /** Client video testimonial (mp4 in public/videos/) with poster frame. */
  testimonialVideo?: string;
  testimonialPoster?: string;
  /** Who is speaking in the testimonial, shown as the section caption. */
  testimonialName?: string;
}

const allProjects: Record<string, ProjectData> = {
  'coach-luki': {
    title: 'Coach Luki',
    category: 'Web Design',
    year: '2025',
    desc: 'Conversion-focused personal training website for Berlin\'s leading vegan personal trainer.',
    challenge: 'Luke Satterly (Coach Luki) is one of Berlin\'s most dedicated personal trainers. A vegan athlete training clients at Holmes Place and John Reed, he needed a site that matched his energy: bold, results-focused, and built to convert. The goal was simple. Someone lands on the site, understands exactly what Luki does, sees the proof, and books a call. No fluff. No confusion. Just results.',
    solution: 'We designed a conversion-first website where every section drives toward one goal: booking a free consultation. Stripe payment integration lets clients purchase session packages directly with zero friction. Berlin-local SEO was baked in from day one, targeting searches like "personal trainer Berlin" and "vegan fitness coach Berlin".',
    results: 'A fully conversion-optimized personal training site live in Berlin, built, designed and deployed by BlokBlok Studio. Clients can now book and pay directly through the site, eliminating DMs and invoices. Local SEO positioning drives organic traffic from Berlin-based searchers.',
    heroImage: '/images/projects/coachluki.jpg',
    gallery: ['/images/projects/coachluki.jpg', '/images/projects/coachluki-mobile.jpg', null],
    nextSlug: 'sales-motivation',
    url: 'https://coachluki.com',
    mobileImage: '/images/projects/coachluki-mobile.jpg',
    embeddable: true,
    testimonialVideo: '/videos/testimonial-luki-v2.mp4',
    testimonialPoster: '/videos/testimonial-luki-v2-poster.webp',
    testimonialName: 'Luke Satterly, Coach Luki',
  },
  "sales-motivation": {
    title: "Sales Motivation",
    category: "Social & Ads",
    year: "2026",
    desc: "Short-form video for a motivation brand built for salespeople, published to Instagram and Facebook since April 2026.",
    challenge: "Sales Motivation is Amir's brand for salespeople who need a push to keep going. A motivation account lives or dies on whether people stop scrolling in the first second, and it has to show up on both Instagram and Facebook without doubling the work. We started posting for the account on April 2, 2026.",
    solution: "We publish short vertical reels to Instagram and cross-post them to Facebook, so one video works on both platforms. Reels carry the account: in the 90 days from September 22 to December 21 alone, it published 18 of them.",
    results: "From our first post on April 2 to December 22, 2026, Meta counted 55,722 views across the account's Instagram and Facebook: 42,910 on Instagram and 12,812 on Facebook. Over the same period it recorded 2,379 interactions and 1,220 Instagram profile visits. The strongest reel, posted November 24, reached 8,666 views across both platforms. Meta shows no link clicks in this period, so these are reach and engagement results, not leads or sales.",
    metrics: [
      { value: "55.7K", label: "Views on Instagram and Facebook, Apr to Dec 2026" },
      { value: "8,666", label: "Views on the top reel, both platforms" },
      { value: "2,379", label: "Interactions, Apr to Dec 2026" },
      { value: "1,220", label: "Instagram profile visits" },
    ],
    sources: [
      "Views, interactions and profile visits: Meta Business Suite, Instagram view, April 2 to December 22, 2026 (Pacific Time). Account-wide, starting with our first post. The 55,722 views combine Instagram (42,910) and Facebook (12,812) as Meta reports them; Facebook-only views are a different report and are not added on top.",
      "Top reel: Meta post export of December 22, 2026, lifetime views of the November 24 reel on Instagram (1,976) and its Facebook cross-post (6,690).",
      "Reel count: Instagram Edits account report, September 22 to December 21, 2026.",
      "Views are not unique people, and we do not claim the numbers caused any sales.",
    ],
    heroImage: null,
    gallery: [],
    nextSlug: 'bronco-plumbing',
    livePreview: false,
  },
  'bronco-plumbing': {
    title: 'Bronco Plumbing',
    category: 'Web Design',
    year: '2026',
    desc: 'Lead-generating website and online growth system for a Dallas-Fort Worth plumbing company.',
    challenge: 'Colton Staley launched Bronco Plumbing in Dallas-Fort Worth in 2026 as a first-year, owner-operated company. Starting from zero: no website, no online presence, no way for DFW homeowners searching for a plumber to find him. In the trades, whoever shows up first on Google with proof of quality work gets the call.',
    solution: 'We built a conversion-focused website around Colton himself: owner on every call, honest estimates, real Google reviews pulled in live. Every section drives toward a call or an estimate request, with a sticky mobile call bar for homeowners searching mid-emergency. Local SEO for DFW plumbing searches was built in from day one, and the contact pipeline feeds straight into his job workflow.',
    results: 'In his first year, Colton brought in over $300,000 in gross revenue between his plumbing work and the online system. The site holds a 5.0-star rating across 66 Google reviews, ranks at an average position of 5.2 on Google for its search terms, and earned 8,000+ search impressions in its first 3 months of tracking. From May to December the site earned 18,600 Google search impressions, and his Google profile brought in about 100 calls between July and December. The sewer repair page loads in 1.1 seconds on a phone and scores 100 for SEO in Google\'s PageSpeed test.',
    heroImage: '/images/projects/bronco.webp',
    gallery: ['/images/projects/bronco.webp', '/images/projects/bronco-mobile.webp', null],
    metrics: [
      { value: '$300k+', label: 'Gross revenue in his first year' },
      { value: '5.0', label: 'Google rating across 66 reviews' },
      { value: '5.2', label: 'Average Google position' },
      { value: '8,000+', label: 'Search impressions in 3 months' },
    ],
    nextSlug: 'bronco-plumbing-ads',
    url: 'https://www.broncoplumbingdfw.com',
    mobileImage: '/images/projects/bronco-mobile.webp',
    embeddable: true,
  },
  "bronco-plumbing-ads": {
    title: "Bronco Plumbing: Ads & Social",
    category: "Social & Ads",
    year: "2026",
    desc: "Google Search ads and Facebook content for a first-year Dallas-Fort Worth plumber.",
    challenge: "Bronco Plumbing is a first-year, owner-run plumber in Dallas-Fort Worth. We ran its Facebook content from July 2026, its Google Search ads from September and all of its marketing from October 7. By November the sewer ads were showing for only 11.8% of the searches they qualified for, and our November audit found that 37% of all Search spend to date had gone on broad place-name keywords such as \"texas\" and \"dallas\", which bring cheap clicks and few customers.",
    solution: "On November 11 we paused the place-name keywords and added 27 negative keywords. On December 10 we rebuilt the sewer campaign with 21 new sewer keywords and 26 more negatives, replaced the \"24/7\" claim in the ads with \"Financing Available\", and launched a water heater campaign with its own landing page. On Facebook we published steady educational posts from July: slab leaks, hard water, freeze prep and how to spot a plumber worth trusting.",
    results: "From September 1 to December 17, 2026 we managed $15,756.70 of Bronco's Google Search ad spend, paid by Bronco directly to Google. Over December 1 to 17, a window that includes the rebuild, the sewer ads showed for 39.6% of eligible searches, up from 11.8% in November. On Facebook, the 36 posts we published from July to November drew 11,380 views, led by a July 14 introduction post with 2,272 views. Search conversion tracking was not recording reliably before December, so we do not claim booked jobs from these ads.",
    metrics: [
      { value: "$15.8K", label: "Google Search ad spend we managed, Sep 1 to Dec 17, 2026" },
      { value: "39.6%", label: "Sewer ad impression share, Dec 1 to 17 (11.8% in Nov)" },
      { value: "11,380", label: "Facebook views on our posts, Jul to Nov 2026" },
    ],
    sources: [
      "Ad spend: Google Ads Search account, reported cost of the Sewer & Drain and Water Heaters campaigns, September 1 to December 17, 2026 (Sep $1,033.93, Oct $2,606.38, Nov $7,073.01, Dec 1 to 17 $5,043.38). It is Bronco's media budget, not our fee, and it excludes Local Services Ads and the small August spend from before we took over Search.",
      "Impression share: Google Ads Search account, Sewer & Drain by month, November 2026 and December 1 to 17, 2026. Impression share is the share of eligible searches where the ad showed, not leads or jobs.",
      "Facebook: Meta post export of December 22, 2026, lifetime views of the 36 Bronco Plumbing Page posts published July 14 to November 30, 2026. Views are not unique people. Instagram is counted separately and not added.",
      "Bronco's Local Services Ads ran under the owner's own settings until October, and its Google Business Profile calls and its website results are not credited to this work. The website build has its own case study.",
    ],
    heroImage: null,
    gallery: [],
    nextSlug: 'coach-kofi',
    livePreview: false,
  },
  'coach-kofi': {
    title: 'Coach Kofi',
    category: 'Web Design',
    year: '2025',
    desc: 'High-performance personal brand and coaching platform with bold visual identity.',
    challenge: 'Coach Kofi needed a personal brand website that matched his bold "Just Do The Work" philosophy. The existing online presence didn\'t reflect the energy and authority he brings to movement, performance, and development coaching.',
    solution: 'We designed a striking black-and-white website with bold typography, professional photography integration, and a clear conversion flow from visitor to coaching client. The site features real-time booking, social proof counters (150+ clients, 8000+ hours coached), and a mobile-first responsive design.',
    results: 'Professional brand presence that instantly communicates authority. Streamlined booking flow increased consultation requests by 200%, and the bold design became a signature part of Coach Kofi\'s brand identity across platforms.',
    heroImage: '/images/projects/coachkofi.webp',
    gallery: ['/images/projects/coachkofi.webp', '/images/projects/coachkofi-mobile.webp', null],
    metrics: [{ value: '200%', label: 'More consultation requests after launch' }],
    nextSlug: 'exotic-ripz',
    url: 'https://coachkofi.de',
    mobileImage: '/images/projects/coachkofi-mobile.webp',
    embeddable: true,
    testimonialVideo: '/videos/testimonial-kofi-v2.mp4',
    testimonialPoster: '/videos/testimonial-kofi-v2-poster.webp',
    testimonialName: 'Coach Kofi',
  },
  'exotic-ripz': {
    title: 'Exotic Ripz',
    category: 'E-Commerce',
    year: '2025',
    desc: 'Vibrant e-commerce platform for a collectible trading card community brand.',
    challenge: 'Exotic Ripz needed an e-commerce store that captured the excitement and energy of the collectible trading card community. They needed a platform that could handle booster packs, new releases, restocks, and community engagement across Discord, Twitch, and social media.',
    solution: 'We built a full-featured Shopify storefront with bold animated branding, integrated Discord community links, multi-platform social presence (Discord, YouTube, Twitch, TikTok, Instagram, X, Threads), smart product categorization, and conversion-optimized popups for email capture.',
    results: 'Over $191,000 in trading card sales across 1,790 orders on the store we built and shipped, with the shipping backend configured end to end. Email list grew 400% in the first month through smart discount capture, and booster pack drops consistently sold out within hours of release. The store was handed back to the owners to maintain, and they have since taken the site down, so there is no live link to share.',
    heroImage: '/images/projects/exoticripz.jpg',
    gallery: ['/images/projects/exoticripz.jpg', '/images/projects/exoticripz-mobile.jpg', null],
    metrics: [
      { value: '$191k', label: 'Sales through the store' },
      { value: '1,790', label: 'Orders shipped' },
      { value: '400%', label: 'Email list growth in month one' },
    ],
    nextSlug: 'kds-systems',
    // No url: the owners took the site down after we handed it back to
    // them to maintain, so there is nothing live to link or preview.
    mobileImage: '/images/projects/exoticripz-mobile.jpg',
    embeddable: false,
    livePreview: false,
  },
  'kds-systems': {
    title: 'KDS Systems',
    category: 'Web Design',
    year: '2025',
    desc: 'Modern cloud solutions platform for a managed IT and cloud computing services provider.',
    challenge: 'KDS Systems Inc. needed a professional digital presence that communicated their expertise in cloud computing, Microsoft Office 365, storage solutions, and hosted applications. The existing site didn\'t convey the scale and reliability of their managed IT services.',
    solution: 'We designed a sleek, modern website with a dark tech-forward aesthetic, bold green accent colors, and clear service breakdowns. The site features cloud computing, storage, and hosted application sections with visual iconography, consultation booking CTAs, and enterprise-grade trust signals.',
    results: 'Professional brand presence that positions KDS Systems as a trusted cloud solutions partner. Streamlined consultation booking flow and clear service communication increased qualified leads significantly.',
    heroImage: '/images/projects/kdssys.webp',
    gallery: ['/images/projects/kdssys.webp', '/images/projects/kdssys-mobile.jpg', null],
    nextSlug: 'public-affair',
    url: 'https://kdssys.com',
    mobileImage: '/images/projects/kdssys-mobile.jpg',
    embeddable: true,
  },
  'public-affair': {
    title: 'Public Affair',
    category: 'Web Design',
    year: '2024',
    desc: 'Sophisticated brand identity and web experience for a premium lifestyle brand.',
    challenge: 'Public Affair needed a digital presence that conveyed luxury, sophistication, and exclusivity. The brand required an elegant age-verification experience that set the tone before visitors even entered the main site.',
    solution: 'We crafted an elegant brand experience starting with a beautifully designed age gate featuring custom script typography and a rich navy-and-gold color palette. Every touchpoint was designed to feel premium, from the P.A. monogram to the refined copy that makes the verification feel like an invitation rather than a barrier.',
    results: 'Brand recognition increased significantly in target demographics. The age gate experience has a 95%+ completion rate. Visitors enjoy the entry experience rather than being deterred. Premium positioning led to higher perceived value and average order values.',
    heroImage: '/images/projects/public-affair.webp',
    gallery: ['/images/projects/public-affair.webp', '/images/projects/public-affair-mobile.webp', null],
    metrics: [{ value: '95%+', label: 'Visitors who complete the age gate' }],
    nextSlug: 'military-newschool',
    url: 'https://public-affair.com',
    mobileImage: '/images/projects/public-affair-mobile.webp',
    embeddable: true,
    useProxy: true,
  },
  'military-newschool': {
    title: 'The New School: Military Center',
    category: 'Web Design',
    year: '2024',
    desc: 'Institutional web presence for The New School\'s Center for Military-Affiliated Students.',
    challenge: 'The New School\'s Center for Military-Affiliated Students, founded in 2023, needed a digital presence that honored the military-connected community while fitting within the university\'s modern design language. The site needed to communicate support services, programs, and resources clearly.',
    solution: 'We designed a clean, professional page within The New School\'s ecosystem featuring compelling photography, clear information architecture, and accessible content that welcomes military-affiliated students into a community of scholars, artists, and designers.',
    results: 'The center now has a strong digital presence that effectively communicates its mission. Increased engagement from military-affiliated prospective students and streamlined access to support programs and services.',
    heroImage: '/images/projects/military-newschool.webp',
    gallery: ['/images/projects/military-newschool.webp', '/images/projects/military-newschool-mobile.webp', null],
    nextSlug: 'grant-parkhurst',
    url: 'https://www.military.newschool.edu',
    mobileImage: '/images/projects/military-newschool-mobile.webp',
    embeddable: true,
    useProxy: true,
  },
  'grant-parkhurst': {
    title: 'Grant Parkhurst Photography',
    category: 'Web Design',
    year: '2026',
    desc: 'Portfolio site and self-serve client photo portal for a Salt Lake City photographer.',
    challenge: 'Grant Parkhurst shoots portraits, events and film in Salt Lake City. He needed one place that showed the work at its natural proportions, listed the towns he covers, took bookings, and let him hand finished galleries to clients without emailing download links around.',
    solution: 'We built a photography-first site where no photograph is cropped, with service cards, album covers that stay level across a row, a coverage section and a booking flow. Behind it sits a client portal at /portal: Grant signs in, creates galleries, uploads to his own photo store and shares them, and clients view and download their sets.',
    results: 'The site and the portal went live in August and September 2026, with Grant managing his own galleries from day one. The public domain has since moved off our hosting, so there is no live link here; the screenshots show the site as we shipped it.',
    heroImage: '/images/projects/grantparkhurst.webp',
    gallery: [],
    nextSlug: 'mind-and-body-retreats',
    livePreview: false,
  },
  'mind-and-body-retreats': {
    title: 'Mind & Body Retreats',
    category: 'Web Design',
    year: '2026',
    desc: 'Events calendar, retreats and private-experience bookings for a Washington, DC wellness brand.',
    challenge: 'Mind & Body Retreats runs Pilates, sound baths, workshops and destination retreats across Washington, DC, Maryland and Virginia. Bookings lived on a third-party events app and Instagram, the photo library was all portrait shots, and the founder wanted a site that felt as considered as the gatherings themselves: calm, photo-led and light on text.',
    solution: 'We built a four-page site around an events calendar, full-bleed retreat bands with the photo alternating sides, a private-experiences section with a paid consultation, and a lookbook gallery organised by workshop. The waitlist and inquiry forms write straight to the site\'s own database. Hand-coded in Next.js, hosted on Vercel, with structured data for every event and experience and Google Search Console verified at launch.',
    results: 'The site went live in August 2026 and the first retreat listed on it, September in West Virginia, sold out. Every workshop has its own photo section, guest reflections run as a carousel instead of a wall of quotes, and new events go up each month with their booking links.',
    heroImage: '/images/projects/mindandbody.webp',
    gallery: ['/images/projects/mindandbody.webp', '/images/projects/mindandbody-mobile.webp', null],
    nextSlug: 'real-texas-properties',
    url: 'https://www.mindandbodyretreatsco.com',
    mobileImage: '/images/projects/mindandbody-mobile.webp',
    embeddable: true,
  },
  "real-texas-properties": {
    title: "Real Texas Properties Team",
    category: "Social & Ads",
    year: "2026",
    desc: "Personality-led reels for a Texas real estate team, made with one of its agents and shared on Instagram and Facebook.",
    challenge: "Real Texas Properties Team sells homes in Texas. Listing posts show buyers the house, but not the people they would be working with.",
    solution: "We made short, light reels for the team, posted on Instagram as collaborations between the team and one of its agents. The lead reel, \"The two moods of being a realtor\", plays on the good days and the hard days of the job.",
    results: "The strongest reel, \"The two moods of being a realtor\" (September 17, 2026), also ran on the team's Facebook Page. This was an early test with a small audience, so we are not quoting view counts here, and the team's account-wide numbers include listing posts we did not make. What it gave the team is a format for agent-led videos that sits alongside its listings.",
    heroImage: null,
    gallery: [],
    nextSlug: 'coach-luki',
    livePreview: false,
  },
};

/**
 * The public offer is websites and e-commerce only, so only case studies in
 * these categories are shown. Everything else (Branding, Social & Ads) stays
 * in the code but off the site. The social and ads studies wait for KSK to
 * accept the studio's information (Dec 2026): set SHOW_SOCIAL_AND_ADS to true
 * once it does.
 */
const SHOW_SOCIAL_AND_ADS = false;
const PUBLIC_CATEGORIES = new Set<string>(['Web Design', 'E-Commerce', ...(SHOW_SOCIAL_AND_ADS ? ['Social & Ads'] : [])]);
const HIDDEN_SLUGS = new Set<string>(
  Object.entries(allProjects)
    .filter(([, p]) => !PUBLIC_CATEGORIES.has(p.category))
    .map(([slug]) => slug),
);

/** Follow the nextSlug chain past hidden case studies. */
function visibleNext(slug: string | null): string | null {
  let next = slug;
  for (let i = 0; next && HIDDEN_SLUGS.has(next) && i < 50; i++) next = allProjects[next]?.nextSlug ?? null;
  return next;
}

/**
 * Every public case study, in site order. Hidden ones are left out here, so
 * grids, project pages, the sitemap and llms.txt all drop them together.
 */
export const projectsData: Record<string, ProjectData> = Object.fromEntries(
  Object.entries(allProjects)
    .filter(([slug]) => !HIDDEN_SLUGS.has(slug))
    .map(([slug, p]) => [slug, { ...p, nextSlug: visibleNext(p.nextSlug) }]),
);

/**
 * Get all valid project slugs (used by generateStaticParams on the server)
 */
export function getAllProjectSlugs(): string[] {
  return Object.keys(projectsData);
}


