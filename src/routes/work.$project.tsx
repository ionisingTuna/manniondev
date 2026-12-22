import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  FiveWords,
  isWorkKey,
  JobFeeds,
  WindClip,
  work,
} from "../lib/portfolio-work";

export const Route = createFileRoute("/work/$project")({
  loader: ({ params }) => {
    const key = params.project;
    if (!isWorkKey(key)) throw notFound();
    return { key, project: work[key] };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { key, project } = loaderData;
    const title = `${project.name} | Bren Mannion`;
    const url = `https://mannion.dev/work/${key}`;
    return {
      links: [{ rel: "canonical", href: url }],
      meta: [
        { title },
        { name: "description", content: project.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        {
          property: "og:image",
          content: `https://mannion.dev${project.image}`,
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: WorkPage,
});

function WorkPage() {
  const { key, project } = Route.useLoaderData();
  return (
    <main className="portfolio feature-page">
      <Link to="/" hash="work">
        ← Selected work
      </Link>
      <header>
        <p className="feature-kicker">{project.kicker}</p>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
      </header>
      <img
        className={`feature-image ${key === "spaeti-way" ? "feature-image-phone" : ""}`}
        src={project.image}
        alt={
          key === "spaeti-way"
            ? "Späti Way on a phone, with the compass locked on a Berlin corner shop"
            : `${project.name} in use`
        }
      />
      {key === "spaeti-way" && (
        <p className="feature-caption">
          Captured in a phone-sized preview using an example location near
          Alexanderplatz.
        </p>
      )}
      <dl className="feed-flow">
        <div>
          <dt>My role</dt>
          <dd>{project.contribution}</dd>
        </div>
        <div>
          <dt>What shipped</dt>
          <dd>{project.proof}</dd>
        </div>
      </dl>
      {key === "zero-fluency" && (
        <section className="case-study" aria-labelledby="case-study-title">
          <h2 id="case-study-title">
            From a German word list to daily practice
          </h2>
          <p>
            <strong>Why:</strong> I started with a personal script to study
            common German words in Berlin. The task was simple: learn words I
            could actually use, without choosing what to study next.
          </p>
          <p>
            <strong>What I shipped:</strong> A web app with frequency-ranked
            vocabulary, five-word sessions, spaced repetition and pronunciation
            audio.
          </p>
          <p>
            <strong>Trade-off:</strong> A short, frequency-first round makes
            getting started easier. It cannot teach every usage of a word, so
            the trainer sits alongside stories and a dictionary for context.
          </p>
          <FiveWords />
        </section>
      )}
      {key === "the-wind-keeps-score" && <WindClip />}
      {key === "jobs-of-now" && <JobFeeds />}
      <p>
        <a className="intro-primary" href={project.url}>
          Open {project.name} ↗
        </a>
      </p>
    </main>
  );
}
