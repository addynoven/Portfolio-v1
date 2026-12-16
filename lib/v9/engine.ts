import { drawText, textWidth } from "./font";
import { bakeBoss, bakePlayer, BOSS_H, BOSS_W, PLAYER_H, PLAYER_W, type PlayerFrame, type PlayerSprites } from "./sprites";
import { blitLayer, buildWorld, rng, type World } from "./world";
import { Sfx, type SfxKind } from "./audio";

export type StageKind = "title" | "stats" | "project" | "quest" | "boss";

export interface StageDef {
  kind: StageKind;
  color: string;
  /** Short label used by the world props and screen-reader announcements. */
  label: string;
}

export interface EngineCallbacks {
  onStage(index: number, previous: number): void;
  onCoin(stageIndex: number, total: number): void;
  onStart(): void;
  onBoss(hp: number, defeated: boolean): void;
  onHp(hp: number, continued: boolean): void;
}

export interface EngineOptions {
  canvas: HTMLCanvasElement;
  scoreEl: HTMLElement;
  barEl: HTMLElement;
  /** One invisible spacer per stage; its document offset defines where that stage starts. */
  spacers: HTMLElement[];
  panels: HTMLElement[];
  stages: StageDef[];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  g: number;
}
interface Floater {
  x: number;
  y: number;
  text: string;
  life: number;
  color: string;
}
interface Typing {
  p: HTMLElement;
  shown: HTMLElement;
  rest: HTMLElement;
  full: string;
  acc: number;
}

const MAX_PARTICLES = 220;
const DUST = ["#4b3bb0", "#6a5be0", "#f4f0ff"];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * The whole Arcade game: one requestAnimationFrame loop that reads the page scroll,
 * walks the character through a parallax pixel world and fires stage events.
 * DOM stays in React; this class only touches the canvas, a few HUD nodes and typed text.
 */
export class ArcadeEngine {
  private readonly cv: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly o: EngineOptions;
  private readonly cb: EngineCallbacks;
  readonly sfx = new Sfx();

  private player: PlayerSprites = bakePlayer();
  private boss = bakeBoss(3);
  private world!: World;
  private S = 4;
  private W = 320;
  private H = 180;
  private homeX = 90;
  private footY = 140;

  private raf = 0;
  private last = 0;
  private t = 0;
  private running = false;
  private calm = false;
  private destroyed = false;

  private anchors: number[] = [];
  private maxScroll = 1;
  private scrollY = 0;
  private prevScrollY = 0;

  private started = false;
  private introT = 1;
  private playerX = 160;
  private facing: 1 | -1 = 1;
  private walkDist = 0;
  private moving = false;
  private jy = 0;
  private jv = 0;
  private grounded = true;
  private keys = { left: false, right: false, run: false };
  private keyY = 0;
  private keyActive = false;

  private committed = 0;
  private pendingStage: number | null = null;
  private trans = -1;
  private transTarget = 0;
  private collected = new Set<number>();
  private coins = 0;
  private bonus = 0;
  private score = -1;

  private boss_ = { active: false, x: 0, base: 0, hp: 3, defeated: false, flash: 0, lunge: 0, cool: 2.5, vx: 0, y: 0 };
  private hp = 3;
  private invuln = 0;
  private shake = 0;

  private particles: Particle[] = [];
  private floaters: Floater[] = [];
  private rain: { x: number; y: number; v: number }[] = [];
  private shoot: { x: number; y: number; life: number } | null = null;
  private shootCool = 5;
  private flick = 1;
  private flickT = 0;
  private typing: Typing[] = [];

  private rand = rng(99);
  private resizeTimer = 0;

