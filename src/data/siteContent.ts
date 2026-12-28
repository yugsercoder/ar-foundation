export type PageId = "home" | "projects" | "donate";
export type PillarId = "nourish" | "learn" | "shelter" | "uplift";

export interface PillarItem {
  id: PillarId;
  title: string;
  letter: "A" | "R";
  summary: string;
  story: string;
  quote: string;
  quoteAuthor: string;
  focusLabel: string;
  image: string;
  imageAlt: string;
  accentColor: "blue" | "coral" | "sun";
}

export interface WishNote {
  id: string;
  author: string;
  city: string;
  message: string;
  tone: "blue" | "coral" | "sun";
}

export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  location: string;
  shortSummary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  accentColor: "blue" | "coral" | "sun";
}

export interface DonationChannel {
  id: "gcash" | "bank";
  label: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  instructions: string;
  accentColor: "blue" | "sun";
}

export const SITE_CONTENT = {
  name: "AR Foundation",
  latestEvent: {
    heading: "Latest Event",
    summary:
      "Honoring the stories of everyday Filipinos through our latest community celebration with AR Foundation and Casino Plus.",
    ctaLabel: "See event highlights",
    image: "/images/projects/hero-for-all-poster.jpg",
    imageAlt:
      "Latest AR Foundation event background featuring Hero for All and everyday Filipino heroes",
    projectId: "hero-for-all",
  },
  tagline: "Where every helping hand becomes a home.",
  heroSubtitle:
    "We walk alongside children and families through everyday nourishment, learning, safe shelter, and community care. [Placeholder mission copy]",
  primaryCta: "Give with care",
  pageTabs: [
    { id: "home" as const, label: "Home" },
    { id: "projects" as const, label: "Projects" },
    { id: "donate" as const, label: "Donate" },
  ],
  missionVision: {
    heading: "Two hands reaching inside one shared heart",
    storyParagraph:
      "AR Foundation began with a simple promise: no child or family should navigate hardship alone. Inspired by our emblem of two people reaching toward one another inside a warm heart, we connect caring neighbors directly with scholars and families who need steady, dignified support.",
    missionTitle: "Our Mission",
    missionBody:
      "To walk beside scholars, children, and everyday Filipino families by providing dependable educational assistance, nourishment, community gatherings, and compassionate support that keeps hope alive. [Placeholder mission]",
    visionTitle: "Our Vision",
    visionBody:
      "A connected community where every young dreamer has the tools to finish school, every family feels supported through hard seasons, and kindness multiplies from one generation to the next. [Placeholder vision]",
    principles: [
      {
        letter: "A" as const,
        title: "Action with warmth",
        description:
          "We show up with practical help, school kits, warm meals, and dependable care delivered with dignity.",
      },
      {
        letter: "R" as const,
        title: "Reach that stays",
        description:
          "We stay beside scholars and families beyond a single day, building steady community circles where everyone belongs.",
      },
    ],
  },
  pillars: [
    {
      id: "nourish",
      title: "Nourish",
      letter: "A",
      summary:
        "Warm, balanced meals shared with children and their caregivers every week.",
      story:
        "Placeholder program story: Our volunteer kitchens prepare fresh, comforting meals so parents can focus on their children's health and growth without worrying about the next table.",
      quote:
        "Knowing our kids have a warm meal waiting takes a weight off my shoulders every single week.",
      quoteAuthor: "Maria, community parent (placeholder)",
      focusLabel: "Weekly community kitchens and family pantry packs",
      image: "/images/projects/fun-and-fundraising-2024.jpg",
      imageAlt:
        "AR Foundation scholars and supporters gathered during Fun & Fundraising 2024",
      accentColor: "sun",
    },
    {
      id: "learn",
      title: "Learn",
      letter: "R",
      summary:
        "Scholarships, bright reading corners, school kits, and mentors who spark curiosity.",
      story:
        "Placeholder program story: From tuition support and notebooks to patient mentoring, we help scholars keep learning and dreaming even during difficult seasons.",
      quote:
        "My daughter used to be shy in class. Now she brings her storybook everywhere she goes.",
      quoteAuthor: "Elena, mother of two (placeholder)",
      focusLabel: "Scholarships, school kits, and mentorship gatherings",
      image: "/images/projects/arf-2026-general-assembly.jpg",
      imageAlt:
        "AR Foundation scholars and founder together at the ARF 2026 General Assembly",
      accentColor: "blue",
    },
    {
      id: "shelter",
      title: "Shelter",
      letter: "A",
      summary:
        "Safe, peaceful support for families traveling far for essential care and milestones.",
      story:
        "Placeholder program story: When families face overwhelming logistics or urgent needs, our community network steps in with steady shelter and transit assistance.",
      quote:
        "From our first evening, it felt like someone was truly glad we arrived.",
      quoteAuthor: "Ramon, visiting caregiver (placeholder)",
      focusLabel: "Family care rooms and safe transit assistance",
      image: "/images/projects/forward-documentary-concert.jpg",
      imageAlt:
        "Forward documentary concert featuring Richard R. Faulkerson Jr. for the benefit of AR Foundation",
      accentColor: "coral",
    },
    {
      id: "uplift",
      title: "Uplift",
      letter: "R",
      summary:
        "Celebrations, caregiver circles, and steady emotional encouragement for every season.",
      story:
        "Placeholder program story: Practical help matters, and so does joy. We host community celebrations, scholar assemblies, and uplifting campaigns honoring everyday heroes.",
      quote:
        "The laughter at our gatherings reminds all of us that brighter days are still ahead.",
      quoteAuthor: "Jessa, AR Foundation volunteer (placeholder)",
      focusLabel: "Caregiver support circles and community celebrations",
      image: "/images/projects/hero-for-all-poster.jpg",
      imageAlt:
        "Hero for All campaign honoring the stories of everyday Filipinos with AR Foundation",
      accentColor: "blue",
    },
  ] satisfies PillarItem[],
  projects: [
    {
      id: "hero-for-all",
      title: "Hero for All",
      date: "Latest Event",
      location: "AR Foundation x Casino Plus",
      shortSummary:
        "Honoring the stories of everyday Filipinos through a collaborative community celebration.",
      description:
        "Honoring the stories of everyday Filipinos through a collaborative campaign with Casino Plus celebrating resilience, generosity, and quiet acts of service across communities.",
      highlights: [
        "Spotlighted inspiring real-life stories of everyday Filipino workers and community leaders.",
        "Brought partners and supporters together to amplify AR Foundation's scholarship and family care mission.",
        "Placeholder detail: Add final event date, number of honorees, and beneficiary count here.",
      ],
      image: "/images/projects/hero-for-all-poster.jpg",
      imageAlt:
        "Hero for All official poster featuring Richard R. Faulkerson Jr. and everyday Filipino heroes with AR Foundation",
      accentColor: "sun",
    },
    {
      id: "arf-2026-general-assembly",
      title: "ARF 2026 General Assembly",
      date: "June 14, 2026",
      location: "McDo Biñan Highway",
      shortSummary:
        "Scholars, youth beneficiaries, and founder Richard R. Faulkerson Jr. gathering for the year ahead.",
      description:
        "Scholars, youth beneficiaries, and founder Richard R. Faulkerson Jr. came together at McDo Biñan Highway to reconnect, celebrate academic milestones, and share plans for the year ahead.",
      highlights: [
        "Face-to-face fellowship with AR Foundation scholars and volunteers.",
        "Shared school year updates, encouragement, and goal setting for every scholar.",
        "Placeholder detail: Add total scholars attended and next assembly date here.",
      ],
      image: "/images/projects/arf-2026-general-assembly.jpg",
      imageAlt:
        "AR Foundation scholars and founder gathered together at the ARF 2026 General Assembly",
      accentColor: "blue",
    },
    {
      id: "fun-and-fundraising-2024",
      title: "Fun & Fundraising",
      date: "December 20, 2024",
      location: "AR Foundation Community Gathering",
      shortSummary:
        "A joyful year-end gathering bringing scholars and supporters together to raise funds and give thanks.",
      description:
        "A joyful year-end gathering bringing scholars, volunteers, and supporters together to raise funds, share games and laughter, and give thanks for a meaningful year of shared impact.",
      highlights: [
        "Year-end community fundraising drive supporting continuing education grants.",
        "Celebrated volunteer dedication and scholar achievements before the holidays.",
        "Placeholder detail: Add funds raised and activities featured here.",
      ],
      image: "/images/projects/fun-and-fundraising-2024.jpg",
      imageAlt:
        "AR Foundation team and scholars smiling together during the December 20, 2024 Fun & Fundraising event",
      accentColor: "coral",
    },
    {
      id: "forward-documentary-concert",
      title: "Forward: Meet Richard R. Faulkerson Jr.",
      date: "January 30, 2022",
      location: "Benefit Documentary Concert",
      shortSummary:
        "An original documentary concert directed by Frank Lloyd Mamaril for the benefit of The AR Foundation.",
      description:
        "An original documentary concert directed by Frank Lloyd Mamaril and produced by FLM Creatives and Productions Inc. for the benefit of The AR Foundation, helping fund scholarships for deserving students.",
      highlights: [
        "Milestone benefit documentary concert dedicated to expanding AR Foundation's reach.",
        "Proceeds directly supported education assistance for Filipino youth.",
        "Original production by FLM Creatives and Productions Inc., streamed via Ticket2Me.",
      ],
      image: "/images/projects/forward-documentary-concert.jpg",
      imageAlt:
        "Forward documentary concert poster featuring Richard R. Faulkerson Jr. for the benefit of The AR Foundation",
      accentColor: "blue",
    },
  ] satisfies ProjectItem[],
  donationChannels: [
    {
      id: "gcash",
      label: "GCash QR",
      bankName: "GCash (Placeholder)",
      accountName: "AR Foundation Inc. (Placeholder)",
      accountNumber: "0900 000 0000",
      instructions:
        "Open your GCash app, tap QR, scan the code above, and enter any amount you wish to share.",
      accentColor: "blue",
    },
    {
      id: "bank",
      label: "Bank QR",
      bankName: "BDO Unibank (Placeholder)",
      accountName: "AR Foundation Inc. (Placeholder)",
      accountNumber: "0012 3456 7890",
      instructions:
        "Open your mobile banking app (InstaPay / QR Ph), scan the code above, and verify the account name before confirming.",
      accentColor: "sun",
    },
  ] satisfies DonationChannel[],
  initialWishes: [
    {
      id: "wish-1",
      author: "Clarisse M.",
      city: "Quezon City",
      message:
        "Sending strength and warm smiles to every child and parent walking through AR Foundation's doors this week.",
      tone: "sun",
    },
    {
      id: "wish-2",
      author: "Daniel & Bea",
      city: "Cebu",
      message:
        "Keep dreaming big, little ones. You have a whole community cheering for your brightest days ahead.",
      tone: "blue",
    },
    {
      id: "wish-3",
      author: "Tita Lorna",
      city: "Davao",
      message:
        "To every caregiver staying strong through long nights: you are seen, appreciated, and never alone.",
      tone: "coral",
    },
    {
      id: "wish-4",
      author: "Marco R.",
      city: "Manila",
      message:
        "Grateful to be part of a circle where small acts of kindness turn into real meals, books, and comfort.",
      tone: "blue",
    },
  ] satisfies WishNote[],
  contact: {
    email: "hello@arfoundation-placeholder.org",
    phone: "+63 900 000 0000 (Placeholder)",
    address: "123 Hope Street, Community District, Metro Manila (Placeholder)",
    hours: "Monday to Saturday, 9:00 AM to 5:00 PM",
  },
} as const;
