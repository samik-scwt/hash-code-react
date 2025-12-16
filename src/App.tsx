import React, { useEffect, useMemo, useState } from "react";
import { getHealth, getHashtagIdeas, getHookGenerator } from "./api";

export default function App() {
     const [health, setHealth] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  const [topic, setTopic] = useState("fitness");
  const [niche, setNiche] = useState("food");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [hooks, setHooks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getHealth().then(setHealth).catch((e) => setErr(String(e?.message ?? e)));
  }, []);

  async function run() {
    setErr(null);
    setLoading(true);
    try {
      const h = await getHashtagIdeas(topic);
      setHashtags(h.ideas ?? []);

      const g = await getHookGenerator(niche);
      setHooks(g.hooks ?? []);
    } catch (e: any) {
      setErr(String(e?.message ?? e));
    } finally {
      setLoading(false);
    }
  }

  const status = useMemo(() => {
    if (err) return { label: "Error", detail: err };
    if (!health) return { label: "Connecting…", detail: "" };
    return { label: "Connected", detail: `v${health.version}` };
  }, [health, err]);

  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        padding: 24,
        maxWidth: 900,
        margin: "0 auto"
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <img
          src="/brand/logo.png"
          alt="TikTools logo"
          style={{ width: 44, height: 44, borderRadius: 12 }}
        />

        <div>
          <h1 style={{ margin: 0, lineHeight: 1.05 }}>
            <span
              style={{
                background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                fontWeight: 800
              }}
            >
              TikTools
            </span>
          </h1>
          <div style={{ marginTop: 4, fontSize: 14, opacity: 0.85 }}>
            Tik sorts it.
          </div>
        </div>
      </div>

      {/* Status Box */}
      <div
        style={{
          marginTop: 16,
          padding: 12,
          border: "1px solid #ddd",
          borderRadius: 12
        }}
      >
        <strong>Status:</strong> {status.label}{" "}
        <span style={{ opacity: 0.7 }}>{status.detail}</span>
      </div>

      {/* Tools */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          marginTop: 16
        }}
      >
        {/* Hashtag Generator */}
        <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 16 }}>
          <h2 style={{ marginTop: 0 }}>Hashtag Ideas</h2>
          <label style={{ display: "block", marginBottom: 8 }}>
            Topic
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid #ccc",
                marginTop: 6
              }}
              placeholder="e.g., skincare"
            />
          </label>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {hashtags.map((t) => (
              <span
                key={t}
                style={{
                  padding: "6px 10px",
                  borderRadius: 999,
                  border: "1px solid #eee",
                  background: "#fafafa"
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Hook Generator */}
        <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 16 }}>
          <h2 style={{ marginTop: 0 }}>Hook Generator</h2>

          <label style={{ display: "block", marginBottom: 8 }}>
            Niche
            <input
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                borderRadius: 10,
                border: "1px solid #ccc",
                marginTop: 6
              }}
              placeholder="e.g., personal finance"
            />
          </label>

          <ol style={{ margin: 0, paddingLeft: 18 }}>
            {hooks.map((h) => (
              <li key={h} style={{ marginBottom: 8 }}>
                {h}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Run Button */}
      <button
        onClick={run}
        disabled={loading}
        style={{
          marginTop: 16,
          padding: "10px 14px",
          borderRadius: 12,
          border: "1px solid #333",
          background: loading ? "#f3f3f3" : "#fff",
          cursor: loading ? "not-allowed" : "pointer",
          fontWeight: 600
        }}
      >
        {loading ? "Running…" : "Run Tools"}
      </button>

      <p style={{ marginTop: 18, opacity: 0.75 }}>
        Dev note: endpoints are placeholders and meant to be replaced with your
        real TikTools logic.
      </p>
    </div>
  );
}
