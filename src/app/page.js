import Navbar from "@/components/Navbar.jsx";
import Hero from "@/components/Hero.jsx";
import TechStrip from "@/components/TechStrip.jsx";
import SelectedWork from "@/components/SelectedWork.jsx";
import About from "@/components/About.jsx";
import Experience from "@/components/Experience.jsx";
import Skills from "@/components/Skills.jsx";
import BuildStack from "@/components/BuildStack";
import WorkingOn from "@/components/WorkingOn";
import GitHubActivity from "@/components/GitHubActivity";
import Contact from "@/components/Contact.jsx";
import Footer from "@/components/Footer.jsx";
import { developerPresenceLinks, github } from "@/data/content.js";
import { getFeaturedProjects } from "@/lib/projects";
import { SITE_DESCRIPTION, siteUrl } from "@/lib/site";

// ISR: rebuilt at most hourly; admin edits trigger on-demand revalidation.
export const revalidate = 3600;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vikram Rai",
  jobTitle: "Junior Full-Stack Developer",
  description: SITE_DESCRIPTION,
  url: siteUrl,
  image: `${siteUrl}/portrait.jpg`,
  sameAs: [
    github.profileHref,
    ...developerPresenceLinks
      .map((link) => link.href)
      .filter((href) => /linkedin\.com/.test(href)),
  ],
};

export default async function HomePage() {
  const projects = await getFeaturedProjects();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-5 py-2.5 font-mono text-[13px] text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TechStrip />
        <SelectedWork projects={projects} />
        <About />
        <Experience />
        <Skills />
        <BuildStack />
        <WorkingOn />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
