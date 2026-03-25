import React, { useState, useRef, useEffect } from "react";

const TASKS = [
  {
    id: 0, label: "Social Presence", icon: "📱",
    steps: [
      "Mondays at 8 AM PST",
      "Analyzing trending topics",
      "Drafting social posts",
      "Generating visual assets",
      "Scheduling for optimal engagement",
    ],
  },
  {
    id: 1, label: "Lead Qualifier", icon: "🎯",
    steps: [
      "Every form submission",
      "Extracting lead data",
      "Enriching with firmographics",
      "Scoring based on ICP",
      "Routing to appropriate sales rep",
    ],
  },
  {
    id: 2, label: "New Opportunity", icon: "💼",
    steps: [
      "Detecting CRM update",
      "Creating deal room in Slack",
      "Assembling account research",
      "Drafting initial outreach",
      "Setting follow-up reminders",
    ],
  },
  {
    id: 3, label: "Security Audit", icon: "🔒",
    steps: [
      "Every 8 hours",
      "Scanning access logs",
      "Checking compliance policies",
      "Identifying anomalies",
      "Generating incident report",
    ],
  },
];

const STEP_MS = 420;
const TASK_GAP = 480;

export function AutomationAnimation() {
  const [phase, setPhase] = useState("idle");
  const [taskStates, setTaskStates] = useState(TASKS.map(() => "idle"));
  const [activeIdx, setActiveIdx] = useState(-1);
  const [termLines, setTermLines] = useState<{text: string, status: string}[]>([]);
  const [termVisible, setTermVisible] = useState(false);
  const timers = useRef<NodeJS.Timeout[]>([]);
  const termBodyRef = useRef<HTMLDivElement>(null);

  // auto-scroll terminal
  useEffect(() => {
    if (termBodyRef.current)
      termBodyRef.current.scrollTop = termBodyRef.current.scrollHeight;
  }, [termLines]);

  const sched = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

  const start = () => {
    if (phase !== "idle") return;
    setPhase("running");
    setTermVisible(true);

    let t = 0;
    TASKS.forEach((task, i) => {
      sched(t, () => {
        setActiveIdx(i);
        setTaskStates(p => { const n=[...p]; n[i]="active"; return n; });
        setTermLines([]);
      });

      task.steps.forEach((step, j) => {
        sched(t + 180 + j * STEP_MS, () => {
          setTermLines(p => { const a=[...p]; a[j]={ text: step, status: "running" }; return a; });
        });
        sched(t + 180 + j * STEP_MS + STEP_MS - 120, () => {
          setTermLines(p => { const a=[...p]; if(a[j]) a[j]={ ...a[j], status: "done" }; return a; });
        });
      });

      const dur = 180 + task.steps.length * STEP_MS + 250;
      sched(t + dur, () => {
        setTaskStates(p => { const n=[...p]; n[i]="done"; return n; });
      });
      t += dur + TASK_GAP;
    });

    sched(t, () => {
      setPhase("done");
      setActiveIdx(-1);
      setTermLines([{ text: "All tasks completed successfully.", status: "done" }]);
    });
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase("idle");
    setTaskStates(TASKS.map(() => "idle"));
    setActiveIdx(-1);
    setTermLines([]);
    setTermVisible(false);
  };

  const doneCount = taskStates.filter(s => s === "done").length;
  const activeTask = activeIdx >= 0 ? TASKS[activeIdx] : null;
  const isRunning = phase === "running";
  const isDone = phase === "done";

  return (
    <div className="root-automation">
      <div className="grid-bg" />

      {/* ── Header ── */}
      <header className="hdr">
        <span className="eyebrow">AI WORKFLOW ENGINE</span>
        <h1 className={`title-auto${isDone ? " title-auto--done" : ""}`}>
          {isDone ? "Workflow Complete." : "Manual. Repetitive. Boring."}
        </h1>
        <p className="subtitle-auto">
          {isDone
            ? `${TASKS.length} tasks automated · 0 humans required`
            : "Click the agent to take over every task in the queue."}
        </p>
      </header>

      {/* ── Belt ── */}
      <div className="belt-section">
        {/* Rail track */}
        <div className={`rail ${phase !== "idle" ? "rail--stopped" : ""}`}>
          <div className="rail-inner" />
        </div>

        {/* Task boxes row */}
        <div className="belt-row">
          {TASKS.map((task, i) => {
            const st = taskStates[i];
            const isAct = activeIdx === i;
            return (
              <div key={task.id} className="belt-item">
                <div className={`tbox tbox--${st}${isAct ? " tbox--highlight" : ""}`}>
                  {isAct && <div className="tbox-sweep" />}
                  {st === "done" && <div className="tbox-glow" />}

                  {/* Status dot */}
                  <div className={`tbox-dot ${st === "done" ? "tbox-dot--done" : isAct ? "tbox-dot--active" : "tbox-dot--idle"}`} />

                  <span className="tbox-icon">
                    {st === "done" ? "✓" : task.icon}
                  </span>
                  <span className="tbox-label">{task.label}</span>
                  <span className={`tbox-status tbox-status--${st}`}>
                    {st === "done" ? "Done" : isAct ? "Processing…" : "Queued"}
                  </span>
                </div>

                {/* Arrow between items */}
                {i < TASKS.length - 1 && (
                  <div className={`belt-arrow ${taskStates[i]==="done" && taskStates[i+1] !== "idle" ? "belt-arrow--lit" : ""}`}>
                    <div className="belt-arrow-line" />
                    <svg viewBox="0 0 6 10" fill="none" className="belt-arrow-head">
                      <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Rail bottom track */}
        <div className={`rail rail--bottom ${phase !== "idle" ? "rail--stopped" : ""}`}>
          <div className="rail-inner" />
        </div>
      </div>

      {/* ── CMD Terminal popup ── */}
      <div className={`term-wrap ${termVisible ? "term-wrap--visible" : ""}`}>
        <div className="term">
          {/* Title bar */}
          <div className="term-bar">
            <div className="term-dots">
              <span className="tdot tdot--red" />
              <span className="tdot tdot--yellow" />
              <span className="tdot tdot--green" />
            </div>
            <span className="term-title-text">
              {isDone
                ? "agent — all done"
                : activeTask
                ? `agent.run("${activeTask.label}")`
                : "agent — initializing"}
            </span>
            <div className="term-badge">
              {isDone ? (
                <span className="term-badge--done">✓ {doneCount}/{TASKS.length}</span>
              ) : (
                <span className="term-badge--run">{doneCount}/{TASKS.length}</span>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="term-body" ref={termBodyRef}>
            {/* Prompt line */}
            <div className="term-prompt">
              <span className="term-prompt-sym">$</span>
              <span className="term-prompt-cmd">
                {isDone ? "workflow.complete()" : activeTask ? `run_task("${activeTask.label}")` : "initializing..."}
              </span>
              {isRunning && <span className="cursor-blink" />}
            </div>

            {/* Step lines */}
            <div className="term-lines">
              {termLines.map((line, i) => (
                <div key={i} className={`tline tline--${line.status}`}>
                  <span className="tline-prefix">
                    {line.status === "done" ? "[✓]" : "[›]"}
                  </span>
                  <span className="tline-text">{line.text}</span>
                  {line.status === "running" && <span className="tline-cursor">▋</span>}
                </div>
              ))}
            </div>

            {/* Done summary */}
            {isDone && (
              <div className="term-done-summary">
                <div className="term-done-line">
                  <span style={{color:"#10b981"}}>✓</span> {TASKS.length} tasks · {TASKS.reduce((a,t)=>a+t.steps.length,0)} sub-steps · 0 errors
                </div>
                <div className="term-done-line" style={{color:"#334155",marginTop:"2px"}}>
                  Process exited with code 0
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Agent ── */}
      <div className="agent-section">
        {/* Vertical connector dots */}
        <div className={`v-connect ${termVisible ? "v-connect--visible" : ""}`}>
          {[0,1,2,3,4].map(d => (
            <div key={d} className={`vdot ${isRunning ? "vdot--pulse" : isDone ? "vdot--done" : ""}`}
              style={{ animationDelay: `${d * 0.12}s` }} />
          ))}
        </div>

        <div className={`agent-ring-wrap ${phase !== "idle" ? "agent-ring-wrap--active" : ""} ${isDone ? "agent-ring-wrap--done" : ""}`}>
          {phase !== "idle" && [0,1,2].map(r => (
            <div key={r} className={`agent-ring ${isDone ? "agent-ring--done" : ""}`}
              style={{ animationDelay: `${r * 0.7}s` }} />
          ))}
          <button
            className={`agent-btn ${isRunning ? "agent-btn--run" : ""} ${isDone ? "agent-btn--done" : ""}`}
            onClick={start}
            disabled={phase !== "idle"}
          >
            <span className="agent-icon">{isDone ? "✓" : "⚡"}</span>
            <span className="agent-label">
              {isDone ? "Complete" : isRunning ? "Running" : "Automate"}
            </span>
            {isRunning && (
              <span className="agent-progress">{doneCount}/{TASKS.length}</span>
            )}
          </button>
        </div>

        {isDone && (
          <button className="reset-btn" onClick={reset}>↺ Reset demo</button>
        )}
      </div>
    </div>
  );
}
