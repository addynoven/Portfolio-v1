"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/lib/v7/profile";
import { startSmoothScroll } from "@/lib/v7/lenis";
import { SignalGL } from "./signal-gl";
import { SignalCursor } from "./signal-cursor";
import { LiveClock } from "./signal-clock";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ABOUT =
  "I build things end to end. Storefronts that take real money, Android apps people install, SDKs other developers depend on, and lately, games. Bhopal, India. Always shipping.";

const pad = (n: number) => String(n).padStart(2, "0");

function parseStat(raw: string) {
  return {
    num: parseFloat(raw.replace(/,/g, "")),
    suffix: raw.replace(/[\d.,]/g, ""),
    dec: raw.includes(".") ? 1 : 0,
  };
}

function SplitLine({ text }: { text: string }) {
  return (
    <span className="line" aria-hidden="true">
      {[...text].map((c, i) => (
        <span className="ch" key={i}>
          {c}
        </span>
      ))}
    </span>
  );
}

export function SignalPage() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        el.parentElement?.classList.add("v7-motion");
        const stopScroll = startSmoothScroll(0.09, false);

        gsap.from(q("#v7-title .ch"), {
          yPercent: 115,
          rotate: 8,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.045,
          delay: 0.2,
        });
        gsap.from(q(".hero .meta"), { opacity: 0, y: 20, duration: 1, delay: 1 });
        gsap.to(q("#v7-title"), {
          yPercent: -30,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(q("#v7-mq"), { xPercent: -50, ease: "none", duration: 30, repeat: -1 });

        q<HTMLElement>(".stat .n").forEach((n) => {
          const { num, suffix, dec } = parseStat(n.dataset.n ?? "0");
          const o = { v: 0 };
          n.textContent = "0" + suffix;
          gsap.to(o, {
            v: num,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: n, start: "top 85%" },
            onUpdate: () => {
              n.textContent =
                (dec ? o.v.toFixed(1) : Math.round(o.v).toLocaleString("en-US")) + suffix;
            },
          });
        });

        const t = track.current!;
        gsap.to(t, {
          x: () => -(t.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: q("#v7-work")[0],
            start: "top top",
            end: () => "+=" + (t.scrollWidth - window.innerWidth),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.to(q("#v7-about .w"), {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: q(".about")[0], start: "top 70%", end: "bottom 60%", scrub: true },
        });
        gsap.from(q(".tl .row"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: q("#v7-tl")[0], start: "top 80%" },
        });

        return () => {
          el.parentElement?.classList.remove("v7-motion");
          stopScroll();
        };
      });
    },
    { scope: root },
  );

  const onCardMove = (e: React.PointerEvent<HTMLElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    c.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  };

  const marquee = PROFILE.projects.map((p) => (
    <span key={p.title}>
      {p.title} <i>✦</i>
    </span>
  ));
  const [first, last] = PROFILE.name.split(" ");

  return (
    <div ref={root}>
      <SignalGL />
      <div className="grain" aria-hidden="true" />
      <SignalCursor />
      <nav>
        <span>
          {PROFILE.alias} ® {PROFILE.name}
        </span>
        <span className="live">
          Bhopal <LiveClock timeZone={PROFILE.timeZone} />
        </span>
        <span>Index · Work · Contact</span>
      </nav>
      <main>
        <section className="hero">
          <h1 id="v7-title" aria-label={PROFILE.name}>
            <SplitLine text={first} />
            <SplitLine text={last} />
          </h1>
          <div className="meta">
            <div>
              <b>{PROFILE.role}</b> at {PROFILE.company}
              <br />
              Android · Web · Tools · Games
            </div>
            <div className="scrollcue" aria-hidden="true" />
            <div style={{ textAlign: "right" }}>
              Known online as <b>{PROFILE.alias}</b>
              <br />@{PROFILE.handle}
            </div>
          </div>
        </section>

        <div className="marq" aria-hidden="true">
          <span id="v7-mq">
            {[0, 1, 2, 3].map((n) => (
              <span key={n}>{marquee}</span>
            ))}
          </span>
        </div>

        <section className="stats" aria-label="Numbers">
          {PROFILE.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="n" data-n={s.value}>
                {s.value}
              </div>
              <div className="l">{s.label}</div>
            </div>
          ))}
        </section>

        <section className="work" id="v7-work" aria-label="Selected work">
          <div className="label">Selected work — scroll →</div>
          <div className="track" ref={track}>
            {PROFILE.projects.map((p, i) => (
              <article
                className="card"
                key={p.title}
                style={{ ["--c" as string]: p.color }}
                onPointerMove={onCardMove}
              >
                <div className="glow" aria-hidden="true" />
                <div className="num">
                  {pad(i + 1)} / {pad(PROFILE.projects.length)}
                </div>
                <div>
                  <div className="k">{p.kind}</div>
                  <h3>{p.title}</h3>
                </div>
                <p>{p.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about">
          <p id="v7-about" aria-label={ABOUT}>
            {ABOUT.split(" ").map((w, i) => (
              <span key={i}>
                <span className="w" aria-hidden="true">
                  {w}
                </span>{" "}
              </span>
            ))}
          </p>
        </section>

        <section className="tl" id="v7-tl" aria-label="Experience">
          {PROFILE.timeline.map((t) => (
            <div className="row" key={t.company}>
              <span>{t.year}</span>
              <span>{t.role}</span>
              <span>{t.company}</span>
            </div>
          ))}
        </section>

        <footer>
          <h2>
            Let&apos;s build
            <br />
            something loud.
          </h2>
          <div className="links">
            {PROFILE.links.map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
