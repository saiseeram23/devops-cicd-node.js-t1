
const express = require("express");

const incidentRoutes = require("./routes/incidents");
const healthRoutes = require("./routes/health");
const metricsRoutes = require("./routes/metrics");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "OpsDesk",
    description: "Incident Management and Service Reliability Platform",
    version: "1.0.0"
  });
});

app.use("/api/incidents", incidentRoutes);
app.use("/health", healthRoutes);
app.use("/api/metrics", metricsRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`OpsDesk running on port ${PORT}`);
  });
}

module.exports = app;
