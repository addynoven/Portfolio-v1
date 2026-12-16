"use client";

import { memo, useEffect, useRef } from "react";
import { PROFILE, type Project } from "@/lib/v7/profile";
import { ARCADE_BIO, SKILLS } from "@/lib/v9/data";
import { bakePortrait } from "@/lib/v9/sprites";
import { Heart } from "./pixel-icons";

/** Paragraph whose characters are typed by the game loop. The full text always lives in the DOM. */
export const Typed = memo(function Typed({ text, className }: { text: string; className?: string }) {
  return (
    <p className={`v9-typed ${className ?? ""}`} data-typed data-full={text}>
      <span data-shown suppressHydrationWarning />
      <span data-rest suppressHydrationWarning>
        {text}
      </span>
    </p>
  );
});

interface PanelProps {
  on: boolean;
  index: number;
  total: number;
  setRef: (el: HTMLElement | null) => void;
}

function Shell({
  on,
  setRef,
  id,
  kind,
  labelledBy,
  children,
  color,
}: {
  on: boolean;
  setRef: (el: HTMLElement | null) => void;
  id: string;
  kind: string;
  labelledBy: string;
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <section
      ref={setRef}
      id={id}
      className={`v9-panel v9-${kind} ${on ? "on" : ""}`}
      aria-labelledby={labelledBy}
      style={color ? ({ ["--c" as string]: color } as React.CSSProperties) : undefined}
    >
      {children}
    </section>
  );
}

export function TitlePanel({ on, setRef, started, onStart }: Omit<PanelProps, "index" | "total"> & { started: boolean; onStart: () => void }) {
  return (
    <Shell on={on} setRef={setRef} id="v9-title" kind="title" labelledBy="v9-title-h">
      <p className="v9-eyebrow">★ 1 PLAYER ★</p>
      <h1 id="v9-title-h" aria-label={PROFILE.name}>
        <span aria-hidden="true">ADITYA</span>
        <span aria-hidden="true">SAHU</span>
      </h1>
      <p className="v9-sub">
        {PROFILE.alias.toUpperCase()} · {PROFILE.role.toUpperCase()} · {PROFILE.place.toUpperCase()}
      </p>
      {started ? (
        <p className="v9-hint">SCROLL OR PRESS ← → / A D TO WALK ▶</p>
      ) : (
        <button type="button" className="v9-press" onClick={onStart}>
          PRESS START
        </button>
      )}
      <p className="v9-controls">
        <span>SCROLL / ← → / A D: WALK</span>
        <span>SPACE: JUMP</span>
        <span>ENTER: START</span>
      </p>
    </Shell>
  );
}

export function StatsPanel({ on, setRef }: Omit<PanelProps, "index" | "total">) {
  const portrait = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = portrait.current;
    if (!c) return;
    const img = bakePortrait(8);
    c.width = img.width;
    c.height = img.height;
    c.getContext("2d")!.drawImage(img, 0, 0);
  }, []);
  return (
    <Shell on={on} setRef={setRef} id="v9-stats" kind="stats" labelledBy="v9-stats-h" color="#4df2ff">
      <p className="v9-eyebrow">&gt; PLAYER 1</p>
      <div className="v9-statgrid">
        <canvas ref={portrait} className="v9-portrait" role="img" aria-label="Pixel-art portrait of Neon" />
        <div>
          <h2 id="v9-stats-h">
            {PROFILE.alias.toUpperCase()} <small>the full-stack class</small>
          </h2>
          <Typed text={ARCADE_BIO} className="v9-body" />
          <ul className="v9-bars" aria-label="Skills">
            {SKILLS.map((s) => (
              <li key={s.label}>
                <span>{s.label}</span>
                <i style={{ ["--w" as string]: `${s.value}%` } as React.CSSProperties} />
                <b>{s.value}</b>
              </li>
            ))}
          </ul>
          <ul className="v9-achv" aria-label="Achievements">
            {PROFILE.stats.map((s) => (
              <li key={s.label}>
                <b>{s.value}</b> {s.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

export function ProjectPanel({
  on,
  setRef,
  project,
  n,
  total,
  collected,
}: Omit<PanelProps, "index" | "total"> & { project: Project; n: number; total: number; collected: boolean }) {
  const world = 1 + Math.floor((n - 1) / 3);
  const level = ((n - 1) % 3) + 1;
  const hid = `v9-project-${n}`;
  return (
    <Shell on={on} setRef={setRef} id={hid} kind="project" labelledBy={`${hid}-h`} color={project.color}>
      <div className="v9-dialog-head">
        <span className="v9-tag">
          WORLD {world}-{level}
        </span>
        <span className="v9-count">
          {n}/{total}
        </span>
      </div>
      <h2 id={`${hid}-h`}>{project.title}</h2>
      <p className="v9-kind">CLASS: {project.kind}</p>
      <Typed text={project.description} className="v9-body" />
      <p className="v9-coin">
        {collected ? "COIN COLLECTED" : "COIN WAITING"}
        <span className="v9-caret" aria-hidden="true" />
      </p>
    </Shell>
  );
}

export function QuestPanel({ on, setRef }: Omit<PanelProps, "index" | "total">) {
  return (
    <Shell on={on} setRef={setRef} id="v9-quest" kind="quest" labelledBy="v9-quest-h" color="#ffe14d">
      <p className="v9-eyebrow">&gt; SIDE QUESTS</p>
      <h2 id="v9-quest-h">QUEST LOG</h2>
      <ol className="v9-quests">
        {PROFILE.timeline.map((t, i) => (
          <li key={t.company} style={{ ["--i" as string]: i } as React.CSSProperties}>
            <b>{t.year}</b>
            <span>
              {t.role} — {t.company}
            </span>
            <em className={i === 0 ? "live" : ""}>{i === 0 ? "IN PROGRESS" : "CLEARED"}</em>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

export function BossPanel({
  on,
  setRef,
  bossHp,
  bossDefeated,
  selected,
}: Omit<PanelProps, "index" | "total"> & { bossHp: number; bossDefeated: boolean; selected: number }) {
  const line = bossDefeated
    ? "BUG.EXE has been squashed. STAGE CLEAR! +5000"
    : "A wild BUG.EXE appears! Stomp it with SPACE, or skip the fight and pick a path.";
  return (
    <Shell on={on} setRef={setRef} id="v9-boss" kind="boss" labelledBy="v9-boss-h" color="#ff2e88">
      <p className="v9-eyebrow">&gt; FINAL STAGE</p>
      <h2 id="v9-boss-h">CONTINUE?</h2>
      <Typed text={line} className="v9-body" />
      <p className="v9-bosshp" aria-label={`Boss health ${bossHp} of 3`}>
        BUG.EXE{" "}
        {[0, 1, 2].map((i) => (
          <Heart key={i} on={i < bossHp} />
        ))}
      </p>
      <nav aria-label="Contact links">
        <ul className="v9-menu">
          {PROFILE.links.map((l, i) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                data-menu={i}
                data-sel={selected === i}
                tabIndex={on ? 0 : -1}
              >
                <span className="v9-arrow" aria-hidden="true">
                  ▶
                </span>
                {l.label.toUpperCase()}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="v9-controls">
        <span>↑ ↓ SELECT</span>
        <span>ENTER OPEN</span>
      </p>
    </Shell>
  );
}
