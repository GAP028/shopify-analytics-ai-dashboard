import { useCallback, useEffect, useMemo, useState } from "react";
import TopProductsTable from "../components/TopProductsTable";
import DataToolbar from "../components/DataToolbar";
import { getProducts } from "../services/api";
import { downloadCsv } from "../utils/exportCsv";
import { showToast } from "../utils/toast";
import { n } from "../theme/nocturne";

function ProductsPage() {
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sortKey, setSortKey] = useState("revenue");
  const [sortDir, setSortDir] = useState("desc");

  const fetchList = useCallback(async (mode = "full") => {
    const full = mode === "full";
    if (full) setIsLoading(true);
    else setRefreshing(true);
    setErrorMessage("");
    try {
      const data = await getProducts();
      const list = data.products || [];
      setAllProducts(list);
      setLastUpdated(new Date());
    } catch (error) {
      setErrorMessage(error.message || "Impossible de charger les produits.");
    } finally {
      if (full) setIsLoading(false);
      else setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchList("full");
  }, [fetchList]);

  const categories = useMemo(() => {
    const set = new Set(allProducts.map((p) => p.category));
    return ["all", ...Array.from(set).sort((a, b) => a.localeCompare(b, "fr"))];
  }, [allProducts]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    if (key === "name" || key === "category") setSortDir("asc");
    else setSortDir("desc");
  };

  const visibleProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let rows = allProducts.filter((p) => {
      const catOk = category === "all" || p.category === category;
      const text = `${p.name} ${p.category}`.toLowerCase();
      const qOk = q === "" || text.includes(q);
      return catOk && qOk;
    });

    rows = [...rows].sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === "number" && typeof vb === "number") {
        return sortDir === "asc" ? va - vb : vb - va;
      }
      return sortDir === "asc"
        ? String(va).localeCompare(String(vb), "fr")
        : String(vb).localeCompare(String(va), "fr");
    });

    return rows;
  }, [allProducts, query, category, sortKey, sortDir]);

  const aggregates = useMemo(() => {
    const totalUnits = visibleProducts.reduce((s, p) => s + p.unitsSold, 0);
    const totalRevenue = visibleProducts.reduce((s, p) => s + p.revenue, 0);
    const avgBasket = totalUnits === 0 ? 0 : totalRevenue / totalUnits;
    return { totalUnits, totalRevenue, avgBasket };
  }, [visibleProducts]);

  const exportCatalogCsv = () => {
    downloadCsv(
      "catalogue-produits-filtre.csv",
      [
        { key: "id", label: "ID" },
        { key: "name", label: "Produit" },
        { key: "category", label: "Catégorie" },
        { key: "unitsSold", label: "Unités" },
        { key: "revenue", label: "CA (€)" }
      ],
      visibleProducts.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        unitsSold: p.unitsSold,
        revenue: p.revenue
      }))
    );
    showToast("Catalogue filtré exporté (CSV).");
  };

  return (
    <div style={{ display: "grid", gap: "20px", position: "relative", zIndex: 2 }}>
      <header style={styles.hero}>
        <p style={styles.myst}>Exploration SKU — filtres & tri côté client sur la même charge API.</p>
        <h1 style={styles.title}>Vue produits · catalogue pilotable</h1>
        <p style={styles.meta}>
          Source unique <code style={styles.code}>/api/products</code>. Recherche, filtre catégorie, tri de colonnes et export CSV
          illustrent une UX « analyste » sans multiplier les endpoints.
        </p>
      </header>

      <DataToolbar lastUpdated={lastUpdated} onRefresh={() => fetchList("soft")} busy={refreshing && !isLoading}>
        <button type="button" style={styles.ghostBtn} onClick={exportCatalogCsv} disabled={visibleProducts.length === 0}>
          Export catalogue filtré (CSV)
        </button>
      </DataToolbar>

      <div style={styles.filters}>
        <label style={styles.label}>
          Recherche
          <input
            style={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nom, catégorie…"
            aria-label="Filtrer les produits par texte"
          />
        </label>
        <label style={styles.label}>
          Catégorie
          <select style={styles.input} value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filtrer par catégorie">
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "Toutes" : c}
              </option>
            ))}
          </select>
        </label>
        <p style={styles.filterMeta}>
          {visibleProducts.length} ligne(s) affichée(s) sur {allProducts.length} SKU mock.
        </p>
      </div>

      {isLoading && (
        <div style={loading.wrap}>
          <div className="perf-spin" style={loading.ring} aria-hidden="true" />
          <div>
            <p style={loading.title}>Collecte catalogue…</p>
            <p style={loading.sub}>Une seule boucle backend, plusieurs angles de lecture sur l’écran principal.</p>
          </div>
        </div>
      )}

      {!isLoading && errorMessage && (
        <div style={styles.errorBox}>
          <h2 style={styles.errorTitle}>Le rideau reste fermé pour l’instant</h2>
          <p style={styles.errorMeta}>{errorMessage}</p>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <>
          <div style={styles.statsRow}>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>Lignes visibles</span>
              <span style={styles.statValue}>{visibleProducts.length}</span>
            </div>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>Unités (vue courante)</span>
              <span style={styles.statValue}>{aggregates.totalUnits.toLocaleString("fr-FR")}</span>
            </div>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>CA (vue courante)</span>
              <span style={styles.statValue}>{aggregates.totalRevenue.toLocaleString("fr-FR")} €</span>
            </div>
            <div style={styles.statChip}>
              <span style={styles.statLabel}>€ / unité (vue)</span>
              <span style={styles.statValue}>
                {aggregates.avgBasket.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} €
              </span>
            </div>
          </div>

          <TopProductsTable
            products={visibleProducts}
            heading="Catalogue (tri & filtres appliqués)"
            description="Cliquez sur les en-têtes pour trier — comportement typique d’un outil interne data."
            ranked={false}
            sortable
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={handleSort}
          />
        </>
      )}
    </div>
  );
}

