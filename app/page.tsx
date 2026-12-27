"use client";
import { useRef, useEffect, useState } from "react";
import { reports } from "./data";
import { animateEyes } from "./blink";
import Planner, { type PlannerHandle } from "./Planner";
export default function Home() {
  const [open, setOpen] = useState(false);
  const frame = useRef<HTMLDivElement>(null),
    mark = useRef<HTMLDivElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    planner = useRef<PlannerHandle>(null);
  const [selected, setSelected] = useState(0),
    chosen = useRef(false);
  function launch(service: boolean) {
    planner.current?.start(service || chosen.current ? selected : null);
    chosen.current = false;
  }
  useEffect(() => animateEyes(frame.current, mark.current), []);
  useEffect(() => {
    if (!open) return;
    function close(e: MouseEvent) {
      if (!toggle.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <a className="logo" href="#top">
          <img alt="Kilatis" src="/logo.png" />
        </a>
        <nav className={open ? "open" : ""} id="nav">
          <a href="#work">Sample reports</a>
          <a href="#process">How it works</a>
          <a href="#faq">FAQ</a>
          <a href="#about">About us</a>
        </nav>
        <button onClick={() => launch(false)} className="cta quote">
          Get a quote
        </button>
        <button
          className="toggle"
          ref={toggle}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-controls="nav"
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 5h20M2 12h20M2 19h20" />
          </svg>
        </button>
      </header>
      <main id="main">
        <section className="hero">
          <div>
            <div className="chip">Manual QA for websites, apps &amp; games</div>
            <h1>
              Find bugs before
              <br />
              <span>your users do.</span>
            </h1>
            <p className="intro">
              A broken checkout costs a sale. A lost save costs a player. We
              test the moments that matter and show your team exactly what
              broke, how to reproduce it, and what to fix first.
            </p>
            <div className="actions">
              <button onClick={() => launch(false)} className="cta quote">
                Build my test plan <span aria-hidden="true">→</span>
              </button>
              <a className="sub" href="#work">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 2h10l6 6v14H4ZM14 2v6h6M8 12h8M8 16h6" />
                </svg>{" "}
                See a sample report
              </a>
            </div>
            <p className="hint">
              Two questions. Get a starter plan without sharing your email.
            </p>
          </div>
          <figure className="window">
            <div className="bar" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
              <span>kilatis / bug-hunt</span>
            </div>
            <div className="portrait" ref={frame}>
              <img
                src="/bug-hunt.png"
                alt="Kila spots an orange bug while Atis examines it under a magnifying glass."
              />
            </div>
            <figcaption className="seal">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 8V6a4 4 0 0 1 8 0v2M6 8h12v8a6 6 0 0 1-12 0ZM12 11v10M3 5l3 4M21 5l-3 4M2 13h4m12 0h4M3 21l3-4m15 4-3-4" />
              </svg>{" "}
              Bug spotted!
            </figcaption>
          </figure>
        </section>
        <Reports
          selected={selected}
          choose={(i) => {
            setSelected(i);
            chosen.current = true;
          }}
          launch={launch}
        />
        <section id="process">
          <div className="eyebrow">How it works</div>
          <h2>From first email to fixes</h2>
          <div className="steps">
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 5H22V19H2ZM2 6l10 8L22 6" />
              </svg>
              <h3>Tell us what matters</h3>
              <p>
                Start with your product type and the task you care about most.
                We’ll agree on scope, devices, timing, and cost before testing.
              </p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6" />
              </svg>
              <h3>We test your build</h3>
              <p>
                We follow real user journeys, try unexpected inputs, and repeat
                failures to find out exactly when things break.
              </p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 2h10l6 6v14H4ZM14 2v6h6M8 12h8M8 16h6" />
              </svg>
              <h3>Prioritize your fixes</h3>
              <p>
                Use the report to tackle blockers first. We can retest fixes in
                your next build to check that the issue is gone.
              </p>
            </article>
          </div>
        </section>
        <section id="faq" className="split">
          <div>
            <div className="eyebrow">FAQ</div>
            <h2>Before you start</h2>
          </div>
          <div>
            <details open>
              <summary>How much will testing cost?</summary>
              <p>
                The quote depends on the features, devices, and browsers you
                want covered. If you have a limited budget, tell us which task
                matters most so we can discuss a smaller scope.
              </p>
            </details>
            <details>
              <summary>Can I ask before the build is ready?</summary>
              <p>
                Yes. You can start with a short description and an estimated
                release date. We’ll discuss access when it’s time to test.
              </p>
            </details>
            <details>
              <summary>How long does testing take?</summary>
              <p>
                Timing depends on the agreed coverage and the build’s readiness.
                Share your deadline so we can discuss what fits before you
                commit.
              </p>
            </details>
            <details>
              <summary>Do you fix bugs too?</summary>
              <p>
                Our focus is manual testing. We document each issue for your
                developers and can retest their fixes.
              </p>
            </details>
          </div>
        </section>
        <section id="about" className="split">
          <div className="eyes" ref={mark}>
            <img
              className="pair"
              src="/eyes.png"
              alt="Kila and Atis’s signature eyes"
            />
            <img className="pair" src="/eyes.png" alt="" />
          </div>
          <div>
            <div className="eyebrow">About Kilatis</div>
            <h2>A closer look, from Naga.</h2>
            <p>
              In Filipino, <i>kilatis</i> means to examine closely. We’re a
              student-led QA team in Naga City, Philippines, working with
              developers locally and internationally. We test by hand, from the
              first playable build to the last check before launch.
            </p>
            <button onClick={() => launch(false)} className="cta quote">
              Get a QA quote
            </button>
          </div>
        </section>
      </main>
      <footer>
        <a className="logo" href="#top">
          <img alt="Kilatis" src="/logo.png" />
        </a>
        <a href="mailto:kilatis.business@gmail.com">
          kilatis.business@gmail.com
        </a>
        <a
          href="https://www.facebook.com/share/1A8M3kRZCc/"
          target="_blank"
          rel="noopener"
        >
          Facebook
        </a>
        <a href="#top">Back to top</a>
      </footer>
      <Planner ref={planner} />
    </>
  );
}
function Reports({
  selected,
  choose,
  launch,
}: {
  selected: number;
  choose: (i: number) => void;
  launch: (service: boolean) => void;
}) {
  const [goal, desc, list, issue, device, expected, actual, steps] =
    reports[selected];
  return (
    <section id="work" className="showcase">
      <div className="eyebrow">Testing services</div>
      <h2>See what you’ll get</h2>
      <p className="copy">
        Choose a product to explore what we test and see a sample finding.
      </p>
      <div className="switch" role="group" aria-label="Product type">
        <button
          aria-pressed={selected === 0}
          onClick={() => {
            choose(0);
          }}
          data-kind="0"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 4H22V20H2ZM2 9h20M5 6.5h.1m3 0h.1M9 14l2 2 4-4" />
          </svg>{" "}
          Websites
        </button>
        <button
          aria-pressed={selected === 1}
          onClick={() => {
            choose(1);
          }}
          data-kind="1"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2" />
          </svg>{" "}
          Mobile apps
        </button>
        <button
          aria-pressed={selected === 2}
          onClick={() => {
            choose(2);
          }}
          data-kind="2"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 6h8q4 0 5 6l1 5q0 4-4 1l-2-2H8l-2 2q-4 3-4-1l1-5q1-6 5-6M6 11h4M8 9v4m7-1h.1m2-2h.1" />
          </svg>{" "}
          Games
        </button>
      </div>
      <div className="split">
        <div className="scope">
          <h3 id="goal">{goal}</h3>
          <p className="copy" id="desc">
            {desc}
          </p>
          <ul id="checks">
            {list.map((x) => (
              <li key={x}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12l5 5L20 6" />
                </svg>{" "}
                {x}
              </li>
            ))}
          </ul>
          <button
            onClick={() => launch(true)}
            className="cta quote blue"
            id="serviceQuote"
          >
            Get a QA quote
          </button>
        </div>
        <article className="paper">
          <div className="between">
            <div className="line small">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 2h10l6 6v14H4ZM14 2v6h6M8 12h8M8 16h6" />
              </svg>{" "}
              Sample report
            </div>
            <span className="high">High severity</span>
          </div>
          <div className="core">
            <h3 id="issue" aria-live="polite">
              {issue}
            </h3>
            <p className="meta" id="device">
              {device}
            </p>
            <div className="result">
              <strong>Expected</strong>
              <span id="expected">{expected}</span>
            </div>
            <div className="result bad">
              <strong>Actual</strong>
              <span id="actual">{actual}</span>
            </div>
            <details id="repro">
              <summary>Steps to reproduce</summary>
              <ol id="steps">
                {steps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <p id="repeat">
                {selected === 0 ? "Reproduced in 3 of 3 attempts." : ""}
              </p>
            </details>
          </div>
        </article>
      </div>
    </section>
  );
}
