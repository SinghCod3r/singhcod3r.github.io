"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TalkItem {
  id: string;
  number: string;
  badge: string;
  venue: string;
  title: string;
  description: string;
  meta: string;
  accent: string;
  href: string;
  external?: boolean;
  cta: string;
  highlights: string[];
}

const TALKS: TalkItem[] = [
  {
    id: "oosc-4",
    number: "01",
    badge: "Keynote Speaker",
    venue: "IIIT Allahabad",
    title: "AI Overload: Using AI Wisely in Pull Requests",
    description:
      "Delivered at OOSC 4.0. Shared practical ways developers can use AI assistants responsibly without flooding open-source projects with messy code.",
    meta: "Aug 2026",
    accent: "#ff806d",
    href: "https://www.youtube.com/watch?v=kZUEEeU0vt4&t=19800s",
    external: true,
    cta: "Watch Talk",
    highlights: ["OOSC 4.0 Keynote", "Maintainer Hygiene", "Responsible AI PRs"],
  },
  {
    id: "oosc-3",
    number: "02",
    badge: "Speaker & Award",
    venue: "IIT Kanpur",
    title: "Speaker at OOSC 3.0 & Hacktoberfest Winner",
    description:
      "Awarded Super Contributor by The Linux Foundation (LFC102) for fixing system bugs and improving printer tools across Linux distributions.",
    meta: "The Linux Foundation",
    accent: "#d8ff58",
    href: "#projects",
    external: false,
    cta: "Explore Linux Work",
    highlights: ["OOSC 3.0 Speaker", "Linux Foundation LFC102", "Upstream Fixes"],
  },
  {
    id: "medium-blog",
    number: "03",
    badge: "Technical Blog",
    venue: "5 Stories",
    title: "Engineering Notes on Medium",
    description:
      "Articles on autonomous AI agent containment, Linux desktop freezes, GSoC reflections, and upstream OpenPrinting contributions.",
    meta: "Read on /medium-blog",
    accent: "#a786ff",
    href: "/medium-blog",
    external: false,
    cta: "Read Stories",
    highlights: ["AI Agent Containment", "Linux Debugging", "GSoC Reflections"],
  },
];

function ActionLink({
  item,
  className,
  children,
}: {
  item: TalkItem;
  className?: string;
  children: React.ReactNode;
}) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

