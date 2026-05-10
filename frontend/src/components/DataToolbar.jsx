import { n } from "../theme/nocturne";

/**
 * @param {{
 *   lastUpdated: Date | null;
 *   onRefresh: () => void;
 *   busy?: boolean;
 *   children?: import("react").ReactNode;
 * }} props
 */
function DataToolbar({ lastUpdated, onRefresh, busy = false, children }) {
  const label =
    lastUpdated === null
      ? "Pas encore synchronisé"
      : `Dernière synchro : ${lastUpdated.toLocaleString("fr-FR")}`;

  return (
    <div style={styles.bar}>
      <p style={styles.meta}>{label}</p>
      <div style={styles.actions}>
        {children}
        <button
          type="button"
          style={{ ...styles.btn, ...(busy ? { opacity: 0.65, cursor: "wait" } : {}) }}
          onClick={onRefresh}
          disabled={busy}
        >
          {busy ? "Actualisation…" : "Actualiser les données"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  bar: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "12px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(4,6,18,0.55)"
  },
  meta: {
    margin: 0,
    fontSize: "12px",
    color: n.textMuted
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    alignItems: "center"
  },
  btn: {
    fontSize: "12px",
    fontWeight: 700,
    padding: "8px 12px",
    borderRadius: "10px",
    border: `1px solid ${n.line}`,
    background: "linear-gradient(92deg, rgba(124,58,237,0.35), rgba(34,211,238,0.12))",
    color: "#f8fafc",
    cursor: "pointer"
  }
};

export default DataToolbar;
