"use client";
import ScrollReveal from "./ScrollReveal";

import { useState } from "react";

interface Pillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  invariants: string[];
  techStack: string[];
}

const PILLARS: Pillar[] = [
  {
    id: "architecture",
    title: "System Architecture",
    subtitle: "Modular boundaries & deterministic state",
    description:
      "I architect web applications by decoupling business logic from UI rendering and persistence. Every service, module, and state boundary is governed by strict TypeScript contracts, preventing leaky abstractions and ensuring effortless long-term maintainability.",
    invariants: [
      "Strict separation of concerns (UI components, domain services, data access layers)",
      "Centralized schema validation using Zod and Prisma for compile-time safety",
      "Predictable client-server data synchronization without ghost states",
      "Modular folder structures engineered for team scaling and feature isolation",
    ],
    techStack: ["Next.js 14", "TypeScript", "NestJS", "Docker", "Design Patterns"],
  },
  {
    id: "performance",
    title: "Performance & Web Vitals",
    subtitle: "Sub-second TTFB & hardware-accelerated 60fps UX",
    description:
      "Performance is an engineering constraint, not a final polish task. From zero-CLS self-hosted typography pipelines and edge streaming to WebGL canvas culling and GPU-composited animations, I ensure every millisecond serves user retention.",
    invariants: [
      "Self-hosted .woff2 font preloading and zero Cumulative Layout Shift (CLS)",
      "IntersectionObserver WebGL throttling to eliminate background GPU drain",
      "React Server Components (RSC) and streaming HTML for rapid First Contentful Paint",
      "Aggressive image format modernizations (AVIF/WebP) with CDN caching",
    ],
    techStack: ["Edge Streaming", "WebGL / GLSL", "Local Fonts", "Core Web Vitals", "Brotli"],
  },
  {
    id: "backend",
    title: "Resilient Backends & Data",
    subtitle: "ACID compliance, idempotency & scalable APIs",
    description:
      "I build backends that preserve data integrity under heavy concurrency. From normalized PostgreSQL schemas with atomic transactions to role-based access controls and resilient REST/GraphQL APIs, every endpoint is hardened for production.",
    invariants: [
      "Relational schema normalization with foreign key cascading and indexing",
      "Atomic database transactions preventing race conditions in financial/booking flows",
      "Secure stateless authentication with JWT, refresh rotation, and RBAC policies",
      "Connection pooling, query tuning, and serverless database branching with Neon",
    ],
    techStack: ["PostgreSQL", "Prisma ORM", "Neon DB", "Redis", "REST / tRPC"],
  },
  {
    id: "mentorship",
    title: "Code Craft & Mentorship",
    subtitle: "Pragmatic testing, clean code & team velocity",
    description:
      "Writing clean, readable code is only half the craft; communicating technical concepts and elevating teammates completes it. As a full-stack engineer and coding instructor, I combine rigorous test coverage with active pedagogy.",
    invariants: [
      "Pragmatic testing pyramid focusing on high-value integration and unit tests",
      "Automated CI/CD workflows running strict linting, type-checks, and builds",
      "Self-documenting code with clear domain nomenclature over speculative complexity",
      "Over 100+ students and aspiring developers mentored in modern web stacks",
    ],
    techStack: ["Vitest / Jest", "GitHub Actions", "CI / CD", "Technical Pedagogy", "Clean Code"],
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState<string>("architecture");
  const currentPillar = PILLARS.find((p) => p.id === activeTab) || PILLARS[0];

  return (
    <section
      id="about"
      className="relative bg-black text-white border-t border-[#252320] px-[4%] py-20 lg:py-28"
      aria-labelledby="approach-title"
    ><ScrollReveal>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end mb-14 pb-8 border-b border-[#252320]">
        <h2
          id="approach-title"
          className="lg:col-span-7 font-display font-medium text-[clamp(30px,4vw,56px)] leading-[1.02] tracking-[-0.03em] text-white text-balance m-0"
        >
          Engineered for speed, structured for scale.
        </h2>
        <p className="lg:col-span-5 font-body text-base text-[#A8A295] leading-relaxed m-0 max-w-[56ch]">
          I approach software engineering with a systems mindset: combining high-performance frontends with decoupled, resilient backends and clean, maintainable architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="Engineering approach">
          {PILLARS.map((pillar) => {
            const isSelected = activeTab === pillar.id;
            return (
              <button
                key={pillar.id}
                id={`tab-${pillar.id}`}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${pillar.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(pillar.id)}
                className={`frame text-left p-5 rounded-[2px] border transition-colors duration-300 ${
                  isSelected
                    ? "bg-[#171512] border-[#E3A832]"
                    : "bg-transparent border-[#2B2824] hover:border-[#6B665C]"
                }`}
              >
                <h3 className={`font-display text-lg md:text-xl font-medium tracking-[-0.02em] m-0 ${isSelected ? "text-white" : "text-[#B9B3A6]"}`}>
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#A8A295] font-body m-0">{pillar.subtitle}</p>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${currentPillar.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentPillar.id}`}
          className="lg:col-span-7 bg-[#171512] border border-[#2B2824] rounded-[2px] p-6 md:p-8"
        >
          <h3 className="font-display text-2xl md:text-3xl font-medium text-white tracking-[-0.03em] m-0">
            {currentPillar.title}
          </h3>
          <p className="mt-5 font-body text-base text-[#D6D0C2] leading-relaxed max-w-[62ch]">
            {currentPillar.description}
          </p>

          <ul className="mt-6 list-none p-0 m-0 border-t border-[#2B2824]">
            {currentPillar.invariants.map((item, idx) => (
              <li key={idx} className="py-3 border-b border-[#2B2824] font-body text-sm md:text-base text-[#D6D0C2] leading-snug">
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 font-mono text-xs tracking-[0.06em] text-[#E3A832] m-0">
            {currentPillar.techStack.join(" / ")}
          </p>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-[#252320] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-sm md:text-base text-[#A8A295] m-0">
          Need a production system built with this rigor?
        </p>
        <div className="flex items-center gap-6">
          <a href="#work" className="font-body text-sm md:text-base font-medium text-white hover:text-[#E3A832] transition-colors">
            See production projects
          </a>
          <a href="#contact" className="font-body text-sm md:text-base font-medium text-[#E3A832] hover:text-white transition-colors">
            Start a conversation
          </a>
        </div>
      </div>
    </ScrollReveal></section>
  );
}
