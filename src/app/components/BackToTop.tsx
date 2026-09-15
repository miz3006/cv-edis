"use client";

export default function BackToTop() {
  return (
    <button
      type="button"
      className="link-muted text-sm"
      style={{
        background: "none",
        border: "none",
        padding: 0,
        font: "inherit",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        cursor: "pointer",
      }}
      onClick={() => window.scrollTo({ top: 0 })}
    >
      Back to top
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" />
      </svg>
    </button>
  );
}
