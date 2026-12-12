"use client";

import { useEffect, useState } from "react";
import "./Loader.css";

/* Loading screen. Stays at least MIN_MS, then fades out once the page has finished loading. */
const MIN_MS = 1500;

export default function Loader() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    const start = performance.now();
    let finished = false;
    let timer1 = 0;
    let timer2 = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      timer1 = window.setTimeout(() => {
        setPhase("hide");
        timer2 = window.setTimeout(() => setPhase("gone"), 700);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const safety = window.setTimeout(finish, 5000); // never get stuck

    return () => {
      window.removeEventListener("load", finish);
      window.clearTimeout(safety);
      window.clearTimeout(timer1);
      window.clearTimeout(timer2);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div className={phase === "hide" ? "loader hide" : "loader"} role="status" aria-label="Loading">
      <div className="loader-mark">
        C<span>.</span>
      </div>
      <p>Charles Jay</p>
      <div className="loader-bar">
        <i />
      </div>
    </div>
  );
}