  constructor(options: EngineOptions, callbacks: EngineCallbacks) {
    this.o = options;
    this.cb = callbacks;
    this.cv = options.canvas;
    this.ctx = this.cv.getContext("2d", { alpha: false })!;
    this.ctx.imageSmoothingEnabled = false;
    this.layout();
    this.prevScrollY = this.scrollY = window.scrollY;
    this.keyY = this.scrollY;
    if (this.scrollY > 6) this.started = true;
    this.playerX = this.started ? this.homeX : Math.round(this.W * 0.5);
    window.addEventListener("resize", this.onResize);
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
    window.addEventListener("pointerdown", this.onPointer);
    window.addEventListener("blur", this.onBlur);
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  /* ───────── lifecycle ───────── */

  run(): void {
    if (this.calm || this.running || this.destroyed) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private halt(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy(): void {
    this.destroyed = true;
    this.halt();
    window.clearTimeout(this.resizeTimer);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
    window.removeEventListener("pointerdown", this.onPointer);
    window.removeEventListener("blur", this.onBlur);
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.sfx.dispose();
  }

  setCalm(calm: boolean): void {
    this.calm = calm;
    if (calm) {
      this.halt();
      this.typing = [];
      this.o.panels.forEach((p) => this.revealTyped(p));
      this.started = true;
      this.playerX = this.homeX;
      this.renderStatic();
    } else {
      this.layout();
      this.scrollY = this.prevScrollY = window.scrollY;
      this.committed = this.stageAt(this.scrollY);
      this.run();
    }
  }

  async setSound(on: boolean): Promise<void> {
    if (on) {
      await this.sfx.enable();
      this.sfx.play("select");
    } else this.sfx.disable();
  }

  /** Called by the PRESS START prompt / first input. */
  startGame(): void {
    if (this.started && this.introT >= 1) return;
    if (!this.started) {
      this.started = true;
      this.introT = 0;
      this.sfx.play("start");
      this.burst(this.playerX, this.footY - 8, 14, ["#ffe14d", "#ff2e88", "#4df2ff"], 70);
      this.cb.onStart();
      this.hop();
    }
  }

  jump(): void {
    if (this.calm) return;
    if (!this.started) {
      this.startGame();
      return;
    }
    this.hop();
  }

  private hop(): void {
    if (!this.grounded) return;
    this.jv = 215 * (this.H / 180);
    this.grounded = false;
    this.sfx.play("jump");
    this.burst(this.playerX, this.footY, 5, DUST, 30);
  }

  /* ───────── layout ───────── */

  private layout(): void {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const S = Math.max(vw < 600 ? 3 : 2, Math.floor(Math.min(vw / 260, vh / 165)));
    this.S = S;
    this.W = Math.ceil(vw / S);
    this.H = Math.ceil(vh / S);
    this.cv.width = this.W;
    this.cv.height = this.H;
    // integer scale, anchored top-left, never smaller than the viewport
    this.cv.style.width = `${this.W * S}px`;
    this.cv.style.height = `${this.H * S}px`;
    this.ctx.imageSmoothingEnabled = false;
    this.world = buildWorld(this.W, this.H);
    this.homeX = Math.round(this.W * (vw < 600 ? 0.3 : 0.27));
    this.footY = this.world.groundY + 8;
    this.boss = bakeBoss(Math.max(2, Math.round(this.H / 60)));
    this.rain = Array.from({ length: Math.round((this.W * this.H) / 420) }, () => ({
      x: this.rand() * (this.W + 40),
      y: this.rand() * this.H,
      v: 120 + this.rand() * 90,
    }));
    const top = window.scrollY;
    this.anchors = this.o.spacers.map((el) => Math.round(el.getBoundingClientRect().top + top));
    this.maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    if (this.started && this.introT >= 1) this.playerX = this.homeX;
  }

  private onResize = () => {
    window.clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => {
      if (this.destroyed) return;
      this.layout();
      if (this.calm) this.renderStatic();
    }, 120);
  };

  /* ───────── input ───────── */

  private isUiTarget(t: EventTarget | null): boolean {
    return t instanceof Element && !!t.closest("button,a,input,textarea,select,[role='menuitem']");
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (this.calm || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.code;
    if (k === "ArrowRight" || k === "KeyD") {
      this.keys.right = true;
      if (!this.started) this.startGame();
      e.preventDefault();
    } else if (k === "ArrowLeft" || k === "KeyA") {
      this.keys.left = true;
      e.preventDefault();
    } else if (k === "Space") {
      if (this.isUiTarget(e.target)) return;
      e.preventDefault();
      if (!e.repeat) this.jump();
    } else if (k === "Enter") {
      if (!this.started && !this.isUiTarget(e.target)) {
        e.preventDefault();
        this.startGame();
      }
    }
    this.keys.run = e.shiftKey;
  };

  private onKeyUp = (e: KeyboardEvent) => {
    const k = e.code;
    if (k === "ArrowRight" || k === "KeyD") this.keys.right = false;
    if (k === "ArrowLeft" || k === "KeyA") this.keys.left = false;
    this.keys.run = e.shiftKey;
  };

  private onBlur = () => {
    this.keys.left = this.keys.right = this.keys.run = false;
  };

  private onPointer = (e: PointerEvent) => {
    if (this.calm || this.started || this.isUiTarget(e.target)) return;
    this.startGame();
  };

  private onVisibility = () => {
    if (document.hidden) this.halt();
    else if (!this.calm) this.run();
  };

  /* ───────── helpers ───────── */

  private stageAt(y: number): number {
    let idx = 0;
    for (let i = 0; i < this.anchors.length; i++) if (this.anchors[i] <= y + 1) idx = i;
    return idx;
  }

  private screenX(anchor: number): number {
    return Math.round(this.homeX + (anchor - this.scrollY) / this.S);
  }

  private burst(x: number, y: number, n: number, colors: string[], speed: number): void {
    for (let i = 0; i < n && this.particles.length < MAX_PARTICLES; i++) {
      const a = this.rand() * Math.PI * 2;
      const s = speed * (0.35 + this.rand() * 0.65);
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - speed * 0.4,
        life: 0.5 + this.rand() * 0.4,
        max: 0.9,
        color: colors[Math.floor(this.rand() * colors.length)],
        g: 220,
      });
    }
  }

  private play(k: SfxKind): void {
    this.sfx.play(k);
  }

  private revealTyped(panel: HTMLElement): void {
    panel.querySelectorAll<HTMLElement>("[data-typed]").forEach((p) => {
      const shown = p.querySelector<HTMLElement>("[data-shown]");
      const rest = p.querySelector<HTMLElement>("[data-rest]");
      if (!shown || !rest) return;
      shown.textContent = p.dataset.full ?? "";
      rest.textContent = "";
      p.classList.remove("typing");
    });
  }

  private beginTyping(panel: HTMLElement | undefined): void {
    this.typing = [];
    if (!panel) return;
    panel.querySelectorAll<HTMLElement>("[data-typed]").forEach((p) => {
      const shown = p.querySelector<HTMLElement>("[data-shown]");
      const rest = p.querySelector<HTMLElement>("[data-rest]");
      if (!shown || !rest) return;
      const full = p.dataset.full ?? "";
      shown.textContent = "";
      rest.textContent = full;
      p.classList.add("typing");
      this.typing.push({ p, shown, rest, full, acc: 0 });
    });
  }

  private tickTyping(dt: number): void {
    for (let i = this.typing.length - 1; i >= 0; i--) {
      const ty = this.typing[i];
      const before = Math.floor(ty.acc);
      ty.acc += dt * 46;
      const n = Math.min(ty.full.length, Math.floor(ty.acc));
      if (n === before) continue;
      ty.shown.textContent = ty.full.slice(0, n);
      ty.rest.textContent = ty.full.slice(n);
      if (n % 3 === 0) this.play("tick");
      if (n >= ty.full.length) {
        ty.p.classList.remove("typing");
        this.typing.splice(i, 1);
      }
    }
  }

  /* ───────── frame ───────── */

  private frame = (now: number) => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.t += dt;
    this.update(dt);
    this.render();
  };

