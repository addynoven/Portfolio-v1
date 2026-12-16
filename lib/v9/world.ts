import { drawText, textWidth } from "./font";

/** Seeded PRNG so the city is identical on every load / resize. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  const x = c.getContext("2d")!;
  x.imageSmoothingEnabled = false;
  return [c, x];
}

export interface Layer {
  tile: HTMLCanvasElement;
  /** Emissive details (windows, neon) drawn on top with a flicker alpha. */
  lights: HTMLCanvasElement;
  width: number;
  par: number;
}

export interface Star {
  x: number;
  y: number;
  phase: number;
  big: boolean;
}

export interface World {
  W: number;
  H: number;
  groundY: number;
  sky: HTMLCanvasElement;
  stars: Star[];
  far: Layer;
  mid: Layer;
  near: Layer;
  ground: HTMLCanvasElement;
  /** Antenna beacons in mid-layer tile space. */
  beacons: { x: number; y: number }[];
}

const SKY_BANDS = ["#070415", "#0b0620", "#100829", "#170a33", "#210c3f", "#310f4b", "#4a1356", "#6a1a62", "#8b2468"];
const LIGHT_COLORS = ["#ffe14d", "#4df2ff", "#ff7ab8", "#ffe14d", "#ffb547"];

function dome(x: CanvasRenderingContext2D, cx: number, base: number, r: number, color: string) {
  for (let dy = 0; dy < r; dy++) {
    const hw = Math.floor(Math.sqrt(r * r - dy * dy));
    x.fillStyle = color;
    x.fillRect(cx - hw, base - dy - 1, hw * 2, 1);
  }
}

function mosque(x: CanvasRenderingContext2D, left: number, base: number, H: number, color: string, edge: string) {
  const w = 74;
  const bh = Math.round(H * 0.13);
  x.fillStyle = color;
  x.fillRect(left, base - bh, w, bh);
  x.fillStyle = edge;
  x.fillRect(left, base - bh, w, 1);
  dome(x, left + w / 2, base - bh, 13, color);
  dome(x, left + 18, base - bh, 7, color);
  dome(x, left + w - 18, base - bh, 7, color);
  // finial
  x.fillRect(left + w / 2 - 1, base - bh - 18, 2, 6);
  // minarets
  for (const mx of [left - 4, left + w - 1]) {
    const mh = Math.round(H * 0.3);
    x.fillStyle = color;
    x.fillRect(mx, base - mh, 5, mh);
    x.fillStyle = edge;
    x.fillRect(mx, base - mh, 1, mh);
    x.fillStyle = color;
    x.fillRect(mx - 1, base - mh - 2, 7, 2);
    dome(x, mx + 2.5, base - mh - 2, 4, color);
    x.fillRect(mx + 2, base - mh - 9, 1, 4);
  }
}

function buildFar(W: number, H: number, groundY: number): Layer {
  const tw = 760;
  const [tile, x] = canvas(tw, H);
  const [lights] = canvas(tw, H);
  const r = rng(11);
  const body = "#1a1146";
  const edge = "#2c1d6e";
  let px = 0;
  const mosqueAt = 410;
  while (px < tw) {
    if (px >= mosqueAt - 6 && px < mosqueAt + 80) {
      mosque(x, mosqueAt, groundY, H, body, edge);
      px = mosqueAt + 84;
      continue;
    }
    const w = 14 + Math.floor(r() * 18);
    const h = Math.round(H * (0.12 + r() * 0.26));
    x.fillStyle = body;
    x.fillRect(px, groundY - h, w, h);
    x.fillStyle = edge;
    x.fillRect(px, groundY - h, w, 1);
    if (r() > 0.55) {
      x.fillStyle = body;
      x.fillRect(px + 3, groundY - h - 5, w - 6, 5);
    }
    if (r() > 0.7) x.fillRect(px + (w >> 1), groundY - h - 12, 1, 12);
    px += w + (r() > 0.6 ? 2 : 0);
  }
  return { tile, lights, width: tw, par: 0.1 };
}

