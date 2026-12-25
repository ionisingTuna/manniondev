import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  AtSign,
  BookOpen,
  Code2,
  Github,
  Globe,
  GraduationCap,
  Languages,
  Linkedin,
  Moon,
  Palette,
  Server,
  Shuffle,
  Sun,
  Wrench,
} from "lucide-react";
import { FiveWords, JobFeeds, WindClip, work, type WorkKey } from "../lib/portfolio-work";
import githubActivity from "../lib/github-activity.json";
import { rollingGithubActivity } from "../lib/rolling-github-activity";
import {
  publicCommitSearchLink,
  readPublicCommits,
  type PublicCommits,
} from "../lib/public-github-commits";

// Projects shown on the page, by key. Hidden projects stay in the repo with
// all their copy and art; add a key back to this list to restore its card.
const VISIBLE_PROJECTS: ReadonlySet<string> = new Set([
  "zero-fluency",
  "spaeti-way",
  "the-wind-keeps-score",
  "jobs-of-now",
  "yapcloak",
  "soup-notes",
  "wing-bar",
  "my-ledger",
  "typenado",
]);

const PROJECT_FILTERS = ["All", "Learn & share", "Tools", "Berlin", "Games"] as const;
type ProjectFilter = (typeof PROJECT_FILTERS)[number];

const PROJECT_INDEX = [
  { key: "zero-fluency", name: "Zero Fluency", filter: "Learn & share" },
  { key: "spaeti-way", name: "Späti Way", filter: "Berlin" },
  { key: "the-wind-keeps-score", name: "The Wind Keeps Score", filter: "Games" },
  { key: "my-ledger", name: "My Ledger", filter: "Tools" },
  { key: "jobs-of-now", name: "Jobs Of Now", filter: "Tools" },
  { key: "yapcloak", name: "YapCloak", filter: "Learn & share" },
  { key: "soup-notes", name: "Soup Notes", filter: "Tools" },
  { key: "wing-bar", name: "Wing Bar", filter: "Tools" },
  { key: "typenado", name: "TypeNado", filter: "Tools" },
  { key: "number-buddy", name: "Number Buddy", filter: "Tools" },
  { key: "knowyou", name: "KnowYou", filter: "Learn & share" },
  { key: "wanderwort", name: "Wanderwort", filter: "Berlin" },
  { key: "binary-blitz", name: "Binary Blitz", filter: "Learn & share" },
  { key: "mind-of-now", name: "Mind Of Now", filter: "Tools" },
  { key: "tuna-pomo", name: "Tuna Pomo", filter: "Tools" },
] as const satisfies ReadonlyArray<{
  key: string;
  name: string;
  filter: Exclude<ProjectFilter, "All">;
}>;
type ProjectSummary = (typeof PROJECT_INDEX)[number];
const FEATURED_WORK: ReadonlySet<string> = new Set(["zero-fluency", "spaeti-way", "the-wind-keeps-score"]);
const MORE_WORK_COUNT = PROJECT_INDEX.filter(
  ({ key }) => VISIBLE_PROJECTS.has(key) && !FEATURED_WORK.has(key),
).length;

function WorkCardDetails({ project }: { project: WorkKey }) {
  return <div className="work-card-details">
    <p><strong>My role:</strong> {work[project].contribution}</p>
    <p><strong>Proof:</strong> {work[project].proof}</p>
    <Link to="/work/$project" params={{ project }}>{project === "zero-fluency" ? "Read case study" : "Project page"} <ArrowUpRight size={13} aria-hidden="true" /></Link>
  </div>;
}

