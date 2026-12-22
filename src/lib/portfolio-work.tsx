import { useState } from "react";

export const work = {
  "zero-fluency": {
    name: "Zero Fluency",
    kicker: "Language learning · Founder & engineer",
    summary:
      "Five words at a time, starting with the ones learners are most likely to meet.",
    contribution:
      "I founded Zero Fluency and run the product and its engineering solo.",
    proof: "Four languages: German, French, Spanish and Irish.",
    image: "/assets/card-zero-fluency-800-3dfa809b8c.webp",
    url: "https://zerofluency.com/",
  },
  "spaeti-way": {
    name: "Späti Way",
    kicker: "Berlin · Corner-shop compass",
    summary: "A pocket compass for Berlin's late-night corner shops.",
    contribution:
      "I steered the product from a busy radar to a single needle pointing at the nearest Späti.",
    proof: "You can choose a neighbourhood without giving the app GPS access.",
    image: "/assets/spaeti-compass-phone.webp",
    url: "https://spaeti-way.bman3210.workers.dev/",
  },
  "the-wind-keeps-score": {
    name: "The Wind Keeps Score",
    kicker: "Browser survival game",
    summary: "Explore the woods, gather supplies and make it to nightfall.",
    contribution:
      "I set the game direction and guide playtesting across desktop and phone controls.",
    proof:
      "Embermere Vale is playable solo in the browser on desktop and phone.",
    image: "/assets/card-wind-800.webp",
    url: "https://wind.mannion.dev/",
  },
  "jobs-of-now": {
    name: "Jobs Of Now",
    kicker: "Berlin · Job search",
    summary:
      "Free public job feeds become one list you can filter and track in your browser.",
    contribution:
      "I set the direction for finding and tracking jobs in one place, without requiring an account.",
    proof:
      "Combines 24 public job sources, with application progress stored in your browser.",
    image: "/assets/card-jobs-of-now-800-aecc76ec35.webp",
    url: "https://jobsofnow.space/",
  },
} as const;
export type WorkKey = keyof typeof work;
export function isWorkKey(value: string): value is WorkKey {
  return Object.hasOwn(work, value);
}

const words = [
  ["der Hund", "dog", "cat", "house"],
  ["das Wasser", "water", "bread", "morning"],
  ["das Haus", "house", "street", "dog"],
  ["heute", "today", "tomorrow", "yesterday"],
  ["lernen", "to learn", "to read", "to walk"],
] as const;

export function FiveWords() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<string>();
  const [score, setScore] = useState(0);
  const item = words[step];
  return (
    <details className="feature-detail">
      <summary>Try five German words</summary>
      <div className="word-demo">
        {!item ? (
          <p role="status">
            {score} out of {words.length} correct.{" "}
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setScore(0);
              }}
            >
              Try again
            </button>
          </p>
        ) : (
          <>
            <p aria-live="polite">
              Word {step + 1} of 5: <strong lang="de">{item[0]}</strong>
            </p>
            <div
              className="feature-options"
              role="group"
              aria-label="Choose a translation"
            >
              {[1, 2, 3].map((_, i) => {
                const option = item[1 + ((i + step + 1) % 3)];
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={answer === option}
                    disabled={answer !== undefined}
                    onClick={() => {
                      setAnswer(option);
                      if (option === item[1]) setScore((n) => n + 1);
                    }}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <p role="status">
              {answer !== undefined
                ? answer === item[1]
                  ? "Correct."
                  : `Answer: ${item[1]}.`
                : ""}
            </p>
            {answer !== undefined && (
              <button
                type="button"
                autoFocus
                onClick={() => {
                  setAnswer(undefined);
                  setStep((n) => n + 1);
                }}
              >
                {step < 4 ? "Next word" : "See result"}
              </button>
            )}
          </>
        )}
        <p className="feature-caption">
          This sample does not need a sign-in or save your answers.
        </p>
      </div>
    </details>
  );
}

export function WindClip() {
  const [open, setOpen] = useState(false);
  return (
    <div className="feature-detail">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="wind-gameplay"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide gameplay clip" : "Show 15-second gameplay clip"}
      </button>
      <div id="wind-gameplay" hidden={!open}>
        {open && (
          <video
            controls
            playsInline
            preload="none"
            poster="/assets/card-wind-800.webp"
            width={960}
            height={540}
            aria-label="Silent gameplay: walking through Embermere Vale"
          >
            <source src="/assets/wind-embermere-15s.mp4" type="video/mp4" />
            Your browser cannot play this video.
          </video>
        )}
      </div>
    </div>
  );
}

export function JobFeeds() {
  return (
    <dl className="feed-flow">
      <div>
        <dt>Before</dt>
        <dd>
          Check Hacker News, Arbeitnow and individual careers pages separately.
        </dd>
      </div>
      <div>
        <dt>After</dt>
        <dd>
          Search one list, filter for Berlin or remote work, then save openings
          to your local tracker.
        </dd>
      </div>
    </dl>
  );
}

export const PUBLIC_EXPERIENCE = [
  [
    "May 2026 to present",
    "Founder & Full-Stack Engineer",
    "ZeroFluency.com · Berlin",
    "Founded and run a language-learning app. Built the product with React, TypeScript and Supabase, with automated CI and production monitoring.",
  ],
  [
    "Oct 2024 to Apr 2026",
    "Team Lead",
    "Woodcutter · Berlin",
    "Led shifts, onboarded and mentored coaches, and shared responsibility for safety and equipment.",
  ],
  [
    "Mar 2024 to Jun 2024",
    "Web & Automation Developer",
    "Alternative Dublin · Dublin",
    "Built and launched client sites and automated booking, CRM and contact workflows using Python and Google Apps Script.",
  ],
  [
    "Jun 2022 to Jan 2024 · Intern Mar to Aug 2021",
    "Software Engineer",
    "Klas Telecom · Dublin",
    "Led a React redesign for the Blackrock network-provisioning interface, built REST APIs and automated release checks.",
  ],
  [
    "Jul 2019 to Mar 2020",
    "Systems Developer",
    "Courtlough Shooting Grounds · Dublin",
    "Built a CRM and membership system, migrated legacy data and automated renewals and member communications.",
  ],
] as const;