  private update(dt: number): void {
    const S = this.S;
    // keyboard walking drives the real page scroll, so scroll stays the single source of truth
    const dir = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
    if (dir !== 0 && this.started) {
      if (!this.keyActive) this.keyY = window.scrollY;
      this.keyActive = true;
      this.keyY = clamp(this.keyY + dir * (this.keys.run ? 900 : 480) * dt, 0, this.maxScroll);
      window.scrollTo(0, this.keyY);
    } else this.keyActive = false;

    this.scrollY = window.scrollY;
    if (!this.started && this.scrollY > 6) this.startGame();
    const d = this.scrollY - this.prevScrollY;
    this.prevScrollY = this.scrollY;
    this.moving = Math.abs(d) > 0.4;
    if (this.moving) {
      this.facing = d > 0 ? 1 : -1;
      this.walkDist += Math.abs(d) / S;
      if (this.grounded && this.rand() > 0.82) this.burst(this.playerX - this.facing * 4, this.footY, 1, DUST, 14);
    }

    // intro walk: title spot -> home spot
    let introWalking = false;
    if (this.started && this.introT < 1) {
      this.introT = Math.min(1, this.introT + dt / 1.2);
      const e = 1 - Math.pow(1 - this.introT, 3);
      const from = Math.round(this.W * 0.5);
      this.playerX = from + (this.homeX - from) * e;
      introWalking = this.introT < 1;
      if (introWalking) {
        this.facing = this.homeX < from ? -1 : 1;
        this.walkDist += (Math.abs(this.homeX - from) / 1.2) * dt * 1.2;
      }
    }

    // jump physics
    if (!this.grounded) {
      this.jv -= 600 * (this.H / 180) * dt;
      this.jy += this.jv * dt;
      if (this.jy <= 0) {
        this.jy = 0;
        this.jv = 0;
        this.grounded = true;
        this.burst(this.playerX, this.footY, 4, DUST, 26);
      }
    }
    this.moving = this.moving || introWalking;

    // stage logic
    const target = this.stageAt(this.scrollY);
    if (this.started && this.pendingStage === null && this.trans < 0 && target !== this.committed) {
      this.pendingStage = target;
      this.trans = 0;
      this.play("stage");
    }
    if (this.trans >= 0) {
      this.trans += dt / 0.5;
      if (this.pendingStage !== null && this.trans >= 0.5) {
        const prev = this.committed;
        this.committed = this.pendingStage;
        this.pendingStage = null;
        this.cb.onStage(this.committed, prev);
        this.beginTyping(this.o.panels[this.committed]);
        this.setBoss(this.stageDefKind(this.committed) === "boss");
      }
      if (this.trans >= 1) this.trans = -1;
    }
    // coins: collected the moment a project signpost reaches the character
    this.o.stages.forEach((s, i) => {
      if (s.kind === "project" && this.started && !this.collected.has(i) && this.scrollY >= this.anchors[i] - 1) {
        this.collected.add(i);
        this.coins++;
        const sx = this.screenX(this.anchors[i]) + 26;
        this.burst(sx, this.world.groundY - 40, 16, [s.color, "#ffe14d", "#ffffff"], 85);
        this.floaters.push({ x: sx - 4, y: this.world.groundY - 46, text: "+1", life: 1.1, color: "#ffe14d" });
        this.play("coin");
        this.cb.onCoin(i, this.coins);
      }
    });

    this.tickTyping(dt);
    this.updateBoss(dt);
    this.updateAmbient(dt);

    if (this.invuln > 0) this.invuln -= dt;
    if (this.shake > 0) this.shake -= dt;

    // HUD (DOM writes only when values change)
    const progress = clamp(this.scrollY / this.maxScroll, 0, 1);
    const score = Math.round(progress * 50000) + this.coins * 1000 + this.bonus;
    if (score !== this.score) {
      this.score = score;
      this.o.scoreEl.textContent = String(score).padStart(6, "0");
    }
    this.o.barEl.style.transform = `scaleX(${progress.toFixed(4)})`;
  }

