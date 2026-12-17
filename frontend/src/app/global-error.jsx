"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          background: "#FAF9F6",
          color: "#0D1F26",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div style={{ maxWidth: "32rem", textAlign: "center" }}>
          <p style={{ fontSize: "12px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#D97706" }}>
            Error 500
          </p>
          <h1 style={{ fontSize: "30px", lineHeight: 1.2, margin: "12px 0 0" }}>
            Something went wrong on our side
          </h1>
          <p style={{ fontSize: "14px", lineHeight: 1.6, color: "#0D1F2666", margin: "12px 0 0" }}>
            The shop could not be loaded. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "24px",
              padding: "12px 24px",
              border: 0,
              borderRadius: "12px",
              background: "#F59E0B",
              color: "#0D1F26",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
