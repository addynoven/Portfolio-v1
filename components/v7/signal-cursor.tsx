"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Blend-mode cursor that grows over interactive elements. Cleans up fully on unmount. */
export function SignalCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cur = ref.current;
    if (!cur || !window.matchMedia("(pointer: fine)").matches) return;

    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cur.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    };
    const grow = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("a,.card,.tl .row")) cur.classList.add("big");
    };
    const shrink = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("a,.card,.tl .row")) cur.classList.remove("big");
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", grow);
    document.addEventListener("pointerout", shrink);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", grow);
      document.removeEventListener("pointerout", shrink);
      gsap.ticker.remove(tick);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true" />;
}
