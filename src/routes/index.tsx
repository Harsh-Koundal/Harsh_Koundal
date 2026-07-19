import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Stats } from "@/components/portfolio/Stats";
import { Projects } from "@/components/portfolio/Projects";
import { BackendSystems } from "@/components/portfolio/BackendSystems";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Achievements } from "@/components/portfolio/Achievements";
import { Activity } from "@/components/portfolio/Activity";
import { Contact } from "@/components/portfolio/Contact";
import { buildOgImageUrl, getSiteOrigin } from "@/lib/site-origin";

const TITLE = "Harsh Koundal — Backend-Focused Full Stack Engineer";
const DESCRIPTION =
  "Backend-focused Full Stack Engineer shipping production systems. Node.js, TypeScript, PostgreSQL, Redis, Docker, AWS. 30+ REST APIs in production, 72% latency wins, 100% uptime.";

export const Route = createFileRoute("/")({
  component: Index,
  loader: () => ({ origin: getSiteOrigin() }),
  head: ({ loaderData }) => {
    const origin = loaderData?.origin ?? "";
    const ogImage = buildOgImageUrl(origin, "home");
    return {
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${origin}/` },
      { property: "og:site_name", content: "Harsh Koundal" },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: TITLE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: ogImage },
      { name: "keywords", content: "Harsh Koundal, backend engineer, full stack engineer, Node.js, TypeScript, PostgreSQL, Redis, Docker, AWS, portfolio, software engineer India" },
    ],
    links: [{ rel: "canonical", href: `${origin}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Harsh Koundal",
          jobTitle: "Backend-Focused Full Stack Engineer",
          email: "mailto:aharsh3039@gmail.com",
          telephone: "+91-9736054697",
          url: "/",
          sameAs: [
            "https://github.com/Harsh-Koundal",
            "https://www.linkedin.com/in/harsh-koundal/",
            "https://leetcode.com/u/Harsh_Koundal/",
          ],
          knowsAbout: [
            "Node.js",
            "TypeScript",
            "PostgreSQL",
            "MongoDB",
            "Redis",
            "Docker",
            "AWS",
            "System Design",
            "REST API Design",
          ],
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Himachal Pradesh University",
          },
        }),
      },
    ],
    };
  },
});

function Index() {
  return (
    <main className="grain-overlay relative min-h-screen bg-background text-foreground">
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <Stats />
      <Projects />
      <BackendSystems />
      <Experience />
      <Skills />
      <Achievements />
      <Activity />
      <Contact />
    </main>
  );
}
