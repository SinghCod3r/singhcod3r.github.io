"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { ProjectData } from "./ProjectCard";
import { GithubIcon } from "./Icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Projects shown as large cards. Everything else goes into the compact index
 * below. Edit this list to change what is featured.
 */
const FEATURED_SLUGS = [
  "system-config-printer",
  "printer-support-resolver",
  "floor-and-furnishings",
];

const ACCENT: Record<ProjectData["accent"], string> = {
  lime: "#d8ff58",
  violet: "#a786ff",
  coral: "#ff806d",
  cyan: "#7ff3da",
};

/** A "live" link that just points at the repo is not a live demo. */
function hasLiveDemo(p: ProjectData) {
  return Boolean(p.live) && p.live !== p.github;
}

function ProjectLinks({ project, size = "md" }: { project: ProjectData; size?: "sm" | "md" }) {
  const pill =
    size === "sm"
      ? "px-2.5 py-1 text-[11px]"
      : "px-3.5 py-1.5 text-xs";
  const base =
    "relative z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[#f0f0e9] transition-colors hover:border-white/40 hover:bg-white/10";

  return (
    <div className="flex items-center gap-2">
      {hasLiveDemo(project) && (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} live site`}
          className={`${base} ${pill}`}
        >
          Live <ExternalLink className="h-3 w-3" />
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} source code`}
        className={`${base} ${pill}`}
      >
        <GithubIcon className="h-3.5 w-3.5" /> Source
      </a>
    </div>
  );
}

function FeaturedCard({
  project,
  index,
  large,
}: {
  project: ProjectData;
  index: number;
  large: boolean;
}) {
  const accent = ACCENT[project.accent] ?? ACCENT.lime;
  const href = project.slug ? `/projects/${project.slug}/` : project.github;

  return (
    <article
      data-reveal
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-300 hover:border-white/25 ${
        large ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-black/40 ${
          large ? "h-56 sm:h-72 lg:h-auto lg:min-h-[22rem] lg:flex-1" : "h-44 sm:h-48 lg:h-44"
        }`}
      >
        <Image
          src={project.image}
          alt=""
          fill
          sizes={large ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-transparent" />
        <span
          className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[11px]"
          style={{ color: accent }}
        >
          {project.category}
        </span>
      </div>

      <div className={`flex flex-col ${large ? "p-6 sm:p-8 lg:flex-none" : "flex-1 p-5 sm:p-6"}`}>
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-[11px] text-[#989c99]">0{index + 1}</span>
          <span className="font-mono text-[11px] text-[#989c99]">{project.year}</span>
        </div>

        <h3
          className={`mt-2 font-display font-semibold tracking-tight text-[#f0f0e9] ${
            large ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-[#989c99] line-clamp-3">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
          <ul className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#f0f0e9]/80"
              >
                {tag}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} size="sm" />
        </div>
      </div>
    </article>
  );
}

function IndexRow({ project, number }: { project: ProjectData; number: number }) {
  const accent = ACCENT[project.accent] ?? ACCENT.lime;
  const href = project.slug ? `/projects/${project.slug}/` : project.github;

  return (
    <li
      data-reveal
      className="group relative grid grid-cols-[2rem_1fr] items-center gap-x-3 gap-y-3 border-t border-white/10 px-2 py-5 transition-colors last:border-b hover:bg-white/[0.03] sm:grid-cols-[2.5rem_1fr_auto] sm:px-4 lg:grid-cols-[2.5rem_1fr_9rem_auto]"
    >
      <span className="font-mono text-xs text-[#989c99]">{String(number).padStart(2, "0")}</span>

      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold tracking-tight text-[#f0f0e9] transition-colors sm:text-xl">
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-[color:var(--row-accent)]"
            style={{ ["--row-accent" as string]: accent }}
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-light leading-relaxed text-[#989c99] line-clamp-2">
          {project.tagline}
        </p>
        <p className="mt-2 font-mono text-[11px] text-[#989c99]/80 sm:hidden">
          {project.year} · {project.tags.slice(0, 3).join(" · ")}
        </p>
      </div>

      {/* Preview thumbnail: desktop only, revealed on hover */}
      <div className="relative hidden h-14 w-36 overflow-hidden rounded-lg border border-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
        <Image src={project.image} alt="" fill sizes="144px" className="object-cover" />
      </div>

      <div className="col-start-2 flex items-center gap-4 sm:col-start-auto">
        <span className="hidden font-mono text-[11px] text-[#989c99] sm:inline">{project.year}</span>
        <ProjectLinks project={project} size="sm" />
        <ArrowUpRight
          aria-hidden="true"
          className="hidden h-4 w-4 text-[#989c99] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f0f0e9] sm:block"
        />
      </div>
    </li>
  );
}

export default function ProjectsShowcase({ projects }: { projects: ProjectData[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

  const featured = FEATURED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is ProjectData => Boolean(p)
  );
  const featuredSlugs = new Set(featured.map((p) => p.slug));
  const rest = projects.filter((p) => !featuredSlugs.has(p.slug));

  useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-reveal]", { opacity: 0, y: 24 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power2.out", stagger: 0.08, overwrite: true }
          ),
      });
    }, rootRef);

    return () => ctx.revert();
  }, [projects]);

  return (
    <div ref={rootRef} className="w-full">
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12">
        {featured.map((project, i) => (
          <FeaturedCard key={project.slug ?? project.title} project={project} index={i} large={i === 0} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-14 sm:mt-20">
          <div className="mb-4 flex items-baseline justify-between px-2 sm:px-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#989c99]">
              More projects
            </h3>
            <span className="font-mono text-xs text-[#989c99]">{rest.length}</span>
          </div>
          <ul>
            {rest.map((project, i) => (
              <IndexRow
                key={project.slug ?? project.title}
                project={project}
                number={featured.length + i + 1}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
