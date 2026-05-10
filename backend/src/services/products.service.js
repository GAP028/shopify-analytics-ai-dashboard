/**
 * Catalogue fictif cohérent avec une boutique mode / lifestyle (FR).
 * Les volumes et CA sont volontairement « business-like » pour la démo.
 */
const products = [
  {
    id: 101,
    name: "Parka technique 3L — Midnight",
    category: "Outerwear",
    unitsSold: 412,
    revenue: 128_760
  },
  {
    id: 102,
    name: "Sneaker cuir « Atlas » — Off white",
    category: "Chaussures",
    unitsSold: 356,
    revenue: 106_800
  },
  {
    id: 103,
    name: "Sac tote canvas — Graphite",
    category: "Accessoires",
    unitsSold: 892,
    revenue: 71_360
  },
  {
    id: 104,
    name: "Jean selvedge straight — Indigo brut",
    category: "Denim",
    unitsSold: 278,
    revenue: 69_500
  },
  {
    id: 105,
    name: "Hoodie lourd 480g — Charbon",
    category: "Maille",
    unitsSold: 534,
    revenue: 64_080
  },
  {
    id: 106,
    name: "Montre acier minimal — Silver frost",
    category: "Horlogerie",
    unitsSold: 118,
    revenue: 59_000
  },
  {
    id: 107,
    name: "T-shirt premium Pima — Lot de 2",
    category: "Basiques",
    unitsSold: 1240,
    revenue: 49_600
  },
  {
    id: 108,
    name: "Casquette 6 panneaux — Noir profond",
    category: "Accessoires",
    unitsSold: 610,
    revenue: 18_300
  }
];

const fetchProductsAnalytics = () => {
  const topProducts = [...products].sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  return {
    products,
    topProducts
  };
};

module.exports = { fetchProductsAnalytics };
