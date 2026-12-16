"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const FRAG = `precision highp float;uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.)*2.2;
 vec2 mm=m*vec2(r.x/r.y,1.)*2.2;float d=length(q-mm);
 float f=fbm(q+vec2(t*.05,-t*.04)+fbm(q*1.6-t*.03)*1.4-.35/(d+.6));
 vec3 a=vec3(.02,.03,.05),b=vec3(.13,.89,.78),c=vec3(1.,.18,.53);
 vec3 col=mix(a,b,smoothstep(.45,.85,f));col=mix(col,c,smoothstep(.62,.95,f)*.8);
 col+=b*.18*exp(-d*2.4);col*=1.-s*.85;col*=smoothstep(1.4,.2,length(uv-.5));
 gl_FragColor=vec4(col,1);}`;

/** Fixed full-screen fbm shader that follows the cursor and fades as you scroll past the hero. */
export function SignalGL() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!cv || !gl) return;

    const compile = (type: number, src: string) => {
      const o = gl.createShader(type)!;
      gl.shaderSource(o, src);
      gl.compileShader(o);
      return o;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const pr = gl.createProgram()!;
    gl.attachShader(pr, vs);
    gl.attachShader(pr, fs);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      gl.deleteProgram(pr);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const lp = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(lp);
    gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(pr, "r");
    const ut = gl.getUniformLocation(pr, "t");
    const um = gl.getUniformLocation(pr, "m");
    const us = gl.getUniformLocation(pr, "s");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0.5;
    let my = 0.5;
    const sm = [0.5, 0.5];
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
      my = 1 - e.clientY / window.innerHeight;
    };
    const fit = () => {
      const d = Math.min(window.devicePixelRatio, 1.5);
      cv.width = window.innerWidth * d;
      cv.height = window.innerHeight * d;
      gl.viewport(0, 0, cv.width, cv.height);
    };
    const draw = (time: number) => {
      sm[0] += (mx - sm[0]) * 0.05;
      sm[1] += (my - sm[1]) * 0.05;
      const s = Math.min(window.scrollY / window.innerHeight, 1);
      if (s >= 1) return; // hero fully covered: skip the GPU work
      gl.uniform2f(ur, cv.width, cv.height);
      gl.uniform1f(ut, reduced ? 4 : time);
      gl.uniform2f(um, sm[0], sm[1]);
      gl.uniform1f(us, s);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    fit();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", fit);
    gsap.ticker.add(draw);
    return () => {
      gsap.ticker.remove(draw);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", fit);
      gl.deleteBuffer(buf);
      gl.deleteProgram(pr);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={ref} className="gl" aria-hidden="true" style={{ background: "#06070a" }} />;
}
