/**
 * Données d’illustration — `range=7` (défaut) ou `range=30` pour simuler une autre fenêtre reporting.
 * `insights.service` réutilise la même fenêtre via `fetchDashboardStats(range)` pour rester cohérent avec le dashboard.
 */
const BASE_SERIES = [
  { day: "Lun", revenue: 11240 },
  { day: "Mar", revenue: 13680 },
  { day: "Mer", revenue: 11890 },
  { day: "Jeu", revenue: 15210 },
  { day: "Ven", revenue: 17880 },
  { day: "Sam", revenue: 22140 },
  { day: "Dim", revenue: 18520 }
];

const fetchDashboardStats = (rangeRaw = "7") => {
  const range = rangeRaw === "30" ? "30" : "7";
  const curveBoost = range === "30" ? 1.08 : 1;
  const revenueLast7Days = BASE_SERIES.map((d) => ({
    day: d.day,
    revenue: Math.round(d.revenue * curveBoost)
  }));

  const kpiFactor = range === "30" ? 4.35 : 1;
  const totalRevenue = Math.round(986_427.55 * kpiFactor * 100) / 100;
  const totalOrders = Math.round(10_487 * (range === "30" ? 1.12 : 1));
  const conversionRate = range === "30" ? 2.58 : 2.74;

  return {
    totalRevenue,
    totalOrders,
    conversionRate,
    revenueLast7Days,
    currency: "EUR",
    periodLabel: range === "30" ? "Simulation agrégée 30 jours (mock)" : "Simulation agrégée 7 jours (mock)",
    reportingRange: range,
    dataSource: "mock-in-memory"
  };
};

module.exports = { fetchDashboardStats };
