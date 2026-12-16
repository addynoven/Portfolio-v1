"use client";

import { useEffect, useState } from "react";

/** Live clock for a given IANA time zone. Renders empty on the server to avoid hydration drift. */
export function LiveClock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    setNow(fmt());
    const id = window.setInterval(() => setNow(fmt()), 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return <span suppressHydrationWarning>{now}</span>;
}
