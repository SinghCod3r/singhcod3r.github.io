"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EMAIL = "ayushsinghceee@gmail.com";

const ACTION_ROWS = [
  {
    number: "01",
    label: "Resume",
    detail: "Ayush_Singh_Resume.pdf",
    href: "/Ayush_Singh.pdf",
    download: "Ayush_Singh_Resume.pdf",
    accent: "#a786ff",
    isDownload: true,
  },
  {
    number: "02",
    label: "GitHub",
    detail: "@SinghCod3r",
    href: "https://github.com/SinghCod3r",
    accent: "#f0f0e9",
  },
  {
    number: "03",
    label: "LinkedIn",
    detail: "in/singhcod3r",
    href: "https://linkedin.com/in/singhcod3r",
    accent: "#7ff3da",
  },
  {
    number: "04",
    label: "Medium",
    detail: "Engineering Notes",
    href: "https://singhcod3r.medium.com/",
    accent: "#ff806d",
  },
];

export default function ContactCard() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-contact-reveal]", { opacity: 0, y: 20 });
      ScrollTrigger.batch("[data-contact-reveal]", {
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

  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);

    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#d8ff58", "#a786ff", "#7ff3da"],
      });
    } catch {
      // Ignore if canvas-confetti is unsupported
    }

    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div ref={rootRef} className="w-full">
      {/* Top: Status Pill + Monumental Editorial Headline */}
      <div data-contact-reveal className="pb-8 sm:pb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#d8ff58]/30 bg-[#d8ff58]/10 px-3 py-1 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#d8ff58] mb-5 sm:mb-6">
          <span className="h-2 w-2 rounded-full bg-[#d8ff58] animate-pulse" />
          Open for New Roles &amp; Projects
        </div>

        <h3 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#f0f0e9] leading-[1.04]">
          Let&apos;s build something{" "}
          <span className="font-serif italic text-[#d8ff58] block sm:inline">
            great together.
          </span>
        </h3>
      </div>

      {/* Bottom Split: Direct Email on Left, Clean Index Rows on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 sm:pt-10 border-t border-white/10">
        {/* Left: Pitch + Direct Email & Copy */}
        <div data-contact-reveal className="lg:col-span-6 flex flex-col justify-between gap-6">
          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-[#989c99]">
            Whether you have an exciting engineering role, want to collaborate on open-source software, or just want to say hi—my inbox is always open.
          </p>

          <div className="flex flex-col items-start gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 font-display text-xl sm:text-2xl lg:text-[1.65rem] font-medium tracking-tight text-[#f0f0e9] transition-colors hover:text-[#d8ff58] break-all"
            >
              <span>{EMAIL}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#989c99] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d8ff58]" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-medium transition-all duration-200 active:scale-95 cursor-pointer ${
                copied
                  ? "border-[#d8ff58] bg-[#d8ff58] text-[#0c0d0e] font-semibold"
                  : "border-white/15 bg-white/[0.04] text-[#f0f0e9] hover:border-white/35 hover:bg-white/10"
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#d8ff58]" />
                  <span>Copy email address</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Clean 01–04 Editorial Index */}
        <ul data-contact-reveal className="lg:col-span-6 divide-y divide-white/10 border-b border-white/10 lg:border-t-0 border-t">
          {ACTION_ROWS.map((row) => (
            <li key={row.number}>
              <a
                href={row.href}
                download={row.download}
                target={row.isDownload ? undefined : "_blank"}
                rel={row.isDownload ? undefined : "noreferrer"}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5 px-1 sm:px-2 transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span
                    className="font-mono text-xs text-[#989c99] transition-colors"
                    style={{ color: undefined }}
                  >
                    {row.number}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#f0f0e9] transition-colors group-hover:text-white">
                    {row.label}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs text-[#989c99] hidden sm:inline">
                    {row.detail}
                  </span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#989c99] transition-all duration-200 group-hover:border-white/30 group-hover:text-white"
                  >
                    {row.isDownload ? (
                      <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" style={{ color: row.accent }} />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: row.accent }} />
                    )}
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
