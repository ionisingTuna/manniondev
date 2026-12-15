import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  AtSign,
  BookOpen,
  Code2,
  Github,
  Globe,
  Languages,
  Linkedin,
  Palette,
  Server,
  Wrench,
} from "lucide-react";
import githubActivity from "../lib/github-activity.json";

// Projects shown on the page, by key. Hidden projects stay in the repo with
// all their copy and art; add a key back to this list to restore its card.
const VISIBLE_PROJECTS: ReadonlySet<string> = new Set([
  "zero-fluency",
  "jobs-of-now",
  "yapcloak",
  "soup-notes",
  "wing-bar",
  "my-ledger",
]);

export const Route = createFileRoute("/")({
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

function Index() {
  return (
    <div className="portfolio" id="home">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Bren Mannion, back to top">
          Bren Mannion
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="work-heading">
            <h1 id="work-title">Selected work</h1>
            <p>
              Full-stack software engineer based in Berlin, with a focus on frontend and design.
              Irish (EU) citizen, available immediately for Berlin or remote roles across
              full-stack, frontend, Forward Deployed Engineer, data and platforms, DevOps and
              AI/automation work.
            </p>
          </div>
          <div className="project-grid">
            {VISIBLE_PROJECTS.has("zero-fluency") && (
              <article className="project-card project-card-featured">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-zero-fluency.jpg" alt="" fetchPriority="high" />
                </div>
                <div className="project-info">
                  <p className="project-label">Featured project · Founder & engineer</p>
                  <h2>Zero Fluency</h2>
                  <p>
                    The language-learning app I founded and run solo: product, growth and retention.
                    Learn German, French, Spanish or Irish with frequency-ranked vocabulary, spaced
                    repetition and pronunciation audio. Built with React, TypeScript and Supabase.
                  </p>
                  <a href="https://zerofluency.com" target="_blank" rel="noopener noreferrer">
                    Open Zero Fluency <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {VISIBLE_PROJECTS.has("number-buddy") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-number-buddy.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Calculator</p>
                  <h2>Number Buddy</h2>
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

            {VISIBLE_PROJECTS.has("knowyou") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-knowyou.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Quiz maker</p>
                  <h2>KnowYou</h2>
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

            {VISIBLE_PROJECTS.has("my-ledger") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-my-ledger.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Personal finance</p>
                  <h2>My Ledger</h2>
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

            {VISIBLE_PROJECTS.has("jobs-of-now") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-jobs-of-now.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Job search</p>
                  <h2>Jobs Of Now</h2>
                  <p>
                    One search page over 24 free public job sources, with sector and source
                    filtering, match scoring and a local-first application tracker. Your progress
                    stays on your device.
                  </p>
                  <a href="https://jobsofnow.space/" target="_blank" rel="noopener noreferrer">
                    jobsofnow.space <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {VISIBLE_PROJECTS.has("yapcloak") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-yapcloak.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Anonymous Q&A</p>
                  <h2>YapCloak</h2>
                  <p>Create a room for anonymous questions, with real-time votes and reactions.</p>
                  <a href="https://yapcloak.xyz" target="_blank" rel="noopener noreferrer">
                    yapcloak.xyz <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            )}

            {VISIBLE_PROJECTS.has("soup-notes") && (
              <article className="project-card">
                <div className="project-art soup-art" aria-hidden="true">
                  <div className="soup-art-face">
                    <span>ONE NOTE</span>
                    <i />
                    <i />
                    <i className="soup-art-short" />
                  </div>
                </div>
                <div className="project-info">
                  <p className="project-label">Local-first notes</p>
                  <h2>Soup Notes</h2>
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

            {VISIBLE_PROJECTS.has("wing-bar") && (
              <article className="project-card">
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
                  <h2>Wing Bar</h2>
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

            {VISIBLE_PROJECTS.has("wanderwort") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-wanderwort.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Walking demo</p>
                  <h2>Wanderwort</h2>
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

            {VISIBLE_PROJECTS.has("binary-blitz") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-binary-blitz.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Quiz game</p>
                  <h2>Binary Blitz</h2>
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

            {VISIBLE_PROJECTS.has("mind-of-now") && (
              <article className="project-card">
                <div className="project-art" aria-hidden="true">
                  <img src="/card-mind-of-now.jpg" alt="" loading="lazy" />
                </div>
                <div className="project-info">
                  <p className="project-label">Task manager</p>
                  <h2>Mind Of Now</h2>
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
            {VISIBLE_PROJECTS.has("tuna-pomo") && (
              <article className="project-card">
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
                  <h2>Tuna Pomo</h2>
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

        <GitHubActivity />

        <section className="xp-section" id="experience" aria-labelledby="xp-title">
          <div className="section-heading">
            <h2 id="xp-title">Experience</h2>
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
              <span className="xp-dates">MAY 2026 - PRESENT</span>
              <div className="xp-body">
                <h3>
                  Freelance Software Engineer <span className="xp-co">Berlin · Remote</span>
                </h3>
                <p>
                  Full-stack web apps, API integrations and workflow automation for remote clients,
                  from scoping to launch, using React, TypeScript, Node.js and Supabase.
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
            <div className="skill-group">
              <h3>
                <Palette size={17} strokeWidth={1.6} /> Frontend
              </h3>
              <ul>
                <li>React, TypeScript, JavaScript</li>
                <li>Vite, Tailwind CSS, HTML/CSS</li>
                <li>TanStack Query, Router & Start</li>
                <li>Vitest, Testing Library</li>
              </ul>
            </div>
            <div className="skill-group">
              <h3>
                <Server size={17} strokeWidth={1.6} /> Backend
              </h3>
              <ul>
                <li>Python, Node.js</li>
                <li>Supabase, REST APIs (OpenAPI 3)</li>
                <li>Data migration, workflow automation</li>
                <li>LLM APIs, MCP servers, AI agents</li>
                <li>Technical SEO, product growth and retention</li>
              </ul>
            </div>
            <div className="skill-group">
              <h3>
                <Wrench size={17} strokeWidth={1.6} /> Infrastructure
              </h3>
              <ul>
                <li>Linux, Docker, Ansible</li>
                <li>Git, CI/CD, GitHub Actions</li>
                <li>DigitalOcean, edge networking</li>
                <li>Bash, server hardening, VPS hosting</li>
                <li>Arch Linux daily driver, AI coding tools</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="about-content">
            <h2 id="about-title">About</h2>
            <div>
              <p>
                I'm Bren Mannion, an Irish (EU) software engineer living in Berlin. I've spent
                three-plus years building enterprise web apps, workflow automation and internal
                infrastructure: leading the React redesign of a production network-provisioning
                interface at Klas Telecom, then launching Zero Fluency, my own language-learning
                product. Before that I took two stealth startups through accelerator programmes, and
                I still build small tools for myself, like Jobs Of Now and Soup Notes.
              </p>
              <p className="muted-copy">
                Frontend and design are where I have the most fun, but I'm comfortable across the
                stack. I studied at Dublin City University for three and a half years before leaving
                for a full-time engineering role, and I hold a Certificate of Acting from the Dublin
                Gaiety Theatre and a barista certification from Dublin Barista School. Outside work
                I produce music as IonisingTuna, do acting and improv, and have been a scout leader
                and a scare actor. I got into automation early: after school I started in bank data
                entry and ended up in the legal team because of the scripts I wrote, and in college
                I built a Chrome extension that showed the political leaning of news sources.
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
                I'm available immediately and open to full-stack, frontend, Forward Deployed
                Engineer, data and platforms, DevOps and AI/automation roles, in Berlin or remote.
                Email is best.
              </p>
            </div>
            <div className="contact-links">
              <a href="mailto:brendan@mannion.dev">
                <AtSign size={17} strokeWidth={1.6} /> brendan@mannion.dev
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

const utcDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const monthName = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  timeZone: "UTC",
});
const formatCount = new Intl.NumberFormat("en-GB");

function GitHubActivity() {
  const { from, through, total, activeDays, publicRepos, levels } = githubActivity;
  const start = new Date(from);
  const offset = start.getUTCDay();
  const columns = Math.ceil((offset + levels.length) / 7);
  const markers = [0, 13, 26, 39].map((week) => {
    const date = new Date(start.getTime());
    date.setUTCDate(date.getUTCDate() + week * 7);
    return { week, label: monthName.format(date) };
  });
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
          <li>
            <strong>{formatCount.format(total)}</strong> contributions
          </li>
          <li>
            <strong>{formatCount.format(activeDays)}</strong> active days
          </li>
          <li>
            <strong>{formatCount.format(publicRepos)}</strong> public repos
          </li>
        </ul>
        <figure className="github-calendar">
          <div className="github-months" aria-hidden="true">
            {markers.map(({ week, label }) => (
              <span key={week} style={{ insetInlineStart: `${(week / columns) * 100}%` }}>
                {label}
              </span>
            ))}
          </div>
          <svg
            viewBox={`0 0 ${columns * 12 - 2} 82`}
            role="img"
            aria-label="Daily GitHub contribution heatmap, oldest on the left, busiest days in darker orange"
          >
            {[...levels].map((level, i) => (
              <rect
                key={i}
                data-level={level}
                x={Math.floor((i + offset) / 7) * 12}
                y={((i + offset) % 7) * 12}
                width="10"
                height="10"
              />
            ))}
          </svg>
          <figcaption className="github-caption">
            <span>
              Profile snapshot: <time dateTime={from}>{utcDate.format(start)}</time> to{" "}
              <time dateTime={through}>{utcDate.format(new Date(through))}</time>
            </span>
            <span className="github-key" aria-hidden="true">
              Less
              {[0, 1, 2, 3, 4].map((level) => (
                <i key={level} data-level={level} />
              ))}
              More
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
