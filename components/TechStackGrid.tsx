"use client";

import React, { useEffect, useRef } from "react";
import StackIcon from "tech-stack-icons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TechItem {
  name: string;
  iconName: string;
  category: "Languages & Systems" | "Web & Frameworks" | "Databases" | "Testing & QA" | "Workflow & Tooling";
  simpleDesc: string;
  brandColor: string;
  experience: string;
  /** Highlighted with the accent colour. */
  primary?: boolean;
}

const techItems: TechItem[] = [
  {
    name: "Python",
    primary: true,
    iconName: "python",
    category: "Languages & Systems",
    simpleDesc: "Building tools, system daemons, and interpreters",
    brandColor: "#3776AB",
    experience: "Primary Language",
  },
  {
    name: "GoLang",
    iconName: "go",
    category: "Languages & Systems",
    simpleDesc: "Fast network services and device discovery",
    brandColor: "#00ADD8",
    experience: "Systems & Daemons",
  },
  {
    name: "Java",
    iconName: "java",
    category: "Languages & Systems",
    simpleDesc: "Object-oriented programming and core algorithms",
    brandColor: "#ED8B00",
    experience: "Backend & Systems",
  },
  {
    name: "Next.js 15",
    primary: true,
    iconName: "nextjs2",
    category: "Web & Frameworks",
    simpleDesc: "Fast, modern web apps with server components",
    brandColor: "#ffffff",
    experience: "Full Stack Web",
  },
  {
    name: "React",
    iconName: "react",
    category: "Web & Frameworks",
    simpleDesc: "Interactive and smooth user interfaces",
    brandColor: "#61DAFB",
    experience: "Frontend UI",
  },
  {
    name: "Node.js",
    primary: true,
    iconName: "nodejs",
    category: "Web & Frameworks",
    simpleDesc: "Lightweight and fast backend REST APIs",
    brandColor: "#5FA04E",
    experience: "API Development",
  },
  {
    name: "Tailwind CSS",
    iconName: "tailwindcss",
    category: "Web & Frameworks",
    simpleDesc: "Clean, responsive, and customizable designs",
    brandColor: "#38BDF8",
    experience: "Styling & Motion",
  },
  {
    name: "MySQL",
    iconName: "mysql",
    category: "Databases",
    simpleDesc: "Organized tables and relational data storage",
    brandColor: "#4479A1",
    experience: "Relational DB",
  },
  {
    name: "SQL",
    iconName: "sql",
    category: "Databases",
    simpleDesc: "Writing clear queries to search and manage data",
    brandColor: "#336791",
    experience: "Data Queries",
  },
  {
    name: "MongoDB",
    iconName: "mongodb",
    category: "Databases",
    simpleDesc: "Flexible document database for modern web apps",
    brandColor: "#47A248",
    experience: "Document DB",
  },
  {
    name: "Pytest",
    iconName: "pytest",
    category: "Testing & QA",
    simpleDesc: "Automated tests to prevent bugs in Python code",
    brandColor: "#0A9EDC",
    experience: "Python Testing",
  },
  {
    name: "Jest",
    iconName: "jest",
    category: "Testing & QA",
    simpleDesc: "Fast unit tests for JavaScript and React components",
    brandColor: "#C21325",
    experience: "JavaScript Testing",
  },
  {
    name: "Playwright",
    iconName: "playwright",
    category: "Testing & QA",
    simpleDesc: "Testing full user journeys in real web browsers",
    brandColor: "#2EAD33",
    experience: "Browser Automation",
  },
  {
    name: "Cypress",
    iconName: "cypress",
    category: "Testing & QA",
    simpleDesc: "Visual testing to make sure web pages work properly",
    brandColor: "#69D3A7",
    experience: "E2E Testing",
  },
  {
    name: "Selenium",
    iconName: "selenium",
    category: "Testing & QA",
    simpleDesc: "Checking web apps across different browsers",
    brandColor: "#43B02A",
    experience: "Cross-Browser QA",
  },
  {
    name: "GitHub Projects",
    iconName: "github",
    category: "Workflow & Tooling",
    simpleDesc: "Managing code changes, code reviews, and releases",
    brandColor: "#f0f0e9",
    experience: "Git & Open Source",
  },
  {
    name: "Jira",
    iconName: "jira",
    category: "Workflow & Tooling",
    simpleDesc: "Planning sprints, tracking tasks, and fixing issues",
    brandColor: "#0052CC",
    experience: "Sprint Planning",
  },
];

const GROUPS: { category: TechItem["category"]; label: string }[] = [
  { category: "Languages & Systems", label: "Languages" },
  { category: "Web & Frameworks", label: "Web" },
  { category: "Databases", label: "Data" },
  { category: "Testing & QA", label: "Testing" },
  { category: "Workflow & Tooling", label: "Workflow" },
];

function Chip({ item }: { item: TechItem }) {
  return (
    <li
      className={`inline-flex items-center gap-2 rounded-full border py-1.5 pl-2 pr-3.5 text-sm transition-colors ${
        item.primary
          ? "border-[#d8ff58]/40 bg-[#d8ff58]/10 text-[#d8ff58]"
          : "border-white/10 bg-white/[0.03] text-[#f0f0e9] hover:border-white/30"
      }`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#f0f0e9] p-[3px]">
        {item.iconName === "sql" ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke={item.brandColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-full w-full"
            aria-hidden="true"
          >
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          </svg>
        ) : (
          <StackIcon name={item.iconName as any} className="h-full w-full object-contain" />
        )}
      </span>
      <span className="font-display font-medium">{item.name}</span>
    </li>
  );
}

export default function TechStackGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-reveal]", { opacity: 0, y: 16 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.07, overwrite: true }
          ),
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full">
      {GROUPS.map(({ category, label }) => {
        const items = techItems.filter((i) => i.category === category);
        return (
          <div
            key={category}
            data-reveal
            className="grid grid-cols-1 gap-3 border-t border-white/10 py-6 last:border-b sm:grid-cols-[11rem_1fr] sm:gap-8 sm:py-7"
          >
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#989c99]">
              {label}
              <span className="ml-2 text-[#989c99]/60">{items.length}</span>
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {items.map((item) => (
                <Chip key={item.name} item={item} />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
