import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Wire a Lenis instance to GSAP's ticker + ScrollTrigger.
 * Returns a disposer that undoes everything (ticker callback, listener, instance).
 */
export function startSmoothScroll(lerp: number, lagSmoothing: boolean): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp });
  const onScroll = () => ScrollTrigger.update();
  const tick = (time: number) => lenis.raf(time * 1000);
  lenis.on("scroll", onScroll);
  gsap.ticker.add(tick);
  if (!lagSmoothing) gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.off("scroll", onScroll);
    lenis.destroy();
    if (!lagSmoothing) gsap.ticker.lagSmoothing(500, 33);
  };
}