function buildMid(W: number, H: number, groundY: number): { layer: Layer; beacons: { x: number; y: number }[] } {
  const tw = 620;
  const [tile, x] = canvas(tw, H);
  const [lights, lx] = canvas(tw, H);
  const r = rng(29);
  const beacons: { x: number; y: number }[] = [];
  const signs = [
    { at: 2, text: "BHOPAL", color: "#ff2e88" },
    { at: 6, text: "NEON", color: "#4df2ff" },
    { at: 9, text: "OPEN", color: "#ffe14d" },
  ];
  let px = 0;
  let i = 0;
  while (px < tw) {
    const w = 26 + Math.floor(r() * 26);
    const h = Math.round(H * (0.2 + r() * 0.3));
    const top = groundY - h;
    x.fillStyle = "#26186b";
    x.fillRect(px, top, w, h);
    x.fillStyle = "#3d2a9c";
    x.fillRect(px, top, w, 1);
    x.fillStyle = "#1d1255";
    x.fillRect(px + w - 3, top + 1, 3, h - 1);
    // rooftop kit
    if (r() > 0.45) {
      x.fillStyle = "#26186b";
      x.fillRect(px + 4, top - 4, 8, 4);
      x.fillRect(px + w - 12, top - 3, 5, 3);
    }
    if (r() > 0.6) {
      x.fillStyle = "#3d2a9c";
      x.fillRect(px + (w >> 1), top - 14, 1, 14);
      beacons.push({ x: px + (w >> 1), y: top - 15 });
    }
    // windows
    for (let wy = top + 5; wy < groundY - 6; wy += 6) {
      for (let wx = px + 4; wx < px + w - 6; wx += 5) {
        if (r() > 0.58) {
          lx.fillStyle = LIGHT_COLORS[Math.floor(r() * LIGHT_COLORS.length)];
          lx.fillRect(wx, wy, 2, 3);
        } else if (r() > 0.8) {
          x.fillStyle = "#1a1050";
          x.fillRect(wx, wy, 2, 3);
        }
      }
    }
    const sign = signs.find((s) => s.at === i);
    if (sign && w >= 30) {
      const sw = textWidth(sign.text, 1) + 4;
      const sx = px + Math.max(2, (w - sw) >> 1);
      const sy = top + 8;
      lx.globalAlpha = 0.25;
      lx.fillStyle = sign.color;
      lx.fillRect(sx - 2, sy - 2, sw + 4, 11);
      lx.globalAlpha = 1;
      lx.fillStyle = "#0b0620";
      lx.fillRect(sx, sy, sw, 7);
      drawText(lx, sign.text, sx + 2, sy + 1, sign.color, 1);
    }
    px += w + (r() > 0.75 ? 3 : 0);
    i++;
  }
  return { layer: { tile, lights, width: tw, par: 0.24 }, beacons };
}

function buildNear(W: number, H: number, groundY: number): Layer {
  const tw = 520;
  const [tile, x] = canvas(tw, H);
  const [lights, lx] = canvas(tw, H);
  const r = rng(57);
  let px = 4;
  let i = 0;
  while (px < tw - 30) {
    const kind = i % 4;
    if (kind === 3) {
      // tree
      x.fillStyle = "#10383f";
      const cx = px + 14;
      for (let dy = 0; dy < 16; dy++) {
        const hw = Math.floor(Math.sqrt(16 * 16 - dy * dy)) >> 1;
        x.fillRect(cx - hw - 2, groundY - 30 - dy + 12, hw * 2 + 4, 1);
      }
      x.fillStyle = "#2b1d5c";
      x.fillRect(cx - 1, groundY - 16, 3, 16);
      px += 34;
      i++;
      continue;
    }
    const w = 40 + Math.floor(r() * 26);
    const h = Math.round(H * (0.12 + r() * 0.09));
    const top = groundY - h;
    x.fillStyle = "#33238a";
    x.fillRect(px, top, w, h);
    x.fillStyle = "#4a35c0";
    x.fillRect(px, top, w, 2);
    x.fillStyle = "#281b6c";
    x.fillRect(px, groundY - 4, w, 4);
    // shop window + door
    lx.fillStyle = "#ffd978";
    lx.globalAlpha = 0.85;
    lx.fillRect(px + 5, top + 10, 12, 9);
    lx.globalAlpha = 1;
    x.fillStyle = "#120b2e";
    x.fillRect(px + w - 14, groundY - 15, 8, 15);
    lx.fillStyle = "#4df2ff";
    lx.fillRect(px + w - 12, top + 10, 4, 3);
    // awning stripes
    for (let a = 0; a < w - 4; a += 4) {
      x.fillStyle = (a / 4) % 2 === 0 ? "#ff2e88" : "#f4f0ff";
      x.fillRect(px + 2 + a, top + 5, 4, 4);
    }
    if (kind === 1) {
      const label = "CHAI";
      const sw = textWidth(label, 1) + 4;
      lx.fillStyle = "#120b2e";
      lx.fillRect(px + 4, top - 8, sw, 7);
      drawText(lx, label, px + 6, top - 7, "#ffb547", 1);
    }
    if (kind === 2) {
      const label = "CAFE";
      const sw = textWidth(label, 1) + 4;
      lx.fillStyle = "#120b2e";
      lx.fillRect(px + 4, top - 8, sw, 7);
      drawText(lx, label, px + 6, top - 7, "#22e3c6", 1);
    }
    px += w + 6;
    i++;
  }
  return { tile, lights, width: tw, par: 0.5 };
}

