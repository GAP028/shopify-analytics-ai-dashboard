import { useCallback, useEffect, useState } from "react";
import MetricCard from "../components/MetricCard";
import RevenueChart from "../components/RevenueChart";
import RecruiterBrief from "../components/RecruiterBrief";
import DataToolbar from "../components/DataToolbar";
import { getStats } from "../services/api";
import { downloadCsv } from "../utils/exportCsv";
import { showToast } from "../utils/toast";
import { n } from "../theme/nocturne";

function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [range, setRange] = useState("7");
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const load = useCallback(async (nextRange, mode = "full") => {
    const isFull = mode === "full";
    if (isFull) setIsLoading(true);
    else setRefreshing(true);
    setErrorMessage("");
    try {
      const statsData = await getStats(nextRange);
      setStats(statsData);
      setLastUpdated(new Date());
    } catch (error) {
      setErrorMessage(error.message || "Impossible de charger les données du dashboard.");
    } finally {
      if (isFull) setIsLoading(false);
      else setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load(range, "full");
  }, [range, load]);

  const handleRefresh = () => load(range, "soft");

  const exportKpiCsv = () => {
    if (!stats) return;
    downloadCsv(`kpi-dashboard-${range}j.csv`, [
      { key: "metric", label: "Indicateur" },
      { key: "value", label: "Valeur" }
    ], [
      { metric: "Chiffre d'affaires (€)", value: stats.totalRevenue },
      { metric: "Commandes", value: stats.totalOrders },
      { metric: "Conversion (%)", value: stats.conversionRate },
      { metric: "Fenêtre (mock)", value: stats.periodLabel || range },
      { metric: "Source", value: stats.dataSource || "mock" }
    ]);
    showToast("Export KPI enregistré (CSV).");
  };

  const exportSeriesCsv = () => {
    if (!stats) return;
    downloadCsv(`serie-ca-7j-${range}j.csv`, [
      { key: "day", label: "Jour" },
      { key: "revenue", label: "CA (€)" }
    ], stats.revenueLast7Days.map((d) => ({ day: d.day, revenue: d.revenue })));
    showToast("Série CA exportée (CSV).");
  };

  return (
    <div style={{ display: "grid", gap: "20px", position: "relative", zIndex: 2 }}>
      <header style={styles.hero}>
        <div style={styles.heroTop}>
          <p style={styles.credit}>Réalisé par Alain-Patrick — portfolio</p>
          <span style={styles.demoTag}>Mode démo · données fictives</span>
        </div>

        <p style={styles.veil}>Trois vues, une API REST — les actions ci-dessous montrent le cycle sync → export.</p>

        <h1 style={styles.pageTitle}>
          Tableau de bord aux heures tardives
          <span style={styles.titleSuffix}> — /api/stats?range=7|30</span>
        </h1>

        <p style={styles.subtitle}>
          Les chiffres viennent du backend (mock), mais le flux est le même qu’en production : sélection de fenêtre, rafraîchissement,
          export CSV pour partager un extrait à l’équipe métier ou en entretien.
        </p>
      </header>

      <DataToolbar lastUpdated={lastUpdated} onRefresh={handleRefresh} busy={refreshing && !isLoading}>
        <div style={styles.segment} role="group" aria-label="Fenêtre reporting mock">
          <button
            type="button"
            style={{ ...styles.segBtn, ...(range === "7" ? styles.segBtnOn : {}) }}
            onClick={() => setRange("7")}
          >
            7 jours
          </button>
          <button
            type="button"
            style={{ ...styles.segBtn, ...(range === "30" ? styles.segBtnOn : {}) }}
            onClick={() => setRange("30")}
          >
            30 jours (simulation)
          </button>
        </div>
        <button type="button" style={styles.ghostBtn} onClick={exportKpiCsv} disabled={!stats}>
          Export KPI (CSV)
        </button>
        <button type="button" style={styles.ghostBtn} onClick={exportSeriesCsv} disabled={!stats}>
          Export série CA (CSV)
        </button>
      </DataToolbar>

      <RecruiterBrief />

      {isLoading && (
        <div style={loadingStyles.wrap}>
          <div className="perf-spin" style={loadingStyles.ring} aria-hidden="true" />
          <div>
            <p style={loadingStyles.title}>Ouverture de la cassette serveur…</p>
            <p style={loadingStyles.meta}>Patience : quelques lignes HTTP suffisent avant que les courbes s’élèvent.</p>
          </div>
        </div>
      )}

      {!isLoading && errorMessage && (
        <div style={styles.errorBox}>
          <div style={styles.errorRow}>
            <span style={styles.errorDot} aria-hidden="true" />
            <div>
              <h3 style={styles.errorTitle}>Le signal n’a pas encore fait surface</h3>
              <p style={styles.errorMessage}>{errorMessage}</p>
              <p style={styles.errorHint}>
                Lance <code style={styles.inlineCode}>npm run dev</code> dans <code style={styles.inlineCode}>backend</code>, puis vérifie{" "}
                <code style={styles.inlineCode}>VITE_API_BASE_URL</code> côté front.
              </p>
            </div>
          </div>
        </div>
      )}

      {!isLoading && !errorMessage && stats && (
        <>
          {stats.periodLabel ? (
            <p style={styles.periodHint}>
              <strong style={{ color: n.text }}>Périmètre mock :</strong> {stats.periodLabel}
            </p>
          ) : null}

          <div style={styles.kpiHeading}>
            <p style={styles.sectionEyebrow}>Indicateurs synthétiques</p>
            <div style={styles.kpiDivider} aria-hidden="true" />
          </div>

          <div style={styles.grid}>
            <MetricCard title="Chiffre d'affaires total" value={`${stats.totalRevenue.toLocaleString("fr-FR")} €`} />
            <MetricCard title="Commandes totales" value={stats.totalOrders.toLocaleString("fr-FR")} />
            <MetricCard title="Taux de conversion" value={`${stats.conversionRate}%`} />
          </div>

          <RevenueChart data={stats.revenueLast7Days} />

          <p style={styles.moreHint}>
            Produits & synthèses : navigation à gauche. Les exports CSV s’appuient sur le dernier JSON reçu — idéal pour montrer la
            maîtrise du cycle « API → analyse → restitution » en entretien.
          </p>
        </>
      )}
    </div>
  );
}

