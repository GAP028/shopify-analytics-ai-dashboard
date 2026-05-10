import ApiStatus from "../components/ApiStatus";
import { n } from "../theme/nocturne";

function AppLayout({ children, activeView, onNavigate }) {
  const navPrimary = (key) =>
    activeView === key
      ? {
          textAlign: "left",
          background:
            "linear-gradient(92deg, rgba(124,58,237,0.28), rgba(34,211,238,0.06))",
          border: "1px solid rgba(167,139,250,0.52)",
          color: "#f5f3ff",
          padding: "10px 12px",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: 650,
          fontSize: "14px",
          boxShadow:
            "inset 3px 0 0 #a78bfa, 0 0 26px rgba(124,58,237,0.22)",
          textShadow: "0 1px 18px rgba(124,58,237,0.35)",
          backdropFilter: "blur(10px)",
          transition: "transform 120ms ease, box-shadow 120ms ease",
          transform: "translateZ(0)"
        }
      : {
          textAlign: "left",
          backgroundColor: "rgba(15,23,42,0.35)",
          border: "1px solid rgba(148,163,184,0.14)",
          color: "#ccd6ea",
          padding: "10px 12px",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: 500,
          transition: "border-color 120ms ease, color 120ms ease, background-color 120ms ease"
        };

  return (
    <div className="perf-shell">
      <aside className="perf-sidebar-shell" style={styles.sidebar}>
        <div style={styles.sidebarInner}>
          <div style={styles.logoRow}>
            <div style={styles.logoMark} aria-hidden="true">
              AP
            </div>
            <div>
              <div style={styles.logoTitle}>Shopify Analytics</div>
              <div style={styles.logoTag}>Lecture silencieuse des métriques</div>
            </div>
          </div>

          <nav style={styles.nav} aria-label="Navigation principale">
            <button type="button" style={navPrimary("dashboard")} onClick={() => onNavigate("dashboard")}>
              Tableau de bord
            </button>
            <button type="button" style={navPrimary("products")} onClick={() => onNavigate("products")}>
              Produits
            </button>
            <button type="button" style={navPrimary("summaries")} onClick={() => onNavigate("summaries")}>
              Synthèses
            </button>
          </nav>

          <ApiStatus />

          <div style={styles.sidebarVeil}>Voûte données · mock volontairement sobre pour un dossier sérieux.</div>

          <div style={styles.sidebarFooter}>Alain-Patrick</div>
        </div>
      </aside>

      <main style={styles.main}>{children}</main>
    </div>
  );
}

const styles = {
  sidebar: {
    background:
      "linear-gradient(172deg, #04050c 0%, #0c0f22 52%, rgba(91,33,182,0.16) 100%)",
    color: n.text,
    padding: "24px 16px",
    boxShadow:
      "inset -1px 0 0 rgba(148,163,184,0.08), inset 0 1px 0 rgba(167,139,250,0.08)"
  },
  sidebarInner: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
    minHeight: "calc(100vh - 48px)"
  },
  logoRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  logoMark: {
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: "12px",
    letterSpacing: "0.06em",
    color: "#0b1020",
    background: "linear-gradient(135deg, #c4b5fd 0%, #67e8f9 95%)",
    border: "1px solid rgba(255,255,255,0.25)",
    boxShadow: "0 0 32px rgba(124,58,237,0.35)"
  },
  logoTitle: {
    fontWeight: 760,
    fontSize: "17px",
    letterSpacing: "-0.02em",
    color: "#f8fafc"
  },
  logoTag: {
    marginTop: "3px",
    fontSize: "12px",
    color: n.textMuted,
    fontStyle: "italic",
    opacity: 0.95,
    letterSpacing: "0.01em"
  },
  nav: {
    display: "grid",
    gap: "8px"
  },
  sidebarVeil: {
    marginTop: "auto",
    fontSize: "12px",
    lineHeight: 1.6,
    color: "rgba(203,213,225,0.82)",
    backgroundColor: "rgba(18,21,41,0.65)",
    border: "1px solid rgba(124,58,237,0.26)",
    borderRadius: "10px",
    padding: "11px 12px",
    boxShadow: "0 0 40px rgba(124,58,237,0.08)"
  },
  sidebarFooter: {
    fontSize: "11px",
    color: "rgba(148,163,184,0.78)",
    borderTop: "1px dashed rgba(167,139,250,0.22)",
    paddingTop: "12px",
    letterSpacing: "0.04em"
  },
  main: {
    padding: "26px clamp(14px, 3vw, 32px)",
    minWidth: 0
  }
};

export default AppLayout;