  private stageDefKind(i: number): StageKind {
    return this.o.stages[i]?.kind ?? "title";
  }

  /* ───────── boss ───────── */

  private setBoss(active: boolean): void {
    const b = this.boss_;
    if (active && !b.active && !b.defeated) {
      b.active = true;
      b.x = this.W + 30;
      b.base = this.homeX + 78;
      b.cool = 2.2;
      b.lunge = 0;
      this.cb.onBoss(b.hp, false);
    } else if (!active) b.active = false;
  }

  private updateBoss(dt: number): void {
    const b = this.boss_;
    if (!b.active || b.defeated) return;
    const gy = this.world.groundY;
    b.y = gy - 40 - Math.sin(this.t * 3) * 4;
    if (b.flash > 0) b.flash -= dt;
    // glide in, then periodic lunges toward the player
    if (b.lunge > 0) {
      b.lunge -= dt;
      b.x += (this.homeX + 6 - b.x) * Math.min(1, dt * 2.2);
    } else {
      const goal = b.base + Math.sin(this.t * 1.3) * 18;
      b.x += (goal - b.x) * Math.min(1, dt * 2);
      b.cool -= dt;
      if (b.cool <= 0) {
        b.lunge = 1.1;
        b.cool = 3.2;
      }
    }
    const bw = BOSS_W * Math.max(2, Math.round(this.H / 60));
    const bh = BOSS_H * Math.max(2, Math.round(this.H / 60));
    const px = this.playerX;
    const pTop = this.footY - this.jy - PLAYER_H;
    const pBottom = this.footY - this.jy;
    const overlapX = Math.abs(px - b.x) < bw / 2 + PLAYER_W / 2 - 3;
    const bTop = b.y - bh / 2;
    const bBottom = b.y + bh / 2;
    if (overlapX && pBottom > bTop && pTop < bBottom) {
      if (!this.grounded && this.jv < 0 && pBottom - bTop < 14) {
        // stomp
        b.hp--;
        b.flash = 0.35;
        this.jv = 190 * (this.H / 180);
        this.shake = 0.15;
        this.burst(b.x, b.y, 14, ["#ff2e88", "#ffffff", "#ffe14d"], 90);
        this.floaters.push({ x: b.x - 6, y: b.y - 14, text: "HIT!", life: 0.8, color: "#ffffff" });
        b.lunge = 0;
        b.x = Math.min(this.W - 20, b.x + 46);
        if (b.hp <= 0) {
          b.defeated = true;
          b.active = false;
          this.bonus += 5000;
          this.burst(b.x, b.y, 60, ["#ff2e88", "#ffe14d", "#4df2ff", "#ffffff"], 150);
          this.play("boom");
          this.shake = 0.5;
        } else this.play("hit");
        this.cb.onBoss(b.hp, b.defeated);
      } else if (this.invuln <= 0) {
        this.invuln = 1.3;
        this.hp--;
        this.shake = 0.2;
        this.play("hurt");
        this.burst(px, pTop + 8, 8, ["#ff2e88", "#ffffff"], 60);
        b.lunge = 0;
        b.x = Math.min(this.W - 20, b.x + 50);
        const continued = this.hp <= 0;
        if (continued) {
          this.hp = 3;
          this.floaters.push({ x: this.homeX - 20, y: pTop - 12, text: "CONTINUE!", life: 1.4, color: "#ffe14d" });
        }
        this.cb.onHp(this.hp, continued);
      }
    }
  }

