import {
  siAppstore, siApachekafka, siBootstrap, siChartdotjs, siCloudinary, siCss, siDocker, siEjs, siEslint,
  siExpo, siExpress, siFigma, siFirebase, siFramer, siGit, siGithub, siGoogleplay, siGreensock, siHostinger,
  siHtml5, siI18next, siJavascript, siJquery, siJson, siJsonwebtokens, siKubernetes, siLivekit, siMocha,
  siMongodb, siMui, siMysql, siNextdotjs, siNginx, siNodedotjs, siOpenjdk, siPassport, siPhp, siPostgresql,
  siPostman, siRadixui, siRazorpay, siReact, siReacthookform, siReactquery, siRedux, siRender,
  siSentry, siSocketdotio, siTailwindcss, siTypescript, siVercel, siZod,
  type SimpleIcon,
} from "simple-icons";

/** A skill from the resume: a brand icon when one exists, else a short monogram. */
export type Skill = { name: string; icon?: SimpleIcon; mono?: string };

const s = (name: string, icon: SimpleIcon): Skill => ({ name, icon });
const m = (name: string, mono: string): Skill => ({ name, mono });

/**
 * Every skill named in public/resume.pdf (technical skills and project
 * stacks), split in two: what I write with (skills) and what I build and
 * ship on (tools: services, platforms and apps).
 */
export const skills: Skill[] = [
  // Web basics
  s("HTML", siHtml5), s("CSS", siCss), s("JavaScript", siJavascript), s("TypeScript", siTypescript), s("JSON", siJson),
  // React family
  s("React", siReact), s("Next.js", siNextdotjs), s("React Native", siReact), s("Expo", siExpo),
  // Styling and UI kits
  s("Tailwind CSS", siTailwindcss), s("Bootstrap", siBootstrap), s("MUI", siMui), s("Radix UI", siRadixui),
  m("Tamagui", "Tg"),
  // State, data and forms
  s("Redux", siRedux), s("TanStack Query", siReactquery), s("React Hook Form", siReacthookform), s("Zod", siZod),
  // Motion, charts, language
  s("Framer Motion", siFramer), s("GSAP", siGreensock), s("Chart.js", siChartdotjs), m("Recharts", "Rc"),
  s("i18next", siI18next),
  // Classic web
  s("jQuery", siJquery), m("Ajax", "Ajx"),
  // Node backend
  s("Node.js", siNodedotjs), s("Express.js", siExpress), s("EJS", siEjs), s("Passport.js", siPassport),
  s("JWT", siJsonwebtokens),
  // APIs and realtime
  m("REST API", "API"), m("gRPC", "gR"), m("WebSockets", "WS"), s("Socket.IO", siSocketdotio),
  // Databases
  s("MongoDB", siMongodb), s("PostgreSQL", siPostgresql), s("MySQL", siMysql),
  // AI
  m("RAG", "RAG"), m("Vector store", "Vec"),
  // Architecture
  m("MVC architecture", "MVC"), m("Clean architecture", "CA"), m("Microservices", "µS"),
  // Other languages and fundamentals
  s("Java", siOpenjdk), s("PHP", siPhp), m("Data Structures and Algorithms", "DSA"), m("OOPS", "OOP"),
];

export const tools: Skill[] = [
  // AI services
  m("OpenAI", "AI"), s("LiveKit Agents", siLivekit), m("Cartesia", "Ca"), m("Silero", "Si"), m("Langfuse", "Lf"),
  // Hosting and cloud
  s("Vercel", siVercel), s("Render", siRender), s("Hostinger", siHostinger), m("AWS", "AWS"), m("AWS EC2", "EC2"),
  m("Amazon Route 53", "53"), s("NGINX", siNginx),
  // Containers and delivery
  s("Docker", siDocker), s("Kubernetes", siKubernetes), m("CI/CD", "CI"),
  // Backend services
  s("Firebase", siFirebase), s("Cloudinary", siCloudinary), s("Kafka", siApachekafka),
  // Payments, mail, calls, push
  s("Razorpay", siRazorpay), m("Nodemailer", "NM"), m("Zegocloud", "Zc"), m("OneSignal", "OS"),
  // Mobile release
  m("CodePush", "CP"), s("App Store", siAppstore), s("Play Store", siGoogleplay),
  // Quality
  s("Sentry", siSentry), s("Mocha", siMocha), s("ESLint", siEslint),
  // Everyday tools
  s("Git", siGit), s("GitHub", siGithub), s("Postman", siPostman), s("Figma", siFigma), m("Moon Modeler", "MM"),
];
