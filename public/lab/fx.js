// shared bits for the decay prototypes (G, H, I): noise GLSL and a page painter
window.FX = {
  noise: `
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n));}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
  // voronoi: returns (F1, F2-F1 edge distance) and the cell id/centre via out params
  vec2 voro(vec2 p,out vec2 cid,out vec2 cc){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h22(i+g);vec2 r=g+o-f;float d=dot(r,r);
      if(d<d1){d2=d1;d1=d;cid=i+g;cc=i+g+o;}else if(d<d2)d2=d;}
    return vec2(sqrt(d1),sqrt(d2)-sqrt(d1));}
  `,
  // paint one page of text onto a screen-sized canvas (so text stays crisp and readable)
  paint(cv, p, o = {}) {
    const d = Math.min(devicePixelRatio, 2), W = (cv.width = innerWidth * d), H = (cv.height = innerHeight * d), x = cv.getContext("2d");
    x.clearRect(0, 0, W, H); x.scale(d, d);
    const w = innerWidth, h = innerHeight, L = Math.max(28, w * 0.07);
    x.fillStyle = o.ink || "#1b1712"; x.textBaseline = "alphabetic";
    x.font = `500 12px "Space Mono", monospace`; x.globalAlpha = .7;
    x.fillText((p.k || "").toUpperCase(), L, h * 0.3);
    x.globalAlpha = 1;
    let s = Math.min(170, w * 0.13);
    x.font = `${o.titleFont || "italic 400"} ${s}px ${o.family || '"Instrument Serif", serif'}`;
    while (x.measureText(p.h).width > w - L * 2 && s > 30) x.font = `${o.titleFont || "italic 400"} ${(s -= 6)}px ${o.family || '"Instrument Serif", serif'}`;
    x.fillText(p.h, L - 4, h * 0.3 + s * 0.95);
    x.font = `400 ${Math.max(15, Math.min(20, w * 0.016))}px "Inter Tight", sans-serif`; x.globalAlpha = .82;
    const words = (p.d || "").split(" "); let line = "", y = h * 0.3 + s * 0.95 + 54; const max = Math.min(560, w - L * 2);
    for (const wd of words) { if (x.measureText(line + wd).width > max) { x.fillText(line, L, y); line = ""; y += 30; } line += wd + " "; }
    x.fillText(line, L, y);
    x.globalAlpha = .6; x.font = `500 12px "Space Mono", monospace`;
    x.fillText(p.n || "", w - L - x.measureText(p.n || "").width, h - 40);
    x.setTransform(1, 0, 0, 1, 0, 0);
  },
  pages(N) {
    const total = N.projects.length + 1;
    return [
      { k: `${N.role} · ${N.company} · ${N.place}`, h: N.name, d: "I build Android apps, SDKs and storefronts that people keep installed. Scroll down; nothing here lasts.", n: `00 / ${String(total).padStart(2, "0")}` },
      ...N.projects.map((p, i) => ({ k: `${String(i + 1).padStart(2, "0")} · ${p.k}`, h: p.t, d: p.d, c: p.c, n: `${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}` })),
      { k: "What's left", h: "Say hello.", d: N.links.map(l => l[0]).join("  ·  ") + "  —  links in the corner.", n: `${String(total).padStart(2, "0")} / ${String(total).padStart(2, "0")}` },
    ];
  },
};
