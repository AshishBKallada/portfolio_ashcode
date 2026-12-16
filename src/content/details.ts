/** Long-form copy for each project's detail page, keyed by project index. */

export type Detail = {
  overview: string;
  sector: string;
  role: string;
  stack: string;
};

export const details: Record<string, Detail> = {
  "01": {
    overview:
      "A voice assistant for healthcare. People speak to it, and it answers from the clinic's own documents using retrieval-augmented generation.",
    sector: "Healthcare",
    role: "Full stack developer",
    stack: "React Native / RAG / LLM voice",
  },
  "02": {
    overview:
      "A web dashboard for rehabilitation clinics. Clinicians manage appointments, follow each patient's progress and keep records in one place.",
    sector: "Healthcare",
    role: "Frontend developer",
    stack: "React",
  },
  "03": {
    overview: "The patient side of Curengo. Patients book sessions, see prescriptions and pay bills from their phone.",
    sector: "Healthcare",
    role: "Mobile developer",
    stack: "React Native",
  },
  "04": {
    overview: "An app for partner doctors. They refer patients to the clinic and follow each one on a timeline.",
    sector: "Healthcare",
    role: "Mobile developer",
    stack: "React Native",
  },
  "05": {
    overview:
      "A platform for a development agency of the Government of Andhra Pradesh: a web dashboard for officials and a mobile app for field staff.",
    sector: "Government",
    role: "Frontend developer",
    stack: "Next.js / Expo",
  },
  "06": {
    overview: "Tracks a fleet of vessels live on a custom map, with routes, positions and details for each ship.",
    sector: "Maritime",
    role: "Frontend developer",
    stack: "React / Custom map",
  },
  "07": {
    overview:
      "The website and web app for the Kuppam community. It presents initiatives such as Vision, Zero Poverty and the Padi Sutralu programme, with forms and charts.",
    sector: "Government / Community",
    role: "Frontend developer",
    stack: "Next.js 15 / React 19 / Tailwind / Radix UI",
  },
  "08": {
    overview:
      "A web dashboard for the Andhra Pradesh State Institute of Rural Development & Panchayat Raj, with a district map and training charts.",
    sector: "Government",
    role: "Frontend developer",
    stack: "React / Tailwind / Recharts / react-simple-maps",
  },
  "09": {
    overview: "A web app that gives small businesses order boards, maps and day-to-day tools.",
    sector: "Small business",
    role: "Frontend developer",
    stack: "Next.js / Ant Design / Google Maps",
  },
  "10": {
    overview:
      "A single-page app to search people records, view profile and score details, and review matching case history.",
    sector: "Records & legal",
    role: "Frontend developer",
    stack: "React / Tailwind / Zod",
  },
  "11": {
    overview:
      "Device inventory and distribution for village secretariats in Andhra Pradesh. Village, mandal, district, state and vendor users each get a dashboard for stock, delivery, repairs and service requests.",
    sector: "Government",
    role: "Frontend developer",
    stack: "React / Ant Design",
  },
  "12": {
    overview:
      "Marketing site, admin dashboard and growth-agent API for BeyondScale, an AI cybersecurity company for small and mid-size businesses.",
    sector: "Cybersecurity",
    role: "Frontend developer",
    stack: "Next.js / Supabase / Framer Motion",
  },
  "13": {
    overview: "Dovient Maintenance Copilot: a platform for maintenance teams built on Next.js and Payload CMS.",
    sector: "Manufacturing",
    role: "Full stack developer",
    stack: "Next.js 15 / Payload CMS / MongoDB",
  },
  "14": {
    overview:
      "Rates companies on how well they match a person's ethical priorities. Visitors rank six value categories, and each company's scores adjust to what they care about. The personalisation is patented.",
    sector: "Consumer",
    role: "Full stack developer",
    stack: "JavaScript / REST API",
  },
  "15": {
    overview:
      "A multi-service B2B platform that brings CRM, HR, POS, learning, e-signature, accounting and voice automation into one place.",
    sector: "Business software",
    role: "Full stack developer",
    stack: "Monorepo / Microservices",
  },
  "16": {
    overview:
      "A citizen engagement app. Citizens raise and track needs and chat with their community manager. Managers look after families and act on requests.",
    sector: "Government",
    role: "Mobile developer",
    stack: "React Native / Socket.IO / OneSignal",
  },
  "17": {
    overview: "A field data app with a Skill Census survey and Yoga Day event registration, in more than one language.",
    sector: "Government",
    role: "Mobile developer",
    stack: "React Native / i18next",
  },
  "18": {
    overview:
      "Helps nurses take consistent wound photos. It measures the distance to the skin with LiDAR, plane detection or depth, and guides the camera into range.",
    sector: "Healthcare",
    role: "Mobile developer",
    stack: "React Native / ARKit / LiDAR",
  },
  "19": {
    overview:
      "A hands-free scribe for wound care. It listens to the conversation and fills in a structured clinical note, tracking where each field came from.",
    sector: "Healthcare AI",
    role: "AI developer",
    stack: "Python / FastAPI / LangGraph / MCP",
  },
  "20": {
    overview:
      "A research prototype that scores vitiligo severity from skin photos. It benchmarks three vision models and fine-tunes the smallest. It is not a medical device.",
    sector: "Healthcare R&D",
    role: "AI developer",
    stack: "Python / CLIPSeg / SAM 3 / Qwen3-VL",
  },
  "21": {
    overview: "A social media web app with stories, posts, chat and video calls.",
    sector: "Social",
    role: "Full stack developer",
    stack: "MongoDB / Express / React / Node / Socket.IO",
  },
  "22": {
    overview:
      "An online store for headphones and speakers, with a cart, Razorpay checkout, coupons, returns and an admin panel with sales reports.",
    sector: "E-commerce",
    role: "Full stack developer",
    stack: "Node / Express / EJS / MongoDB / Razorpay",
  },
};

/** URL slug for a project title, e.g. "APSIRD&PR" -> "apsird-and-pr". */
export function slugOf(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, "-and-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