export const Route = createFileRoute("/")({
  loader: () => new Date().toISOString().slice(0, 10),
  head: () => ({
    meta: [
      { title: "Bren Mannion - Full-Stack Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Bren Mannion, a full-stack software engineer in Berlin. Founder of Zero Fluency, a live language-learning app. React, TypeScript, Python.",
      },
      {
        property: "og:title",
        content: "Bren Mannion - Full-Stack Software Engineer",
      },
      {
        property: "og:description",
        content:
          "Full-stack software engineer in Berlin. Founder of Zero Fluency. React, TypeScript, Python. Available for work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const PROJECT_SHOTS = {
  "the-wind-keeps-score": {
    fallback: "/assets/card-wind-800.webp",
    sources: "/assets/card-wind-400.webp 400w, /assets/card-wind-800.webp 800w",
  },
  "soup-notes": {
    fallback: "/assets/card-soup-notes-800-e8b2c1a5da.webp",
    sources: "/assets/card-soup-notes-400-eafd155840.webp 400w, /assets/card-soup-notes-800-e8b2c1a5da.webp 800w",
  },
  "typenado": {
    fallback: "/assets/card-typenado-800-f493ce3ad9.webp",
    sources: "/assets/card-typenado-400-9e310a822d.webp 400w, /assets/card-typenado-800-f493ce3ad9.webp 800w",
  },
  "zero-fluency": {
    fallback: "/assets/card-zero-fluency-800-3dfa809b8c.webp",
    sources: "/assets/card-zero-fluency-400-61bcaa9f8a.webp 400w, /assets/card-zero-fluency-800-3dfa809b8c.webp 800w, /assets/card-zero-fluency-1440-5dd9bd5d34.webp 1440w",
  },
  "yapcloak": {
    fallback: "/assets/card-yapcloak-800-f0118b2c4c.webp",
    sources: "/assets/card-yapcloak-400-e5d9d18170.webp 400w, /assets/card-yapcloak-800-f0118b2c4c.webp 800w",
  },
  "jobs-of-now": {
    fallback: "/assets/card-jobs-of-now-800-aecc76ec35.webp",
    sources: "/assets/card-jobs-of-now-400-32828d113b.webp 400w, /assets/card-jobs-of-now-800-aecc76ec35.webp 800w",
  },
  "my-ledger": {
    fallback: "/assets/card-my-ledger-800-6206cb898b.webp",
    sources: "/assets/card-my-ledger-400-9a89ac16d7.webp 400w, /assets/card-my-ledger-800-6206cb898b.webp 800w",
  },
} as const;

function ProjectShot({
  project,
  featured = false,
}: {
  project: keyof typeof PROJECT_SHOTS;
  featured?: boolean;
}) {
  const { fallback, sources } = PROJECT_SHOTS[project];
  return (
    <img
      src={fallback}
      srcSet={sources}
      sizes={
        featured
          ? "(min-width: 1200px) 686px, (min-width: 740px) 57vw, 92vw"
          : "(min-width: 1200px) 356px, (min-width: 840px) 30vw, (min-width: 520px) 46vw, 92vw"
      }
      width={900}
      height={400}
      loading="lazy"
      decoding="async"
      alt=""
    />
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const choice = document.documentElement.dataset["theme"];
      setDark(choice ? choice === "dark" : system.matches);
    };
    sync();
    system.addEventListener("change", sync);
    return () => system.removeEventListener("change", sync);
  }, []);

  function toggleTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset["theme"] = theme;
    setDark(!dark);
    try {
      localStorage.setItem("mannion-theme", theme);
    } catch {
      // The button still works for this page when storage is blocked.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}>
      {dark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
      <span>{dark ? "Light mode" : "Dark mode"}</span>
    </button>
  );
}

function Index() {
  const asOf = Route.useLoaderData();
  const [expanded, setExpanded] = useState(false);
  const [fed, setFed] = useState(0);
  const [paused, setPaused] = useState(false);
  const tank = { fed, paused, feed: () => setFed((n) => n + 1), toggle: () => setPaused((v) => !v) };
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [pick, setPick] = useState<ProjectSummary | null>(null);
  const projects = PROJECT_INDEX.filter(
    (project) =>
      VISIBLE_PROJECTS.has(project.key) && (filter === "All" ? expanded || FEATURED_WORK.has(project.key) : project.filter === filter),
  );
  const shown = new Set<string>(projects.map((project) => project.key));

  function changeFilter(next: ProjectFilter) {
    if (next === filter) return;
    setFilter(next);
    setPick(null);
  }

  function pickProject() {
    const options = projects.filter((project) => project.key !== pick?.key);
    const next = options[Math.floor(Math.random() * options.length)];
    if (next) setPick(next);
  }

  return (
    <div className="portfolio" id="home">
      <a className="skip-work" href="#intro">
        Skip to content
      </a>
      <ScrollFish />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Bren Mannion, back to top">
          <svg className="wordmark-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <path
              fill="currentColor"
              d="M7 7h7a5 5 0 0 1 4 8 5.5 5.5 0 0 1-4 10H7zm4 4v3h3a1.5 1.5 0 0 0 0-3zm0 7v3h3.5a1.5 1.5 0 0 0 0-3z"
            />
            <circle cx="24" cy="23" r="2" />
          </svg>
          Bren Mannion
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </header>
      <main>
        <section className="intro-section" id="intro" aria-labelledby="intro-title" tabIndex={-1}>
          <div className="intro-copy">
            <p className="work-kicker">
              <span aria-hidden="true" /> Software portfolio
            </p>
            <h1 id="intro-title">Hey, I'm Bren.</h1>
            <p className="intro-role">Full-stack software engineer based in Berlin.</p>
            <p className="intro-description">
              I founded Zero Fluency, a language-learning app that turns common words into
              five-word practice rounds. I also make smaller tools for finding a job or a Späti in Berlin.
            </p>
            <div className="intro-actions">
              <a className="intro-primary" href="#work">
                See my work <span aria-hidden="true">↓</span>
              </a>
              <a className="intro-secondary" href="#contact">
                Get in touch
              </a>
            </div>
            <a
              className="lighthouse-badge"
              href="https://pagespeed.web.dev/analysis/https-mannion-dev/1lssi05dnhw3xejoxhzbbg?form_factor=mobile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lighthouse 100/100 in four categories on mobile and desktop. View the Dec 17, 2026 audit (opens in a new tab)."
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 21h10l-2-12H9L7 21ZM8 9h8l-4-5-4 5Zm2 5h4M3 5l2 1m-2 5 2-1m16-5-2 1m2 5-2-1" />
              </svg>
              <span>Lighthouse <strong>100/100</strong></span>
              <span className="lighthouse-audit-date">
                <time dateTime="2026-12-17">Dec 17, 2026</time>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          </div>
          <div className="tuna-placement-desktop"><TunaTank {...tank} /></div>
        </section>
        <section className="work-section" id="work" aria-labelledby="work-title" tabIndex={-1}>
          <h2 id="work-title" className="work-title">
            Selected work
          </h2>
          <div className="project-explorer">
            <div className="project-filters" role="group" aria-label="Filter projects by interest">
              {PROJECT_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === filter}
                  onClick={() => changeFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="explorer-actions">
              {filter === "All" && MORE_WORK_COUNT > 0 && <button className="project-shuffle more-work-button" type="button" aria-expanded={expanded} aria-controls="portfolio-projects" onClick={() => { setExpanded((v) => !v); setPick(null); }}>{expanded ? "Show featured work only" : `More work (${MORE_WORK_COUNT})`}</button>}
              {projects.length > 1 && (
                <button className="project-shuffle" type="button" onClick={pickProject}>
                  <Shuffle size={16} aria-hidden="true" />
                  {pick ? "Pick another" : "Surprise me"}
                </button>
              )}
              <p className="project-count" role="status" aria-atomic="true">
                {projects.length} {projects.length === 1 ? "project" : "projects"}
              </p>
              {pick && (
                <p className="project-pick">
                  <span aria-hidden="true">↳</span> Your pick:{" "}
                  <a href={`#project-${pick.key}`}>
                    {pick.name} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </p>
              )}
              <span className="sr-only" role="status" aria-atomic="true">
                {pick ? `Project picked: ${pick.name}. Follow the link to see its card.` : ""}
              </span>
            </div>
          </div>
          <div className="project-grid" id="portfolio-projects" data-curated={filter === "All" && !expanded}>
            {shown.has("zero-fluency") && (
              <article
                id="project-zero-fluency"
                tabIndex={-1}
                className="project-card project-card-featured"
              >
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="zero-fluency" featured />
                </div>
                <div className="project-info">
                  <p className="project-label">Featured project · Founder & engineer</p>
                  <h3>Zero Fluency</h3>
                  <p>
                    The language-learning app I founded and run solo: product, growth and retention.
                    Learn German, French, Spanish or Irish with frequency-ranked vocabulary, spaced
                    repetition and pronunciation audio. Built with React, TypeScript and Supabase.
                  </p>
                  <WorkCardDetails project="zero-fluency" />
                  <FiveWords />
                  <a href="https://zerofluency.com" target="_blank" rel="noopener noreferrer">
                    Open Zero Fluency <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            <div className="tuna-placement-mobile"><TunaTank {...tank} /></div>
            {shown.has("spaeti-way") && (
              <article id="project-spaeti-way" tabIndex={-1} className="project-card">
                <div className="project-art project-art-phone">
                  <img src="/assets/spaeti-compass-phone.webp" width="390" height="844" loading="lazy" decoding="async" alt="Späti Way phone view with its compass pointing at a Berlin corner shop" />
                </div>
                <div className="project-info">
                  <p className="project-label">Berlin · Compass</p>
                  <h3>Späti Way</h3>
                  <p>
                    A pocket compass for Berlin's late-night corner shops. Follow the arrow to the
                    nearest Späti, or pick a neighbourhood without using GPS.
                  </p>
                  <WorkCardDetails project="spaeti-way" />
                  <a
                    href="https://spaeti-way.bman3210.workers.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Späti Way <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}

            {shown.has("the-wind-keeps-score") && (
              <article id="project-the-wind-keeps-score" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="the-wind-keeps-score" />
                </div>
                <div className="project-info">
                  <p className="project-label">Browser survival game</p>
                  <h3>The Wind Keeps Score</h3>
                  <p>
                    Explore a woodland, gather supplies, and craft tools before nightfall. Play solo
                    on desktop or mobile.
                  </p>
                  <WorkCardDetails project="the-wind-keeps-score" />
                  <WindClip />
                  <a href="https://wind.mannion.dev/" target="_blank" rel="noopener noreferrer">
                    Play The Wind Keeps Score <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}

            {shown.has("yapcloak") && (
              <article id="project-yapcloak" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="yapcloak" />
                </div>
                <div className="project-info">
                  <p className="project-label">Anonymous Q&A</p>
                  <h3>YapCloak</h3>
                  <p>Create a room for anonymous questions, with real-time votes and reactions.</p>
                  <a href="https://yapcloak.xyz" target="_blank" rel="noopener noreferrer">
                    yapcloak.xyz <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("number-buddy") && (
              <article id="project-number-buddy" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-number-buddy.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Calculator</p>
                  <h3>Number Buddy</h3>
                  <p>
                    A keyboard-friendly calculator built with React, TanStack Start and Tailwind
                    CSS.
                  </p>
                  <a
                    href="https://number-buddy-46.lovable.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Number Buddy <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("knowyou") && (
              <article id="project-knowyou" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-knowyou.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Quiz maker</p>
                  <h3>KnowYou</h3>
                  <p>
                    Make a quiz for friends and see how well they know you. Runs entirely in the
                    browser.
                  </p>
                  <a
                    href="https://know-your-mates.lovable.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open KnowYou <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("jobs-of-now") && (
              <article id="project-jobs-of-now" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="jobs-of-now" />
                </div>
                <div className="project-info">
                  <p className="project-label">Job search</p>
                  <h3>Jobs Of Now</h3>
                  <p>
                    One search page over 24 free public job sources, with sector and source
                    filtering, match scoring and a local-first application tracker. Your progress
                    stays on your device.
                  </p>
                  <JobFeeds />
                  <Link to="/work/$project" params={{ project: "jobs-of-now" }}>Project page <ArrowUpRight size={13} aria-hidden="true" /></Link>
                  <a href="https://jobsofnow.space/" target="_blank" rel="noopener noreferrer">
                    jobsofnow.space <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("typenado") && (
              <article id="project-typenado" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="typenado" />
                </div>
                <div className="project-info">
                  <p className="project-label">Typing test</p>
                  <h3>TypeNado</h3>
                  <p>
                    A minimalist one-minute typing test. Type a stream of words and get your speed
                    in words per minute and your accuracy.
                  </p>
                  <a href="https://typenado.lovable.app" target="_blank" rel="noopener noreferrer">
                    Open TypeNado <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            )}

            {shown.has("my-ledger") && (
              <article id="project-my-ledger" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="my-ledger" />
                </div>
                <div className="project-info">
                  <p className="project-label">Personal finance</p>
                  <h3>My Ledger</h3>
                  <p>Track income and expenses in euros, with entries saved in the browser.</p>
                  <a
                    href="https://tidy-tally-trail.lovable.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open My Ledger <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("soup-notes") && (
              <article id="project-soup-notes" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <ProjectShot project="soup-notes" />
                </div>
                <div className="project-info">
                  <p className="project-label">Local-first notes</p>
                  <h3>Soup Notes</h3>
                  <p>
                    One note, one line per fact or to-do. Typo-tolerant search, tags, encrypted
                    export and device-to-device sync, with no sign-in and no server database.
                  </p>
                  <a
                    href="https://github.com/ionisingTuna/Soup-Notes"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("wing-bar") && (
              <article id="project-wing-bar" tabIndex={-1} className="project-card">
                <div className="project-art wing-art" aria-hidden="true">
                  <div className="wing-art-face">
                    <span>LEFT</span>
                    <div className="wing-art-bar">
                      <i />
                    </div>
                    <span>RIGHT</span>
                  </div>
                </div>
                <div className="project-info">
                  <p className="project-label">Chrome extension</p>
                  <h3>Wing Bar</h3>
                  <p>
                    Shows a rough left to right reading of the political positions expressed in a
                    page's main text, scored locally in your browser. No uploads, no tracking, no
                    account.
                  </p>
                  <a
                    href="https://github.com/ionisingTuna/Wing-Bar"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}


            {shown.has("wanderwort") && (
              <article id="project-wanderwort" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-wanderwort.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Walking demo</p>
                  <h3>Wanderwort</h3>
                  <p>
                    Explore sample walks in Berlin, with a short story and German words to learn
                    along the way.
                  </p>
                  <a
                    href="https://wonderwalk-wordtrail.lovable.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Wanderwort <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("binary-blitz") && (
              <article id="project-binary-blitz" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-binary-blitz.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Quiz game</p>
                  <h3>Binary Blitz</h3>
                  <p>
                    Practise converting between binary and decimal in ten-question rounds, with
                    streaks and levels.
                  </p>
                  <a
                    href="https://binary-blitz.pages.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Binary Blitz <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {shown.has("mind-of-now") && (
              <article id="project-mind-of-now" tabIndex={-1} className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-mind-of-now.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Task manager</p>
                  <h3>Mind Of Now</h3>
                  <p>
                    Organise tasks with priorities, subtasks, recurring tasks and a view of your
                    activity.
                  </p>
                  <a
                    href="https://mind-of-now.lovable.app"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Mind Of Now <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}
            {shown.has("tuna-pomo") && (
              <article id="project-tuna-pomo" tabIndex={-1} className="project-card">
                <div className="project-art pomo-art" aria-hidden="true">
                  <div className="pomo-art-face">
                    <span>FOCUS</span>
                    <strong>25:00</strong>
                    <div className="pomo-art-ticks">
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <p className="project-label">Chrome extension</p>
                  <h3>Tuna Pomo</h3>
                  <p>
                    A Pomodoro timer with 25-minute focus sessions and 5-minute breaks. The timer
                    keeps running with the popup closed and sends a notification when time is up.
                  </p>
                  <a
                    href="https://github.com/ionisingTuna/Tuna-Pomo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}
          </div>
        </section>

        <GitHubActivity key={asOf} asOf={asOf} />

        <section className="xp-section" id="experience" aria-labelledby="xp-title">
          <div className="section-heading">
            <h2 id="xp-title">Experience</h2>
            <Link to="/cv">Print-ready CV <ArrowUpRight size={13} aria-hidden="true" /></Link>
          </div>
          <div className="xp-list">
            <article className="xp-item">
              <span className="xp-dates">MAY 2026 - PRESENT</span>
              <div className="xp-body">
                <h3>
                  Founder & Full-Stack Engineer{" "}
                  <span className="xp-co">ZeroFluency.com · Berlin</span>
                </h3>
                <p>
                  Founded and run a live language-learning app solo, owning product, growth and
                  retention. Built with React (TanStack Start), TypeScript and Supabase, shipped
                  with automated CI and production monitoring.
                </p>
              </div>
            </article>
            <article className="xp-item">
              <span className="xp-dates">OCT 2024 - APR 2026</span>
              <div className="xp-body">
                <h3>
                  Team Lead <span className="xp-co">Woodcutter · Berlin</span>
                </h3>
                <p>
                  Led shifts at a busy venue, onboarded and mentored new coaches, and shared
                  responsibility for safety and equipment upkeep.
                </p>
              </div>
            </article>
            <article className="xp-item">
              <span className="xp-dates">MAR 2024 - JUN 2024</span>
              <div className="xp-body">
                <h3>
                  Web & Automation Developer{" "}
                  <span className="xp-co">Alternative Dublin · Dublin</span>
                </h3>
                <p>
                  Built and launched client websites with SEO, migrated sites and domains, and
                  automated booking, CRM and contact workflows with Python and Google Apps Script.
                </p>
              </div>
            </article>
            <article className="xp-item">
              <span className="xp-dates">JUN 2022 - JAN 2024 · INTERN MAR - AUG 2021</span>
              <div className="xp-body">
                <h3>
                  Software Engineer <span className="xp-co">Klas Telecom · Dublin</span>
                </h3>
                <p>
                  Blackrock team. Led the React redesign of the Blackrock network-provisioning
                  interface, rebuilding the main dashboard and dozens of configuration screens with
                  async flows. Automated pre-release checks with Ansible, Python and CI, built
                  internal REST APIs on Linux and Docker, and managed interns through Git-based
                  review.
                  Automated internal workflows, build internal development tools.
                </p>
              </div>
            </article>
            <article className="xp-item">
              <span className="xp-dates">JUL 2019 - MAR 2020</span>
              <div className="xp-body">
                <h3>
                  Systems Developer{" "}
                  <span className="xp-co">Courtlough Shooting Grounds · Dublin</span>
                </h3>
                <p>
                  Built a CRM and membership system for hundreds of members with Python and Google
                  Apps Script. Migrated legacy data and automated renewals, newsletters and member
                  communications.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Skills</h2>
          </div>
          <div className="skills-grid">
            <div className="skill-group"><h3><Palette size={17} aria-hidden="true" /> Product & frontend</h3><p>React, TypeScript, JavaScript, TanStack, Tailwind and accessible interfaces. Vitest and Testing Library.</p><Link to="/work/$project" params={{ project: "spaeti-way" }}>Späti Way compass ↗</Link></div>
            <div className="skill-group"><h3><Server size={17} aria-hidden="true" /> Data & automation</h3><p>Public feeds, REST APIs, Python, Node.js, local-first workflows and data migration.</p><Link to="/work/$project" params={{ project: "jobs-of-now" }}>Jobs Of Now feeds ↗</Link></div>
            <div className="skill-group"><h3><Wrench size={17} aria-hidden="true" /> Shipping & operations</h3><p>Supabase, CI/CD, production monitoring, Linux, Docker, Ansible and edge hosting.</p><Link to="/work/$project" params={{ project: "zero-fluency" }}>Zero Fluency case study ↗</Link></div>
          </div>
        </section>

        <section className="skills-section build-notes" aria-labelledby="build-notes-title">
          <div className="section-heading"><h2 id="build-notes-title">Build notes</h2></div>
          <div className="skills-grid">
            <article className="skill-group"><h3>Teach the compass in one glance</h3><p>Start with one needle. Put extra radar information behind controls, where it helps without competing with the direction.</p></article>
            <article className="skill-group"><h3>Give practice a clear end</h3><p>Start with a five-word round rather than asking learners to configure a session before they see a word.</p></article>
            <article className="skill-group"><h3>Keep the job tracker separate from the feed</h3><p>Save decisions on the device so a changing source list does not erase which jobs a visitor wants to follow.</p></article>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-content">
            <h2 id="about-title">About</h2>
            <div>
              <p>
                I'm Bren Mannion, an Irish (EU) software engineer living in Berlin. I've spent
                three-plus years building enterprise web apps, workflow automation and internal
                infrastructure, then launching Zero Fluency, my own language-learning
                product. Before that I took two stealth startups through accelerator programmes, and
                I still build small tools for myself, like Jobs Of Now, a local-first job search engine, and Späti Way, a compass for Berlin's late-night corner shops.
              </p>
              <p className="muted-copy">
                I'm comfortable across the stack. I studied in Dublin City University for three and a half years before leaving
                for a full-time engineering role.
                Asides from software engineering, I hold a Certificate of Acting from the Dublin
                Gaiety Theatre and a barista certification from Dublin Barista School. Outside work
                I produce music as IonisingTuna, do acting and improv, and have leadership experience, having been a scout leader.
                I've had some acting experience, for example as a scare actor. 
              </p>
              <span className="about-tag">
                <Code2 size={16} /> Software development
              </span>
              <span className="about-tag">
                <Languages size={16} /> English native, German B2, A1 in five more languages
              </span>
              <a
                className="codewars-badge"
                href="https://www.codewars.com/users/ionisingtuna"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://www.codewars.com/users/ionisingtuna/badges/large"
                  alt="ionisingtuna's Codewars badge"
                  width="400"
                  height="40"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-content">
            <div>
              <h2 id="contact-title">Contact</h2>
              <p className="contact-copy">
                I'm available for full-stack roles in Berlin or remotely. I'm also open to frontend,
                forward-deployed engineering, data and platforms, DevOps, and AI and automation roles.
              </p>
            </div>
            <div className="contact-links">
              <a href="mailto:bren@mannion.dev">
                <AtSign size={17} strokeWidth={1.6} /> bren@mannion.dev
                <ArrowUpRight className="arrow" size={15} />
              </a>
              <a href="https://github.com/ionisingtuna" target="_blank" rel="noopener noreferrer">
                <Github size={17} strokeWidth={1.6} /> github.com/ionisingtuna
                <ArrowUpRight className="arrow" size={15} />
              </a>
              <a
                href="https://www.linkedin.com/in/ionisingtuna"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} strokeWidth={1.6} /> linkedin.com/in/ionisingtuna
                <ArrowUpRight className="arrow" size={15} />
              </a>
              <a href="https://medium.com/@ionisingtuna" target="_blank" rel="noopener noreferrer">
                <BookOpen size={17} strokeWidth={1.6} /> medium.com/@ionisingtuna
                <ArrowUpRight className="arrow" size={15} />
              </a>
              <a
                href="https://www.skills.google/public_profiles/5839a2af-ba2c-4b4f-9486-c2497a188dae"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GraduationCap size={17} strokeWidth={1.6} aria-hidden="true" /> Google Skills
                profile
                <ArrowUpRight className="arrow" size={15} aria-hidden="true" />
              </a>
              <a href="https://zerofluency.com" target="_blank" rel="noopener noreferrer">
                <Globe size={17} strokeWidth={1.6} /> zerofluency.com
                <ArrowUpRight className="arrow" size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span>© 2026 Bren Mannion</span>
        <a href="#home">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </div>
  );
}

function ScrollFish() {
  const fishRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = fishRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let lastY = window.scrollY;

    function place() {
      frame = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      node!.style.setProperty("--fish-p", progress.toFixed(4));
      const delta = window.scrollY - lastY;
      if (delta !== 0) {
        node!.dataset["dir"] = delta > 0 ? "down" : "up";
      }
      lastY = window.scrollY;
    }

    function queue() {
      if (frame) return;
      frame = window.requestAnimationFrame(place);
    }

    place();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="scroll-fish" ref={fishRef} data-dir="down" aria-hidden="true">
      <svg viewBox="0 0 132 48" focusable="false">
        <g className="scroll-fish-bob">
          <g className="scroll-fish-tilt">
            <path
              className="scroll-fish-body"
              d="M14 24c16-12 40-16 62-8l12-8-2 10 12-4-6 10 6 10-12-4 2 10-12-8c-22 8-46 4-62-8z"
            />
            <path className="scroll-fish-stripes" d="M40 15l6 6-6 7m14-11 6 6-6 7m14-9 5 5-5 6" />
            <circle className="scroll-fish-eye" cx="26" cy="20" r="2.4" />
            <g className="scroll-fish-bubbles">
              <circle cx="6" cy="10" r="2.6" />
              <circle cx="4" cy="26" r="1.8" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

function TunaTank({ fed, paused, feed, toggle }: { fed: number; paused: boolean; feed: () => void; toggle: () => void }) {
  return (
    <div className="tuna-tank" data-paused={paused}>
      <div className="tuna-label" aria-hidden="true">
        <span>IONISINGTUNA</span>
        <span>01 / THE TANK</span>
      </div>
      <button className="tuna-feed" type="button" onClick={feed}>
        <svg viewBox="0 0 240 82" aria-hidden="true" focusable="false">
          <path className="tuna-currents" d="M0 18h37m127 32h76M0 67h51m128-55h61" />
          <g className="tuna-swim">
            <g className="tuna-turn">
              <g key={fed} className={fed ? "tuna-nibble" : undefined}>
                <g transform="scale(.78) translate(-12 -20)">
                  <path
                    className="stamp-fish"
                    d="M20 41c16-18 39-23 61-12l9-9 3 16 6 4 22-12-4 22 4 19-24-14C71 74 38 69 20 48l-8-3z"
                  />
                  <path
                    className="stamp-wire"
                    d="M49 51h10l8-8h15m-14 9h11l8-5h12M55 38l4 4-4 5m-28-4 6 2-7 3"
                  />
                  <circle cx="40" cy="39" r="2.5" fill="currentColor" />
                  <circle cx="82" cy="43" r="2" fill="currentColor" />
                </g>
              </g>
            </g>
          </g>
          {fed > 0 && (
            <g key={fed} className="tuna-bubbles">
              <circle cx="99" cy="39" r="4" />
              <circle cx="121" cy="52" r="5.5" />
              <circle cx="141" cy="34" r="3" />
            </g>
          )}
        </svg>
        <span>
          Feed the tuna <span aria-hidden="true">+</span>
        </span>
      </button>
      <div className="tuna-controls">
        <span className="tuna-status" role="status">
          {fed === 0 ? "Hungry" : `Snacks: ${fed}`}
        </span>
        <button className="tuna-pause" type="button" onClick={toggle}>
          {paused ? "Resume swim" : "Pause swim"}
        </button>
      </div>
    </div>
  );
}

const utcDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthName = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC",
});
const formatCount = new Intl.NumberFormat("en-GB");

function GitHubActivity({ asOf }: { asOf: string }) {
  const { from, through, windowFrom, snapshotThrough, total, activeDays, publicRepos, counts, levels } =
    rollingGithubActivity(githubActivity, asOf);
  const start = new Date(from);
  const offset = start.getUTCDay();
  const columns = Math.max(1, Math.ceil((offset + levels.length) / 7));
  const markers = new Map<number, string>();
  for (let index = 0; index < levels.length; index++) {
    const date = dateAt(index);
    if (index === 0 || date.getUTCDate() === 1) {
      const week = Math.floor((index + offset) / 7);
      if (!markers.has(week)) markers.set(week, monthName.format(date));
    }
  }
  const [pinned, setPinned] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState(levels.length - 1);
  const [result, setResult] = useState<{
    day: string;
    value: PublicCommits | null;
  } | null>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const cells = useRef<Array<HTMLButtonElement | null>>([]);
  const cached = useRef(new Map<string, { value: PublicCommits; at: number }>());
  const selected = preview ?? pinned;
  const contributionCount = selected === null ? 0 : (counts[selected] ?? 0);
  const selectedDate = selected === null ? null : dateAt(selected);
  const day = selectedDate?.toISOString().slice(0, 10);
  const currentResult = result?.day === day ? result?.value : undefined;

  function dateAt(index: number) {
    const date = new Date(from);
    date.setUTCDate(date.getUTCDate() + index);
    return date;
  }

  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, []);

  useEffect(() => {
    if (!day || contributionCount === 0) return;
    const cachedResult = cached.current.get(day);
    if (cachedResult && Date.now() - cachedResult.at < 60_000) {
      setResult({ day, value: cachedResult.value });
      return;
    }
    const request = new AbortController();
    const delay = window.setTimeout(() => {
      void readPublicCommits(day, request.signal)
        .then((value) => {
          if (request.signal.aborted) return;
          cached.current.set(day, { value, at: Date.now() });
          setResult({ day, value });
        })
        .catch(() => {
          if (!request.signal.aborted) setResult({ day, value: null });
        });
    }, selected === pinned ? 0 : 250);
    return () => {
      window.clearTimeout(delay);
      request.abort();
    };
  }, [day, contributionCount, pinned, selected]);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowLeft: index - 7,
      ArrowRight: index + 7,
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      Home: 0,
      End: levels.length - 1,
    };
    if (event.key === "Escape") {
      setPinned(null);
      setPreview(null);
      return;
    }
    const next = keys[event.key];
    if (typeof next !== "number") return;
    event.preventDefault();
    cells.current[Math.min(levels.length - 1, Math.max(0, next))]?.focus();
  }

  return (
    <section className="github-section" aria-labelledby="github-title">
      <div className="github-heading">
        <h2 id="github-title">GitHub activity</h2>
        <a href="https://github.com/ionisingTuna" target="_blank" rel="noopener noreferrer">
          <Github size={15} aria-hidden="true" /> @ionisingTuna{" "}
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
      <div className="github-panel">
        <ul className="github-metrics">
          {levels.length > 0 && <>
            <li><strong>{formatCount.format(total)}</strong> contributions</li>
            <li><strong>{formatCount.format(activeDays)}</strong> active days</li>
          </>}
          <li>
            <strong>{formatCount.format(publicRepos)}</strong> public repos at snapshot
          </li>
        </ul>
        <figure className="github-calendar">
          {levels.length === 0 && <p>No recorded activity snapshot in this date range.</p>}
          {levels.length > 0 && <div className="github-calendar-scroll" ref={scroll}>
            <div className="github-calendar-track" style={{ "--weeks": columns } as CSSProperties}>
              <div className="github-months" aria-hidden="true">
                {[...markers].map(([week, label]) => (
                  <span key={week} style={{ insetInlineStart: `${(week / columns) * 100}%` }}>
                    {label}
                  </span>
                ))}
              </div>
              <div
                className="github-days"
                role="group"
                aria-label="Daily GitHub contributions in the last three months"
                aria-describedby="github-calendar-help"
                onPointerLeave={() => setPreview(null)}
              >
                {[...levels].map((level, i) => {
                  const date = dateAt(i);
                  const key = date.toISOString().slice(0, 10);
                  const count = counts[i] ?? 0;
                  return (
                    <button
                      key={key}
                      type="button"
                      ref={(element) => { cells.current[i] = element; }}
                      data-day={key}
                      data-level={level}
                      tabIndex={focusIndex === i ? 0 : -1}
                      aria-label={`${utcDate.format(date)}: ${formatCount.format(count)} ${count === 1 ? "contribution" : "contributions"}`}
                      aria-pressed={pinned === i}
                      aria-controls="github-day-detail"
                      style={{ gridColumn: Math.floor((i + offset) / 7) + 1, gridRow: ((i + offset) % 7) + 1 }}
                      onFocus={() => { setFocusIndex(i); setPreview(i); }}
                      onBlur={() => setPreview(null)}
                      onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(i); }}
                      onClick={() => { setPinned(i); setPreview(null); }}
                      onKeyDown={(event) => moveFocus(event, i)}
                    />
                  );
                })}
              </div>
            </div>
          </div>}
          <figcaption className="github-caption">
            <span>
              Last three months: <time dateTime={windowFrom}>{utcDate.format(new Date(windowFrom))}</time> to{" "}
              <time dateTime={asOf}>{utcDate.format(new Date(asOf))}</time>
              {snapshotThrough < asOf && <> · Snapshot through <time dateTime={through}>{utcDate.format(new Date(through))}</time></>}
            </span>
            <span className="github-key" aria-hidden="true">
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <i key={level} data-level={level} />
              ))}
              More
            </span>
          </figcaption>
          {levels.length > 0 && <><p className="github-help" id="github-calendar-help">
            Hover to preview. Click or tap to keep a day open. Scroll sideways or use arrow keys to
            reach more days.
          </p>
          <div id="github-day-detail" className="github-day-detail">
            <p role="status">
              {day && selectedDate ? (
                <>
                  <strong>{utcDate.format(selectedDate)}</strong>{" · "}
                  {formatCount.format(contributionCount)} {contributionCount === 1 ? "contribution" : "contributions"}
                  {contributionCount === 0 ? " · No recorded activity" :
                    currentResult === undefined ? " · Finding public commits…" :
                    currentResult === null ? " · GitHub search is unavailable right now" :
                    currentResult.commits.length === 0 ? " · No matching public commits" :
                    ` · ${currentResult.commits.length} public ${currentResult.commits.length === 1 ? "commit" : "commits"}${currentResult.limited ? " shown" : ""}`}
                </>
              ) : "Choose a day to see public commits."}
            </p>
            {day && contributionCount > 0 && (
              <>
                {currentResult && currentResult.commits.length > 0 && (
                  <ul>
                    {currentResult.commits.map((commit) => (
                      <li key={commit.href}>
                        <a href={commit.href} target="_blank" rel="noopener noreferrer">
                          {commit.repo} <code>{commit.sha}</code>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
                <a href={publicCommitSearchLink(day)} target="_blank" rel="noopener noreferrer">
                  Search all public commits for this day on GitHub <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <p className="github-help">Contribution totals can also include non-commit activity.</p>
              </>
            )}
          </div></>}
        </figure>
      </div>
    </section>
  );
}
