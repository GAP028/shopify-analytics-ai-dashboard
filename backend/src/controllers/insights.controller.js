const { generateInsights } = require("../services/insights.service");

const getInsights = (req, res) => {
  try {
    const range = req.query.range === "30" ? "30" : "7";
    const data = generateInsights(range);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la génération des insights."
    });
  }
};

module.exports = { getInsights };