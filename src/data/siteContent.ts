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
  description: string;
  image: string;
  imageAlt: string;
  accentColor: "blue" | "coral" | "sun";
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
  primaryCta: "Give with heart",
  navLinks: [
    { label: "Our Story", href: "#story" },
    { label: "Projects", href: "#projects" },
    { label: "Programs", href: "#programs" },
    { label: "Impact Builder", href: "#impact" },
    { label: "Wall of Hope", href: "#wishes" },
    { label: "Contact", href: "#contact" },
  ],
  story: {
    heading: "Two hands reaching inside one shared heart",
    paragraphs: [
      "AR Foundation began with a simple promise: no child or family should navigate hardship alone. Inspired by our emblem of two people reaching toward one another inside a warm heart, we connect caring neighbors directly with families who need practical, dignified support.",
      "Replace this placeholder paragraph with your founder's story, the year AR Foundation started, and the community you serve. Every section on this site pulls from one clean content file so updating your story takes minutes.",
    ],
    principles: [
      {
        letter: "A",
        title: "Action with warmth",
        description:
          "We show up with practical help—warm meals, school supplies, and dependable care—delivered with dignity and kindness.",
      },
      {
        letter: "R",
        title: "Reach that stays",
        description:
          "We stay beside families beyond a single day, building steady community circles where children can grow and feel safe.",
      },
    ],
  },
  pillars: [
    {
      id: "nourish",
      title: "Nourish",
      letter: "A",
      summary: "Warm, balanced meals shared with children and their caregivers every week.",
      story:
        "Placeholder program story: Our volunteer kitchens prepare fresh, comforting meals so parents can focus on their children's health and growth without worrying about the next table.",
      quote: "Knowing our kids have a warm meal waiting takes a weight off my shoulders every single week.",
      quoteAuthor: "Maria, community parent (placeholder)",
      focusLabel: "Weekly community kitchens and family pantry packs",
      image: "/images/projects/fun-and-fundraising-2024.jpg",
      imageAlt: "AR Foundation scholars and supporters gathered during Fun & Fundraising 2024",
      accentColor: "sun",
    },
    {
      id: "learn",
      title: "Learn",
      letter: "R",
      summary: "Bright reading corners, school kits, and caring mentors who spark curiosity.",
      story:
        "Placeholder program story: From notebooks and art supplies to patient after-school mentoring, we help children keep learning and dreaming even during difficult seasons.",
      quote: "My daughter used to be shy in class. Now she brings her storybook everywhere she goes.",
      quoteAuthor: "Elena, mother of two (placeholder)",
      focusLabel: "School kits, reading circles, and weekend art labs",
      image: "/images/projects/arf-2026-general-assembly.jpg",
      imageAlt: "AR Foundation scholars and founder together at the ARF 2026 General Assembly",
      accentColor: "blue",
    },
    {
      id: "shelter",
      title: "Shelter",
      letter: "A",
      summary: "Safe, peaceful temporary rooms for families traveling far for essential care.",
      story:
        "Placeholder program story: When families travel from distant towns for medical visits or recovery, our care rooms offer clean beds, quiet rest, and a gentle sense of home.",
      quote: "It didn't feel like a temporary room. From our first evening, it felt like someone was glad we arrived.",
      quoteAuthor: "Ramon, visiting caregiver (placeholder)",
      focusLabel: "Family care rooms and safe transit assistance",
      image: "/images/projects/forward-documentary-concert.jpg",
      imageAlt: "Forward documentary concert featuring Richard R. Faulkerson Jr. for the benefit of AR Foundation",
      accentColor: "coral",
    },
    {
      id: "uplift",
      title: "Uplift",
      letter: "R",
      summary: "Play days, caregiver circles, and steady emotional encouragement for every season.",
      story:
        "Placeholder program story: Practical help matters, and so does joy. We host outdoor play mornings, parent support circles, and community gatherings that remind families they belong.",
      quote: "The laughter on Saturday mornings reminds all of us that brighter days are still ahead.",
      quoteAuthor: "Jessa, AR Foundation volunteer (placeholder)",
      focusLabel: "Caregiver support circles and joyful play mornings",
      image: "/images/projects/hero-for-all-poster.jpg",
      imageAlt: "Hero for All campaign honoring the stories of everyday Filipinos with AR Foundation",
      accentColor: "blue",
    },
  ] satisfies PillarItem[],
  projects: [
    {
      id: "hero-for-all",
      title: "Hero for All",
      date: "Latest Event",
      location: "AR Foundation x Casino Plus",
      description:
        "Honoring the stories of everyday Filipinos through a collaborative campaign celebrating resilience, generosity, and community service.",
      image: "/images/projects/hero-for-all-poster.jpg",
      imageAlt: "Hero for All official poster featuring Richard R. Faulkerson Jr. and everyday Filipino heroes with AR Foundation",
      accentColor: "sun",
    },
    {
      id: "arf-2026-general-assembly",
      title: "ARF 2026 General Assembly",
      date: "June 14, 2026",
      location: "McDo Biñan Highway",
      description:
        "Scholars, youth beneficiaries, and founder Richard R. Faulkerson Jr. came together to reconnect, celebrate milestones, and share plans for the year ahead.",
      image: "/images/projects/arf-2026-general-assembly.jpg",
      imageAlt: "AR Foundation scholars and founder gathered together at the ARF 2026 General Assembly",
      accentColor: "blue",
    },
    {
      id: "fun-and-fundraising-2024",
      title: "Fun & Fundraising",
      date: "December 20, 2024",
      location: "AR Foundation Community Gathering",
      description:
        "A joyful year-end gathering bringing scholars, volunteers, and supporters together to raise funds and give thanks for a meaningful year of shared impact.",
      image: "/images/projects/fun-and-fundraising-2024.jpg",
      imageAlt: "AR Foundation team and scholars smiling together during the December 20, 2024 Fun & Fundraising event",
      accentColor: "coral",
    },
    {
      id: "forward-documentary-concert",
      title: "Forward: Meet Richard R. Faulkerson Jr.",
      date: "January 30, 2022",
      location: "Benefit Documentary Concert",
      description:
        "An original documentary concert directed by Frank Lloyd Mamaril and produced by FLM Creatives and Productions Inc. for the benefit of The AR Foundation.",
      image: "/images/projects/forward-documentary-concert.jpg",
      imageAlt: "Forward documentary concert poster featuring Richard R. Faulkerson Jr. for the benefit of The AR Foundation",
      accentColor: "blue",
    },
  ] satisfies ProjectItem[],
  initialWishes: [
    {
      id: "wish-1",
      author: "Clarisse M.",
      city: "Quezon City",
      message: "Sending strength and warm smiles to every child and parent walking through AR Foundation's doors this week.",
      tone: "sun",
    },
    {
      id: "wish-2",
      author: "Daniel & Bea",
      city: "Cebu",
      message: "Keep dreaming big, little ones. You have a whole community cheering for your brightest days ahead.",
      tone: "blue",
    },
    {
      id: "wish-3",
      author: "Tita Lorna",
      city: "Davao",
      message: "To every caregiver staying strong through long nights: you are seen, appreciated, and never alone.",
      tone: "coral",
    },
    {
      id: "wish-4",
      author: "Marco R.",
      city: "Manila",
      message: "Grateful to be part of a circle where small acts of kindness turn into real meals, books, and comfort.",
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