  private updateAmbient(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.life -= dt;
      f.y -= 18 * dt;
      if (f.life <= 0) this.floaters.splice(i, 1);
    }
    for (const r of this.rain) {
      r.y += r.v * dt;
      r.x -= r.v * 0.22 * dt;
      if (r.y > this.H) {
        r.y = -4;
        r.x = this.rand() * (this.W + 40);
      }
    }
    this.flickT -= dt;
    if (this.flickT <= 0) {
      this.flickT = 0.07 + this.rand() * 0.12;
      const r = this.rand();
      this.flick = r > 0.93 ? 0.55 : r > 0.8 ? 0.8 : 1;
    }
    this.shootCool -= dt;
    if (this.shootCool <= 0 && !this.shoot) {
      this.shoot = { x: this.rand() * this.W * 0.6 + this.W * 0.3, y: this.rand() * this.H * 0.2, life: 0.8 };
      this.shootCool = 6 + this.rand() * 6;
    }
    if (this.shoot) {
      this.shoot.life -= dt;
      this.shoot.x -= 150 * dt;
      this.shoot.y += 70 * dt;
      if (this.shoot.life <= 0) this.shoot = null;
    }
  }

  /* ───────── rendering ───────── */

  private renderStatic(): void {
    this.scrollY = 0;
    this.render(true);
  }

  private render(still = false): void {
    const ctx = this.ctx;
    const w = this.world;
    const { W, H } = this;
    const t = still ? 2 : this.t;
    const cam = this.scrollY / this.S;
    ctx.save();
    if (this.shake > 0 && !still) ctx.translate(Math.round((this.rand() - 0.5) * 3), Math.round((this.rand() - 0.5) * 3));
    ctx.drawImage(w.sky, 0, 0);

    // stars + moon
    for (const s of w.stars) {
      const tw = Math.sin(t * 2 + s.phase);
      const sx = Math.round(((s.x - cam * 0.02) % W + W) % W);
      ctx.globalAlpha = 0.45 + 0.45 * tw;
      ctx.fillStyle = s.big ? "#ffffff" : "#b9b0ff";
      ctx.fillRect(sx, Math.round(s.y), 1, 1);
      if (s.big && tw > 0.5) {
        ctx.fillRect(sx - 1, Math.round(s.y), 3, 1);
        ctx.fillRect(sx, Math.round(s.y) - 1, 1, 3);
      }
    }
    ctx.globalAlpha = 1;
    this.drawMoon(Math.round(W * 0.76 - cam * 0.01), Math.round(H * 0.17), Math.max(9, Math.round(H * 0.06)));
    if (this.shoot) {
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 8; i++) {
        ctx.globalAlpha = 1 - i / 8;
        ctx.fillRect(Math.round(this.shoot.x + i * 2), Math.round(this.shoot.y - i), 1, 1);
      }
      ctx.globalAlpha = 1;
    }

    // parallax city
    blitLayer(ctx, w.far.tile, w.far.width, cam * w.far.par, W);
    blitLayer(ctx, w.mid.tile, w.mid.width, cam * w.mid.par, W);
    ctx.globalAlpha = 0.72 * this.flick + (still ? 0.1 : 0);
    blitLayer(ctx, w.mid.lights, w.mid.width, cam * w.mid.par, W);
    ctx.globalAlpha = 1;
    // beacons
    if (Math.floor(t * 1.6) % 2 === 0) {
      ctx.fillStyle = "#ff3d3d";
      const off = -(((cam * w.mid.par) % w.mid.width) + w.mid.width) % w.mid.width;
      for (const b of w.beacons) {
        for (let k = 0; k < 2; k++) {
          const bx = Math.round(b.x + off + k * w.mid.width);
          if (bx > -2 && bx < W + 2) ctx.fillRect(bx, b.y, 1, 1);
        }
      }
    }
    blitLayer(ctx, w.near.tile, w.near.width, cam * w.near.par, W);
    ctx.globalAlpha = 0.9 * (Math.floor(t * 8) % 41 === 0 ? 0.5 : this.flick);
    blitLayer(ctx, w.near.lights, w.near.width, cam * w.near.par, W);
    ctx.globalAlpha = 1;
    // street
    const gh = w.ground.height;
    let gx = -(((cam % 32) + 32) % 32);
    while (gx < W) {
      ctx.drawImage(w.ground, Math.round(gx), w.groundY);
      gx += 32;
    }
    if (this.H > w.groundY + gh) {
      ctx.fillStyle = "#150d3d";
      ctx.fillRect(0, w.groundY + gh, W, H - w.groundY - gh);
    }

    this.drawProps(t);
    this.drawPlayer(t);
    this.drawBoss();
    this.drawForeground(cam);

    // rain
    ctx.fillStyle = "#8fa2ff";
    ctx.globalAlpha = 0.4;
    for (const r of this.rain) ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 3);
    ctx.globalAlpha = 1;

    for (const p of this.particles) {
      ctx.globalAlpha = clamp(p.life / 0.4, 0, 1);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 2);
    }
    ctx.globalAlpha = 1;
    for (const f of this.floaters) {
      ctx.globalAlpha = clamp(f.life * 2, 0, 1);
      drawText(ctx, f.text, Math.round(f.x) + 1, Math.round(f.y) + 1, "#120b2e", 1);
      drawText(ctx, f.text, Math.round(f.x), Math.round(f.y), f.color, 1);
    }
    ctx.globalAlpha = 1;

    // 8-bit mosaic wipe between stages
    if (this.trans >= 0 && !still) {
      const cover = Math.sin(this.trans * Math.PI) * 0.92;
      const cell = 8;
      ctx.fillStyle = "#0b0718";
      for (let cy = 0; cy < H; cy += cell) {
        for (let cx = 0; cx < W; cx += cell) {
          const h = (((cx / cell) * 73856093) ^ ((cy / cell) * 19349663)) >>> 0;
          if ((h % 1000) / 1000 < cover) ctx.fillRect(cx, cy, cell, cell);
        }
      }
    }
    if (this.invuln > 0 && Math.floor(this.invuln * 14) % 2 === 0 && this.invuln > 1.0) {
      ctx.fillStyle = "rgba(255,46,136,0.18)";
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  private drawMoon(cx: number, cy: number, r: number): void {
    const ctx = this.ctx;
    ctx.fillStyle = "rgba(255,225,255,0.07)";
    for (let k = 3; k >= 1; k--) {
      const rr = r + k * 4;
      for (let dy = -rr; dy <= rr; dy++) {
        const hw = Math.floor(Math.sqrt(rr * rr - dy * dy));
        ctx.fillRect(cx - hw, cy + dy, hw * 2, 1);
      }
    }
    for (let dy = -r; dy <= r; dy++) {
      const hw = Math.floor(Math.sqrt(r * r - dy * dy));
      ctx.fillStyle = "#fff4d6";
      ctx.fillRect(cx - hw, cy + dy, hw * 2, 1);
    }
    ctx.fillStyle = "#e3d2ac";
    ctx.fillRect(cx - r * 0.4, cy - r * 0.2, 3, 2);
    ctx.fillRect(cx + r * 0.2, cy + r * 0.3, 4, 2);
    ctx.fillRect(cx - r * 0.1, cy - r * 0.6, 2, 2);
  }

  private drawPlayer(t: number): void {
    if (!this.started && false) return;
    const ctx = this.ctx;
    let frame: PlayerFrame;
    if (!this.grounded) frame = "jump";
    else if (this.moving) frame = (["w0", "w1", "w2", "w3"] as const)[Math.floor(this.walkDist / 4) % 4];
    else frame = Math.floor(t * 2.2) % 2 === 0 ? "idle0" : "idle1";
    const img = (this.facing === 1 ? this.player.right : this.player.left)[frame];
    const x = Math.round(this.playerX - PLAYER_W / 2);
    const y = Math.round(this.footY - PLAYER_H - this.jy);
    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    const sw = Math.round(10 - this.jy * 0.12);
    ctx.fillRect(Math.round(this.playerX - sw / 2), this.footY, sw, 1);
    if (this.invuln > 0 && Math.floor(this.invuln * 16) % 2 === 0) return;
    ctx.drawImage(img, x, y);
    // neon rim glow under feet
    ctx.fillStyle = "rgba(255,46,136,0.18)";
    ctx.fillRect(x - 1, this.footY + 1, PLAYER_W + 2, 1);
  }

  private drawBoss(): void {
    const b = this.boss_;
    if (!b.active || b.defeated) return;
    const img = b.flash > 0 && Math.floor(b.flash * 20) % 2 === 0 ? this.boss.hurt : this.boss.normal;
    this.ctx.drawImage(img, Math.round(b.x - img.width / 2), Math.round(b.y - img.height / 2));
    // glow
    this.ctx.fillStyle = "rgba(255,46,136,0.12)";
    this.ctx.fillRect(Math.round(b.x - img.width / 2) - 2, Math.round(b.y + img.height / 2), img.width + 4, 2);
  }

  private drawProps(t: number): void {
    const ctx = this.ctx;
    const gy = this.world.groundY;
    this.o.stages.forEach((s, i) => {
      const x = this.screenX(this.anchors[i]) + 28;
      if (x < -50 || x > this.W + 50) return;
      const reached = this.scrollY >= this.anchors[i] - 1 && this.started;
      switch (s.kind) {
        case "title":
          this.drawGate(x + 44, gy, t);
          break;
        case "stats":
          this.drawCabinet(x, gy, t);
          break;
        case "project": {
          const n = this.o.stages.slice(0, i + 1).filter((q) => q.kind === "project").length;
          this.drawSign(x, gy, s.color, String(n), reached, t);
          if (!this.collected.has(i)) this.drawCoin(x + 1, gy - 38 + Math.round(Math.sin(t * 3 + i) * 2), t, s.color);
          break;
        }
        case "quest":
          this.drawBoard(x, gy, reached);
          break;
        case "boss":
          this.drawArcadeEnd(x, gy, t);
          break;
      }
    });
    void ctx;
  }

  private drawGate(x: number, gy: number, t: number): void {
    const ctx = this.ctx;
    const w = 56;
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - w / 2, gy - 34, 3, 36);
    ctx.fillRect(x + w / 2 - 3, gy - 34, 3, 36);
    ctx.fillRect(x - w / 2, gy - 36, w, 8);
    const on = Math.floor(t * 3) % 11 !== 0;
    ctx.fillStyle = on ? "#ff2e88" : "#6a1a62";
    ctx.fillRect(x - w / 2 + 1, gy - 35, w - 2, 1);
    ctx.fillRect(x - w / 2 + 1, gy - 29, w - 2, 1);
    drawText(ctx, "NEON", Math.round(x - textWidth("NEON") / 2), gy - 34, on ? "#4df2ff" : "#1b6a74", 1);
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = "#ff2e88";
    ctx.fillRect(x - w / 2, gy - 28, w, 28);
    ctx.globalAlpha = 1;
  }

  private drawCabinet(x: number, gy: number, t: number): void {
    const ctx = this.ctx;
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - 9, gy - 32, 18, 34);
    ctx.fillStyle = "#2a2f7a";
    ctx.fillRect(x - 8, gy - 31, 16, 32);
    ctx.fillStyle = "#050310";
    ctx.fillRect(x - 6, gy - 28, 12, 10);
    // screen: tiny invader blinking
    ctx.fillStyle = Math.floor(t * 2) % 2 ? "#5be37a" : "#ffe14d";
    ctx.fillRect(x - 3, gy - 25, 6, 2);
    ctx.fillRect(x - 4, gy - 23, 8, 1);
    ctx.fillStyle = "#ff2e88";
    ctx.fillRect(x - 6, gy - 15, 3, 3);
    ctx.fillStyle = "#4df2ff";
    ctx.fillRect(x + 1, gy - 15, 5, 2);
    drawText(ctx, "P1", x - 3, gy - 34, "#ffe14d", 1);
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = "#5be37a";
    ctx.fillRect(x - 14, gy - 30, 28, 30);
    ctx.globalAlpha = 1;
  }

  private drawSign(x: number, gy: number, color: string, label: string, reached: boolean, t: number): void {
    const ctx = this.ctx;
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - 1, gy - 26, 3, 28);
    ctx.fillStyle = "#3d2a9c";
    ctx.fillRect(x, gy - 26, 1, 28);
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - 10, gy - 30, 21, 12);
    ctx.fillStyle = reached ? color : "#2a1d78";
    ctx.fillRect(x - 9, gy - 29, 19, 10);
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - 7, gy - 27, 15, 6);
    drawText(ctx, label, x - 1, gy - 27, reached ? "#ffffff" : color, 1);
    // flag
    if (reached) {
      const wave = Math.floor(t * 4) % 2;
      ctx.fillStyle = color;
      ctx.fillRect(x + 2, gy - 38, 8 + wave, 4);
      ctx.fillRect(x + 2, gy - 34, 5 - wave, 2);
      ctx.fillStyle = "#120b2e";
      ctx.fillRect(x + 1, gy - 38, 1, 8);
    }
  }

  private drawCoin(x: number, y: number, t: number, color: string): void {
    const ctx = this.ctx;
    const widths = [6, 4, 2, 4];
    const w = widths[Math.floor(t * 8) % 4];
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(Math.round(x - w / 2) - 1, y - 1, w + 2, 10);
    ctx.fillStyle = "#ffe14d";
    ctx.fillRect(Math.round(x - w / 2), y, w, 8);
    if (w > 2) {
      ctx.fillStyle = "#fff4a0";
      ctx.fillRect(Math.round(x - w / 2), y + 1, 1, 5);
    }
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x) - 7, y - 3, 14, 14);
    ctx.globalAlpha = 1;
  }

  private drawBoard(x: number, gy: number, reached: boolean): void {
    const ctx = this.ctx;
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - 17, gy - 3, 3, 5);
    ctx.fillRect(x + 14, gy - 3, 3, 5);
    ctx.fillRect(x - 20, gy - 34, 40, 32);
    ctx.fillStyle = "#6b3f2a";
    ctx.fillRect(x - 19, gy - 33, 38, 30);
    ctx.fillStyle = "#8a5538";
    ctx.fillRect(x - 19, gy - 33, 38, 2);
    const colors = ["#ffe14d", "#4df2ff", "#ff7ab8", "#f4f0ff"];
    colors.forEach((c, i) => {
      const nx = x - 16 + (i % 2) * 17;
      const ny = gy - 30 + Math.floor(i / 2) * 13;
      ctx.fillStyle = reached ? c : "#bdb2e8";
      ctx.fillRect(nx, ny, 13, 10);
      ctx.fillStyle = "#120b2e";
      ctx.fillRect(nx + 2, ny + 3, 9, 1);
      ctx.fillRect(nx + 2, ny + 6, 6, 1);
    });
  }

  private drawArcadeEnd(x: number, gy: number, t: number): void {
    const ctx = this.ctx;
    // neon "CONTINUE?" marquee post
    ctx.fillStyle = "#120b2e";
    ctx.fillRect(x - 2, gy - 40, 3, 42);
    ctx.fillRect(x - 24, gy - 54, 49, 14);
    ctx.fillStyle = Math.floor(t * 2) % 2 ? "#ff2e88" : "#ffe14d";
    ctx.fillRect(x - 23, gy - 53, 47, 1);
    ctx.fillRect(x - 23, gy - 41, 47, 1);
    drawText(ctx, "CONTINUE?", Math.round(x - textWidth("CONTINUE?") / 2), gy - 50, "#ffe14d", 1);
  }

  private drawForeground(cam: number): void {
    const ctx = this.ctx;
    const gy = this.world.groundY;
    const spacing = 210;
    const par = 1.35;
    const base = Math.floor((cam * par - 40) / spacing);
    for (let k = base; k < base + Math.ceil(this.W / spacing) + 3; k++) {
      const x = Math.round(k * spacing - cam * par + 70);
      if (x < -30 || x > this.W + 30) continue;
      const top = gy - Math.round(this.H * 0.4);
      ctx.fillStyle = "#07040f";
      ctx.fillRect(x, top, 3, this.H - top);
      ctx.fillRect(x - 1, this.H - 6, 5, 6);
      ctx.fillRect(x, top, 12, 2);
      ctx.fillRect(x + 10, top, 3, 4);
      // lamp light cone
      ctx.fillStyle = "rgba(255,225,120,0.09)";
      for (let i = 0; i < 12; i++) ctx.fillRect(x + 6 - i, top + 4 + i * 4, 4 + i * 2, 4);
      ctx.fillStyle = "#ffe14d";
      ctx.fillRect(x + 10, top + 4, 3, 1);
    }
  }
}