const loading = {
  wrap: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
    padding: "16px",
    borderRadius: "12px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: n.card,
    boxShadow: n.shadow
  },
  ring: {
    width: "22px",
    height: "22px",
    borderRadius: "999px",
    border: `3px solid rgba(167,139,250,0.25)`,
    borderTopColor: n.violet
  },
  title: { margin: 0, color: n.text, fontWeight: 650 },
  sub: {
    margin: "6px 0 0",
    color: n.textMuted,
    fontSize: "14px",
    lineHeight: 1.52,
    maxWidth: "620px"
  }
};

const styles = {
  hero: {
    padding: "20px",
    borderRadius: "14px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: n.card,
    boxShadow: n.shadow,
    backdropFilter: "blur(16px)"
  },
  myst: {
    margin: 0,
    color: n.violet,
    fontWeight: 600,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    fontSize: "11px",
    opacity: 0.9
  },
  title: {
    margin: "10px 0 8px",
    color: n.text,
    fontSize: "clamp(24px, 2.5vw, 30px)",
    fontWeight: 720,
    letterSpacing: "-0.02em",
    lineHeight: 1.12
  },
  meta: {
    margin: 0,
    color: n.textMuted,
    fontSize: "14px",
    lineHeight: 1.62,
    maxWidth: "720px"
  },
  code: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "12px",
    padding: "2px 6px",
    borderRadius: "6px",
    backgroundColor: n.inlineCodeBg,
    border: `1px solid ${n.line}`,
    color: n.cyan
  },
  ghostBtn: {
    borderRadius: "10px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(255,255,255,0.05)",
    color: n.text,
    padding: "8px 10px",
    fontSize: "12px",
    fontWeight: 650,
    cursor: "pointer"
  },
  filters: {
    display: "grid",
    gap: "10px",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    alignItems: "end",
    padding: "12px",
    borderRadius: "12px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(4,6,18,0.45)"
  },
  label: {
    display: "grid",
    gap: "6px",
    fontSize: "11px",
    fontWeight: 750,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: n.textMuted
  },
  input: {
    borderRadius: "10px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(255,255,255,0.06)",
    color: n.text,
    padding: "10px 10px",
    fontSize: "14px",
    outline: "none"
  },
  filterMeta: {
    margin: 0,
    fontSize: "12px",
    color: n.textDim,
    alignSelf: "center"
  },
  statsRow: {
    display: "grid",
    gap: "10px",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))"
  },
  statChip: {
    borderRadius: "12px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: "rgba(255,255,255,0.03)",
    padding: "11px 12px",
    display: "grid",
    gap: "8px",
    boxShadow: "0 18px 40px rgba(0,0,0,0.32)"
  },
  statLabel: {
    fontSize: "11px",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: n.textMuted
  },
  statValue: {
    fontSize: "18px",
    fontWeight: 720,
    color: n.text,
    letterSpacing: "-0.015em"
  },
  errorBox: {
    padding: "16px",
    borderRadius: "12px",
    border: `1px solid ${n.errorBorder}`,
    backgroundColor: n.errorBg
  },
  errorTitle: { margin: "0 0 8px", color: "#fecaca", fontSize: "16px" },
  errorMeta: { margin: 0, color: "#fca5a5", lineHeight: 1.5 }
};

export default ProductsPage;
