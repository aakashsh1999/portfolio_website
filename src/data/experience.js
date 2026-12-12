/** Work history, written from the resume source and the Helium commits. */

export const summary =
  "Full-stack engineer with nearly 6 years shipping production web products — deepest expertise on the frontend (React, Next.js, TypeScript), with backend work in Bun/Elysia, Postgres and ClickHouse. Built launch pages that cut load time by roughly 30% through LCP and image work.";

export const experience = [
  {
    company: "Helium",
    location: "Delhi, India",
    title: "Software Engineer",
    period: "May 2024 — Present",
    points: [
      "Built an embeddable personalisation and AI-search SDK injected into Shopify stores, live on 12+ D2C brands including Noise, Akiso and Dr. Sheth's.",
      "Built the commerce data pipeline: Shopify webhooks in Bun/Elysia services, BullMQ sync jobs and shopper events in ClickHouse for 30-day purchase-intent scores.",
      "Shipped 10+ product launch pages for Noise (Master Buds, Airwave Max, smartwatch range) and Bruno Milano; cut load time ~30% with LCP and image work.",
      "Built core features of Glide, the drag-and-drop page builder: nested grouping, undo/redo, CMS stories, per-brand themes and multi-page publishing.",
      "Shipped LLM features in production (OpenAI, Gemini), natural-language-to-SQL analytics, an AI shopping assistant and screens of the Impulse analytics app.",
    ],
    projects: [
      "Personalisation + AI search SDK",
      "Noise and Bruno Milano launch pages",
      "Glide page builder",
      "Impulse analytics",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Bun",
      "Elysia",
      "ClickHouse",
      "BullMQ",
      "Shopify",
      "OpenAI",
    ],
  },
  {
    company: "Vaionex Corporation",
    location: "Noida, India",
    title: "Full-Stack Developer",
    period: "Sep 2023 — May 2024",
    points: [
      "Built AI products on GPT models and ComfyUI (Stable Diffusion) with a Next.js front end.",
      "Designed a serverless backend on Firebase Cloud Functions with REST APIs for auth, content and AI job orchestration.",
      "Built interactive D3.js graph visualisations over a Memgraph knowledge graph.",
      "Improved page load through code-splitting, image streaming and bundle trimming.",
    ],
    projects: [
      "AI generation interfaces (GPT + Stable Diffusion)",
      "Knowledge-graph explorer (D3 + Memgraph)",
      "React Native screens for the AI app",
    ],
    tags: ["Next.js", "React", "React Native", "D3.js", "Firebase", "OpenAI"],
  },
  {
    company: "Cloudstok",
    location: "Noida, India",
    title: "Software Development Engineer",
    period: "Feb 2021 — Sep 2023",
    points: [
      "Delivered 12 client projects end-to-end across React, Angular, Gatsby, React Native, Flutter and Node.js back ends.",
      "Led a team of 6 engineers: sprint planning, code reviews and release ownership for parallel projects.",
      "Designed REST and GraphQL APIs on Node.js with MongoDB and MySQL, deployed on AWS (EC2, S3) with Docker.",
      "Built internal tools that automated repetitive operations work for the business team.",
    ],
    projects: [
      "12 client web and mobile deliveries",
      "Node/GraphQL APIs on AWS",
      "Team lead for 6 engineers",
    ],
    tags: [
      "React",
      "React Native",
      "Flutter",
      "Node.js",
      "GraphQL",
      "MongoDB",
      "AWS",
    ],
  },
];

export const resumeProjects = [
  {
    title: "Shopify store-credit service",
    description:
      "Node.js service that finds duplicate customers by phone and email and moves store credit with guard rails: amount caps, ambiguity holds, dry run and an audit ledger.",
    link: null,
    tech: ["Node.js", "Shopify Admin GraphQL", "Flow webhooks"],
  },
  {
    title: "BPLaw legal platform",
    description:
      "Next.js and Firebase Functions platform with a multilingual marketing site, lawyer directory and admin dashboard for a law firm.",
    link: "https://github.com/aakashsh1999/Law-firm-site",
    tech: ["Next.js", "Firebase", "i18n"],
  },
  {
    title: "Meradoc telehealth app",
    description:
      "React Native telehealth app: video consultations with 100ms and Twilio, Firebase push notifications and Crashlytics.",
    link: "https://www.meradoc.com",
    tech: ["React Native", "100ms", "Firebase"],
  },
];

export const education = {
  degree: "Bachelor of Computer Application (BCA)",
  school: "IGNOU, New Delhi · distance programme",
  period: "Jan 2018 — Jun 2022",
};
