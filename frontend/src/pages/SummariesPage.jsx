import { useCallback, useEffect, useState } from "react";
import InsightsList from "../components/InsightsList";
import DataToolbar from "../components/DataToolbar";
import { getApiBaseUrl, getInsights } from "../services/api";
import { downloadJson } from "../utils/downloadJson";
import { showToast } from "../utils/toast";
import { n } from "../theme/nocturne";

function SummariesPage() {
  const [range, setRange] = useState("7");
  const [payload, setPayload] = useState(null);
  const [insights, setInsights] = useState([]);
  const [generatedAt, setGeneratedAt] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [copied, setCopied] = useState(false);

  const fetchInsights = useCallback(
    async (mode = "full") => {
      const full = mode === "full";
      if (full) setIsLoading(true);
      else setRefreshing(true);
      setErrorMessage("");
      try {
        const data = await getInsights(range);
        setPayload(data);
        setInsights(data.insights || []);
        setGeneratedAt(data.generatedAt || "");
        setLastUpdated(new Date());
      } catch (error) {
        setErrorMessage(error.message || "Impossible de charger les synthèses.");
      } finally {
        if (full) setIsLoading(false);
        else setRefreshing(false);
      }
    },
    [range]
  );

  useEffect(() => {
    fetchInsights("full");
  }, [fetchInsights]);

  const isoHint = generatedAt ? new Date(generatedAt).toLocaleString("fr-FR") : "";

  const exportInsightsJson = () => {
    if (!payload) return;
    downloadJson(`insights-${range}j-${new Date().toISOString().slice(0, 10)}.json`, payload);
    showToast("Fichier JSON téléchargé.");
  };

  const copyInsightsUrl = async () => {
    const url = `${getApiBaseUrl()}/insights?range=${range}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast("URL copiée dans le presse-papiers.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copiez cette URL manuellement :", url);
    }
  };

  return (
    <div style={{ display: "grid", gap: "18px", position: "relative", zIndex: 2 }}>
      <header style={styles.hero}>
        <p style={styles.myst}>Veille automatisée — même payload servi au front et aux exports.</p>
        <h1 style={styles.title}>Synthèses — fragments de stratégie</h1>
        <p style={styles.meta}>
          Endpoint <code style={styles.code}>/api/insights?range=7|30</code> — même fenêtre que le dashboard. Téléchargez le JSON brut
          pour Notion / Slack / Jira, ou copiez l’URL pour la doc d’intégration.
        </p>
        {payload?.periodLabel ? (
          <p style={styles.timestamp}>
            Périmètre mock&nbsp;: <strong style={{ color: n.text }}>{payload.periodLabel}</strong>
          </p>
        ) : null}
        {isoHint !== "" ? (
          <p style={styles.timestamp}>
            Horizon serveur&nbsp;: <strong style={{ color: n.text }}>{isoHint}</strong>
          </p>
        ) : null}
      </header>

      <DataToolbar lastUpdated={lastUpdated} onRefresh={() => fetchInsights("soft")} busy={refreshing && !isLoading}>
        <div style={styles.segment} role="group" aria-label="Fenêtre reporting mock (insights)">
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
            30 jours
          </button>
        </div>
        <button type="button" style={styles.ghostBtn} onClick={exportInsightsJson} disabled={!payload}>
          Télécharger insights (JSON)
        </button>
        <button type="button" style={styles.ghostBtn} onClick={copyInsightsUrl}>
          {copied ? "URL copiée ✓" : "Copier l’URL /insights"}
        </button>
      </DataToolbar>

      {isLoading && (
        <div style={loading.wrap}>
          <div className="perf-spin" style={loading.ring} aria-hidden="true" />
          <div>
            <p style={loading.title}>Attente du verdict silencieux…</p>
            <p style={loading.sub}>Le serveur compile les motifs et renvoie un court bilan.</p>
          </div>
        </div>
      )}

      {!isLoading && errorMessage && (
        <div style={styles.errorBox}>
          <h2 style={styles.errorTitle}>Le fil s’est coupé avant la confidence</h2>
          <p style={styles.errorMeta}>{errorMessage}</p>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <InsightsList
          insights={insights}
          heading="Lectures proposées (règle → recommandation)"
          description="Les cartes reflètent exactement le tableau `insights` du JSON — zéro texte magique côté React."
        />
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
    borderTopColor: n.cyan
  },
  title: { margin: 0, color: n.text, fontWeight: 650 },
  sub: { margin: "6px 0 0", color: n.textMuted, fontSize: "14px", lineHeight: 1.52 }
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
  myst: {
    margin: 0,
    color: n.cyan,
    fontWeight: 600,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    fontSize: "11px",
    opacity: 0.9
  },
  title: {
    margin: "10px 0 8px",
    color: n.text,
    fontWeight: 720,
    fontSize: "clamp(24px, 2.55vw, 30px)",
    letterSpacing: "-0.022em",
    lineHeight: 1.14
  },
  meta: {
    margin: 0,
    color: n.textMuted,
    fontSize: "14px",
    lineHeight: 1.65,
    maxWidth: "760px"
  },
  code: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "12px",
    padding: "2px 6px",
    borderRadius: "6px",
    backgroundColor: n.inlineCodeBg,
    border: `1px solid ${n.line}`,
    color: n.violet
  },
  timestamp: {
    margin: "12px 0 0",
    fontSize: "13px",
    color: n.textDim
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
  errorBox: {
    padding: "16px",
    borderRadius: "12px",
    border: `1px solid ${n.errorBorder}`,
    backgroundColor: n.errorBg
  },
  errorTitle: { margin: "0 0 8px", color: "#fecaca", fontSize: "16px" },
  errorMeta: { margin: 0, color: "#fca5a5", lineHeight: 1.5 }
};

export default SummariesPage;
