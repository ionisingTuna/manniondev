import { createFileRoute, Link } from "@tanstack/react-router";
import { PUBLIC_EXPERIENCE } from "../lib/portfolio-work";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "Public CV | Bren Mannion" },
      {
        name: "description",
        content:
          "Public experience and skills of Bren Mannion, full-stack software engineer in Berlin.",
      },
    ],
  }),
  component: PublicCV,
});

function PublicCV() {
  return (
    <main className="portfolio feature-page print-cv">
      <nav className="screen-only" aria-label="CV actions">
        <Link to="/" hash="experience">
          ← Portfolio
        </Link>{" "}
        <button type="button" onClick={() => window.print()}>
          Print or save PDF
        </button>
      </nav>
      <header>
        <h1>Bren Mannion</h1>
        <p>Full-stack software engineer · Berlin</p>
        <p>
          <a href="mailto:bren@mannion.dev">bren@mannion.dev</a> ·{" "}
          <a href="https://mannion.dev/">mannion.dev</a>
        </p>
      </header>
      <h2>Experience</h2>
      <ol className="cv-roles" reversed>
        {PUBLIC_EXPERIENCE.map(([dates, role, org, description]) => (
          <li key={org}>
            <h3>
              {role} · {org}
            </h3>
            <p className="feature-caption">{dates}</p>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <h2>Skills</h2>
      <p>
        React, TypeScript, TanStack Start, Supabase, REST APIs, Python, Linux,
        Docker, Ansible and CI/CD.
      </p>
      <p>English native · German B2</p>
    </main>
  );
}
