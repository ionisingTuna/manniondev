import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Code2, Braces, Terminal } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bren Mannion — Software Developer" },
      { name: "description", content: "A personal showcase of software development, ideas, and work by Bren Mannion." },
      { property: "og:title", content: "Bren Mannion — Software Developer" },
      { property: "og:description", content: "Software, thoughtful interfaces, and creative ideas. Explore Bren Mannion's portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Bren Mannion, back to top">bren<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work <ArrowUpRight size={14} /></a>
          <a href="#about">About <ArrowUpRight size={14} /></a>
        </nav>
      </header>
      <main>
        <section className="intro" id="home" aria-labelledby="intro-title">
          <div className="eyebrow"><span className="status-dot" /> BREN MANNION / SOFTWARE DEVELOPER</div>
          <h1 id="intro-title">A little curiosity.<br />A lot of <span className="code-word">code<span className="title-period">.</span></span></h1>
          <div className="intro-bottom">
            <p>Hi, I’m Bren. This is my corner of the internet.<br /> A place for the things I build and the ideas I explore.</p>
            <a className="primary-link" href="#work">Explore my work <ArrowDown size={18} /></a>
          </div>
          <div className="intro-foot"><span>THINK. BUILD. MAKE IT BETTER.</span><span aria-hidden="true">&lt; / &gt;</span></div>
        </section>
        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">The work<span>.</span></h2><span className="section-number">01 / SELECTED PROJECTS</span></div>
          <p className="section-note">A space for what’s next. Example projects below — real work coming soon.</p>
          <div className="project-grid">
            <article className="project-card">
              <div className="project-art art-first" aria-hidden="true"><div className="mini-window"><div className="window-top"><i /><i /><i /><span>hello, world</span></div><div className="window-body"><Code2 size={42} strokeWidth={1.4} /><span>Small ideas.<br /><strong>Real possibilities.</strong></span><div className="code-lines"><i /><i /><i /></div></div></div><span className="art-caption">FROM IDEA TO INTERFACE</span></div>
              <div className="project-info"><div><span className="project-label">EXAMPLE / WEB APPLICATION</span><h3>A place for a project</h3></div><Braces size={25} strokeWidth={1.4} /></div>
              <p>Add a project you’re proud of, the problem it solves, and what you learned along the way.</p>
            </article>
            <article className="project-card">
              <div className="project-art art-second" aria-hidden="true"><span className="terminal-prefix">~/ideas</span><div className="big-braces">&#123;<span>✳</span>&#125;</div><span className="art-caption">A LITTLE EXPERIMENTATION</span></div>
              <div className="project-info"><div><span className="project-label">EXAMPLE / SIDE PROJECT</span><h3>Something out of curiosity</h3></div><Terminal size={25} strokeWidth={1.4} /></div>
              <p>A small tool, a weekend experiment, or an idea that turned into something useful.</p>
            </article>
          </div>
        </section>
        <section className="about-section" id="about" aria-labelledby="about-title">
          <span className="section-number">02 / THE PERSON BEHIND THE CODE</span>
          <div className="about-content"><h2 id="about-title">Bren, behind<br />the brackets<span>.</span></h2><div><p>I’m Bren Mannion, a software developer. This portfolio is a growing collection of my work, experiments, and ideas.</p><p className="muted-copy">Keeping it simple to start. Making room for what comes next.</p><span className="about-tag"><Code2 size={16} /> Software development</span></div></div>
        </section>
      </main>
      <footer><span>© 2026 Bren Mannion</span><span>Built with curiosity.</span><a href="#home">Back to top <ArrowUpRight size={15} /></a></footer>
    </div>
  );
}
