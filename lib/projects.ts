import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "sivva",
    image: "/images/sivva/sivva.png",
    title: "Sivva",
    subtitle:
      "AI study companion that turns lecture material into understanding",
    description:
      "Sivva turns a lecture PDF or DOCX into a study workspace: an AI-generated overview, ordered topics, key concepts, and a grounded tutor that answers with page citations. I designed and built the whole product — document pipeline, AI analysis, streaming tutor, and practice tools — around a quiet academic interface that keeps the current study task in focus.",
    role: "Product design & full-stack engineering",
    year: "2026",
    category: "AI product / Education",
    outcome:
      "A complete study workflow where any uploaded lecture becomes notes, cited answers, and practice material in one place.",
    highlights: [
      "PDF and DOCX extraction with private, owner-scoped storage",
      "Gemini-generated overview, topics, key concepts, and glossary",
      "Streaming tutor grounded in retrieved passages with source references",
      "Quizzes and flashcards generated from the same material",
      "Related videos and papers grouped by topic",
      "Typed end-to-end with tRPC, PostgreSQL, and Drizzle",
    ],
    links: {
      live: "https://sivva.vercel.app/",
      github: "https://github.com/iammonaski/sivva",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle",
      "Better Auth",
      "Gemini",
      "Cloudinary",
    ],
    images: [
      "/images/sivva/sivva.png",
      "/images/sivva/sivva-dashboard-dark.png",
      "/images/sivva/sivva-dashboard-light.png",
    ],
  },
  {
    slug: "jsyk",
    image: "/images/jsyk/jsyk-landing.png",
    title: "JSYK",
    subtitle: "Anonymous feedback platform",
    description:
      "JSYK lets people create shareable topics and receive candid messages without exposing the sender's identity. I built the experience around a short path from link creation to useful feedback, supported by private message handling and media delivery.",
    role: "Full-stack engineering",
    year: "2025",
    category: "Social utility",
    outcome:
      "A deployable end-to-end product for collecting anonymous, topic-specific feedback.",
    highlights: [
      "Anonymous message workflow",
      "Topic-based shareable links",
      "Authentication and media handling",
    ],
    links: {
      live: "https://jsyk.pxxl.click",
      github: "https://github.com/iammonaski/jsyk",
    },
    stack: [
      "React",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "Firebase",
      "Cloudinary",
      "Redis",
    ],
    images: [
      "/images/jsyk/jsyk-landing.png",
      "/images/jsyk/jsyk-cta.png",
      "/images/jsyk/jsyk_cta2.png",
    ],
  },
  {
    slug: "zury",
    image: "/images/zury/zury.png",
    title: "Zury",
    subtitle: "Offline-aware academic companion for university students",
    description:
      "Zury brings daily schedules, weekly planning, PDF-based study help, conversational calendar actions, and project context into one focused workspace. I designed the product around the realities of African university students, including slow or unreliable networks, competing academic priorities, and the need for an interface that stays calm under pressure.",
    role: "Product design & full-stack engineering",
    year: "2026",
    category: "AI product / Education",
    outcome:
      "A working academic operating system concept that turns scattered study obligations into a focused daily rhythm.",
    highlights: [
      "Offline-aware experience with local client caching",
      "Daily briefing and realistic weekly planning flows",
      "PDF-based study assistance and contextual AI actions",
      "Responsive interface designed for low-bandwidth use",
    ],
    links: {
      live: "https://zury-web-theta.vercel.app/",
      github: "https://github.com/iammonaski/zury",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "Tailwind CSS",
      "SQLite",
      "PWA",
    ],
    images: [
      "/images/zury/zury.png",
      "/images/zury/zury_1.png",
      "/images/zury/zury_2.png",
      "/images/zury/zury_3.png",
    ],
  },
  // {
  //   slug: "be-studio",
  //   image:
  //     "https://image.thum.io/get/width/1600/crop/900/noanimate/https://be-studio.vercel.app/",
  //   title: "BE Graphic Studio",
  //   subtitle: "Conversion-focused platform for a global brand agency",
  //   description:
  //     "I designed and developed BE Graphic Studio's digital platform to turn a broad creative service offering into a clear client journey. The site structures brand analysis, strategy, identity, repositioning, and growth services around business goals, then connects qualified visitors to consultation booking and contact flows.",
  //   role: "Design & full-stack development",
  //   year: "2026",
  //   category: "Client platform / Creative agency",
  //   outcome:
  //     "A production agency website that communicates positioning, packages complex services, and routes prospective clients toward consultation.",
  //   highlights: [
  //     "Service architecture spanning six branding offers",
  //     "Goal-led service recommendation and pricing presentation",
  //     "Calendly consultation and direct contact flows",
  //     "Responsive motion system and reusable service pages",
  //   ],
  //   links: {
  //     live: "https://be-studio.vercel.app/",
  //     github: "https://github.com/iammonaski/be-studio",
  //   },
  //   stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Resend"],
  //   images: [
  //     "/images/zury/zury.png",
  //     "/images/zury/zury_1.png",
  //     "/images/zury/zury_2.png",
  //     "/images/zury/zury_3.png",
  //   ],
  // },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
