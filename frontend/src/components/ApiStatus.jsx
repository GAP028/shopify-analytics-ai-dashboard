import { useEffect, useState } from "react";
import { getHealth } from "../services/api";
import { n } from "../theme/nocturne";

function ApiStatus() {
  const [status, setStatus] = useState("idle");
  const [latencyMs, setLatencyMs] = useState(null);

  const ping = async () => {
    try {
      const ms = await getHealth();
      setStatus("ok");
      setLatencyMs(ms);
    } catch {
      setStatus("error");
      setLatencyMs(null);
    }
  };

  useEffect(() => {
    ping();
    const id = window.setInterval(ping, 25_000);
    return () => window.clearInterval(id);
  }, []);

  const dotColor = status === "ok" ? "#34d399" : status === "error" ? "#f87171" : "#94a3b8";
  const label =
    status === "ok"
      ? `API en ligne${latencyMs !== null ? ` · ${latencyMs} ms` : ""}`
      : status === "error"
        ? "API hors ligne"
        : "Vérification…";

  return (
    <div style={styles.box}>
      <span style={{ ...styles.dot, backgroundColor: dotColor }} aria-hidden="true" />
      <div>
        <p style={styles.title}>Santé backend</p>
        <p style={styles.meta}>{label}</p>
        <button type="button" style={styles.btn} onClick={ping}>
          Tester /health
        </button>
      </div>
    </div>
  );
}

const styles = {
  box: {
    display: "flex",
    gap: "10px",
    alignItems: "flex-start",
    padding: "10px 12px",
    borderRadius: "10px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(15,23,42,0.45)"
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "999px",
    marginTop: "4px",
    flexShrink: 0,
    boxShadow: "0 0 12px rgba(52,211,153,0.35)"
  },
  title: {
    margin: 0,
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: n.textMuted
  },
  meta: {
    margin: "4px 0 6px",
    fontSize: "12px",
    color: n.text
  },
  btn: {
    fontSize: "11px",
    fontWeight: 650,
    padding: "5px 8px",
    borderRadius: "8px",
    border: `1px solid ${n.line}`,
    backgroundColor: "rgba(255,255,255,0.05)",
    color: n.text,
    cursor: "pointer"
  }
};

export default ApiStatus;
