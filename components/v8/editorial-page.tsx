"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/lib/v7/profile";
import { startSmoothScroll } from "@/lib/v7/lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const pad = (n: number) => String(n).padStart(2, "0");

export function EditorialPage() {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const previewTitle = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root.current!);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stopScroll = startSmoothScroll(0.08, true);

        gsap
          .timeline()
          .to(q(".curtain"), { yPercent: -100, duration: 1.1, ease: "expo.inOut", delay: 0.6 })
          .from(q(".hero h1 .l>span"), { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.1 }, "-=.5")
          .from(q(".hero .row>div"), { opacity: 0, y: 16, stagger: 0.1, duration: 0.8 }, "-=.7");

        q(".item").forEach((it) =>
          gsap.from(it, {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: it, start: "top 90%" },
          }),
        );
        gsap.to(q("#v8-mq"), {
          xPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: q(".marq")[0], start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from(q("#v8-q"), {
          opacity: 0.1,
          y: 60,
          scrollTrigger: { trigger: q("#v8-q")[0], start: "top 85%", end: "top 35%", scrub: true },
        });

        // hover preview chases the cursor with lag
        const pv = preview.current!;
        let x = 0;
        let y = 0;
        let px = 0;
        let py = 0;
        const onMove = (e: PointerEvent) => {
          x = e.clientX;
          y = e.clientY;
        };
        const tick = () => {
          px += (x - px) * 0.12;
          py += (y - py) * 0.12;
          pv.style.left = px + "px";
          pv.style.top = py + "px";
        };
        window.addEventListener("pointermove", onMove);
        gsap.ticker.add(tick);

        return () => {
          window.removeEventListener("pointermove", onMove);
          gsap.ticker.remove(tick);
          stopScroll();
        };
      });
    },
    { scope: root },
  );

  const showPreview = (color: string, title: string) => {
    const pv = preview.current;
    if (!pv) return;
    pv.style.background = color;
    if (previewTitle.current) previewTitle.current.textContent = title;
    pv.classList.add("on");
  };
  const hidePreview = () => preview.current?.classList.remove("on");

  return (
    <div ref={root}>
      <div className="curtain" aria-hidden="true">
        {PROFILE.alias}.
      </div>
      <nav>
        <span>
          {PROFILE.name} — {PROFILE.alias}
        </span>
        <span>
          {PROFILE.role} · Bhopal
        </span>
        <span>
          <a href="#contact">Contact</a>
        </span>
      </nav>

      <main>
        <section className="hero">
          <h1 aria-label="Software, built end to end.">
            <span className="l" aria-hidden="true">
              <span>Software,</span>
            </span>
            <span className="l" aria-hidden="true">
              <span>
                <em>built</em> end
              </span>
            </span>
            <span className="l" aria-hidden="true">
              <span>to end.</span>
            </span>
          </h1>
          <div className="row">
            <div>
              <b>Now</b>
              {PROFILE.role} at {PROFILE.company}, {PROFILE.companyNote}.
            </div>
            <div>
              <b>Makes</b>Android apps, storefronts, developer tools, and lately games.
            </div>
            <div>
              <b>Elsewhere</b>
              {PROFILE.stats[0].value} on LinkedIn · {PROFILE.stats[1].value} contributions this year · @
              {PROFILE.handle}
            </div>
          </div>
        </section>

        <section className="list" aria-labelledby="v8-work">
          <h2 id="v8-work">Selected work</h2>
          <div>
            {PROFILE.projects.map((p, i) => (
              <div
                className="item"
                key={p.title}
                tabIndex={0}
                onPointerEnter={() => showPreview(p.color, p.title)}
                onPointerLeave={hidePreview}
                onFocus={() => showPreview(p.color, p.title)}
                onBlur={hidePreview}
              >
                <span className="n">{pad(i + 1)}</span>
                <span className="t">{p.title}</span>
                <span className="k">{p.kind}</span>
                <p className="d">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="marq" aria-hidden="true">
          <div id="v8-mq">{" Android — Web — SDKs — Games — ".repeat(6)}</div>
        </div>

        <section className="quote" id="v8-q">
          I care about the parts nobody screenshots: the <em>checkout total</em> computed on the server, the
          error state, the update that just works.
        </section>
      </main>

      <footer id="contact">
        <h2>
          Say <em>hello</em>.
        </h2>
        <div className="links">
          {PROFILE.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              {l.label}
            </a>
          ))}
        </div>
      </footer>

      <div className="preview" ref={preview} aria-hidden="true">
        <span ref={previewTitle} />
      </div>
    </div>
  );
}
