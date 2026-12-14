import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Code2,
  Github,
  Globe,
  Languages,
  Linkedin,
  Palette,
  Server,
  Briefcase,
  MessageCircleQuestion,
  Footprints,
  Terminal,
  Wallet,
  Wrench,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bren Mannion - Full-Stack Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Bren Mannion, a full-stack software engineer in Berlin. Founder of Zero Fluency, a live language-learning app. React, TypeScript, Python.",
      },
      { property: "og:title", content: "Bren Mannion - Full-Stack Software Engineer" },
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
    <div className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Bren Mannion, back to top">
          bren<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">
            Work <ArrowUpRight size={14} />
          </a>
          <a href="#experience">
            Experience <ArrowUpRight size={14} />
          </a>
          <a href="#about">
            About <ArrowUpRight size={14} />
          </a>
          <a href="#contact">
            Contact <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
      <main>
        <section className="intro" id="home" aria-labelledby="intro-title">
          <div className="eyebrow">
            <span className="status-dot" /> BREN MANNION / FULL-STACK SOFTWARE ENGINEER
          </div>
          <h1 id="intro-title">
            A little curiosity.
            <br />
            A lot of{" "}
            <span className="code-word">
              code<span className="title-period">.</span>
            </span>
          </h1>
          <div className="intro-bottom">
            <p>
              Hi, I'm Bren, a full-stack software engineer based in Berlin. I build web apps with
              a focus on frontend and design. My latest project is Zero Fluency, a language-learning
              app you can try without an account.
            </p>
            <a className="primary-link" href="#work">
              Explore my work <ArrowDown size={18} />
            </a>
          </div>
          <div className="chip-row">
            <span className="chip">
              <span className="status-dot status-dot-available" /> Available for work
            </span>
            <span className="chip">Berlin, Germany</span>
            <span className="chip">React · TypeScript · Python</span>
          </div>
          <div className="intro-foot">
            <span>THINK. BUILD. MAKE IT BETTER.</span>
            <span aria-hidden="true">&lt; / &gt;</span>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">
              The work<span>.</span>
            </h2>
            <span className="section-number">01 / SELECTED PROJECTS</span>
          </div>
          <p className="section-note">
            A language-learning product and six small experiments and tools.
          </p>
          <div className="project-grid">
            <article className="project-card project-card-featured">
              <div className="project-art art-first" aria-hidden="true">
                <div className="mini-window">
                  <div className="window-top">
                    <i />
                    <i />
                    <i />
                    <span>zerofluency.com</span>
                  </div>
                  <div className="window-body">
                    <Code2 size={42} strokeWidth={1.4} />
                    <span>
                      5,000 words.
                      <br />
                      <strong>Four languages.</strong>
                    </span>
                    <div className="code-lines">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
                <span className="art-caption">GERMAN · FRENCH · SPANISH · IRISH</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE PRODUCT / FOUNDER & FULL-STACK ENGINEER</span>
                  <h3>Zero Fluency</h3>
                </div>
                <Braces size={25} strokeWidth={1.4} />
              </div>
              <p>
                A language-learning web app that teaches 5,000 frequency-ranked words per language
                in German, French, Spanish and Irish through spaced repetition and pronunciation audio. Built with React (TanStack Start), TypeScript and Supabase.
                Monitored with Sentry and tested through GitHub Actions
                with sharded tests and browser smoke checks.
              </p>
              <div className="project-links">
                <a href="https://zerofluency.com" target="_blank" rel="noopener noreferrer">
                  zerofluency.com <ArrowUpRight size={13} />
                </a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art art-second" aria-hidden="true">
                <span className="terminal-prefix">~/number-buddy</span>
                <div className="big-braces">
                  &#123;<span>=</span>&#125;
                </div>
                <span className="art-caption">A PLAYFUL CALCULATOR</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE / SIDE PROJECT</span>
                  <h3>Number Buddy</h3>
                </div>
                <Terminal size={25} strokeWidth={1.4} />
              </div>
              <p>
                A small, keyboard-friendly calculator with a playful streak. Built with React,
                TanStack Start and Tailwind CSS 4, as an exercise in making an everyday tool feel
                delightful.
              </p>
              <div className="project-links">
                <a
                  href="https://number-buddy-46.lovable.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  number-buddy-46.lovable.app <ArrowUpRight size={13} />
                </a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art art-third" aria-hidden="true">
                <span className="terminal-prefix">~/knowyou</span>
                <div className="big-braces">
                  &#123;<span>?</span>&#125;
                </div>
                <span className="art-caption">HOW WELL DO YOU KNOW YOUR FRIENDS?</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE / SIDE PROJECT</span>
                  <h3>KnowYou</h3>
                </div>
                <Terminal size={25} strokeWidth={1.4} />
              </div>
              <p>
                A quiz app for friends: write the facts only a real friend would know, let them take
                the quiz, then face the score. React and TanStack Start, client-side only, no
                backend to maintain.
              </p>
              <div className="project-links">
                <a
                  href="https://know-your-mates.lovable.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  know-your-mates.lovable.app <ArrowUpRight size={13} />
                </a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art art-fourth" aria-hidden="true">
                <span className="terminal-prefix">~/my-ledger</span>
                <div className="big-braces">
                  &#123;<span>&#8364;</span>&#125;
                </div>
                <span className="art-caption">A PERSONAL FINANCE TRACKER</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE / SIDE PROJECT</span>
                  <h3>My Ledger</h3>
                </div>
                <Wallet size={25} strokeWidth={1.4} />
              </div>
              <p>
                A personal finance tracker that keeps a running ledger of income and expenses.
                Euro-first, with entries saved in the browser so they survive a refresh. Built with
                React, Vite and Tailwind CSS, with unit tests around the persistence layer.
              </p>
              <div className="project-links">
                <a
                  href="https://tidy-tally-trail.lovable.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  tidy-tally-trail.lovable.app <ArrowUpRight size={13} />
                </a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art art-fifth" aria-hidden="true">
                <span className="terminal-prefix">~/jobs-of-now</span>
                <div className="big-braces">
                  &#123;<span>&#10003;</span>&#125;
                </div>
                <span className="art-caption">A JOB SEARCH WORKSPACE</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE / SIDE PROJECT</span>
                  <h3>Jobs Of Now</h3>
                </div>
                <Briefcase size={25} strokeWidth={1.4} />
              </div>
              <p>
                A job search workspace for keeping track of opportunities: explore roles, save the
                ones worth a closer look and give every application a next step. Built with React,
                TypeScript and Tailwind CSS.
              </p>
              <div className="project-links">
                <a href="https://jobs-of-now.lovable.app" target="_blank" rel="noopener noreferrer">
                  jobs-of-now.lovable.app <ArrowUpRight size={13} />
                </a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art art-sixth" aria-hidden="true">
                <span className="terminal-prefix">~/yapcloak</span>
                <div className="big-braces">
                  &#123;<span>&#33;</span>&#125;
                </div>
                <span className="art-caption">ANONYMOUS Q&amp;A PARTY APP</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE / SIDE PROJECT</span>
                  <h3>Yap Cloak</h3>
                </div>
                <MessageCircleQuestion size={25} strokeWidth={1.4} />
              </div>
              <p>
                An anonymous Q&amp;A party app: create a room, share the code and let everyone ask
                and answer without names attached. Built with React, TypeScript, Tailwind CSS and
                Supabase, with real-time votes and reactions.
              </p>
              <div className="project-links">
                <a href="https://yapcloak.xyz" target="_blank" rel="noopener noreferrer">
                  yapcloak.xyz <ArrowUpRight size={13} />
                </a>
              </div>
            </article>

            <article className="project-card">
              <div className="project-art art-seventh" aria-hidden="true">
                <span className="terminal-prefix">~/wanderwort</span>
                <div className="big-braces">
                  &#123;<span>&#126;</span>&#125;
                </div>
                <span className="art-caption">EVERY STEP TELLS A STORY</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-label">LIVE DEMO / SIDE PROJECT</span>
                  <h3>Wanderwort</h3>
                </div>
                <Footprints size={25} strokeWidth={1.4} />
              </div>
              <p>
                A walking companion that turns a stroll through the city into a story hunt, with
                German vocabulary woven into each tale. Built with React, TypeScript and React
                Router. Currently a demo with sample walks around Berlin.
              </p>
              <div className="project-links">
                <a
                  href="https://wonderwalk-wordtrail.lovable.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  wonderwalk-wordtrail.lovable.app <ArrowUpRight size={13} />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="xp-section" id="experience" aria-labelledby="xp-title">
          <div className="section-heading">
            <h2 id="xp-title">
              Experience<span>.</span>
            </h2>
            <span className="section-number">02 / WHERE I'VE WORKED</span>
          </div>
          <div className="xp-list">
            <article className="xp-item">
              <span className="xp-dates">MAY 2026 - PRESENT</span>
              <div className="xp-body">
                <h3>
                  Founder & Full-Stack Engineer <span className="xp-co">ZeroFluency.com · Berlin</span>
                </h3>
                <p>
                  Designed, built and launched a live language-learning app with React (TanStack
                  Start), TypeScript and Supabase. Own the roadmap, authentication, testing, hosting
                  and releases, with automated CI on GitHub Actions and production error monitoring
                  with Sentry.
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
                  Web & Automation Developer <span className="xp-co">Alternative Dublin · Dublin</span>
                </h3>
                <p>
                  Built and launched client websites with SEO, migrated sites and domains, and
                  automated booking, CRM and contact workflows with Python and Google Apps Script.
                </p>
              </div>
            </article>
            <article className="xp-item">
              <span className="xp-dates">JUN 2022 - JAN 2024</span>
              <div className="xp-body">
                <h3>
                  Software Engineer <span className="xp-co">Klas Telecom · Dublin</span>
                </h3>
                <p>
                  Led the React redesign of the Blackrock network-provisioning interface, rebuilding
                  the main dashboard and dozens of configuration screens. Automated pre-release
                  checks with Ansible, Python and CI, built internal REST APIs, and managed interns
                  through Git-based review.
                </p>
              </div>
            </article>
            <article className="xp-item">
              <span className="xp-dates">JUL 2019 - MAR 2020</span>
              <div className="xp-body">
                <h3>
                  Systems Developer <span className="xp-co">Courtlough Shooting Grounds · Dublin</span>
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
            <h2 id="skills-title">
              The toolbox<span>.</span>
            </h2>
            <span className="section-number">03 / SKILLS</span>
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
                <li>LLM APIs, MCP servers</li>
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
                <li>Bash, server hardening</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <span className="section-number">04 / THE PERSON BEHIND THE CODE</span>
          <div className="about-content">
            <h2 id="about-title">
              Bren, behind
              <br />
              the brackets<span>.</span>
            </h2>
            <div>
              <p>
                I'm Bren Mannion, an Irish software engineer living in Berlin. I've spent three-plus
                years building enterprise web apps, workflow automation and internal infrastructure:
                leading the React redesign of a production network-provisioning interface at Klas
                Telecom, then launching Zero Fluency, my own language-learning product.
              </p>
              <p className="muted-copy">
                Frontend and design are where I have the most fun, but I'm comfortable across the
                stack. Studied computer science at Dublin City University.
              </p>
              <span className="about-tag">
                <Code2 size={16} /> Software development
              </span>
              <span className="about-tag">
                <Languages size={16} /> English and German
              </span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <span className="section-number">05 / GET IN TOUCH</span>
          <div className="contact-content">
            <div>
              <h2 id="contact-title">
                Let's build
                <br />
                something<span>.</span>
              </h2>
              <p className="contact-copy">
                I'm open to frontend and full-stack roles in Berlin or remotely. You can reach me on LinkedIn.
              </p>
            </div>
            <div className="contact-links">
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
        <span>Built with curiosity in Berlin.</span>
        <a href="#home">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </div>
  );
}
