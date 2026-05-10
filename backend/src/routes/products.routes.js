const express = require("express");
const { getProductsAnalytics } = require("../controllers/products.controller");

const router = express.Router();

router.get("/", getProductsAnalytics);

module.exports = router;