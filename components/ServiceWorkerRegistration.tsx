"use client";

import { useEffect } from "react";

const CLEANUP_KEY = "portfolio-sw-cleanup-v2";

/**
 * The site used to register a service worker that cached Next.js chunks and
 * RSC payloads. That cache survived deployments and could mix old client
 * components with new HTML, which breaks React hydration. Tear it down once,
 * then let the browser fetch fresh assets directly.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    let cancelled = false;

    void (async () => {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        const cacheKeys = await caches.keys();

        if (!registrations.length && !cacheKeys.length) return;

        await Promise.all(registrations.map((registration) => registration.unregister()));
        await Promise.all(cacheKeys.map((key) => caches.delete(key)));

        if (cancelled) return;

        let alreadyReloaded = false;
        try {
          alreadyReloaded = sessionStorage.getItem(CLEANUP_KEY) === "1";
          sessionStorage.setItem(CLEANUP_KEY, "1");
        } catch {
          // Storage can be unavailable in strict privacy modes. A reload is
          // safe either way because unregistering makes the next load clean.
        }

        if (!alreadyReloaded && navigator.serviceWorker.controller) {
          window.location.reload();
        }
      } catch {
        // Never block rendering if the service worker API is unavailable.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}

export default ServiceWorkerRegistration;
