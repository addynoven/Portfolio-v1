"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/v7/profile";
import { STAGES, STAGE_INDEX } from "@/lib/v9/data";
import { ArcadeEngine } from "@/lib/v9/engine";
import { CoinIcon, Heart } from "./pixel-icons";
import { BossPanel, ProjectPanel, QuestPanel, StatsPanel, TitlePanel } from "./panels";

const PROJECTS = PROFILE.projects.length;

export function ArcadePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const spacers = useRef<(HTMLDivElement | null)[]>([]);
  const panels = useRef<(HTMLElement | null)[]>([]);
  const engine = useRef<ArcadeEngine | null>(null);

  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [coins, setCoins] = useState<ReadonlySet<number>>(new Set());
  const [hp, setHp] = useState(3);
  const [boss, setBoss] = useState({ hp: 3, defeated: false });
  const [sound, setSound] = useState(false);
  const [calm, setCalm] = useState(false);
  const [selected, setSelected] = useState(0);
  const [announce, setAnnounce] = useState("");
  const calmRef = useRef(calm);

  // Respect prefers-reduced-motion before first paint: the calm layout is static.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setCalm(true);
  }, []);

  useEffect(() => {
    calmRef.current = calm;
    engine.current?.setCalm(calm);
  }, [calm]);

  useEffect(() => {
    const eng = new ArcadeEngine(
      {
        canvas: canvasRef.current!,
        scoreEl: scoreRef.current!,
        barEl: barRef.current!,
        spacers: spacers.current.filter((e): e is HTMLDivElement => !!e),
        panels: panels.current.filter((e): e is HTMLElement => !!e),
        stages: [...STAGES],
      },
      {
        onStage: (i) => {
          setActive(i);
          setAnnounce(`Stage ${i + 1} of ${STAGES.length}: ${STAGES[i].label}`);
        },
        onCoin: (stage) => setCoins((c) => new Set(c).add(stage)),
        onStart: () => setStarted(true),
        onBoss: (h, defeated) => setBoss({ hp: h, defeated }),
        onHp: (h) => setHp(h),
      },
    );
    engine.current = eng;
    eng.setCalm(calmRef.current);
    if (!calmRef.current) eng.run();
    if (window.scrollY > 6) setStarted(true);
    return () => {
      eng.destroy();
      engine.current = null;
    };
  }, []);

  // ↑/↓ move the CONTINUE? menu cursor on the final stage (←/→ keep walking).
  useEffect(() => {
    if (active !== STAGE_INDEX.boss || calm) return;
    const links = PROFILE.links.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      setSelected((s) => {
        const next = (s + (e.key === "ArrowDown" ? 1 : links - 1)) % links;
        document.querySelector<HTMLAnchorElement>(`[data-menu="${next}"]`)?.focus();
        engine.current?.sfx.play("select");
        return next;
      });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, calm]);

  const startGame = useCallback(() => engine.current?.startGame(), []);
  const toggleSound = useCallback(async () => {
    const next = !sound;
    setSound(next);
    await engine.current?.setSound(next);
  }, [sound]);

  const setPanel = (i: number) => (el: HTMLElement | null) => {
    panels.current[i] = el;
  };
  const isOn = (i: number) => calm || active === i;

  return (
    <div className="v9-root" data-calm={calm} data-started={started}>
      <canvas ref={canvasRef} className="v9-canvas" aria-hidden="true" />
      <div className="v9-crt" aria-hidden="true" />

      <header className="v9-hud">
        <div className="v9-hud-row">
          <span className="v9-hud-name">
            {PROFILE.alias.toUpperCase()}{" "}
            <span className="v9-hearts" role="img" aria-label={`Health ${hp} of 3`}>
              {[0, 1, 2].map((i) => (
                <Heart key={i} on={i < hp} />
              ))}
            </span>
          </span>
          <span className="v9-hud-score">
            SCORE <span ref={scoreRef}>000000</span>
          </span>
          <span className="v9-hud-coins" aria-label={`Coins ${coins.size} of ${PROJECTS}`}>
            <CoinIcon /> {coins.size}/{PROJECTS}
          </span>
          <span className="v9-hud-btns">
            <button type="button" onClick={toggleSound} aria-pressed={sound} title="Toggle sound">
              SND {sound ? "ON" : "OFF"}
            </button>
            <button type="button" onClick={() => setCalm((c) => !c)} aria-pressed={calm} title="Calm mode: static, no motion">
              CALM {calm ? "ON" : "OFF"}
            </button>
          </span>
        </div>
        <div className="v9-progress" aria-hidden="true">
          <div ref={barRef} />
        </div>
      </header>

      <div className="v9-ui">
        <TitlePanel on={isOn(0)} setRef={setPanel(0)} started={started || calm} onStart={startGame} />
        <StatsPanel on={isOn(STAGE_INDEX.stats)} setRef={setPanel(STAGE_INDEX.stats)} />
        {PROFILE.projects.map((p, i) => {
          const idx = STAGE_INDEX.firstProject + i;
          return (
            <ProjectPanel
              key={p.title}
              on={isOn(idx)}
              setRef={setPanel(idx)}
              project={p}
              n={i + 1}
              total={PROJECTS}
              collected={calm || coins.has(idx)}
            />
          );
        })}
        <QuestPanel on={isOn(STAGE_INDEX.quest)} setRef={setPanel(STAGE_INDEX.quest)} />
        <BossPanel
          on={isOn(STAGE_INDEX.boss)}
          setRef={setPanel(STAGE_INDEX.boss)}
          bossHp={boss.hp}
          bossDefeated={boss.defeated}
          selected={selected}
        />
      </div>

      {/* Scroll track: one invisible spacer per stage defines where each stage starts. */}
      <div className="v9-track" aria-hidden="true">
        {STAGES.map((s, i) => (
          <div
            key={`${s.kind}-${i}`}
            ref={(el) => {
              spacers.current[i] = el;
            }}
            className={`v9-spacer v9-spacer-${s.kind}`}
          />
        ))}
      </div>

      <button type="button" className="v9-jump" onClick={() => engine.current?.jump()} aria-label="Jump">
        A
      </button>
      <div className="v9-sr" role="status" aria-live="polite">
        {announce}
      </div>
    </div>
  );
}
