const { fetchDashboardStats } = require("../services/stats.service");

const getStats = (req, res) => {
  try {
    const range = req.query.range === "30" ? "30" : "7";
    const stats = fetchDashboardStats(range);
    return res.status(200).json(stats);
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la récupération des statistiques."
    });
  }
};

module.exports = { getStats };
