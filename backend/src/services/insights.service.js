const { fetchDashboardStats } = require("./stats.service");
const { fetchProductsAnalytics } = require("./products.service");

const formatEur = (value) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  }).format(value);

const generateInsights = (rangeRaw = "7") => {
  const stats = fetchDashboardStats(rangeRaw);
  const { topProducts } = fetchProductsAnalytics();

  const insights = [];

  if (stats.conversionRate < 3) {
    insights.push({
      id: "conversion-below-benchmark",
      type: "warning",
      title: "Conversion sous le seuil habituel du secteur",
      message: `À ${stats.conversionRate} %, le tunnel reste en dessous du repère couramment visé (~3 %) pour ce type de catalogue. Prioriser les tests A/B sur la fiche produit, le panier et le paiement mobile réduit généralement l’abandon sans toucher au trafic payant.`
    });
  }

  const weekendRevenue = stats.revenueLast7Days
    .filter((d) => d.day === "Sam" || d.day === "Dim")
    .reduce((sum, d) => sum + d.revenue, 0);

  const weekRevenue = stats.revenueLast7Days.reduce((sum, d) => sum + d.revenue, 0);
  const weekendShare = weekRevenue > 0 ? (weekendRevenue / weekRevenue) * 100 : 0;

  if (weekendShare > 32) {
    insights.push({
      id: "weekend-concentration",
      type: "info",
      title: "Concentration du CA sur le week-end",
      message: `Environ ${weekendShare.toFixed(0)} % du chiffre d’affaires de la semaine affichée tombe samedi–dimanche. Caler les lancements e-mail et les créatives paid sur jeudi–vendredi permet souvent de mieux capter l’intention d’achat sans surenchérir sur les enchères du lundi.`
    });
  }

  if (topProducts.length > 0) {
    const leader = topProducts[0];
    insights.push({
      id: "sku-leader",
      type: "success",
      title: `${leader.name} tire la ligne`,
      message: `Produit #1 sur la période simulée avec ${formatEur(leader.revenue)} de CA et ${leader.unitsSold.toLocaleString(
        "fr-FR"
      )} unités. Vérifier la marge unitaire, la dispo stock et l’alignement des campagnes (upsell / bundles) avant d’étendre le mix couleurs.`
    });
  }

  const wed = stats.revenueLast7Days.find((d) => d.day === "Mer");
  const tue = stats.revenueLast7Days.find((d) => d.day === "Mar");
  if (wed && tue && tue.revenue > 0 && wed.revenue < tue.revenue * 0.92) {
    insights.push({
      id: "midweek-softness",
      type: "info",
      title: "Mercredi plus mou que mardi",
      message:
        "La série hebdomadaire montre un léger creux milieu de semaine. Un push CRM léger (panier abandonné, best-sellers) ou une promo flash ciblée peut lisser la courbe sans dévaloriser la marque si le message reste premium."
    });
  }

  return {
    generatedAt: new Date().toISOString(),
    reportingRange: stats.reportingRange,
    periodLabel: stats.periodLabel,
    insights
  };
};

module.exports = { generateInsights };
