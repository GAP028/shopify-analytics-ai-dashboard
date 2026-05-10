import { n } from "../theme/nocturne";

/**
 * Bloc explicatif pour un lecteur pressé : périmètre, flux technique, mock / réel.
 */
function RecruiterBrief() {
  return (
    <section style={styles.section} aria-labelledby="recruiter-brief-title">
      <h2 id="recruiter-brief-title" style={styles.title}>
        Lecture rapide avant d’entonner les chiffres
      </h2>
      <p style={styles.lead}>
        Application <strong>fullstack bidirectionnelle</strong> comme en production : UI React reliée à Node/Express. Les KPI,
        séries journalières, inventaire produits et synthèses partent tous d’REST — aucun fichier JSON figé dans le bundle.
      </p>

      <ul style={styles.list}>
        <li>
          Le menu <strong>Tableau de bord</strong> concentre l’essentiel des courbes pour un premier contact visuel avec la
          semaine synthétique.
        </li>
        <li>
          <strong>Produits</strong> agrandit la focale SKU : tableau complet rendu depuis <code style={styles.code}>/api/products</code>.
        </li>
        <li>
          <strong>Synthèses</strong> transpose la narration business en trois messages lisibles depuis{" "}
          <code style={styles.code}>/api/insights</code>.
        </li>
      </ul>

      <div style={styles.gridMeta}>
        <div style={styles.metaCard}>
          <h3 style={styles.metaTitle}>Architecture</h3>
          <p style={styles.metaText}>
            Vite/React + Axios ⇄ endpoints <code style={styles.code}>/api/stats</code>, <code style={styles.code}>/api/products</code>,{" "}
            <code style={styles.code}>/api/insights</code> · routes/contrôleurs/services côté serveur pour garder une dette minimale lors
            d’un entretien technique.
          </p>
        </div>
        <div style={styles.metaCard}>
          <h3 style={styles.metaTitle}>Réalité / fiction</h3>
          <p style={styles.metaText}>
            Scénarios et volumes sont joués comme un <strong>film noir documentaire</strong> : ils paraissent plausibles, mais ils
            servent avant tout à prouver l’articulation UX ↔ API ↔ logique métier.
          </p>
        </div>
      </div>

      <p style={styles.footerNote}>
        <strong>Alain-Patrick</strong> — les détails pour cloner ou déployer se trouvent dans le README racine déjà versionné avec le
        dépôt.
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: "18px",
    borderRadius: "14px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: n.card,
    boxShadow: n.shadow,
    backdropFilter: "blur(16px)"
  },
  title: {
    margin: "0 0 10px 0",
    fontSize: "16px",
    fontWeight: 720,
    letterSpacing: "-0.01em",
    color: n.text
  },
  lead: {
    margin: "0 0 14px 0",
    color: n.textMuted,
    fontSize: "14px",
    lineHeight: 1.65,
    maxWidth: "900px"
  },
  list: {
    margin: "0 0 16px 0",
    paddingLeft: "18px",
    color: "#c7cde0",
    fontSize: "14px",
    lineHeight: 1.65,
    maxWidth: "900px"
  },
  gridMeta: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "12px",
    marginBottom: "14px"
  },
  metaCard: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(4, 6, 17, 0.55)",
    backdropFilter: "blur(12px)"
  },
  metaTitle: {
    margin: "0 0 6px 0",
    fontSize: "13px",
    fontWeight: 750,
    color: "#e6eafc",
    textTransform: "uppercase",
    letterSpacing: "0.055em"
  },
  metaText: {
    margin: 0,
    fontSize: "13px",
    lineHeight: 1.58,
    color: n.textMuted
  },
  code: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "11.5px",
    padding: "1px 6px",
    borderRadius: "6px",
    backgroundColor: n.inlineCodeBg,
    border: `1px solid ${n.line}`,
    color: n.cyan
  },
  footerNote: {
    margin: 0,
    fontSize: "13px",
    lineHeight: 1.55,
    color: n.textMuted,
    paddingTop: "12px",
    borderTop: `1px dashed ${n.line}`
  }
};

export default RecruiterBrief;
