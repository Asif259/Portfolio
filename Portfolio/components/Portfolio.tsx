"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortfolioProject, portfolioProjects as fallbackProjects } from "@/data/portfolio";
import { FaExternalLinkAlt, FaGithub, FaTimes } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

interface PortfolioProps {
  initialProjects?: PortfolioProject[];
}

export default function Portfolio({ initialProjects }: PortfolioProps) {
  const projects =
    initialProjects && initialProjects.length > 0
      ? initialProjects
      : fallbackProjects;

  // Featured project is chosen in Sanity Studio (isFeatured); falls back to the first project
  const leadProject = projects.find((p) => p.isFeatured) || projects[0];
  const leadDiscipline = leadProject.category.replace(" Development", "");

  // Selected work items (take 6 distinct projects)
  const workProjects = projects.filter((p) => p.id !== leadProject.id).slice(0, 6);
  // Selected Project for Modal Dialog
  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(null);

  // Cursor hover state for the circled select frame
  const frameRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const frame = frameRef.current;
    const cursor = document.getElementById("custom-cursor");
    if (!frame || !cursor) return;
    const on = () => cursor.classList.add("is-card-hover");
    const off = () => cursor.classList.remove("is-card-hover");
    frame.addEventListener("pointerenter", on, { passive: true });
    frame.addEventListener("pointerleave", off, { passive: true });
    return () => {
      frame.removeEventListener("pointerenter", on);
      frame.removeEventListener("pointerleave", off);
      off();
    };
  }, []);


  // Modal keydown close listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModalProject(null);
      }
    };

    if (activeModalProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeModalProject]);

  return (
    <div id="portfolio" className="relative w-full bg-black text-white">
      {/* Featured: the frame circled in grease pencil (chosen in Sanity Studio) */}
      <section
        id="featured"
        className="relative border-t border-[#2B2824] px-[4%] pt-20 pb-24"
        aria-labelledby="featured-title"
      ><ScrollReveal>
        <div className="sprocket mb-14" aria-hidden="true">
          <span>ROLL 01</span>
          <span>{leadDiscipline.toUpperCase()}</span>
          <span>{leadProject.date}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          <button
            ref={frameRef}
            type="button"
            onClick={() => setActiveModalProject(leadProject)}
            className="frame group relative lg:col-span-7 block w-full text-left cursor-pointer"
            aria-label={`View ${leadProject.name} case study`}
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden border border-[#2B2824] bg-[#171512]">
              <Image
                src={leadProject.coverImage}
                alt={leadProject.name}
                fill
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 92vw, 56vw"
              />
            </div>
            <span className="frame-edge" aria-hidden="true">
              <span>▸ 01</span>
              <span>01A</span>
            </span>
            <svg
              className="select-circle"
              viewBox="0 0 200 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                pathLength={1}
                d="M 12 54 C 6 16 62 5 106 7 C 154 9 197 20 195 54 C 193 90 142 97 98 95 C 50 93 8 88 5 58 C 3 38 20 20 42 13"
              />
            </svg>
          </button>

          <div className="lg:col-span-5">
            <h2
              id="featured-title"
              className="font-display font-medium text-[clamp(34px,4.6vw,68px)] leading-[0.98] tracking-[-0.03em] text-white text-balance m-0"
            >
              {leadProject.name}
            </h2>
            <p className="mt-6 max-w-[56ch] font-body text-base md:text-lg leading-relaxed text-[#B9B3A6]">
              {leadProject.description}
            </p>
            <p className="mt-6 font-mono text-xs tracking-[0.06em] text-[#E3A832]">
              {leadProject.technologies.slice(0, 6).join(" / ")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={() => setActiveModalProject(leadProject)} className="pill-btn text-sm">
                Quick look
              </button>
              <Link href={`/projects/${leadProject.id}`} className="pill-btn-outline text-sm">
                Open case study
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal></section>

      {/* Contact sheet: the rest of the roll */}
      <section
        id="work"
        className="relative border-t border-[#2B2824] px-[4%] py-20"
        aria-labelledby="work-title"
      ><ScrollReveal>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <h2
            id="work-title"
            className="font-display font-medium text-[clamp(30px,4vw,56px)] leading-none tracking-[-0.03em] text-white m-0"
          >
            Selected work
          </h2>
          <p className="font-mono text-xs tracking-[0.08em] text-[#9C9689] m-0">
            {workProjects.length + 1} projects, 2024–2026
          </p>
        </div>

        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 list-none p-0 m-0">
          {workProjects.map((proj, idx) => (
            <li key={proj.id}>
              <button
                type="button"
                onClick={() => setActiveModalProject(proj)}
                className="frame group relative block w-full text-left cursor-pointer"
                aria-label={`View ${proj.name} case study`}
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden border border-[#2B2824] bg-[#171512]">
                  <Image
                    src={proj.coverImage}
                    alt=""
                    fill
                    className="object-cover object-top grayscale contrast-[1.05] transition duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  />
                </div>
                <span className="frame-edge" aria-hidden="true">
                  <span>▸ {String(idx + 2).padStart(2, "0")}</span>
                  <span>{String(idx + 2).padStart(2, "0")}A</span>
                </span>
                <span className="mt-4 block font-display text-xl font-medium tracking-[-0.02em] text-white group-hover:text-[#E3A832] transition-colors">
                  {proj.name}
                </span>
                <span className="mt-1 block font-utility text-sm text-[#A8A295]">
                  {proj.category}, {proj.date || "2025"}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-20 pt-10 border-t border-[#2B2824] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display font-medium text-[clamp(22px,3vw,40px)] tracking-[-0.03em] text-white m-0">
            Have a system in mind?
          </p>
          <a href="#contact" className="pill-btn">
            Start a conversation
          </a>
        </div>
      </ScrollReveal></section>


      {/* ==========================================================================
           MODAL DIALOG (Case Study) matching Portfolio-v2
           ========================================================================== */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            data-lenis-prevent
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#171512] text-[#F3F1EB] border border-[#2B2824] rounded-[2px] overflow-y-auto shadow-[0_30px_80px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Header Bar */}
            <div className="sticky top-0 bg-[#171512]/95 backdrop-blur-md border-b border-[#252320] px-6 py-4 flex items-center justify-between z-20">
              <span className="font-utility text-xs tracking-[0.12em] uppercase text-[#9C9689] font-mono">
                {activeModalProject.category} // CASE STUDY
              </span>
              <button
                onClick={() => setActiveModalProject(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#444444] text-xs font-utility font-medium text-white hover:bg-[#E3A832] hover:border-[#E3A832] hover:text-black transition-colors"
                aria-label="Close case study dialog"
              >
                <FaTimes className="w-3 h-3" />
                Close
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-10 space-y-8">
              {/* Title & Summary */}
              <div className="space-y-3">
                <h3
                  id="modal-project-title"
                  className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-white tracking-[-0.04em]"
                >
                  {activeModalProject.name}
                </h3>
                <p className="font-body text-base sm:text-lg text-[#B9B3A6] leading-relaxed">
                  {activeModalProject.description}
                </p>
              </div>

              {/* Artwork / Preview Image */}
              <div className="relative aspect-video w-full rounded-md overflow-hidden border border-[#282828] bg-[#080808]">
                <Image
                  src={activeModalProject.coverImage}
                  alt={activeModalProject.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-b border-[#282828] font-utility">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#9C9689] block">Type</span>
                  <span className="text-sm font-medium text-white">{activeModalProject.category}</span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#9C9689] block">Year</span>
                  <span className="text-sm font-medium text-white font-mono">{activeModalProject.date || "2025"}</span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#9C9689] block">Role</span>
                  <span className="text-sm font-medium text-white">Full-Stack Lead</span>
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#9C9689] block">Verification</span>
                  <span className="text-sm font-medium text-[#22C55E]">Production Tested</span>
                </div>
              </div>

              {/* Problem / Solution Narrative */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-utility text-xs font-semibold uppercase tracking-wider text-[#9C9689]">
                    The Challenge
                  </h4>
                  <p className="font-body text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                    {activeModalProject.challenges && activeModalProject.challenges.length > 0
                      ? typeof activeModalProject.challenges[0] === "string"
                        ? (activeModalProject.challenges as string[]).join(". ")
                        : (activeModalProject.challenges[0] as { title?: string; description?: string }).description ||
                          (activeModalProject.challenges[0] as { title?: string; description?: string }).title
                      : "Architecting a high-throughput, low-latency workflow that remains intuitive for end-users while strictly enforcing authentication, data consistency, and edge safety."}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-utility text-xs font-semibold uppercase tracking-wider text-[#9C9689]">
                    The Approach &amp; Solution
                  </h4>
                  <p className="font-body text-sm sm:text-base text-[#D0D0D0] leading-relaxed">
                    {activeModalProject.solution ||
                      "Designed a clean separation of concerns: declarative Next.js frontends, strictly validated DTOs, indexed relational databases, and automated deployment pipelines."}
                  </p>
                </div>
              </div>

              {/* Technologies Applied */}
              <div className="space-y-2">
                <h4 className="font-utility text-xs font-semibold uppercase tracking-wider text-[#9C9689]">
                  Technologies &amp; Deliverables
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded bg-[#1C1C1C] border border-[#2B2824] font-mono text-xs text-[#E0E0E0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 flex flex-wrap items-center gap-3 border-t border-[#252320]">
                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn text-sm"
                  >
                    Launch Live System ↗
                  </a>
                )}
                {activeModalProject.githubUrl && (
                  <a
                    href={
                      Array.isArray(activeModalProject.githubUrl)
                        ? activeModalProject.githubUrl[0]
                        : activeModalProject.githubUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-btn-outline text-sm"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                )}
                <Link
                  href={`/projects/${activeModalProject.id}`}
                  className="font-utility text-xs font-semibold uppercase tracking-wider text-[#9C9689] hover:text-[#E3A832] ml-auto transition-colors"
                >
                  View full case study page →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
