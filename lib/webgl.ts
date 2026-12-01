"use client";

import { useEffect, useState } from "react";

/**
 * Checks whether the current browser environment can create a WebGL context
 * without instantiating THREE.WebGLRenderer (which logs console.error on failure).
 */
export function isWebGLAvailable(canvas?: HTMLCanvasElement | null): boolean {
  if (typeof window === "undefined") return false;
  try {
    const target = canvas ?? document.createElement("canvas");
    const attrs: WebGLContextAttributes = { alpha: true, antialias: true };
    const gl =
      target.getContext("webgl2", attrs) ||
      target.getContext("webgl", attrs) ||
      target.getContext("experimental-webgl", attrs);
    if (!gl) return false;
    // Release the probe context immediately if we created an offscreen canvas
    // so we don't exhaust the browser's active WebGL context limit.
    if (!canvas && "getExtension" in gl) {
      (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context")?.loseContext();
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * React hook that resolves to `true` after mount only when WebGL is available.
 * Prevents `@react-three/fiber` `<Canvas>` from throwing/logging in headless or
 * software-rendered environments where WebGL context creation fails.
 */
export function useWebGLAvailable(): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    setAvailable(isWebGLAvailable());
  }, []);

  return available;
}