function buildGround(H: number, groundY: number): HTMLCanvasElement {
  const tw = 32;
  const gh = Math.max(8, H - groundY + 2);
  const [c, x] = canvas(tw, gh);
  x.fillStyle = "#2a1d78";
  x.fillRect(0, 0, tw, gh);
  x.fillStyle = "#ff2e88";
  x.fillRect(0, 0, tw, 1);
  x.fillStyle = "#ff7ab8";
  x.fillRect(0, 1, tw, 1);
  // sidewalk
  x.fillStyle = "#3a2a96";
  x.fillRect(0, 2, tw, 9);
  x.fillStyle = "#2f2182";
  x.fillRect(15, 2, 1, 9);
  x.fillRect(0, 6, tw, 1);
  x.fillStyle = "#4b3bb0";
  x.fillRect(0, 10, tw, 1);
  // road
  x.fillStyle = "#150d3d";
  x.fillRect(0, 11, tw, gh - 11);
  x.fillStyle = "#4df2ff";
  x.globalAlpha = 0.35;
  x.fillRect(4, 11 + Math.max(6, (gh - 11) >> 1), 12, 1);
  x.globalAlpha = 1;
  return c;
}

export function buildWorld(W: number, H: number): World {
  const groundY = Math.round(H * 0.74);
  const [sky, sx] = canvas(W, H);
  const bandH = Math.ceil((groundY + 2) / SKY_BANDS.length);
  SKY_BANDS.forEach((c, i) => {
    sx.fillStyle = c;
    sx.fillRect(0, i * bandH, W, bandH + 1);
  });
  // ordered-dither seam between bands for that retro gradient look
  for (let i = 1; i < SKY_BANDS.length; i++) {
    sx.fillStyle = SKY_BANDS[i];
    for (let xx = 0; xx < W; xx += 2) sx.fillRect(xx + (i % 2), i * bandH - 1, 1, 1);
  }
  sx.fillStyle = SKY_BANDS[SKY_BANDS.length - 1];
  sx.fillRect(0, groundY, W, H - groundY);

  const r = rng(5);
  const stars: Star[] = [];
  const n = Math.round((W * H) / 520);
  for (let i = 0; i < n; i++) {
    stars.push({ x: r() * W, y: r() * groundY * 0.7, phase: r() * 6.28, big: r() > 0.9 });
  }
  const far = buildFar(W, H, groundY);
  const { layer: mid, beacons } = buildMid(W, H, groundY);
  const near = buildNear(W, H, groundY);
  return { W, H, groundY, sky, stars, far, mid, near, ground: buildGround(H, groundY), beacons };
}

/** Blit a repeating tile with horizontal parallax. */
export function blitLayer(ctx: CanvasRenderingContext2D, img: HTMLCanvasElement, tileW: number, scroll: number, W: number, y = 0) {
  let x = -(((scroll % tileW) + tileW) % tileW);
  while (x < W) {
    ctx.drawImage(img, Math.round(x), y);
    x += tileW;
  }
}
