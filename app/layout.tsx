import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#07080a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://singhcod3r.github.io"),
  title: {
    default: "Ayush Singh (SinghCod3r) — Open Source & Linux Systems Engineer",
    template: "%s | Ayush Singh (SinghCod3r)",
  },
  description:
    "Official site of Er. Ayush Singh (SinghCod3r) — Linux systems engineer, OpenPrinting & The Linux Foundation contributor, GSoC alumnus, and full-stack developer from SRMCEM, Lucknow. Explore Projects, Engineering Blog, and Medium stories.",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/medium-blog/rss.xml",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "njBiYD1R5mTuY_37h2XR498birTtkrHu1GFUzc71LZ8",
    other: {
      "msvalidate.01": "5B421CE2BB30697AF2642AA61F17F7A9",
    },
  },
  keywords: [
    "Ayush Singh",
    "ayush singh",
    "Er. Ayush Singh",
    "er. ayush singh",
    "SinghCod3r",
    "singhcod3r",
    "Ayush Singh Open Source",
    "Ayush Singh SRMCEM",
    "Ayush Singh Ramswaroop",
    "SRMCEM Lucknow",
    "Shri Ramswaroop Memorial College of Engineering and Management",
    "Linux Systems Engineer",
    "OpenPrinting",
    "The Linux Foundation",
    "CUPS",
    "Google Summer of Code",
    "GSoC 2024",
    "Python Developer",
    "Printer Support Resolver",
    "Ezy Scripting Language",
    "AuraAI",
    "Full Stack Web Developer",
    "Next.js Developer",
  ],
  authors: [{ name: "Ayush Singh", url: "https://github.com/SinghCod3r" }],
  creator: "Ayush Singh (SinghCod3r)",
  publisher: "Ayush Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://singhcod3r.github.io",
    siteName: "Ayush Singh · SinghCod3r",
    title: "Ayush Singh (SinghCod3r) — Open Source & Linux Systems Engineer",
    description:
      "Official site of Er. Ayush Singh (SinghCod3r). Open-source maintainer at The Linux Foundation / OpenPrinting, Python systems builder, and full-stack developer from SRMCEM, Lucknow.",
    images: [
      {
        url: "https://singhcod3r.github.io/hero_collage_desktop.webp",
        width: 1200,
        height: 630,
        alt: "Ayush Singh (SinghCod3r) Portfolio and Engineering Work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@SinghCod3r",
    creator: "@SinghCod3r",
    title: "Ayush Singh (SinghCod3r) — Linux Systems Engineer & Full-Stack Developer",
    description:
      "Open source maintainer (The Linux Foundation / OpenPrinting), Python systems builder, and full-stack developer.",
    images: ["https://singhcod3r.github.io/hero_collage_desktop.webp"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://singhcod3r.github.io/#person",
      name: "Ayush Singh",
      honorificPrefix: "Er.",
      alternateName: [
        "SinghCod3r",
        "singhcod3r",
        "Er. Ayush Singh",
        "er. ayush singh",
        "ayush singh",
        "Ayush Singh Open Source",
        "Ayush Singh SRMCEM",
        "Ayush Singh Ramswaroop",
      ],
      url: "https://singhcod3r.github.io",
      image: {
        "@type": "ImageObject",
        url: "https://singhcod3r.github.io/my_image.webp",
        width: 800,
        height: 800,
      },
      jobTitle: "Open Source Engineer & Full-Stack Developer",
      description:
        "Er. Ayush Singh (SinghCod3r) is an open-source contributor at The Linux Foundation / OpenPrinting, GSoC alumnus, and software engineer from SRMCEM (Shri Ramswaroop Memorial College of Engineering and Management), Lucknow.",
      homeLocation: {
        "@type": "Place",
        name: "Lucknow, Uttar Pradesh, India",
      },
      worksFor: {
        "@type": "Organization",
        name: "OpenPrinting / The Linux Foundation",
        url: "https://openprinting.github.io",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Shri Ramswaroop Memorial College of Engineering and Management",
          alternateName: ["SRMCEM", "SRMCEM Lucknow", "Ramswaroop"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lucknow",
            addressRegion: "UP",
            addressCountry: "IN",
          },
        },
        {
          "@type": "EducationalOrganization",
          name: "Google Summer of Code (GSoC)",
          url: "https://summerofcode.withgoogle.com",
        },
      ],
      sameAs: [
        "https://github.com/SinghCod3r",
        "https://singhcod3r.medium.com/",
        "https://www.linkedin.com/in/singhcod3r/",
        "https://x.com/SinghCod3r",
      ],
      knowsAbout: [
        "Open Source Software",
        "Linux Systems Programming",
        "OpenPrinting Architecture",
        "CUPS (Common UNIX Printing System)",
        "Python Developer Tooling",
        "Compiler & Interpreter Design",
        "Full-stack Web Development",
        "Next.js & React",
        "TypeScript",
        "AI Agent Containment & Security",
      ],
      knowsLanguage: ["en", "hi"],
      mainEntityOfPage: "https://singhcod3r.github.io",
    },
    {
      "@type": "WebSite",
      "@id": "https://singhcod3r.github.io/#website",
      url: "https://singhcod3r.github.io",
      name: "Ayush Singh",
      alternateName: ["SinghCod3r", "Ayush Singh — SinghCod3r", "Er. Ayush Singh"],
      description:
        "Official portfolio, projects, and technical blog of Er. Ayush Singh (SinghCod3r).",
      publisher: {
        "@id": "https://singhcod3r.github.io/#person",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://singhcod3r.github.io/#profilepage",
      url: "https://singhcod3r.github.io",
      name: "Ayush Singh (SinghCod3r) — Open Source & Systems Engineer",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://singhcod3r.github.io/hero_collage_desktop.webp",
        width: 1200,
        height: 630,
      },
      mainEntity: {
        "@id": "https://singhcod3r.github.io/#person",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://singhcod3r.github.io/#sitenav",
      name: "Primary Navigation",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "Projects",
          description: "Open-source systems, Linux printing tools, compilers, and web apps.",
          url: "https://singhcod3r.github.io/projects/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "Blog",
          description: "Technical engineering blog and GSoC dispatches.",
          url: "https://singhcod3r.github.io/blog/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Medium",
          description: "Engineering notes and stories from Medium.",
          url: "https://singhcod3r.github.io/medium-blog/",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta name="google-site-verification" content="njBiYD1R5mTuY_37h2XR498birTtkrHu1GFUzc71LZ8" />
        <meta name="msvalidate.01" content="5B421CE2BB30697AF2642AA61F17F7A9" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="antialiased selection:bg-[#d8ff58] selection:text-[#07080a] bg-[#07080a] text-[#f0f0e9]">
        {children}
      </body>
    </html>
  );
}
