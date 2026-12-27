import {
  useImperativeHandle,
  useState,
  useRef,
  useEffect,
  type Ref,
  type FormEvent,
} from "react";
import { products, routes, generic } from "./data";
const icons = [
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 8V6a4 4 0 0 1 8 0v2M6 8h12v8a6 6 0 0 1-12 0ZM12 11v10M3 5l3 4M21 5l-3 4M2 13h4m12 0h4M3 21l3-4m15 4-3-4" />
  </svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 4H22V20H2ZM2 9h20M5 6.5h.1m3 0h.1M9 14l2 2 4-4" />
  </svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2" />
  </svg>,
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M8 6h8q4 0 5 6l1 5q0 4-4 1l-2-2H8l-2 2q-4 3-4-1l1-5q1-6 5-6M6 11h4M8 9v4m7-1h.1m2-2h.1" />
  </svg>,
];
export type PlannerHandle = { start: (kind: number | null) => void };
export default function Planner({ ref }: { ref: Ref<PlannerHandle> }) {
  const box = useRef<HTMLDialogElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const [stage, setStage] = useState(0),
    [product, setProduct] = useState(-1),
    [priority, setPriority] = useState(-1),
    [note, setNote] = useState(""),
    [status, setStatus] = useState("");
  function select(i: number) {
    if (product !== i) setPriority(-1);
    setProduct(i);
  }
  useImperativeHandle(ref, () => ({
    start(kind) {
      if (kind !== null) select(kind);
      setStage(kind === null ? 0 : 1);
      box.current?.showModal();
      heading.current?.focus();
    },
  }));
  useEffect(() => {
    setStatus("");
    if (box.current?.open) {
      box.current.scrollTop = 0;
      heading.current?.focus({ preventScroll: true });
    }
  }, [stage]);
  const items = stage
    ? [...(routes[product] ?? []), generic].map((a) => a[0])
    : products;
  const route = routes[product]?.[priority] ?? generic;
  const tasks = [
    ...route.slice(1),
    "Rank issues by impact and document how to reproduce them",
  ];
  const subject = "QA quote request | " + products[product];
  const body = [
    "Hi Kilatis!",
    "Could I get a testing quote?",
    "Project: " + products[product],
    "Priority: " + route[0],
    "Suggested scope:",
    ...tasks.map((t) => "- " + t),
    note.trim(),
    "Please confirm the coverage, estimated cost and timeline. Thank you!",
  ]
    .filter(Boolean)
    .join("\r\n");
  function send(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: "kilatis.business@gmail.com",
      su: subject,
      body,
    });
    window.open(
      "https://mail.google.com/mail/?" + params.toString(),
      "_blank",
      "noopener,noreferrer",
    );
    setStatus(
      "If Gmail didn’t open, copy the brief and email it to the address above.",
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus("Brief copied. Paste it into your message to Kilatis.");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <dialog
      ref={box}
      onClick={(e) => {
        const d = e.currentTarget,
          r = d.getBoundingClientRect();
        if (
          e.target === d &&
          (e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom)
        )
          d.close();
      }}
      aria-labelledby="title"
      id="brief"
    >
      <div className="track">
        <button
          type="button"
          id="back"
          disabled={!stage}
          onClick={() => setStage(stage - 1)}
          aria-label="Back"
        >
          ←
        </button>
        <div className="meter">
          <i style={{ width: ((stage + 1) * 100) / 3 + "%" }} />
        </div>
        <span id="count">{stage + 1} / 3</span>
        <button
          type="button"
          className="closeGuide"
          onClick={() => box.current?.close()}
          aria-label="Close"
        >
          ×
        </button>
      </div>
      <div key={stage} className="guide pop">
        <div className={"face " + ["kila", "atis", "duo"][stage]}>
          <img src="/bug-hunt.png" alt="" />
        </div>
        <div className="speech">
          <div id="guideName">{["Kila", "Atis", "Kila + Atis"][stage]}</div>
          <h2 id="title" ref={heading} tabIndex={-1}>
            {
              [
                "What are you building?",
                "What should we test first?",
                "Your starter test plan",
              ][stage]
            }
          </h2>
        </div>
      </div>
      <div id="choices" hidden={stage === 2}>
        {stage !== 2 &&
          items.map((label, j) => (
            <button
              type="button"
              key={label}
              aria-pressed={j === (stage ? priority : product)}
              onClick={() => {
                if (stage) setPriority(j);
                else select(j);
                setStage(stage + 1);
              }}
            >
              {!stage && icons[j]}
              {label}
            </button>
          ))}
      </div>
      <p id="direct" hidden={stage === 2}>
        Email{" "}
        <span style={{ userSelect: "all" }}>kilatis.business@gmail.com</span>
        {" · "}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=kilatis.business@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Gmail
        </a>
      </p>
      <form id="request" hidden={stage !== 2} onSubmit={send}>
        <div id="plan">
          <strong id="target">
            {products[product]} ·{" "}
            {priority === 3 ? "Core user journey" : route[0]}
          </strong>
          <ul id="tasks">
            {tasks.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <label className="label" htmlFor="note">
          Anything to add? <small>(optional)</small>
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setStatus("");
          }}
          rows={2}
          maxLength={420}
          placeholder="Your launch date, devices or a specific concern"
        ></textarea>
        <button className="cta" type="submit">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 5H22V19H2ZM2 6l10 8L22 6" />
          </svg>{" "}
          Open quote in Gmail
        </button>
        <div className="fallback">
          Review and send in Gmail, or copy the brief and email it to
          <br />
          <span style={{ userSelect: "all" }}>kilatis.business@gmail.com</span>
          <br />
          <button id="copy" onClick={copy} type="button">
            Copy brief
          </button>{" "}
          or{" "}
          <a
            target="_blank"
            rel="noopener"
            href="https://www.facebook.com/share/1A8M3kRZCc/"
          >
            open Facebook
          </a>
          .
          <div id="status" role="status">
            {status === "manual" ? (
              <>
                Select and copy your brief below.
                <textarea
                  readOnly
                  aria-label="Your project brief"
                  value={body}
                  ref={(t) => {
                    t?.select();
                  }}
                />
              </>
            ) : (
              status
            )}
          </div>
        </div>
      </form>
    </dialog>
  );
}
