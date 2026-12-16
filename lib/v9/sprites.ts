/** Pixel-art sprites defined as strings and baked to offscreen canvases once. */

const PAL: Record<string, string> = {
  o: "#120b2e", // outline
  h: "#22e3c6", // hair
  H: "#14a893",
  s: "#f4c6a0", // skin
  S: "#d79a74",
  v: "#4df2ff", // visor
  V: "#ffffff",
  j: "#ff2e88", // jacket
  J: "#b3195f",
  y: "#ffe14d", // zipper
  p: "#2a2f7a", // pants
  b: "#f4f0ff", // boots
  B: "#8a82b8",
};

const BODY = [
  "..h..hh..h..",
  "..hhhhhhhh..",
  ".ohhhhhhhho.",
  ".ohssssssho.",
  ".ossvvvvVvo.",
  ".osssssssso.",
  "..osssssso..",
  "..oojjjjoo..",
  ".ojjjyjjjjo.",
  "ojjjjyjjjjjo",
  "osjjjyjjjjso",
  "osJjjyjjjJso",
  ".oJjjyjjjJo.",
];

const LEGS: Record<string, string[]> = {
  stand: ["..oppppppo..", "..opppopppo.", "..opppopppo.", "..obbbobbbo.", ".oBBBo.oBBBo"],
  // "short" drops one leg row: used for the idle breathing frame (body sinks 1px)
  short: ["..oppppppo..", "..opppopppo.", "..obbbobbbo.", ".oBBBo.oBBBo"],
  w0: ["..oppppppo..", ".oppo..oppo.", ".oppo..oppo.", ".obbo..obbo.", "obbBo..oBbbo"],
  w1: ["..oppppppo..", "..opppoppo..", "..oppo.oppo.", "..obbo.obbo.", "..oBBo.oBBo."],
  w2: ["..oppppppo..", "..oppo.oppo.", ".oppo...oppo", ".obbo...obbo", "obbBo...oBbb"],
  jump: ["..oppppppo..", ".oppo..oppo.", "..obbo.obbo.", "............", "............"],
};

export type PlayerFrame = "idle0" | "idle1" | "w0" | "w1" | "w2" | "w3" | "jump";

function compose(frame: PlayerFrame): string[] {
  switch (frame) {
    case "idle0": return [...BODY, ...LEGS.stand];
    case "idle1": return ["............", ...BODY, ...LEGS.short];
    case "w0": return [...BODY, ...LEGS.w0];
    case "w1": return [...BODY, ...LEGS.w1];
    case "w2": return [...BODY, ...LEGS.w2];
    case "w3": return [...BODY, ...LEGS.w1];
    case "jump": return [...BODY, ...LEGS.jump];
  }
}

function bake(rows: string[], pal: Record<string, string>, flip: boolean, scale = 1): HTMLCanvasElement {
  const w = rows[0].length;
  const c = document.createElement("canvas");
  c.width = w * scale;
  c.height = rows.length * scale;
  const x = c.getContext("2d")!;
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < w; rx++) {
      const k = row[flip ? w - 1 - rx : rx];
      if (k !== "." && pal[k]) {
        x.fillStyle = pal[k];
        x.fillRect(rx * scale, ry * scale, scale, scale);
      }
    }
  });
  return c;
}

export const PLAYER_W = 12;
export const PLAYER_H = 18;

export interface PlayerSprites {
  right: Record<PlayerFrame, HTMLCanvasElement>;
  left: Record<PlayerFrame, HTMLCanvasElement>;
}

export function bakePlayer(): PlayerSprites {
  const frames: PlayerFrame[] = ["idle0", "idle1", "w0", "w1", "w2", "w3", "jump"];
  const make = (flip: boolean) =>
    Object.fromEntries(frames.map((f) => [f, bake(compose(f), PAL, flip)])) as Record<PlayerFrame, HTMLCanvasElement>;
  return { right: make(false), left: make(true) };
}

/** Bake the idle player at integer `scale` (used for the big portrait in the stats panel). */
export function bakePortrait(scale: number): HTMLCanvasElement {
  return bake(compose("idle0"), PAL, false, scale);
}

const BUG = [
  "..o.....o..",
  "...o...o...",
  "..ooooooo..",
  ".oo.ooo.oo.",
  "ooooooooooo",
  "o.ooooooo.o",
  "o.o.....o.o",
  "...oo.oo...",
];
export const BOSS_W = 11;
export const BOSS_H = 8;

export function bakeBoss(scale: number): { normal: HTMLCanvasElement; hurt: HTMLCanvasElement } {
  const mk = (body: string, eye: string) => {
    const rows = BUG.map((r) => r.replace(/o/g, "o"));
    const c = document.createElement("canvas");
    c.width = BOSS_W * scale;
    c.height = BOSS_H * scale;
    const x = c.getContext("2d")!;
    rows.forEach((row, ry) => {
      for (let rx = 0; rx < BOSS_W; rx++) {
        if (row[rx] === "o") {
          x.fillStyle = body;
          x.fillRect(rx * scale, ry * scale, scale, scale);
        }
      }
    });
    // eyes
    x.fillStyle = eye;
    x.fillRect(3 * scale, 3 * scale, scale, scale);
    x.fillRect(7 * scale, 3 * scale, scale, scale);
    return c;
  };
  return { normal: mk("#ff2e88", "#120b2e"), hurt: mk("#ffffff", "#ff2e88") };
}
