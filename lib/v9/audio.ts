/** WebAudio bleeps. No files, off by default, context only created after the user opts in. */
export type SfxKind = "jump" | "coin" | "hit" | "select" | "start" | "tick" | "stage" | "boom" | "hurt";

interface Note {
  f: number;
  d: number;
  type?: OscillatorType;
  slide?: number;
  vol?: number;
  at?: number;
}

const SOUNDS: Record<SfxKind, Note[]> = {
  jump: [{ f: 280, slide: 640, d: 0.16, type: "square", vol: 0.07 }],
  coin: [
    { f: 988, d: 0.07, type: "square", vol: 0.07 },
    { f: 1319, d: 0.2, type: "square", vol: 0.07, at: 0.07 },
  ],
  hit: [{ f: 220, slide: 90, d: 0.18, type: "sawtooth", vol: 0.08 }],
  hurt: [{ f: 160, slide: 60, d: 0.3, type: "sawtooth", vol: 0.09 }],
  select: [{ f: 660, d: 0.05, type: "square", vol: 0.05 }],
  tick: [{ f: 520, d: 0.02, type: "square", vol: 0.018 }],
  start: [
    { f: 523, d: 0.09, type: "square", vol: 0.06 },
    { f: 659, d: 0.09, type: "square", vol: 0.06, at: 0.09 },
    { f: 784, d: 0.09, type: "square", vol: 0.06, at: 0.18 },
    { f: 1047, d: 0.25, type: "square", vol: 0.06, at: 0.27 },
  ],
  stage: [
    { f: 392, d: 0.06, type: "triangle", vol: 0.07 },
    { f: 523, d: 0.1, type: "triangle", vol: 0.07, at: 0.06 },
  ],
  boom: [{ f: 140, slide: 30, d: 0.5, type: "sawtooth", vol: 0.1 }],
};

export class Sfx {
  private ctx: AudioContext | null = null;
  enabled = false;

  async enable(): Promise<void> {
    this.enabled = true;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) {
        this.enabled = false;
        return;
      }
      this.ctx = new Ctor();
    }
    if (this.ctx.state === "suspended") await this.ctx.resume();
  }

  disable(): void {
    this.enabled = false;
  }

  play(kind: SfxKind): void {
    const ctx = this.ctx;
    if (!this.enabled || !ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    for (const n of SOUNDS[kind]) {
      const t0 = now + (n.at ?? 0);
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = n.type ?? "square";
      osc.frequency.setValueAtTime(n.f, t0);
      if (n.slide) osc.frequency.exponentialRampToValueAtTime(n.slide, t0 + n.d);
      g.gain.setValueAtTime(n.vol ?? 0.05, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.d);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + n.d + 0.02);
    }
  }

  dispose(): void {
    this.enabled = false;
    void this.ctx?.close();
    this.ctx = null;
  }
}
