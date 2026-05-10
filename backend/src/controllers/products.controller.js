const { fetchProductsAnalytics } = require("../services/products.service");

const getProductsAnalytics = (req, res) => {
  try {
    const data = fetchProductsAnalytics();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({
      message: "Erreur lors de la récupération des produits."
    });
  }
};

module.exports = { getProductsAnalytics };