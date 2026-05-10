const express = require("express");
const cors = require("cors");
const statsRoutes = require("./routes/stats.routes");
const productsRoutes = require("./routes/products.routes");
const insightsRoutes = require("./routes/insights.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/stats", statsRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/insights", insightsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route non trouvée." });
});

module.exports = app;