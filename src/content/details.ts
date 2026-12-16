/** Long-form copy for each project's detail page, keyed by project index. */

export type Detail = {
  overview: string;
  sector: string;
  role: string;
  stack: string;
  /** What I did on the project, one point per line. */
  did?: string[];
};

export const details: Record<string, Detail> = {
  "01": {
    overview:
      "A voice assistant for healthcare. People speak to it, and it answers from the clinic's own documents using retrieval-augmented generation.",
    sector: "Healthcare",
    role: "Full stack developer",
    stack: "React Native / RAG / LLM voice",
    did: [
      "Built the voice agent with LiveKit Agents and the OpenAI realtime model, with Cartesia text-to-speech, Silero voice activity detection, multilingual turn detection and noise cancellation.",
      "Grounded answers in clinical guideline documents using RAG: the OpenAI Responses API with file search over a vector store.",
      "Designed agent function tools for guideline questions, patient lookup and wound photo analysis, so clinicians can drive the app by voice.",
      "Built wound image analysis with OpenAI vision and structured JSON outputs, including checks that reject unusable photos.",
      "Managed prompts in Langfuse and tracked tool latency to tune response times.",
    ],
  },
  "02": {
    overview:
      "A web dashboard for rehabilitation clinics. Clinicians manage appointments, follow each patient's progress and keep records in one place.",
    sector: "Healthcare",
    role: "Frontend developer",
    stack: "React",
    did: [
      "Designed and built role-based web interfaces for doctors, therapists, nurses and admins to manage patients across the rehabilitation journey.",
      "Built appointment scheduling, medical records, prescriptions and billing screens on REST APIs.",
      "Added real-time updates between care teams and patients over WebSockets.",
      "Integrated Sentry for error tracking and performance monitoring across the platform.",
    ],
  },
  "03": {
    overview: "The patient side of Curengo. Patients book sessions, see prescriptions and pay bills from their phone.",
    sector: "Healthcare",
    role: "Mobile developer",
    stack: "React Native",
    did: [
      "Built the cross-platform patient app for iOS and Android in React Native.",
      "Created the appointments, medical records, prescriptions and billing screens, connected to the Curengo APIs.",
      "Set up OneSignal push notifications for appointment and care updates.",
      "Set up over-the-air updates with CodePush, so fixes reach users without a store release.",
      "Added one-tap call and WhatsApp support so patients can reach the care team.",
    ],
  },
  "04": {
    overview: "An app for partner doctors. They refer patients to the clinic and follow each one on a timeline.",
    sector: "Healthcare",
    role: "Mobile developer",
    stack: "React Native",
    did: [
      "Built the doctor-facing app in React Native, released on the Play Store.",
      "Built the patient referral flow and the tracking of referred patients through their hospital journey.",
      "Handled real-time updates over WebSockets and push notifications with OneSignal.",
      "Set up staged environments, over-the-air updates with CodePush and crash reporting with Sentry.",
    ],
  },
  "05": {
    overview:
      "A platform for a development agency of the Government of Andhra Pradesh: a web dashboard for officials and a mobile app for field staff.",
    sector: "Government",
    role: "Frontend developer",
    stack: "Next.js / Expo",
    did: [
      "Built the public portal in Next.js and React for initiatives such as Vision, Zero Poverty (P4), Padi Sutralu, Swachh Kuppam, Water Security and Net Zero.",
      "Created protected dashboards for officials: progress, task tracking, investment tracker, grievance redressal, citizen services, fleet and report downloads, with charts in Recharts.",
      "Built the mobile app in React Native (Expo) for officers, supervisors, drivers, vendors and citizens, with OTP login and role-based home screens.",
      "Developed field workflows for solid waste, household visits, crop surveys, sanitation and water transport, with photo capture and GPS.",
      "Built JSON-schema survey forms with React Hook Form, data fetching with TanStack Query, multi-language support with i18next and over-the-air updates with Expo Updates.",
    ],
  },
  "06": {
    overview: "Tracks a fleet of vessels live on a custom map, with routes, positions and details for each ship.",
    sector: "Maritime",
    role: "Frontend developer",
    stack: "React / Custom map",
    did: [
      "Replaced the third-party map, which dropped vessel tracking after a provider policy change, with a custom map integration for live vessel positions.",
      "Upgraded the frontend dependencies of the whole legacy application to support the new map, fixing breaking changes across the codebase.",
      "Owned the high-risk upgrade under a hard deadline and delivered it on time without disrupting the live portal.",
    ],
  },
  "07": {
    overview:
      "The website and web app for the Kuppam community. It presents initiatives such as Vision, Zero Poverty and the Padi Sutralu programme, with forms and charts.",
    sector: "Government / Community",
    role: "Frontend developer",
    stack: "Next.js 15 / React 19 / Tailwind / Radix UI",
    did: [
      "Built the frontend of the Kuppam community site and web app in Next.js 15, React 19, Tailwind and Radix UI.",
      "Created the pages for Vision, Zero Poverty and the Padi Sutralu programme, with their forms and charts.",
    ],
  },
  "08": {
    overview:
      "A web dashboard for the Andhra Pradesh State Institute of Rural Development & Panchayat Raj, with a district map and training charts.",
    sector: "Government",
    role: "Frontend developer",
    stack: "React / Tailwind / Recharts / react-simple-maps",
    did: [
      "Built the dashboard frontend in React and Tailwind for the Andhra Pradesh State Institute of Rural Development & Panchayat Raj.",
      "Added the district map with react-simple-maps and the training charts with Recharts.",
    ],
  },
  "09": {
    overview: "A web app that gives small businesses order boards, maps and day-to-day tools.",
    sector: "Small business",
    role: "Frontend developer",
    stack: "Next.js / Ant Design / Google Maps",
    did: [
      "Built the frontend in Next.js and Ant Design: order boards, maps with Google Maps and the day-to-day tools for small businesses.",
    ],
  },
  "10": {
    overview:
      "A single-page app to search people records, view profile and score details, and review matching case history.",
    sector: "Records & legal",
    role: "Frontend developer",
    stack: "React / Tailwind / Zod",
    did: [
      "Built the single-page app in React and Tailwind: record search, profile and score views, and matching case history, with Zod validation.",
    ],
  },
  "11": {
    overview:
      "Device inventory and distribution for village secretariats in Andhra Pradesh. Village, mandal, district, state and vendor users each get a dashboard for stock, delivery, repairs and service requests.",
    sector: "Government",
    role: "Frontend developer",
    stack: "React / Ant Design",
    did: [
      "Built the frontend in React and Ant Design, with a separate dashboard for village, mandal, district, state and vendor users.",
      "Created the screens for device stock, delivery, repairs and service requests.",
    ],
  },
  "12": {
    overview:
      "The marketing website for Dovient Maintenance Copilot, a platform for maintenance teams. Content is managed in Payload CMS.",
    sector: "Manufacturing",
    role: "Full stack developer",
    stack: "Next.js 15 / Payload CMS / MongoDB",
    did: [
      "Built the Dovient marketing website in Next.js 15, with its content managed in Payload CMS on MongoDB.",
    ],
  },
  "13": {
    overview:
      "Rates companies on how well they match a person's ethical priorities. Visitors rank six value categories, and each company's scores adjust to what they care about. The personalisation is patented.",
    sector: "Consumer",
    role: "Full stack developer",
    stack: "JavaScript / REST API",
    did: [
      "Built the rating experience as a full stack developer: visitors rank six value categories, and each company's score adjusts to what they care about, over a REST API.",
    ],
  },
  "14": {
    overview:
      "A multi-service B2B platform that brings CRM, HR, POS, learning, e-signature, accounting and voice automation into one place. I worked on the frontend of its lead generation module.",
    sector: "Business software",
    role: "Frontend developer",
    stack: "Monorepo / Microservices",
    did: [
      "Built the frontend of the lead generation module, one of the services in the platform's microservices monorepo.",
    ],
  },
  "15": {
    overview:
      "A citizen engagement app. Citizens raise and track needs and chat with their community manager. Managers look after families and respond to their requests.",
    sector: "Government",
    role: "Mobile developer",
    stack: "React Native / Socket.IO / OneSignal",
    did: [
      "Built the React Native app for citizens and community managers: raising and tracking needs, and managers acting on requests.",
      "Added real-time chat with Socket.IO and push notifications with OneSignal.",
    ],
  },
  "16": {
    overview: "A field data app with a Skill Census survey and Yoga Day event registration, in more than one language.",
    sector: "Government",
    role: "Mobile developer",
    stack: "React Native / i18next",
    did: [
      "Built the React Native field app with the Skill Census survey and Yoga Day event registration, in more than one language with i18next.",
    ],
  },
  "17": {
    overview:
      "Helps nurses take consistent wound photos. It measures the distance to the skin with LiDAR, plane detection or depth, and guides the camera into range.",
    sector: "Healthcare",
    role: "Mobile developer",
    stack: "React Native / ARKit / LiDAR",
    did: [
      "Built the React Native camera guide that measures the distance to the skin with LiDAR, plane detection or depth through ARKit, and guides nurses into range.",
    ],
  },
  "18": {
    overview:
      "A hands-free scribe for wound care. It listens to the conversation and fills in a structured clinical note, tracking where each field came from.",
    sector: "Healthcare AI",
    role: "AI developer",
    stack: "Python / FastAPI / LangGraph / MCP",
    did: [
      "Built the scribe in Python with FastAPI, LangGraph and MCP: it listens to the conversation and fills in a structured clinical note.",
      "Tracked where each field in the note came from.",
    ],
  },
  "19": {
    overview: "A social media web app with stories, posts, chat and video calls.",
    sector: "Social",
    role: "Full stack developer",
    stack: "MongoDB / Express / React / Node / Socket.IO",
    did: [
      "Built the social app end to end on MongoDB, Express, React and Node: stories, posts, chat and video calls, with Socket.IO for real time.",
    ],
  },
  "20": {
    overview:
      "An online store for headphones and speakers, with a cart, Razorpay checkout, coupons, returns and an admin panel with sales reports.",
    sector: "E-commerce",
    role: "Full stack developer",
    stack: "Node / Express / EJS / MongoDB / Razorpay",
    did: [
      "Built the store end to end with Node, Express, EJS and MongoDB: cart, Razorpay checkout, coupons and returns.",
      "Built the admin panel with sales reports.",
    ],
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
