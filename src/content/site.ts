/** Copy and project data. Projects match ../portfolio/src/content/site.ts. */

export const site = {
  name: "Ash Code",
  fullName: "Ashish B Kallada",
  avatar: "/images/portrait.jpg",
  title: ["Full stack", "Developer"],
  /** The intro in lines; the home page shows one per line. */
  introLines: [
    "Hello, my name is Ashish B Kallada. I am a self-taught full stack developer specialised in frontend,",
    "with hands-on experience in AI development, working with AI models, RAG and LLMs.",
    "Based in Kochi, India. I have worked on 20+ projects, from AI products to government platforms.",
  ],
  get intro() {
    return this.introLines.join(" ");
  },
  skills: ["Mentoring", "Time management", "Quick to adapt to new tech"],
  email: "ashercode4u@gmail.com",
  location: "Kochi, India",
  resumeUrl: "/resume.pdf",
  year: 2026,
  description:
    "Ashish B Kallada — self-taught full stack developer specialised in frontend, with hands-on experience in AI models, RAG and LLMs. Based in Kochi, India.",
} as const;

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ashish-b-kallada/" },
  { label: "GitHub", href: "https://github.com/AshishBKallada" },
] as const;

export const kinds = ["Web", "Mobile", "AI", "Government"] as const;
export type Kind = (typeof kinds)[number];

