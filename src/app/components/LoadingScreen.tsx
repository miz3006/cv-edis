"use client";

import { useEffect, useState } from "react";

// Shown only on the first visit of a session (html.with-loader, set by the
// inline script in layout.tsx). CSS keeps it display:none otherwise.
export default function LoadingScreen() {
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 450);
    const t2 = setTimeout(() => setVisible(false), 750);
    return () => [t1, t2].forEach(clearTimeout);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="loading-screen"
      style={{
        opacity: fading ? 0 : 1,
        pointerEvents: fading ? "none" : "all",
      }}
    >
      <img
        src="/em.png"
        alt=""
        style={{
          height: "44px",
          width: "auto",
          mixBlendMode: "multiply",
          marginBottom: "2rem",
        }}
      />
      <div className="loading-line" />
    </div>
  );
}
