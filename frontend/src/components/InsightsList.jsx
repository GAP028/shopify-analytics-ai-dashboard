import { n } from "../theme/nocturne";

const insightSkin = {
  success: {
    accent: "#34d399",
    badgeLabel: "#ecfdf5",
    badgeBg: "rgba(16,185,129,0.20)",
    badgeText: "À renforcer"
  },
  warning: {
    accent: "#fb923c",
    badgeLabel: "#fffbeb",
    badgeBg: "rgba(245,158,11,0.24)",
    badgeText: "À surveiller"
  },
  info: {
    accent: n.cyan,
    badgeLabel: "#ecfeff",
    badgeBg: "rgba(34,211,238,0.16)",
    badgeText: "Contexte"
  }
};

function InsightBadge({ skin }) {
  return (
    <span
      style={{
        fontSize: "11px",
        fontWeight: 650,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        padding: "4px 8px",
        borderRadius: "8px",
        color: skin.badgeLabel,
        backgroundColor: skin.badgeBg,
        border: `1px solid ${n.line}`
      }}
    >
      {skin.badgeText}
    </span>
  );
}

/**
 * @param {{
 *   insights: Array<{ id: string; type: string; title: string; message: string }>;
 *   heading?: string;
 *   description?: string;
 * }} props
 */
function InsightsList({
  insights,
  heading = "Synthèses & pistes d’action",
  description =
    "Fragments de stratégie générés par des seuils métier lisibles dans le backend — aucune boîte noire opaque ici."
}) {
  return (
    <section style={styles.card} aria-label={heading}>
      <div style={styles.sectionHead}>
        <h3 style={styles.title}>{heading}</h3>
        <p style={styles.meta}>{description}</p>
      </div>

      <div style={styles.list}>
        {insights.map((insight) => {
          const skin = insightSkin[insight.type] || insightSkin.info;
          return (
            <article
              key={insight.id}
              style={{
                ...styles.item,
                borderLeft: `3px solid ${skin.accent}`
              }}
            >
              <div style={styles.itemTop}>
                <InsightBadge skin={skin} />
              </div>
              <h4 style={styles.itemTitle}>{insight.title}</h4>
              <p style={styles.itemMessage}>{insight.message}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const styles = {
  card: {
    marginTop: "12px",
    borderRadius: "14px",
    padding: "18px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: n.card,
    boxShadow: n.shadow,
    backdropFilter: "blur(16px)"
  },
  sectionHead: {
    marginBottom: "12px"
  },
  title: {
    margin: "0 0 6px 0",
    fontSize: "17px",
    fontWeight: 720,
    letterSpacing: "-0.015em",
    color: n.text
  },
  meta: {
    margin: 0,
    color: n.textMuted,
    fontSize: "13px",
    lineHeight: 1.6
  },
  list: {
    display: "grid",
    gap: "10px"
  },
  item: {
    borderRadius: "12px",
    padding: "12px 14px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(4, 6, 16, 0.55)",
    backdropFilter: "blur(14px)",
    boxShadow: "0 10px 32px rgba(0, 0, 0, 0.42)"
  },
  itemTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "8px"
  },
  itemTitle: {
    margin: "0 0 6px 0",
    color: n.text,
    fontSize: "15px",
    fontWeight: 630
  },
  itemMessage: {
    margin: 0,
    color: n.textMuted,
    fontSize: "14px",
    lineHeight: 1.62
  }
};

export default InsightsList;