const loadingStyles = {
  wrap: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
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
  title: {
    margin: 0,
    fontWeight: 650,
    color: n.text
  },
  meta: {
    margin: "6px 0 0",
    color: n.textMuted,
    fontSize: "14px",
    maxWidth: "560px",
    lineHeight: 1.54
  }
};

const styles = {
  hero: {
    padding: "20px",
    borderRadius: "14px",
    border: `1px solid ${n.cardBorder}`,
    backgroundColor: n.card,
    boxShadow: n.shadow,
    backdropFilter: "blur(14px)"
  },
  heroTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap"
  },
  credit: {
    margin: 0,
    color: n.textMuted,
    fontWeight: 630,
    fontSize: "13px"
  },
  demoTag: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#cfd6ec",
    backgroundColor: "rgba(167,139,250,0.16)",
    border: `1px solid ${n.line}`,
    borderRadius: "999px",
    padding: "5px 10px"
  },
  veil: {
    margin: "10px 0 0",
    color: n.cyan,
    fontWeight: 600,
    letterSpacing: "0.055em",
    textTransform: "uppercase",
    fontSize: "11px"
  },
  pageTitle: {
    margin: "10px 0 8px",
    color: n.text,
    fontSize: "clamp(26px, 2.95vw, 34px)",
    lineHeight: 1.05,
    fontWeight: 760,
    letterSpacing: "-0.03em"
  },
  titleSuffix: {
    color: "#a7d5ff",
    fontWeight: 600
  },
  subtitle: {
    margin: "0px",
    color: n.textMuted,
    fontSize: "15px",
    lineHeight: 1.65,
    maxWidth: "880px"
  },
  segment: {
    display: "inline-flex",
    borderRadius: "10px",
    border: `1px solid ${n.cardBorder}`,
    overflow: "hidden"
  },
  segBtn: {
    border: "none",
    backgroundColor: "transparent",
    color: n.textMuted,
    padding: "8px 12px",
    fontSize: "12px",
    fontWeight: 650,
    cursor: "pointer"
  },
  segBtnOn: {
    backgroundColor: "rgba(124,58,237,0.35)",
    color: "#f8fafc"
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
  periodHint: {
    margin: 0,
    fontSize: "13px",
    color: n.textMuted
  },
  kpiHeading: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "2px",
    marginBottom: "4px"
  },
  sectionEyebrow: {
    margin: 0,
    fontSize: "12px",
    fontWeight: 750,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: n.textMuted
  },
  kpiDivider: {
    height: "1px",
    flex: "1",
    background: `linear-gradient(90deg, ${n.violet}33, transparent)`
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "14px"
  },
  moreHint: {
    margin: "-4px 0 0",
    fontSize: "13px",
    lineHeight: 1.6,
    color: n.textDim,
    maxWidth: "820px"
  },
  errorBox: {
    backgroundColor: "rgba(86,21,43,0.35)",
    border: `1px solid ${n.errorBorder}`,
    borderRadius: "12px",
    padding: "16px",
    boxShadow: n.shadow
  },
  errorRow: {
    display: "flex",
    gap: "10px",
    alignItems: "flex-start"
  },
  errorDot: {
    marginTop: "6px",
    width: "8px",
    height: "8px",
    borderRadius: "999px",
    backgroundColor: "#f87171",
    flexShrink: 0,
    boxShadow: "0 0 18px rgba(248,113,113,0.45)"
  },
  errorTitle: {
    margin: "0 0 8px 0",
    color: "#fecdd3",
    fontSize: "15px",
    fontWeight: 700
  },
  errorMessage: {
    margin: "0 0 10px 0",
    color: "#fecaca",
    lineHeight: 1.52,
    fontSize: "14px"
  },
  errorHint: {
    margin: 0,
    color: "#fee2e2",
    fontSize: "13px",
    lineHeight: 1.55,
    padding: "10px 12px",
    backgroundColor: "rgba(248,113,113,0.12)",
    border: `1px solid rgba(254,226,226,0.35)`,
    borderRadius: "10px"
  },
  inlineCode: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "11.5px",
    padding: "1px 5px",
    borderRadius: "6px",
    backgroundColor: n.inlineCodeBg,
    border: `1px solid ${n.line}`,
    color: n.cyan
  }
};

export default DashboardPage;
