/** Copy and project data. Projects match ../portfolio/src/content/site.ts. */

export const site = {
  name: "Ash Code",
  avatar: "/images/portrait.jpg",
  title: ["Full stack", "Developer"],
  intro:
    "Self-taught full stack developer. Worked on 17+ projects, from AI products to government platforms.",
  email: "ashercode4u@gmail.com",
  location: "Kochi, India",
  resumeUrl: "/resume.pdf",
  year: 2026,
  description:
    "Ash Code — product designer and engineer building interfaces and systems people use every day.",
} as const;

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ashish-b-kallada/" },
  { label: "GitHub", href: "https://github.com/AshishBKallada" },
] as const;

export type Project = {
  index: string;
  title: string;
  category: string;
  year: number;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "iAgent",
    category: "AI voice agent · RAG",
    year: 2026,
    image: "/images/works/iagent-v2.webp",
    alt: "Phone on a travertine stone showing a healthcare AI voice assistant listening",
  },
  {
    index: "02",
    title: "Curengo",
    category: "Healthcare platform · React",
    year: 2025,
    image: "/images/works/curengo.webp",
    alt: "Laptop showing a rehabilitation clinician dashboard with appointments and patient progress",
  },
  {
    index: "03",
    title: "Curengo Patient",
    category: "Patient app · React Native",
    year: 2025,
    image: "/images/works/curengo-patient.webp",
    alt: "Two phones showing a patient app with appointments, prescriptions and billing",
  },
  {
    index: "04",
    title: "Curengo Partner",
    category: "Doctor app · React Native",
    year: 2025,
    image: "/images/works/curengo-partner-v2.webp",
    alt: "Three phones on a consulting room desk showing a doctor referral form, referred patients and a patient timeline",
  },
  {
    index: "05",
    title: "KADA",
    category: "Govt. of AP · Next.js & Expo",
    year: 2025,
    image: "/images/works/kada.webp",
    alt: "Monitor and phone showing a government development dashboard and a field staff app",
  },
  {
    index: "06",
    title: "WomarPools",
    category: "Vessel tracking · Custom map",
    year: 2025,
    image: "/images/works/womarpools-v2.webp",
    alt: "Monitor in a harbour office showing a live ship tracking map with tanker routes",
  },
];
