import {
  siAppstore, siApachekafka, siBootstrap, siChartdotjs, siCloudinary, siCss, siDocker, siEjs, siEslint,
  siExpo, siExpress, siFigma, siFirebase, siFramer, siGit, siGithub, siGoogleplay, siGreensock, siHostinger,
  siHtml5, siI18next, siJavascript, siJquery, siJson, siJsonwebtokens, siKubernetes, siLivekit, siMocha,
  siMongodb, siMui, siMysql, siNextdotjs, siNginx, siNodedotjs, siOpenjdk, siPassport, siPhp, siPostgresql,
  siPostman, siPython, siRadixui, siRazorpay, siReact, siReacthookform, siReactquery, siRedux, siRender,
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
  // Languages
  s("JavaScript", siJavascript), s("TypeScript", siTypescript), s("Python", siPython), s("HTML", siHtml5),
  s("CSS", siCss), s("Java", siOpenjdk), s("PHP", siPhp), s("JSON", siJson),
  // Frontend
  s("React", siReact), s("Next.js", siNextdotjs), s("React Native", siReact), s("Expo", siExpo),
  s("Tailwind CSS", siTailwindcss), s("Bootstrap", siBootstrap), s("MUI", siMui), s("Radix UI", siRadixui),
  m("Tamagui", "Tg"), s("Redux", siRedux), s("TanStack Query", siReactquery), s("React Hook Form", siReacthookform),
  s("Zod", siZod), s("Framer Motion", siFramer), s("GSAP", siGreensock), s("jQuery", siJquery), m("Ajax", "Ajx"),
  s("Chart.js", siChartdotjs), m("Recharts", "Rc"), s("i18next", siI18next),
  // Backend
  s("Node.js", siNodedotjs), s("Express.js", siExpress), m("REST API", "API"), m("gRPC", "gR"),
  s("JWT", siJsonwebtokens), s("EJS", siEjs), m("WebSockets", "WS"), s("Socket.IO", siSocketdotio),
  s("Passport.js", siPassport),
  // Database
  s("MongoDB", siMongodb), s("PostgreSQL", siPostgresql), s("MySQL", siMysql),
  // AI
  m("RAG", "RAG"), m("Vector store", "Vec"),
  // Architecture and fundamentals
  m("MVC architecture", "MVC"), m("Clean architecture", "CA"), m("Microservices", "µS"),
  m("Data Structures and Algorithms", "DSA"), m("OOPS", "OOP"),
];

export const tools: Skill[] = [
  // AI services
  m("OpenAI", "AI"), s("LiveKit Agents", siLivekit), m("Langfuse", "Lf"), m("Cartesia", "Ca"), m("Silero", "Si"),
  // Services and integrations
  s("Kafka", siApachekafka), s("Firebase", siFirebase), s("Cloudinary", siCloudinary), s("Razorpay", siRazorpay),
  m("Nodemailer", "NM"), m("Zegocloud", "Zc"), m("OneSignal", "OS"), m("CodePush", "CP"), s("Sentry", siSentry),
  // Deployment
  s("Vercel", siVercel), m("AWS", "AWS"), m("AWS EC2", "EC2"), m("Amazon Route 53", "53"), s("NGINX", siNginx),
  s("Render", siRender), s("Hostinger", siHostinger), s("Docker", siDocker), s("Kubernetes", siKubernetes),
  m("CI/CD", "CI"), s("App Store", siAppstore), s("Play Store", siGoogleplay),
  // Testing
  s("Mocha", siMocha), s("ESLint", siEslint),
  // Everyday tools
  s("Git", siGit), s("GitHub", siGithub), s("Figma", siFigma), s("Postman", siPostman), m("Moon Modeler", "MM"),
];
