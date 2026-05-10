import { n } from "../theme/nocturne";

/**
 * @param {{
 *   products: Array<{ id: number|string; name: string; category: string; unitsSold: number; revenue: number }>;
 *   heading?: string;
 *   description?: string;
 *   ranked?: boolean;
 *   sortable?: boolean;
 *   sortKey?: "name" | "category" | "unitsSold" | "revenue";
 *   sortDir?: "asc" | "desc";
 *   onSort?: (key: "name" | "category" | "unitsSold" | "revenue") => void;
 * }} props
 */
function TopProductsTable({
  products,
  heading = "Top 5 · chiffre d’affaires",
  description = "Jeux de chiffres simulés : l’accent est mis sur la structure de tableau.",
  ranked = true,
  sortable = false,
  sortKey = "revenue",
  sortDir = "desc",
  onSort
}) {
  const headerBtn = (key, label, align = "left") => {
    if (!sortable || !onSort) {
      return <th style={{ ...styles.th, textAlign: align }}>{label}</th>;
    }
    const active = sortKey === key;
    return (
      <th style={{ ...styles.th, textAlign: align }}>
        <button type="button" style={{ ...styles.sortBtn, ...(active ? styles.sortBtnActive : {}) }} onClick={() => onSort(key)}>
          {label}
          {active ? (sortDir === "asc" ? " ▲" : " ▼") : ""}
        </button>
      </th>
    );
  };

  return (
    <section style={styles.card} aria-label={heading}>
      <div style={styles.sectionHead}>
        <h3 style={styles.title}>{heading}</h3>
        <p style={styles.meta}>{description}</p>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              {ranked ? <th style={styles.th}>#</th> : null}
              {headerBtn("name", "Produit")}
              {headerBtn("category", "Catégorie")}
              {headerBtn("unitsSold", "Unités vendues", "right")}
              {headerBtn("revenue", "CA", "right")}
            </tr>
          </thead>
          <tbody>
            {products.map((product, idx) => (
              <tr key={product.id}>
                {ranked ? (
                  <td style={styles.tdRank}>
                    <span style={styles.rank}>{idx + 1}</span>
                  </td>
                ) : null}
                <td style={styles.tdName}>{product.name}</td>
                <td style={styles.tdMuted}>{product.category}</td>
                <td style={{ ...styles.tdMuted, textAlign: "right" }}>{product.unitsSold}</td>
                <td style={{ ...styles.tdAccent, textAlign: "right" }}>
                  {product.revenue.toLocaleString("fr-FR")} €
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
    margin: 0,
    letterSpacing: "-0.015em",
    fontSize: "17px",
    fontWeight: 720,
    color: n.text
  },
  meta: {
    margin: "6px 0 0",
    color: n.textMuted,
    fontSize: "13px",
    lineHeight: 1.55
  },
  tableWrap: {
    overflowX: "auto",
    borderRadius: "12px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(4, 6, 18, 0.55)"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "520px",
    fontSize: "14px"
  },
  th: {
    textAlign: "left",
    padding: "8px 10px",
    borderBottom: `1px solid ${n.cardBorder}`,
    color: "#c7cee1",
    fontWeight: 700,
    fontSize: "11px",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    backgroundColor: "rgba(255,255,255,0.04)",
    verticalAlign: "middle"
  },
  sortBtn: {
    all: "unset",
    cursor: "pointer",
    color: "inherit",
    font: "inherit",
    letterSpacing: "inherit",
    textTransform: "inherit",
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 2px",
    borderRadius: "6px"
  },
  sortBtnActive: {
    color: n.cyan
  },
  tdRank: {
    padding: "10px 8px",
    borderBottom: `1px solid ${n.lineSoft}`,
    verticalAlign: "middle",
    width: "44px"
  },
  rank: {
    display: "inline-flex",
    width: "26px",
    height: "26px",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "999px",
    fontSize: "12px",
    fontWeight: 800,
    color: "#eef2ff",
    backgroundColor: "rgba(124,58,237,0.28)",
    border: `1px solid ${n.line}`
  },
  tdName: {
    padding: "11px 10px",
    borderBottom: `1px solid ${n.lineSoft}`,
    color: n.text,
    fontWeight: 630,
    verticalAlign: "middle"
  },
  tdMuted: {
    padding: "11px 10px",
    borderBottom: `1px solid ${n.lineSoft}`,
    color: n.textMuted,
    verticalAlign: "middle"
  },
  tdAccent: {
    padding: "11px 10px",
    borderBottom: `1px solid ${n.lineSoft}`,
    color: n.violet,
    fontVariantNumeric: "tabular-nums",
    fontWeight: 700,
    verticalAlign: "middle"
  }
};

export default TopProductsTable;
