import { useState } from "react";
import { n } from "../theme/nocturne";

function MockReadinessBanner() {
  const [open, setOpen] = useState(false);

  return (
    <div style={styles.wrap} role="region" aria-label="Données de démonstration et intégration">
      <div style={styles.row}>
        <span style={styles.badge}>Données mock</span>
        <p style={styles.text}>
          Les chiffres affichés sont <strong>simulés</strong> pour la démo portfolio. L’architecture (REST + services) est
          prête à être branchée sur des <strong>vraies sources</strong> (Shopify Admin API, webhooks, PostgreSQL, ETL).
        </p>
        <button type="button" style={styles.toggle} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Masquer le plan d’intégration" : "Voir le plan d’intégration (7 étapes)"}
        </button>
      </div>

      {open ? (
        <ol style={styles.list}>
          <li>Remplacer les mocks dans <code style={styles.code}>backend/src/services/*.service.js</code> par des requêtes SQL.</li>
          <li>Créer un client Shopify (OAuth) et synchroniser commandes / produits via webhooks.</li>
          <li>Externaliser les secrets (<code style={styles.code}>.env</code>) — jamais de tokens dans le dépôt.</li>
          <li>Étendre <code style={styles.code}>/api/stats</code> avec filtres <code style={styles.code}>from</code> / <code style={styles.code}>to</code>.</li>
          <li>Ajouter cache Redis ou pagination sur <code style={styles.code}>/api/products</code> si volume SKU élevé.</li>
          <li>Brancher un vrai moteur d’insights (batch ou LLM) derrière <code style={styles.code}>/api/insights</code>.</li>
          <li>CI/CD + déploiement (Vercel + Render) avec <code style={styles.code}>CLIENT_ORIGIN</code> et <code style={styles.code}>VITE_API_BASE_URL</code>.</li>
        </ol>
      ) : null}
    </div>
  );
}

const styles = {
  wrap: {
    borderRadius: "12px",
    border: `1px solid ${n.line}`,
    background: "linear-gradient(92deg, rgba(124,58,237,0.14), rgba(15,23,42,0.55))",
    padding: "12px 14px",
    boxShadow: "0 12px 32px rgba(0,0,0,0.35)"
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "10px 14px"
  },
  badge: {
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#0b1020",
    background: "linear-gradient(135deg, #fde68a, #fca5a5)",
    borderRadius: "999px",
    padding: "5px 10px",
    flexShrink: 0
  },
  text: {
    margin: 0,
    flex: "1 1 220px",
    color: n.textMuted,
    fontSize: "13px",
    lineHeight: 1.55
  },
  toggle: {
    borderRadius: "10px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(255,255,255,0.06)",
    color: n.text,
    padding: "8px 12px",
    fontSize: "12px",
    fontWeight: 650,
    cursor: "pointer",
    flexShrink: 0
  },
  list: {
    margin: "12px 0 0",
    paddingLeft: "20px",
    color: n.textMuted,
    fontSize: "13px",
    lineHeight: 1.65
  },
  code: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "11.5px",
    padding: "1px 5px",
    borderRadius: "6px",
    backgroundColor: n.inlineCodeBg,
    border: `1px solid ${n.cardBorder}`,
    color: n.cyan
  }
};

export default MockReadinessBanner;