export type Project = {
  index: string;
  title: string;
  category: string;
  /** One short line for the projects page. */
  summary: string;
  /** Filters on the projects page. */
  kinds: Kind[];
  year: number;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "iAgent",
    category: "AI voice agent · RAG",
    summary: "Healthcare voice assistant that answers from clinic documents.",
    kinds: ["AI", "Mobile"],
    year: 2026,
    image: "/images/works/iagent-v2.webp",
    alt: "Phone on a travertine stone showing a healthcare AI voice assistant listening",
  },
  {
    index: "02",
    title: "Curengo",
    category: "Healthcare platform · React",
    summary: "Clinic dashboard for appointments and patient progress.",
    kinds: ["Web"],
    year: 2025,
    image: "/images/works/curengo.webp",
    alt: "Laptop showing a rehabilitation clinician dashboard with appointments and patient progress",
  },
  {
    index: "03",
    title: "Curengo Patient",
    category: "Patient app · React Native",
    summary: "Patient app for bookings, prescriptions and bills.",
    kinds: ["Mobile"],
    year: 2025,
    image: "/images/works/curengo-patient.webp",
    alt: "Two phones showing a patient app with appointments, prescriptions and billing",
  },
  {
    index: "04",
    title: "Curengo Partner",
    category: "Doctor app · React Native",
    summary: "Doctor app for referrals and patient timelines.",
    kinds: ["Mobile"],
    year: 2025,
    image: "/images/works/curengo-partner-v2.webp",
    alt: "Three phones on a consulting room desk showing a doctor referral form, referred patients and a patient timeline",
  },
  {
    index: "05",
    title: "KADA",
    category: "Govt. of AP · Next.js & Expo",
    summary: "Development dashboard and field app for a state agency.",
    kinds: ["Web", "Mobile", "Government"],
    year: 2025,
    image: "/images/works/kada.webp",
    alt: "Monitor and phone showing a government development dashboard and a field staff app",
  },
  {
    index: "06",
    title: "WomarPools",
    category: "Vessel tracking · Custom map",
    summary: "Live vessel tracking on a custom map.",
    kinds: ["Web"],
    year: 2025,
    image: "/images/works/womarpools-v2.webp",
    alt: "Monitor in a harbour office showing a live ship tracking map with tanker routes",
  },
  {
    index: "07",
    title: "Kuppam",
    category: "Community web app · Next.js",
    summary: "Community site for Zero Poverty and local programmes.",
    kinds: ["Web", "Government"],
    year: 2026,
    image: "/images/works/kuppam.webp",
    alt: "Laptop on a granite hilltop showing a community website with a Zero Poverty headline",
  },
  {
    index: "08",
    title: "APSIRD&PR",
    category: "Rural development dashboard · React",
    summary: "District training dashboard with maps and charts.",
    kinds: ["Web", "Government"],
    year: 2025,
    image: "/images/works/apsirdpr.webp",
    alt: "Tablet beside old village ledgers showing a district map dashboard",
  },
  {
    index: "09",
    title: "SMB",
    category: "Business tools web app · Next.js",
    summary: "Orders, maps and daily tools for small businesses.",
    kinds: ["Web"],
    year: 2025,
    image: "/images/works/smb.webp",
    alt: "Laptop on a coffee roastery counter showing a kanban board of customer orders",
  },
  {
    index: "10",
    title: "Harvester",
    category: "Records search · React",
    summary: "Search people records, scores and case history.",
    kinds: ["Web"],
    year: 2025,
    image: "/images/works/harvester.webp",
    alt: "Laptop under a desk lamp showing a person profile with a score gauge",
  },
  {
    index: "11",
    title: "VSWS",
    category: "Device inventory · React",
    summary: "Tracks device stock, delivery and repairs across offices.",
    kinds: ["Web", "Government"],
    year: 2025,
    image: "/images/works/vsws.webp",
    alt: "Rugged tablet on stacked boxes showing a device distribution dashboard",
  },
  {
    index: "12",
    title: "BeyondScale",
    category: "AI security site · Next.js",
    summary: "Marketing site and admin for an AI security company.",
    kinds: ["Web", "AI"],
    year: 2026,
    image: "/images/works/bys.webp",
    alt: "Laptop in a dark studio showing a cybersecurity website inside a glowing shield",
  },
  {
    index: "13",
    title: "Dovient",
    category: "Maintenance copilot · Payload CMS",
    summary: "Maintenance copilot for factory work orders.",
    kinds: ["Web", "AI"],
    year: 2025,
    image: "/images/works/cmms.webp",
    alt: "Rugged tablet on a factory railing showing maintenance work orders",
  },
  {
    index: "14",
    title: "ValuesRate",
    category: "Ethical company ratings",
    summary: "Rates companies against your own values.",
    kinds: ["Web"],
    year: 2025,
    image: "/images/works/valuesrate.webp",
    alt: "Phone on a mirror in a meadow showing a personalised value match score",
  },
  {
    index: "15",
    title: "Sitara",
    category: "All-in-one SMB suite",
    summary: "CRM, HR, POS and more in one platform.",
    kinds: ["Web"],
    year: 2026,
    image: "/images/works/sitara.webp",
    alt: "Monitor among floating app cards showing a business suite with CRM, HR and POS",
  },
  {
    index: "16",
    title: "P4",
    category: "Citizen help app · React Native",
    summary: "Citizens raise needs and chat with their manager.",
    kinds: ["Mobile", "Government"],
    year: 2026,
    image: "/images/works/p4.webp",
    alt: "Phone on a village tea stall counter showing a citizen chat and need tracker",
  },
  {
    index: "17",
    title: "KADA Field",
    category: "Field survey app · React Native",
    summary: "Field survey and event check-in app.",
    kinds: ["Mobile", "Government"],
    year: 2025,
    image: "/images/works/kada-native.webp",
    alt: "Two phones on a yoga mat showing a skill census form and a Yoga Day check-in",
  },
  {
    index: "18",
    title: "Fastcare",
    category: "Wound photo app · LiDAR",
    summary: "Guided wound photos with LiDAR distance.",
    kinds: ["Mobile"],
    year: 2025,
    image: "/images/works/fastcare.webp",
    alt: "Phone on a clinic tray showing a camera guide with a distance reading",
  },
  {
    index: "19",
    title: "FC3 Scribe",
    category: "Hands-free AI scribe · LangGraph",
    summary: "Turns spoken notes into structured wound records.",
    kinds: ["AI"],
    year: 2026,
    image: "/images/works/scribe.webp",
    alt: "Tablet on a hospital cart showing a live transcript turning into a clinical note",
  },
  {
    index: "20",
    title: "DermaCare AI",
    category: "Vitiligo scoring · Vision AI",
    summary: "Scores vitiligo from skin photos.",
    kinds: ["AI"],
    year: 2026,
    image: "/images/works/dermacare.webp",
    alt: "Monitor in a research lab showing a skin patch outline and severity score",
  },
  {
    index: "21",
    title: "GramHive",
    category: "Social media web app · MERN",
    summary: "Social app with stories, chat and video calls.",
    kinds: ["Web"],
    year: 2024,
    image: "/images/works/gramhive.webp",
    alt: "Laptop and phone on a terracotta desk showing a social feed with stories, chat and a video call",
  },
  {
    index: "22",
    title: "BassHeads",
    category: "E-commerce store · Node & MongoDB",
    summary: "Audio store with cart, checkout and admin.",
    kinds: ["Web"],
    year: 2024,
    image: "/images/works/bassheads.webp",
    alt: "Headphones on a stand beside a laptop and phone showing an audio store and its checkout",
  },
];
