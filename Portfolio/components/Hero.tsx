"use client";

import { memo, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFileDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import HeroWebGLCanvas from "./HeroWebGLCanvas";
import { scrollToElement } from "@/lib/scroll";
import type { PortfolioProject } from "@/data/portfolio";

export default memo(Hero);

function HeroClock() {
  const [timeStr, setTimeStr] = useState("00:00:00");
  const [offsetStr, setOffsetStr] = useState("GMT+06:00 // LOCAL");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      setTimeStr(`${hours}:${minutes}:${seconds}`);

      const offsetMinutes = -now.getTimezoneOffset();
      const sign = offsetMinutes >= 0 ? "+" : "-";
      const offH = String(Math.floor(Math.abs(offsetMinutes) / 60)).padStart(2, "0");
      const offM = String(Math.abs(offsetMinutes) % 60).padStart(2, "0");
      setOffsetStr(`GMT${sign}${offH}:${offM} // LOCAL`);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-0.5 font-mono" aria-label="Visitor local time">
      <span className="text-[10px] tracking-[0.14em] uppercase text-[#9C9689]">{offsetStr}</span>
      <span className="text-sm md:text-base font-medium text-white tracking-[0.04em] tabular-nums">{timeStr}</span>
    </div>
  );
}

function Hero({ projects = [] }: { projects?: PortfolioProject[] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) scrollToElement(el);
  };

  return (
    <header
      id="hero-section"
      className="cq-container relative w-full h-[100svh] min-h-[760px] max-h-[1000px] overflow-hidden bg-black text-white contain-paint"
    >
      {/* Background Hero WebGL Cursor Canvas & Portrait Layer */}
      <HeroWebGLCanvas imageSrc="/hero.webp" containerId="hero-section" />

      {/* Hero Top Bar Navigation (Z-index 20) */}
      <nav
        className="absolute top-7 left-[3%] right-[3%] z-20 flex items-center justify-between pointer-events-auto"
        aria-label="Hero navigation"
      >
        <HeroClock />

        {/* Center Soundwave / Frequency Menu Trigger */}
        <button
          onClick={() => scrollToSection("about")}
          className="group flex flex-col items-center justify-center gap-1.5 py-2 px-3 text-white transition-colors hover:text-[#E3A832]"
        >
          <div className="flex items-end gap-[3px] h-3.5" aria-hidden="true">
            <span className="w-[3px] h-1 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-3" />
            <span className="w-[3px] h-2 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-3.5" />
            <span className="w-[3px] h-3.5 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-2" />
            <span className="w-[3px] h-1.5 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-2.5" />
            <span className="w-[3px] h-2.5 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-3.5" />
            <span className="w-[3px] h-2 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-1.5" />
            <span className="w-[3px] h-1 bg-white rounded-[1px] group-hover:bg-[#E3A832] transition-all group-hover:h-3" />
          </div>
          <span className="font-utility text-[11px] font-semibold tracking-[0.12em] uppercase text-[#A8A295] group-hover:text-[#E3A832] transition-colors">
            ENGINEER // ASIF
          </span>
        </button>

        {/* Let's Talk CTA (Right) */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="pill-btn text-sm md:text-base shadow-lg shadow-black/40"
          >
            Let’s talk ↗
          </a>
        </div>
      </nav>

      {/* Main Foreground Typography & Layout (Z-index 10) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Monogram Display Title Row (clamp scaling) */}
        <div className="absolute top-[135px] md:top-[150px] left-[3%] right-[3%] flex items-baseline justify-between gap-[3%] whitespace-nowrap select-none overflow-visible">
          {/* Display Name Left: Asraful */}
          <div
            className="font-display font-medium text-[clamp(36px,11cqw,180px)] leading-[0.727] tracking-[-0.06em] text-white flex shrink-0"
            aria-hidden="true"
          >
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "80ms" }}
            >
              A
            </span>
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "140ms" }}
            >
              s
            </span>
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "200ms" }}
            >
              r
            </span>
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "260ms" }}
            >
              a
            </span>
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "320ms" }}
            >
              f
            </span>
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "380ms" }}
            >
              u
            </span>
            <span
              className={`letter-span ${mounted ? "letter-animating" : ""}`}
              style={{ animationDelay: "440ms" }}
            >
              l
            </span>
          </div>

          {/* Accessible H1 Heading Right: Asif */}
          <h1 className="m-0 p-0 font-display text-[clamp(36px,11cqw,180px)] leading-[0.727] tracking-[-0.06em] text-white inline-flex items-baseline overflow-visible">
            <span className="sr-only">Asraful Asif — Full-Stack Developer</span>
            <span className="inline-flex items-baseline relative overflow-visible" aria-hidden="true">
              <span className="font-medium inline-flex">
                <span
                  className={`letter-span ${mounted ? "letter-animating" : ""}`}
                  style={{ animationDelay: "500ms" }}
                >
                  A
                </span>
                <span
                  className={`letter-span ${mounted ? "letter-animating" : ""}`}
                  style={{ animationDelay: "560ms" }}
                >
                  s
                </span>
                <span
                  className={`letter-span ${mounted ? "letter-animating" : ""}`}
                  style={{ animationDelay: "620ms" }}
                >
                  i
                </span>
                <span
                  className={`letter-span ${mounted ? "letter-animating" : ""}`}
                  style={{ animationDelay: "680ms" }}
                >
                  f
                </span>
              </span>
            </span>
          </h1>
        </div>

        {/* Subtitle Tier */}
        <div className="absolute top-[calc(135px+clamp(36px,11cqw,180px)*0.727+36px)] md:top-[calc(150px+clamp(36px,11cqw,180px)*0.727+36px)] left-[3%] right-[3%] flex items-center justify-between gap-4 font-utility text-[11px] md:text-[13px] font-semibold tracking-[0.1em] uppercase text-[#A8A295]">
          <div className="truncate">
            FULL-STACK DEVELOPER &amp; SOFTWARE ENGINEER
          </div>
          <div className="hidden sm:block text-[#9C9689] shrink-0 font-mono">
            [ PORTFOLIO // SELECTED WORK ]
          </div>
        </div>

        {/* Lower Hero Left Block */}
        <div className="absolute bottom-[210px] md:bottom-[250px] left-[3%] max-w-[460px] flex flex-col gap-2 font-utility text-sm md:text-base leading-[1.4] pointer-events-auto">
          <p className="text-white font-medium">
            • Web applications, distributed systems, full-stack architectures.
          </p>
          <p className="text-[#9C9689]">
            • Next.js, React, TypeScript, NestJS, PostgreSQL &amp; Cloud.
          </p>
          {/* Quick interactive links */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="/my_cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#2B2824] bg-[#171512]/80 text-xs font-mono text-white hover:border-[#E3A832] hover:text-[#E3A832] transition-all"
            >
              <FaFileDownload className="w-3 h-3 text-[#E3A832]" />
              CV / Resume
            </a>
            <a
              href="https://github.com/Asif259"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#2B2824] bg-[#171512]/80 text-xs font-mono text-white hover:border-[#E3A832] hover:text-[#E3A832] transition-all"
            >
              <FaGithub className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ashraful-asif"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-[#2B2824] bg-[#171512]/80 text-xs font-mono text-white hover:border-[#E3A832] hover:text-[#E3A832] transition-all"
            >
              <FaLinkedin className="w-3.5 h-3.5 text-[#E3A832]" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Contact-sheet strip: the roll, one frame per project; the featured one is circled */}
      {projects.length > 0 && (
        <nav
          aria-label="Projects"
          className="absolute bottom-0 inset-x-0 z-20 border-t border-[#2B2824] bg-black/85 px-[3%] pt-5 pb-3"
        >
          <ul className="flex gap-3 list-none m-0 p-0 overflow-hidden">
            {projects.slice(0, 8).map((p, i) => {
              const isSelect = p.id === (projects.find((x) => x.isFeatured) || projects[0]).id;
              return (
                <li key={p.id} className="flex-1 min-w-[118px]">
                  <Link
                    href={`/projects/${p.id}`}
                    className="frame group relative block"
                    aria-label={isSelect ? `${p.name} (featured)` : p.name}
                  >
                    <span className="relative block h-[96px] md:h-[132px] w-full overflow-hidden border border-[#2B2824] bg-[#171512]">
                      <Image
                        src={p.coverImage}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 118px, 12vw"
                        className={`object-cover object-top transition duration-500 ${isSelect ? "" : "grayscale group-hover:grayscale-0"}`}
                      />
                    </span>
                    <span className="frame-edge">
                      <span>▸ {String(i + 1).padStart(2, "0")}</span>
                      <span>{isSelect ? "SELECT" : `${String(i + 1).padStart(2, "0")}A`}</span>
                    </span>
                    {isSelect && (
                      <svg className="select-circle select-circle-sm" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
                        <path
                          pathLength={1}
                          d="M 12 54 C 6 16 62 5 106 7 C 154 9 197 20 195 54 C 193 90 142 97 98 95 C 50 93 8 88 5 58 C 3 38 20 20 42 13"
                        />
                      </svg>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