export default function TalksSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageContentRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number>(0);

  const activeItem = TALKS[activeIndex];

  // Scroll entrance reveal (desktop & mobile)
  useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-signal-reveal]", { opacity: 0, y: 20 });
      ScrollTrigger.batch("[data-signal-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              stagger: 0.08,
              overwrite: true,
            }
          ),
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Smooth stage transition when switching active item on desktop
  useEffect(() => {
    if (typeof window === "undefined" || !stageContentRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      stageContentRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", overwrite: true }
    );
  }, [activeIndex]);

  return (
    <div ref={rootRef} className="w-full">
      {/* =================================================================== */}
      {/* 1. DESKTOP / LAPTOP: ASYMMETRIC STAGE + INTERACTIVE INDEX           */}
      {/* =================================================================== */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-8 lg:gap-10 items-start">
        {/* Left: Sticky Stage Preview Card */}
        <div data-signal-reveal className="md:col-span-5 lg:col-span-5 md:sticky md:top-28">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 lg:p-8 min-h-[360px] flex flex-col justify-between transition-colors duration-500">
            {/* Ambient corner glow synced to active item accent */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeItem.accent }}
            />

            <div ref={stageContentRef} className="relative z-10 flex flex-col flex-1 justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6 font-mono text-xs">
                  <span
                    className="rounded-full border px-3 py-1 transition-colors duration-300"
                    style={{
                      color: activeItem.accent,
                      borderColor: `${activeItem.accent}45`,
                      backgroundColor: `${activeItem.accent}14`,
                    }}
                  >
                    {activeItem.badge}
                  </span>
                  <span className="text-[#989c99]">{activeItem.venue}</span>
                </div>

                <h3 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-[#f0f0e9] leading-snug">
                  {activeItem.title}
                </h3>

                <p className="mt-4 text-sm lg:text-[15px] font-light leading-relaxed text-[#989c99]">
                  {activeItem.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {activeItem.highlights.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 font-mono text-[11px] text-[#f0f0e9]/80"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#989c99]">{activeItem.meta}</span>
                <ActionLink
                  item={activeItem}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs font-medium text-[#f0f0e9] transition-all duration-200 hover:border-white/35 hover:bg-white/10"
                >
                  <span>{activeItem.cta}</span>
                  {activeItem.external ? (
                    <ArrowUpRight className="h-3.5 w-3.5" style={{ color: activeItem.accent }} />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" style={{ color: activeItem.accent }} />
                  )}
                </ActionLink>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Editorial Index Rows */}
        <ul className="md:col-span-7 lg:col-span-7">
          {TALKS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <li
                key={item.id}
                data-signal-reveal
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`group relative border-t border-white/10 last:border-b transition-colors duration-300 ${
                  isActive ? "bg-white/[0.035]" : "hover:bg-white/[0.02]"
                }`}
              >
                {/* Skipper-style animated active left indicator bar */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-4 bottom-4 w-[2px] rounded-full transition-all duration-300 origin-center"
                  style={{
                    backgroundColor: item.accent,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scaleY(1)" : "scaleY(0.25)",
                  }}
                />

                <div className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 px-4 py-6 lg:py-7">
                  <span
                    className="font-mono text-xs transition-colors duration-300"
                    style={{ color: isActive ? item.accent : "#989c99" }}
                  >
                    {item.number}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 mb-1.5 font-mono text-[11px]">
                      <span style={{ color: item.accent }}>{item.badge}</span>
                      <span className="text-[#989c99]/60">·</span>
                      <span className="text-[#989c99]">{item.venue}</span>
                    </div>

                    <h3 className="font-display text-lg lg:text-xl font-semibold tracking-tight text-[#f0f0e9]">
                      <ActionLink
                        item={item}
                        className="after:absolute after:inset-0 after:content-[''] focus:outline-none"
                      >
                        {item.title}
                      </ActionLink>
                    </h3>

                    <p className="mt-1.5 text-sm font-light text-[#989c99] line-clamp-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden lg:inline font-mono text-[11px] text-[#989c99]">
                      {item.meta}
                    </span>
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-white/30 group-hover:bg-white/10"
                      style={{ color: isActive ? item.accent : "#989c99" }}
                    >
                      {item.external ? (
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      )}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* =================================================================== */}
      {/* 2. MOBILE: COMPACT INTERACTIVE EDITORIAL ACCORDION                  */}
      {/* =================================================================== */}
      <ul data-signal-reveal className="md:hidden divide-y divide-white/10 border-y border-white/10">
        {TALKS.map((item, idx) => {
          const isOpen = mobileOpenIndex === idx;
          return (
            <li
              key={item.id}
              className={`relative transition-colors duration-300 ${
                isOpen ? "bg-white/[0.03]" : ""
              }`}
            >
              {/* Left accent indicator */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-3.5 bottom-3.5 w-[2px] rounded-full transition-all duration-300"
                style={{
                  backgroundColor: item.accent,
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? "scaleY(1)" : "scaleY(0.3)",
                }}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpenIndex(isOpen ? -1 : idx)}
                className="w-full text-left py-4 pl-3 pr-1 flex items-start justify-between gap-3"
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span
                    className="font-mono text-[11px] shrink-0 transition-colors duration-300"
                    style={{ color: isOpen ? item.accent : "#989c99" }}
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px] mb-1">
                      <span style={{ color: item.accent }}>{item.badge}</span>
                      <span className="text-[#989c99]/60">·</span>
                      <span className="text-[#989c99] truncate">{item.venue}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-[#f0f0e9] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="mt-1 shrink-0 flex h-6 w-6 items-center justify-center rounded-full border border-white/10 text-xs font-mono transition-transform duration-300"
                  style={{
                    color: isOpen ? item.accent : "#989c99",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>

              {/* Smooth CSS grid-rows accordion body */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pl-8 pr-2 pb-4 pt-0.5 space-y-3">
                    <p className="text-xs font-light leading-relaxed text-[#989c99]">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-[#f0f0e9]/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-[11px] text-[#989c99]">{item.meta}</span>
                      <ActionLink
                        item={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] font-medium text-[#f0f0e9] active:scale-95 transition-transform"
                      >
                        <span>{item.cta}</span>
                        {item.external ? (
                          <ArrowUpRight className="h-3 w-3" style={{ color: item.accent }} />
                        ) : (
                          <ArrowRight className="h-3 w-3" style={{ color: item.accent }} />
                        )}
                      </ActionLink>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
